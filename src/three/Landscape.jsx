import React, { useMemo } from 'react';
import * as THREE from 'three';
import { B, Cyl, Sph, Torus, Glow, Sconce, Plant, Shrub, Tree, GlassMat } from './core.jsx';
import { Sofa, Armchair, CoffeeTable, useWood, shadeHex } from './Furniture.jsx';
import { getStoneTexture, getGrassTexture, getAsphaltTexture, getFloorTexture, getPlasterTexture } from './textures.js';
import { G, GC, F, FC, ROOF, PARA, BRASS } from './Structure.jsx';

function TiledPlane({ p = [0, 0, 0], w, d, tex, tile = 5, color = '#ffffff', rough = 0.95 }) {
  const t = useMemo(() => {
    const c = tex.clone();
    c.needsUpdate = true;
    c.wrapS = c.wrapT = THREE.RepeatWrapping;
    c.repeat.set(Math.max(0.5, w / tile), Math.max(0.5, d / tile));
    return c;
  }, [tex, w, d, tile]);
  return (
    <mesh position={p} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
      <planeGeometry args={[w, d]} />
      <meshStandardMaterial map={t} color={color} roughness={rough} metalness={0} />
    </mesh>
  );
}

// ---------------------------------------------------------------------------
// ROOF TERRACE — deck, pergola, lounge, planters, atrium guard
// ---------------------------------------------------------------------------
export function RoofTerrace() {
  const { wood } = useWood();
  const deckTex = useMemo(() => getFloorTexture('oak', 4.5, 12, 14.5, true), []);
  const yD = ROOF + 0.075;
  const pergX = [-16.9, -5.4];
  const pergZ = [-6.04, 8.04];
  return (
    <group>
      {/* timber deck under the pergola */}
      <mesh position={[-11.15, yD, 1.0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[11.9, 14.5]} />
        <meshStandardMaterial map={deckTex} roughness={0.62} />
      </mesh>
      <B p={[-11.15, yD - 0.03, -6.3]} s={[12.0, 0.08, 0.14]} c="#ffffff" map={wood.map} rough={0.5} />
      <B p={[-11.15, yD - 0.03, 8.3]} s={[12.0, 0.08, 0.14]} c="#ffffff" map={wood.map} rough={0.5} />

      {/* pergola posts, beams and slats */}
      {pergX.map((x) =>
        pergZ.map((z) => (
          <group key={`${x}${z}`}>
            <B p={[x, ROOF + 4.55, z]} s={[0.34, 9.05, 0.34]} c="#ffffff" map={wood.map} rough={0.5} />
            <B p={[x, ROOF + 0.22, z]} s={[0.46, 0.4, 0.46]} c={BRASS} metal={0.86} rough={0.3} />
          </group>
        ))
      )}
      {pergZ.map((z) => (
        <B key={z} p={[-11.15, ROOF + 9.15, z]} s={[12.7, 0.34, 0.28]} c="#ffffff" map={wood.map} rough={0.5} />
      ))}
      {Array.from({ length: 20 }).map((_, i) => (
        <B key={i} p={[-16.55 + i * 0.57, ROOF + 9.42, 1.0]} s={[0.16, 0.22, 14.9]} c="#ffffff" map={wood.map} rough={0.5} />
      ))}
      {pergZ.map((z) => (
        <B key={`g${z}`} p={[-11.15, ROOF + 8.95, z]} s={[11.5, 0.045, 0.07]} c="#ffd9a0" em="#ffd9a0" ei={1.9} rough={0.5} cast={false} />
      ))}
      {/* festoon lights along the pergola sides */}
      {[-16.5, -5.8].map((x) =>
        Array.from({ length: 11 }).map((_, i) => (
          <Sph key={`${x}${i}`} p={[x, ROOF + 8.45, -5.4 + i * 1.28]} radius={0.095} c="#ffe2b4" em="#ffd9a0" ei={3.4} cast={false} />
        ))
      )}

      {/* lounge */}
      <Sofa p={[-11.2, yD, 0.2]} w={6.2} d={2.85} color="#d4c7b2" backColor="#b9ab95" accent="#8d9b84" accent2="#c9a86a" />
      <CoffeeTable p={[-11.2, yD, 3.5]} w={2.9} d={2.0} top="#e4dacc" woodTop h={1.3} />
      <Cyl p={[-11.2, yD + 1.5, 3.45]} rt={0.38} rb={0.3} h={0.42} seg={22} c="#b9935c" rough={0.38} />
      <Armchair p={[-14.4, yD, 3.2]} rot={[0, 0.85, 0]} w={2.5} d={2.65} color="#8d9b84" accent="#d9c5a2" />
      <Armchair p={[-8.0, yD, 3.2]} rot={[0, -0.85, 0]} w={2.5} d={2.65} color="#8d9b84" accent="#d9c5a2" />

      {/* front-right sun lounge */}
      <Armchair p={[10.9, ROOF + 0.05, 10.4]} rot={[0, 0.8, 0]} w={2.5} d={2.65} color="#c8bfae" accent="#8d9b84" />
      <Armchair p={[13.6, ROOF + 0.05, 10.4]} rot={[0, -0.8, 0]} w={2.5} d={2.65} color="#c8bfae" accent="#8d9b84" />
      <CoffeeTable p={[12.25, ROOF + 0.05, 12.6]} w={2.4} d={2.4} shape="round" top="#d9cbb6" base={BRASS} h={1.25} />
      <Plant p={[17.2, ROOF + 0.05, 14.0]} variant="fiddle" scale={1.0} pot="#cbbda8" rotation={1.4} />
      <Plant p={[7.7, ROOF + 0.05, 12.9]} variant="areca" scale={1.0} pot="#3d3a36" rotation={0.4} accent />
      <Plant p={[17.5, ROOF + 0.05, 3.7]} variant="palm" scale={0.98} pot="#cbbda8" rotation={2.2} />

      {/* planters along the rear & left parapet */}
      <B p={[-11.6, ROOF + 0.55, -21.3]} s={[12.4, 1.0, 1.05]} c="#c2b49f" rough={0.8} />
      {[-16.6, -13.9, -11.2, -8.5, -6.0].map((x, i) => (
        <group key={i}>
          <Shrub p={[x, ROOF + 1.0, -21.3]} r={0.72} seed={i} />
          <Sph p={[x + 0.3, ROOF + 1.35, -20.9]} radius={0.16} c={['#d98c7a', '#e6c36a', '#efe3d2'][i % 3]} rough={0.7} cast={false} />
        </group>
      ))}
      <B p={[-17.85, ROOF + 0.55, -10.5]} s={[1.0, 1.0, 14.0]} c="#c2b49f" rough={0.8} />
      {[-15.5, -12.0, -8.5, -5.0].map((z, i) => (
        <Shrub key={i} p={[-17.85, ROOF + 1.0, z]} r={0.68} seed={i + 2} />
      ))}
      <B p={[12.0, ROOF + 0.5, 15.45]} s={[10.0, 0.9, 0.75]} c="#c2b49f" rough={0.8} />
      {[8.3, 10.4, 12.5, 14.6, 16.2].map((x, i) => (
        <Shrub key={i} p={[x, ROOF + 0.9, 15.45]} r={0.58} seed={i + 4} />
      ))}

      {/* guard rails around the roof atrium opening */}
      {[
        { p: [-1.82, 0, 8.8], len: 8.0, rotY: Math.PI / 2 },
        { p: [6.22, 0, 8.8], len: 8.0, rotY: Math.PI / 2 },
        { p: [2.2, 0, 5.14], len: 8.1, rotY: 0 },
        { p: [2.2, 0, 12.46], len: 8.1, rotY: 0 },
      ].map((r, i) => (
        <group key={i} position={[r.p[0], 0, r.p[2]]} rotation={[0, r.rotY, 0]}>
          <mesh position={[0, ROOF + 1.68, 0]} renderOrder={3}>
            <boxGeometry args={[0.055, 3.18, r.len]} />
            <GlassMat tint="#cfe3e8" />
          </mesh>
          <Cyl p={[0, ROOF + 3.33, 0]} rt={0.075} rb={0.075} h={r.len + 0.1} seg={12} r={[Math.PI / 2, 0, 0]} c={BRASS} metal={0.88} rough={0.26} />
          <B p={[0, ROOF + 0.2, 0]} s={[0.1, 0.32, r.len]} c="#3a3632" rough={0.6} />
        </group>
      ))}
      {/* glowing lanterns by the opening */}
      <Cyl p={[-2.4, ROOF + 0.62, 13.2]} rt={0.34} rb={0.4} h={1.16} seg={20} c="#2d2b28" rough={0.6} />
      <Cyl p={[-2.4, ROOF + 0.72, 13.2]} rt={0.26} rb={0.3} h={0.8} seg={20} c="#ffd9a0" em="#ffd9a0" ei={2.2} rough={0.5} cast={false} />
    </group>
  );
}

// ---------------------------------------------------------------------------
// BOUNDARY WALL, DECORATIVE GATE & PIERS
// ---------------------------------------------------------------------------
export function Boundary() {
  const stone = useMemo(() => getStoneTexture(), []);
  const cream = useMemo(() => getPlasterTexture('#e6dbc8'), []);
  const wallH = 5.5;
  const frontZ = 22.15;
  const frontSegs = [
    { x1: -18.85, x2: -5.78 },
    { x1: 5.78, x2: 18.85 },
  ];
  const sideZ = { z1: 16.62, z2: 22.15 };

  const leaf = (sx) => {
    const bars = [];
    const n = 15;
    for (let i = 0; i < n; i++) bars.push(-2.18 + 0.26 + i * ((4.36 - 0.52) / (n - 1)));
    return (
      <group position={[sx * 2.45, 0, frontZ]}>
        {/* frame */}
        <B p={[0, 5.22, 0]} s={[4.72, 0.16, 0.16]} c="#1f1d1b" metal={0.6} rough={0.4} />
        <B p={[0, 0.52, 0]} s={[4.72, 0.16, 0.16]} c="#1f1d1b" metal={0.6} rough={0.4} />
        <B p={[0, 3.05, 0]} s={[4.72, 0.11, 0.11]} c="#1f1d1b" metal={0.6} rough={0.4} />
        <B p={[-2.3, 2.82, 0]} s={[0.16, 4.5, 0.2]} c="#1f1d1b" metal={0.6} rough={0.4} />
        <B p={[2.3, 2.82, 0]} s={[0.16, 4.5, 0.2]} c="#1f1d1b" metal={0.6} rough={0.4} />
        {bars.map((x, i) => (
          <group key={i}>
            <B p={[x, 2.86, 0]} s={[0.07, 4.32, 0.085]} c={BRASS} metal={0.9} rough={0.25} />
            <Sph p={[x, 5.08, 0]} radius={0.075} c={BRASS} metal={0.92} rough={0.22} />
          </group>
        ))}
        {/* decorative rings */}
        <Torus p={[-1.15, 3.15, 0]} r={0.62} tube={0.055} c={BRASS} metal={0.92} rough={0.22} />
        <Torus p={[1.15, 3.15, 0]} r={0.62} tube={0.055} c={BRASS} metal={0.92} rough={0.22} />
        <Sph p={[-1.15, 3.15, 0]} radius={0.13} c={BRASS} metal={0.92} rough={0.22} />
        <Sph p={[1.15, 3.15, 0]} radius={0.13} c={BRASS} metal={0.92} rough={0.22} />
        {/* vertical pull */}
        <Cyl p={[-sx * 2.02, 2.4, 0.15]} rt={0.06} rb={0.06} h={1.5} seg={10} c={BRASS} metal={0.92} rough={0.22} />
      </group>
    );
  };

  return (
    <group>
      {/* front boundary segments */}
      {frontSegs.map((s, i) => {
        const w = s.x2 - s.x1;
        const cx = (s.x1 + s.x2) / 2;
        return (
          <group key={i}>
            <B p={[cx, wallH / 2, frontZ]} s={[w, wallH, 0.42]} c="#ffffff" map={cream} rough={0.9} />
            <B p={[cx, 0.78, frontZ]} s={[w + 0.04, 1.56, 0.5]} c="#ffffff" map={stone} rough={0.68} />
            <B p={[cx, 1.6, frontZ + 0.24]} s={[w + 0.04, 0.07, 0.08]} c={BRASS} metal={0.85} rough={0.3} />
            <B p={[cx, wallH + 0.1, frontZ]} s={[w + 0.16, 0.2, 0.62]} c="#cbbda8" rough={0.62} />
            {/* small scroll grille */}
            {Array.from({ length: Math.floor(w / 2.4) }).map((_, k) => {
              const gx = s.x1 + 1.2 + k * 2.4;
              return (
                <group key={k}>
                  <B p={[gx - 0.5, 3.6, frontZ + 0.23]} s={[0.07, 1.3, 0.07]} c="#1f1d1b" metal={0.5} rough={0.4} />
                  <B p={[gx + 0.5, 3.6, frontZ + 0.23]} s={[0.07, 1.3, 0.07]} c="#1f1d1b" metal={0.5} rough={0.4} />
                  <Torus p={[gx, 3.6, frontZ + 0.23]} r={0.46} tube={0.04} rs={[0, 0, 0]} c="#2a2723" metal={0.55} rough={0.38} />
                </group>
              );
            })}
          </group>
        );
      })}
      {/* side boundary walls of the front yard */}
      {[-18.85, 18.85].map((x) => (
        <group key={x}>
          <B p={[x, wallH / 2, (sideZ.z1 + sideZ.z2) / 2]} s={[0.42, wallH, sideZ.z2 - sideZ.z1]} c="#ffffff" map={cream} rough={0.9} />
          <B p={[x, 0.78, (sideZ.z1 + sideZ.z2) / 2]} s={[0.5, 1.56, sideZ.z2 - sideZ.z1 + 0.04]} c="#ffffff" map={stone} rough={0.68} />
          <B p={[x, wallH + 0.1, (sideZ.z1 + sideZ.z2) / 2]} s={[0.62, 0.2, sideZ.z2 - sideZ.z1 + 0.1]} c="#cbbda8" rough={0.62} />
        </group>
      ))}

      {/* corner pillars */}
      {[-18.6, 18.6].map((x) => (
        <group key={x}>
          <B p={[x, 3.25, 22.15]} s={[0.78, 6.5, 0.78]} c="#ffffff" map={cream} rough={0.9} />
          <B p={[x, 1.0, 22.15]} s={[0.86, 2.0, 0.86]} c="#ffffff" map={stone} rough={0.68} />
          <B p={[x, 6.58, 22.15]} s={[1.0, 0.18, 1.0]} c="#cbbda8" rough={0.62} />
          <Sph p={[x, 6.95, 22.15]} radius={0.24} c="#cbbda8" rough={0.62} />
        </group>
      ))}

      {/* main gate piers */}
      {[-5.3, 5.3].map((x) => (
        <group key={x}>
          <B p={[x, 3.6, 22.15]} s={[0.95, 7.2, 0.95]} c="#ffffff" map={stone} rough={0.66} />
          <B p={[x, 0.35, 22.15]} s={[1.12, 0.7, 1.12]} c="#77726a" rough={0.7} />
          <B p={[x, 1.1, 22.15]} s={[1.02, 0.09, 1.02]} c={BRASS} metal={0.88} rough={0.26} />
          <B p={[x, 6.5, 22.15]} s={[1.02, 0.09, 1.02]} c={BRASS} metal={0.88} rough={0.26} />
          <B p={[x, 7.32, 22.15]} s={[1.2, 0.24, 1.2]} c="#e2d6c2" rough={0.6} />
          <B p={[x, 7.52, 22.15]} s={[0.9, 0.16, 0.9]} c="#d2c4ae" rough={0.62} />
          <Sph p={[x, 7.82, 22.15]} radius={0.24} c={BRASS} metal={0.88} rough={0.26} />
          <Sconce p={[x, 5.25, 22.65]} scale={1.75} />
          <Sconce p={[x, 3.2, 22.65]} scale={1.2} vertical={false} />
        </group>
      ))}

      {/* double-leaf gate */}
      {leaf(-1)}
      {leaf(1)}
      {/* gate threshold strip */}
      <B p={[0, 0.035, 22.15]} s={[9.7, 0.07, 0.34]} c="#b9ae9c" rough={0.7} />
    </group>
  );
}

// ---------------------------------------------------------------------------
// FRONT GARDEN, SITE, ROAD & CONTEXT TREES
// ---------------------------------------------------------------------------
export function Landscape() {
  const grass = useMemo(() => getGrassTexture(), []);
  const asphalt = useMemo(() => getAsphaltTexture(), []);
  const pathTex = useMemo(() => getFloorTexture('travertine', 2.4, 5.6, 2.6, true), []);
  const shrubRows = [];
  for (let i = 0; i < 8; i++) shrubRows.push({ x: -17.6 + i * 1.55, z: 21.55, r: 0.62 + (i % 3) * 0.06, seed: i });
  for (let i = 0; i < 5; i++) shrubRows.push({ x: 11.5 + i * 1.55, z: 21.55, r: 0.6 + (i % 2) * 0.08, seed: i + 3 });

  return (
    <group>
      {/* distant site ground */}
      <TiledPlane p={[0, -0.12, 8]} w={260} d={280} tex={grass} tile={9} color="#c9cdb9" rough={1} />

      {/* own plot lawn (front yard left & right of the steps) */}
      <TiledPlane p={[-11.75, 0.03, 19.55]} w={13.5} d={5.05} tex={grass} tile={4.2} />
      <TiledPlane p={[14.55, 0.03, 19.55]} w={8.15} d={5.05} tex={grass} tile={4.2} />
      <B p={[-11.75, 0.015, 22.0]} s={[13.3, 0.05, 0.25]} c="#3c4a31" rough={0.95} />

      {/* paved path from the steps to the gate */}
      <mesh position={[2.85, 0.11, 21.12]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[5.4, 2.5]} />
        <meshStandardMaterial map={pathTex} roughness={0.72} />
      </mesh>
      <B p={[0.08, 0.07, 21.12]} s={[0.14, 0.14, 2.5]} c="#b7ab98" rough={0.7} />
      <B p={[5.62, 0.07, 21.12]} s={[0.14, 0.14, 2.5]} c="#b7ab98" rough={0.7} />

      {/* ornamental trees & shrubs in the front garden */}
      <Tree p={[-12.4, 0.03, 20.7]} h={3.3} canopy={1.7} seed={2} />
      <Tree p={[15.1, 0.03, 20.6]} h={2.9} canopy={1.45} seed={5} />
      {shrubRows.map((s, i) => (
        <group key={i}>
          <Shrub p={[s.x, 0.02, s.z]} r={s.r} seed={s.seed} c={i % 3 === 0 ? '#4d7448' : '#577f4f'} />
          {i % 3 === 0 && <Sph p={[s.x + 0.3, 0.62, s.z - 0.42]} radius={0.12} c={['#e08f7c', '#ecc76c', '#f0e4d3'][i % 3]} rough={0.7} cast={false} />}
        </group>
      ))}
      <Plant p={[-0.85, 0.03, 21.6]} variant="snake" scale={0.78} pot="#cbb08a" rotation={0.2} accent />
      <Plant p={[6.55, 0.03, 21.6]} variant="snake" scale={0.78} pot="#cbb08a" rotation={1.1} accent />

      {/* sidewalk, kerb, road & far footpath */}
      <TiledPlane p={[0, -0.02, 34.2]} w={170} d={16.0} tex={asphalt} tile={7} />
      <B p={[0, -0.03, 24.05]} s={[120, 0.16, 3.1]} c="#cdc4b5" rough={0.86} />
      <B p={[0, 0.0, 25.62]} s={[120, 0.24, 0.28]} c="#b4ab9c" rough={0.78} />
      <B p={[0, -0.03, 43.6]} s={[120, 0.16, 3.1]} c="#cdc4b5" rough={0.86} />
      <B p={[0, 0.0, 42.03]} s={[120, 0.24, 0.28]} c="#b4ab9c" rough={0.78} />
      {Array.from({ length: 22 }).map((_, i) => (
        <group key={i}>
          <B p={[-14.4 + i * 1.4, 0.05, 24.9]} s={[0.04, 0.02, 1.6]} c="#b9b0a2" rough={0.8} cast={false} />
          {i % 2 === 0 && <B p={[-56 + i * 5.4, 0.0, 34.2]} s={[2.8, 0.02, 0.2]} c="#d8cdb0" rough={0.8} cast={false} />}
        </group>
      ))}
      <B p={[0, 0.0, 26.35]} s={[120, 0.02, 0.14]} c="#d8cdb0" rough={0.8} cast={false} />
      <B p={[0, 0.0, 41.3]} s={[120, 0.02, 0.14]} c="#d8cdb0" rough={0.8} cast={false} />

      {/* neighbourhood trees for depth */}
      {[
        [-28, 6, 9.5, 4.8, 1],
        [28, -7, 10.5, 5.2, 3],
        [-27, -15, 9.0, 4.5, 5],
        [26, 9, 8.5, 4.2, 2],
        [-33, 19, 10, 5, 4],
        [32, 18, 9.5, 4.6, 6],
      ].map(([x, z, h, c, seed], i) => (
        <Tree key={i} p={[x, -0.12, z]} h={h} canopy={c} seed={seed} />
      ))}
    </group>
  );
}
