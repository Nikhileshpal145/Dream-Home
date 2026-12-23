import React, { Suspense, useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, Html, Environment, Lightformer, Stars } from '@react-three/drei';
import * as THREE from 'three';
import { HouseContext } from './core.jsx';
import { Structure, G, F } from './Structure.jsx';
import { GroundInteriors } from './GroundInteriors.jsx';
import { FirstInteriors } from './FirstInteriors.jsx';
import { Stairs } from './Stairs.jsx';
import { BalconyFront, EntrancePortal, SitOut, FacadeAccents } from './Exterior.jsx';
import { RoofTerrace, Boundary, Landscape } from './Landscape.jsx';
import { ROOMS } from '../data/house.js';

const EX = 11.5; // exploded lift

// ---------------------------------------------------------------------------
// Sky dome & lighting rigs per time-of-day theme
// ---------------------------------------------------------------------------
const SKY = {
  day: { top: '#5f9ed2', mid: '#b7d7e8', bottom: '#f6e7d1' },
  dusk: { top: '#1c2748', mid: '#8d4c4c', bottom: '#f2a35e' },
  night: { top: '#040711', mid: '#0d1730', bottom: '#1a2440' },
};

const LIGHT = {
  day: {
    sunPos: [46, 62, 40], sunI: 3.1, sunC: '#fff3dd',
    amb: 0.62, ambC: '#e8eef5', sky: '#cfe4f4', ground: '#9a8a72', hemi: 1.0,
    env: 0.85, fog: '#d5e1e6',
  },
  dusk: {
    sunPos: [58, 17, 42], sunI: 2.5, sunC: '#ffab68',
    amb: 0.3, ambC: '#8b87ad', sky: '#7c80b3', ground: '#5a4333', hemi: 0.58,
    env: 0.4, fog: '#463943',
  },
  night: {
    sunPos: [-34, 56, 28], sunI: 0.85, sunC: '#93a9db',
    amb: 0.2, ambC: '#7c8fbd', sky: '#2a3a66', ground: '#17171d', hemi: 0.42,
    env: 0.22, fog: '#0a1120',
  },
};

function SkyDome({ theme }) {
  const mat = useRef();
  const uniforms = useMemo(
    () => ({
      uTop: { value: new THREE.Color(SKY[theme].top) },
      uMid: { value: new THREE.Color(SKY[theme].mid) },
      uBottom: { value: new THREE.Color(SKY[theme].bottom) },
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );
  useEffect(() => {
    uniforms.uTop.value.set(SKY[theme].top);
    uniforms.uMid.value.set(SKY[theme].mid);
    uniforms.uBottom.value.set(SKY[theme].bottom);
  }, [theme, uniforms]);
  return (
    <mesh scale={[1, 1, 1]} renderOrder={-5}>
      <sphereGeometry args={[280, 36, 20]} />
      <shaderMaterial
        ref={mat}
        uniforms={uniforms}
        side={THREE.BackSide}
        depthWrite={false}
        fog={false}
        vertexShader={`varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`}
        fragmentShader={`
          uniform vec3 uTop; uniform vec3 uMid; uniform vec3 uBottom; varying vec3 vP;
          void main(){
            float h = normalize(vP).y;
            vec3 col = mix(uBottom, uMid, smoothstep(-0.06, 0.22, h));
            col = mix(col, uTop, smoothstep(0.16, 0.72, h));
            gl_FragColor = vec4(col, 1.0);
          }
        `}
      />
    </mesh>
  );
}

function Lighting({ theme }) {
  const { gl, scene } = useThree();
  useEffect(() => {
    gl.toneMapping = THREE.ACESFilmicToneMapping;
    gl.toneMappingExposure = theme === 'day' ? 1.0 : theme === 'dusk' ? 1.08 : 1.16;
    gl.outputColorSpace = THREE.SRGBColorSpace;
    scene.fog = new THREE.Fog(LIGHT[theme].fog, 105, 300);
    return () => { scene.fog = null; };
  }, [theme, gl, scene]);
  const c = LIGHT[theme];
  return (
    <>
      <ambientLight intensity={c.amb} color={c.ambC} />
      <hemisphereLight args={[c.sky, c.ground, c.hemi]} />
      <directionalLight
        position={c.sunPos}
        intensity={c.sunI}
        color={c.sunC}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-near={1}
        shadow-camera-far={220}
        shadow-camera-left={-52}
        shadow-camera-right={52}
        shadow-camera-top={58}
        shadow-camera-bottom={-48}
        shadow-bias={-0.00035}
        shadow-normalBias={0.055}
      />
      <Environment resolution={64} frames={1} environmentIntensity={c.env}>
        <Lightformer form="rect" intensity={c.env * 2.2} color={theme === 'night' ? '#7f96cf' : '#fff2df'} position={[0, 30, 26]} scale={[34, 16, 1]} target={[0, 8, 0]} />
        <Lightformer form="rect" intensity={c.env * 1.2} color="#cfe2ff" position={[-28, 18, -16]} scale={[24, 14, 1]} target={[0, 10, 0]} />
        <Lightformer form="rect" intensity={c.env * 1.1} color="#ffd7a6" position={[28, 12, 8]} scale={[18, 12, 1]} target={[0, 10, 0]} />
        <Lightformer form="ring" intensity={c.env * 0.8} color="#ffe6c2" position={[0, 8, 32]} scale={10} target={[0, 9, 0]} />
      </Environment>
    </>
  );
}

// ---------------------------------------------------------------------------
// Camera rig — smooth cinematic transitions + free orbit
// ---------------------------------------------------------------------------
function CameraRig({ cmd }) {
  const controls = useRef();
  const { camera } = useThree();
  const anim = useRef({ active: false, t: 0, dur: 1.5, fromP: new THREE.Vector3(), fromT: new THREE.Vector3(), toP: new THREE.Vector3(), toT: new THREE.Vector3(), fromFov: 34, toFov: 34 });
  const target = useRef(new THREE.Vector3(0, 9.8, 0.5));

  useEffect(() => {
    if (!cmd) return;
    const a = anim.current;
    a.active = true;
    a.t = 0;
    a.dur = 1.6;
    a.fromP.copy(camera.position);
    a.fromT.copy(target.current);
    a.toP.set(cmd.pos[0], cmd.pos[1], cmd.pos[2]);
    a.toT.set(cmd.target[0], cmd.target[1], cmd.target[2]);
    a.fromFov = camera.fov;
    a.toFov = cmd.fov || 34;
  }, [cmd, camera]);

  useFrame((_, dt) => {
    const c = controls.current;
    if (!c) return;
    const a = anim.current;
    if (a.active) {
      a.t = Math.min(1, a.t + Math.min(dt, 0.05) / a.dur);
      const e = a.t < 0.5 ? 4 * a.t * a.t * a.t : 1 - Math.pow(-2 * a.t + 2, 3) / 2;
      camera.position.lerpVectors(a.fromP, a.toP, e);
      target.current.lerpVectors(a.fromT, a.toT, e);
      camera.fov = a.fromFov + (a.toFov - a.fromFov) * e;
      camera.updateProjectionMatrix();
      // gentle arc while flying so the transition feels three-dimensional
      const arc = Math.sin(e * Math.PI);
      if (arc > 0.001) camera.position.y += arc * Math.min(5, a.fromP.distanceTo(a.toP) * 0.05);
      if (a.t >= 1) a.active = false;
    }
    c.target.copy(target.current);
    c.update();
  });

  return (
    <OrbitControls
      ref={controls}
      makeDefault
      enableDamping
      dampingFactor={0.075}
      rotateSpeed={0.62}
      zoomSpeed={0.85}
      panSpeed={0.7}
      minDistance={3.2}
      maxDistance={135}
      maxPolarAngle={Math.PI * 0.492}
      onStart={() => {
        anim.current.active = false;
      }}
    />
  );
}

// ---------------------------------------------------------------------------
// First-person room walkthrough controls (WASD + drag-look)
// ---------------------------------------------------------------------------
function WalkControls({ room }) {
  const { camera, gl } = useThree();
  const st = useRef({ yaw: 0, pitch: 0, keys: {}, drag: false, lx: 0, ly: 0 });
  const bounds = useMemo(() => {
    const [x1, z1, x2, z2] = room.rect;
    return { x1: x1 + 0.95, x2: x2 - 0.95, z1: z1 + 0.95, z2: z2 - 0.95 };
  }, [room]);

  useEffect(() => {
    const s = st.current;
    s.keys = {};
    const sx = room.walkStart[0];
    const sz = room.walkStart[1];
    const look = room.walkLook || [sx, sz - 6];
    s.yaw = Math.atan2(-(look[0] - sx), -(look[1] - sz));
    s.pitch = -0.03;
    const fy = (room.floor === 'first' ? F : G) + 4.65;
    camera.position.set(sx, fy, sz);
    camera.rotation.order = 'YXZ';

    const down = (e) => {
      const k = e.key.toLowerCase();
      s.keys[k] = true;
      if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(k)) e.preventDefault();
    };
    const up = (e) => { s.keys[e.key.toLowerCase()] = false; };
    const pDown = (e) => {
      if (e.button !== 0) return;
      s.drag = true;
      s.lx = e.clientX;
      s.ly = e.clientY;
    };
    const pMove = (e) => {
      if (!s.drag) return;
      const dx = e.clientX - s.lx;
      const dy = e.clientY - s.ly;
      s.lx = e.clientX;
      s.ly = e.clientY;
      s.yaw -= dx * 0.0042;
      s.pitch = Math.max(-1.05, Math.min(1.05, s.pitch - dy * 0.0034));
    };
    const pUp = () => { s.drag = false; };

    window.addEventListener('keydown', down);
    window.addEventListener('keyup', up);
    const el = gl.domElement;
    el.addEventListener('pointerdown', pDown);
    window.addEventListener('pointermove', pMove);
    window.addEventListener('pointerup', pUp);
    return () => {
      window.removeEventListener('keydown', down);
      window.removeEventListener('keyup', up);
      el.removeEventListener('pointerdown', pDown);
      window.removeEventListener('pointermove', pMove);
      window.removeEventListener('pointerup', pUp);
    };
  }, [room, camera, gl]);

  useFrame((_, dt) => {
    const s = st.current;
    const d = Math.min(dt, 0.05);
    // Touch / mouse drag and keyboard
    let f = 0, r = 0;
    if (s.keys.w || s.keys.arrowup) f += 1;
    if (s.keys.s || s.keys.arrowdown) f -= 1;
    if (s.keys.d || s.keys.arrowright) r += 1;
    if (s.keys.a || s.keys.arrowleft) r -= 1;
    const speed = 6.4;
    const sy = Math.sin(s.yaw), cy = Math.cos(s.yaw);
    const dx = (-sy * f + cy * r) * speed * d;
    const dz = (-cy * f - sy * r) * speed * d;
    camera.position.x = Math.max(bounds.x1, Math.min(bounds.x2, camera.position.x + dx));
    camera.position.z = Math.max(bounds.z1, Math.min(bounds.z2, camera.position.z + dz));
    camera.rotation.set(s.pitch, s.yaw, 0, 'YXZ');
  });
  return null;
}

// ---------------------------------------------------------------------------
// Room labels (projected HTML chips)
// ---------------------------------------------------------------------------
function RoomLabels({ floorMode, dimsOn }) {
  const lift = floorMode === 'exploded' ? EX : 0;
  // Keep the complete exterior uncluttered; tags shine on single-storey & exploded views.
  if (floorMode === 'all') return null;
  const list = ROOMS.filter((r) => {
    if (floorMode === 'ground') return r.floor === 'ground';
    if (floorMode === 'first') return r.floor === 'first';
    return true;
  });
  return (
    <>
      {list.map((r) => {
        const [x1, z1, x2, z2] = r.rect;
        const x = (x1 + x2) / 2;
        const z = (z1 + z2) / 2;
        const y = r.floor === 'first' ? (r.kind === 'outdoor' ? F + 5.6 : F + 8.9) + lift : G + 8.6;
        return (
          <Html
            key={r.id}
            position={[x, y, z]}
            center
            zIndexRange={[30, 0]}
            style={{ pointerEvents: 'none', userSelect: 'none' }}
          >
            <div className={`room-tag ${r.floor === 'first' ? 'is-first' : ''} ${r.kind === 'outdoor' ? 'is-out' : ''}`}>
              <span className="rt-name">{r.name}</span>
              {dimsOn && <span className="rt-dim">{r.dims[0]}′ × {r.dims[1]}′</span>}
            </div>
          </Html>
        );
      })}
    </>
  );
}

// ---------------------------------------------------------------------------
// Scene composition
// ---------------------------------------------------------------------------
function SceneContent({ design, theme, floorMode, labelsOn, dimsOn, cmd, walkRoom, focusRoomId }) {
  const showGround = floorMode !== 'first';
  const showFirst = floorMode !== 'ground';
  const exploded = floorMode === 'exploded';
  const complete = floorMode === 'all';
  const lift = exploded ? EX : 0;
  const allFloors = showGround && showFirst;

  return (
    <>
      <SkyDome theme={theme} />
      <Lighting theme={theme} />
      {theme === 'night' && <Stars radius={190} depth={70} count={2600} factor={4.4} saturation={0} fade speed={0.25} />}
      {theme === 'dusk' && <Stars radius={200} depth={60} count={650} factor={3.2} saturation={0} fade speed={0.18} />}

      {/* structural shell for the selected presentation mode */}
      <Structure mode={floorMode} />

      {/* interiors */}
      {showGround && <GroundInteriors />}
      {showFirst && (
        <group position={[0, lift, 0]}>
          <FirstInteriors />
        </group>
      )}

      {/* staircase */}
      {!exploded && <Stairs />}

      {/* exterior dressing */}
      {showGround && (
        <>
          <EntrancePortal />
          <SitOut />
        </>
      )}
      {showFirst && (
        <group position={[0, lift, 0]}>
          <BalconyFront />
        </group>
      )}
      {allFloors && !exploded && <FacadeAccents />}

      {/* roof terrace and its furniture travel with the exploded upper storey */}
      {(complete || exploded) && (
        <group position={[0, lift, 0]}>
          <RoofTerrace />
        </group>
      )}

      {/* site & landscape */}
      <Landscape />
      {showGround && <Boundary />}

      {/* labels */}
      {labelsOn && !walkRoom && !focusRoomId && <RoomLabels floorMode={floorMode} dimsOn={dimsOn} />}

      {walkRoom ? <WalkControls room={walkRoom} /> : <CameraRig cmd={cmd} />}
    </>
  );
}

export default function HouseScene({
  design,
  theme,
  floorMode,
  labelsOn,
  dimsOn,
  cmd,
  walkRoomId,
  focusRoomId,
  onReady,
}) {
  const walkRoom = useMemo(() => ROOMS.find((r) => r.id === walkRoomId) || null, [walkRoomId]);
  const ctx = useMemo(() => ({ design, theme }), [design, theme]);

  useEffect(() => {
    const t = setTimeout(() => onReady && onReady(), 650);
    return () => clearTimeout(t);
  }, [onReady]);

  return (
    <div className="scene-wrap">
      <Canvas
        shadows
        dpr={[1, 1.75]}
        gl={{ antialias: true, powerPreference: 'high-performance', alpha: false }}
        camera={{ fov: 34, near: 0.08, far: 900, position: [38, 24, 78] }}
        onCreated={({ gl }) => {
          gl.shadowMap.enabled = true;
          gl.shadowMap.type = THREE.PCFSoftShadowMap;
          gl.toneMapping = THREE.ACESFilmicToneMapping;
          gl.outputColorSpace = THREE.SRGBColorSpace;
        }}
      >
        <HouseContext.Provider value={ctx}>
          <Suspense fallback={null}>
            <SceneContent
              design={design}
              theme={theme}
              floorMode={floorMode}
              labelsOn={labelsOn}
              dimsOn={dimsOn}
              cmd={cmd}
              walkRoom={walkRoom}
              focusRoomId={focusRoomId}
            />
          </Suspense>
        </HouseContext.Provider>
      </Canvas>
    </div>
  );
}
