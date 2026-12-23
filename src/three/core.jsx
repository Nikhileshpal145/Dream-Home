import React, { createContext, useContext, useMemo } from 'react';
import * as THREE from 'three';
import { RoundedBox } from '@react-three/drei';
import { WALL_PALETTES, FLOORING, WOOD_TONES, FABRICS, kelvinToHex, kelvinToRgb } from '../data/house.js';

export const HouseContext = createContext({
  design: { wall: 'ivory', floor: 'marble', wood: 'walnut', fabric: 'ivory', kelvin: 3000 },
  theme: 'dusk',
});

export function useDecor() {
  const { design, theme } = useHouse();
  return useMemo(() => {
    const palette = WALL_PALETTES.find((p) => p.id === design.wall) || WALL_PALETTES[0];
    const floor = FLOORING.find((f) => f.id === design.floor) || FLOORING[0];
    const wood = WOOD_TONES.find((w) => w.id === design.wood) || WOOD_TONES[0];
    const fabric = FABRICS.find((f) => f.id === design.fabric) || FABRICS[0];
    const lampHex = kelvinToHex(design.kelvin);
    const lampRgb = kelvinToRgb(design.kelvin);
    const glow = theme === 'night' ? 1.0 : theme === 'dusk' ? 0.72 : 0.08;
    const pointPower = theme === 'night' ? 1.0 : theme === 'dusk' ? 0.62 : 0.1;
    return { design, palette, floor, wood, fabric, lampHex, lampRgb, glow, pointPower, theme };
  }, [design, theme]);
}

export function useHouse() {
  return useContext(HouseContext);
}

// ---------------------------------------------------------------------------
// Primitive helpers
// ---------------------------------------------------------------------------
export function B({
  p = [0, 0, 0],
  s = [1, 1, 1],
  r,
  c = '#ffffff',
  map,
  rough = 0.78,
  metal = 0,
  em,
  ei = 0,
  op = 1,
  cast = true,
  recv = true,
  side,
  children,
  ...rest
}) {
  return (
    <mesh position={p} rotation={r} castShadow={cast} receiveShadow={recv} {...rest}>
      <boxGeometry args={s} />
      <meshStandardMaterial
        color={c}
        map={map}
        roughness={rough}
        metalness={metal}
        emissive={em || '#000000'}
        emissiveIntensity={ei}
        transparent={op < 1}
        opacity={op}
        side={side || THREE.FrontSide}
      />
      {children}
    </mesh>
  );
}

export function RB({
  p = [0, 0, 0],
  s = [1, 1, 1],
  radius = 0.12,
  r,
  c = '#ffffff',
  map,
  rough = 0.86,
  metal = 0,
  cast = true,
  recv = true,
  ...rest
}) {
  return (
    <RoundedBox
      args={s}
      radius={Math.min(radius, Math.min(...s) / 2 - 0.002)}
      smoothness={3}
      position={p}
      rotation={r}
      castShadow={cast}
      receiveShadow={recv}
      {...rest}
    >
      <meshStandardMaterial color={c} map={map} roughness={rough} metalness={metal} />
    </RoundedBox>
  );
}

export function Cyl({
  p = [0, 0, 0],
  rt = 0.5,
  rb = 0.5,
  h = 1,
  seg = 24,
  r,
  c = '#ffffff',
  map,
  rough = 0.7,
  metal = 0,
  em,
  ei = 0,
  op = 1,
  cast = true,
  recv = true,
  open = false,
  ...rest
}) {
  return (
    <mesh position={p} rotation={r} castShadow={cast} receiveShadow={recv} {...rest}>
      <cylinderGeometry args={[rt, rb, h, seg, 1, open]} />
      <meshStandardMaterial
        color={c}
        map={map}
        roughness={rough}
        metalness={metal}
        emissive={em || '#000000'}
        emissiveIntensity={ei}
        transparent={op < 1}
        opacity={op}
      />
    </mesh>
  );
}

export function Sph({
  p = [0, 0, 0],
  radius = 0.5,
  seg = 18,
  s,
  r,
  c = '#ffffff',
  rough = 0.7,
  metal = 0,
  em,
  ei = 0,
  op = 1,
  cast = true,
  recv = true,
  ...rest
}) {
  return (
    <mesh position={p} rotation={r} scale={s} castShadow={cast} receiveShadow={recv} {...rest}>
      <sphereGeometry args={[radius, seg, Math.max(8, Math.round(seg * 0.7))]} />
      <meshStandardMaterial
        color={c}
        roughness={rough}
        metalness={metal}
        emissive={em || '#000000'}
        emissiveIntensity={ei}
        transparent={op < 1}
        opacity={op}
      />
    </mesh>
  );
}

export function Torus({
  p = [0, 0, 0],
  r = 1,
  tube = 0.08,
  rs,
  c = '#c9a86a',
  metal = 0.85,
  rough = 0.25,
  cast = true,
  seg = 16,
  radial = 48,
  ...rest
}) {
  return (
    <mesh position={p} rotation={rs} castShadow={cast} {...rest}>
      <torusGeometry args={[r, tube, seg, radial]} />
      <meshStandardMaterial color={c} metalness={metal} roughness={rough} />
    </mesh>
  );
}

// ---------------------------------------------------------------------------
// Walls with true openings (doors / windows)
// ---------------------------------------------------------------------------
const WALL_MAT_PROPS = { rough: 0.92 };

export function WallX({
  x1,
  x2,
  z,
  y0,
  y1,
  t = 0.4,
  c = '#e8dfcf',
  map,
  openings = [],
  cast = true,
  recv = true,
  rough = WALL_MAT_PROPS.rough,
}) {
  const segs = [];
  const sorted = [...openings].sort((a, b) => a.x1 - b.x1);
  let cur = x1;
  for (const o of sorted) {
    const a = Math.max(x1, o.x1);
    const b = Math.min(x2, o.x2);
    if (a > cur + 0.001) {
      const w = a - cur;
      segs.push({ p: [(cur + a) / 2, (y0 + y1) / 2, z], s: [w, y1 - y0, t] });
    }
    if (o.y1 > y0 + 0.01) {
      segs.push({ p: [(a + b) / 2, (y0 + Math.max(y0, o.y1)) / 2, z], s: [b - a, Math.max(0, o.y1 - y0), t] });
    }
    if (o.y2 < y1 - 0.01) {
      segs.push({ p: [(a + b) / 2, (Math.min(y1, o.y2) + y1) / 2, z], s: [b - a, Math.max(0, y1 - o.y2), t] });
    }
    cur = Math.max(cur, b);
  }
  if (cur < x2 - 0.001) {
    segs.push({ p: [(cur + x2) / 2, (y0 + y1) / 2, z], s: [x2 - cur, y1 - y0, t] });
  }
  return (
    <group>
      {segs.map((g, i) => (
        <B key={i} p={g.p} s={g.s} c={c} map={map} rough={rough} cast={cast} recv={recv} />
      ))}
    </group>
  );
}

export function WallZ({
  z1,
  z2,
  x,
  y0,
  y1,
  t = 0.4,
  c = '#e8dfcf',
  map,
  openings = [],
  cast = true,
  recv = true,
  rough = WALL_MAT_PROPS.rough,
}) {
  const segs = [];
  const sorted = [...openings].sort((a, b) => a.z1 - b.z1);
  let cur = z1;
  for (const o of sorted) {
    const a = Math.max(z1, o.z1);
    const b = Math.min(z2, o.z2);
    if (a > cur + 0.001) {
      segs.push({ p: [x, (y0 + y1) / 2, (cur + a) / 2], s: [t, y1 - y0, a - cur] });
    }
    if (o.y1 > y0 + 0.01) {
      segs.push({ p: [x, (y0 + Math.max(y0, o.y1)) / 2, (a + b) / 2], s: [t, Math.max(0, o.y1 - y0), b - a] });
    }
    if (o.y2 < y1 - 0.01) {
      segs.push({ p: [x, (Math.min(y1, o.y2) + y1) / 2, (a + b) / 2], s: [t, Math.max(0, y1 - o.y2), b - a] });
    }
    cur = Math.max(cur, b);
  }
  if (cur < z2 - 0.001) {
    segs.push({ p: [x, (y0 + y1) / 2, (cur + z2) / 2], s: [t, y1 - y0, z2 - cur] });
  }
  return (
    <group>
      {segs.map((g, i) => (
        <B key={i} p={g.p} s={g.s} c={c} map={map} rough={rough} cast={cast} recv={recv} />
      ))}
    </group>
  );
}

// ---------------------------------------------------------------------------
// Glazing
// ---------------------------------------------------------------------------
export const FRAME = '#26231f';

export function GlassMat({ frosted = false, tint, ...rest }) {
  const { theme, lampHex } = useDecor();
  const day = theme === 'day';
  const op = frosted ? (day ? 0.72 : 0.82) : day ? 0.26 : theme === 'dusk' ? 0.4 : 0.52;
  return (
    <meshPhysicalMaterial
      color={tint || (day ? '#b7d7e8' : '#ffd9aa')}
      roughness={frosted ? 0.45 : 0.06}
      metalness={0.08}
      clearcoat={1}
      clearcoatRoughness={0.05}
      transparent
      opacity={op}
      emissive={lampHex}
      emissiveIntensity={day ? 0.02 : theme === 'dusk' ? 0.35 : 0.8}
      side={THREE.DoubleSide}
      depthWrite={false}
      {...rest}
    />
  );
}

export function WindowX({
  x,
  y,
  z,
  w,
  h,
  cols = 2,
  rows = 1,
  heavy = false,
  frosted = false,
  sill = true,
  tint,
}) {
  const f = heavy ? 0.2 : 0.14;
  const fd = 0.62;
  const bars = [];
  for (let i = 1; i < cols; i++) {
    bars.push({ p: [-w / 2 + (i * w) / cols, 0, 0], s: [f * 0.7, h, fd] });
  }
  for (let i = 1; i < rows; i++) {
    bars.push({ p: [0, -h / 2 + (i * h) / rows, 0], s: [w, f * 0.7, fd] });
  }
  return (
    <group position={[x, y, z]}>
      <B p={[0, h / 2 - f / 2, 0]} s={[w, f, fd]} c={FRAME} metal={0.55} rough={0.4} cast={false} />
      <B p={[0, -h / 2 + f / 2, 0]} s={[w, f, fd]} c={FRAME} metal={0.55} rough={0.4} cast={false} />
      <B p={[-w / 2 + f / 2, 0, 0]} s={[f, h, fd]} c={FRAME} metal={0.55} rough={0.4} cast={false} />
      <B p={[w / 2 - f / 2, 0, 0]} s={[f, h, fd]} c={FRAME} metal={0.55} rough={0.4} cast={false} />
      {bars.map((b, i) => (
        <B key={i} p={b.p} s={b.s} c={FRAME} metal={0.55} rough={0.4} cast={false} />
      ))}
      <mesh position={[0, 0, 0]} renderOrder={2}>
        <boxGeometry args={[w - 0.08, h - 0.08, 0.04]} />
        <GlassMat frosted={frosted} tint={tint} />
      </mesh>
      {sill && (
        <B p={[0, -h / 2 - 0.08, 0.1]} s={[w + 0.35, 0.16, fd + 0.24]} c="#cabca8" rough={0.6} cast={false} />
      )}
    </group>
  );
}

export function WindowZ({
  x,
  y,
  z,
  w,
  h,
  cols = 2,
  rows = 1,
  heavy = false,
  frosted = false,
  sill = true,
  tint,
}) {
  const f = heavy ? 0.2 : 0.14;
  const fd = 0.62;
  const bars = [];
  for (let i = 1; i < cols; i++) {
    bars.push({ p: [0, 0, -w / 2 + (i * w) / cols], s: [fd, h, f * 0.7] });
  }
  for (let i = 1; i < rows; i++) {
    bars.push({ p: [0, -h / 2 + (i * h) / rows, 0], s: [fd, f * 0.7, w] });
  }
  return (
    <group position={[x, y, z]}>
      <B p={[0, h / 2 - f / 2, 0]} s={[fd, f, w]} c={FRAME} metal={0.55} rough={0.4} cast={false} />
      <B p={[0, -h / 2 + f / 2, 0]} s={[fd, f, w]} c={FRAME} metal={0.55} rough={0.4} cast={false} />
      <B p={[0, 0, -w / 2 + f / 2]} s={[fd, h, f]} c={FRAME} metal={0.55} rough={0.4} cast={false} />
      <B p={[0, 0, w / 2 - f / 2]} s={[fd, h, f]} c={FRAME} metal={0.55} rough={0.4} cast={false} />
      {bars.map((b, i) => (
        <B key={i} p={b.p} s={b.s} c={FRAME} metal={0.55} rough={0.4} cast={false} />
      ))}
      <mesh position={[0, 0, 0]} renderOrder={2}>
        <boxGeometry args={[0.04, h - 0.08, w - 0.08]} />
        <GlassMat frosted={frosted} tint={tint} />
      </mesh>
      {sill && <B p={[0, -h / 2 - 0.08, 0]} s={[fd + 0.24, 0.16, w + 0.35]} c="#cabca8" rough={0.6} cast={false} />}
    </group>
  );
}

// ---------------------------------------------------------------------------
// Lights / glow helpers
// ---------------------------------------------------------------------------
export function Glow({ p, s, c, ei = 1.5, r }) {
  const d = useDecor();
  return <B p={p} s={s} r={r} c={c || d.lampHex} em={c || d.lampHex} ei={ei} rough={0.4} cast={false} recv={false} />;
}

export function RoomLight({ p, intensity = 1, distance = 22, color }) {
  const d = useDecor();
  if (d.pointPower < 0.05) return null;
  return (
    <pointLight
      position={p}
      color={color || d.lampHex}
      intensity={intensity * d.pointPower * 26}
      distance={distance}
      decay={1.45}
    />
  );
}

export function Cove({ x1, x2, z1, z2, y, gap = 0.25, w = 0.12, intensity = 2.2, color }) {
  const d = useDecor();
  const cx = (x1 + x2) / 2;
  const cz = (z1 + z2) / 2;
  const ww = x2 - x1 - gap * 2;
  const dd = z2 - z1 - gap * 2;
  const c = color || d.lampHex;
  return (
    <group>
      <Glow p={[cx, y, z1 + gap]} s={[ww, 0.06, w]} c={c} ei={intensity} />
      <Glow p={[cx, y, z2 - gap]} s={[ww, 0.06, w]} c={c} ei={intensity} />
      <Glow p={[x1 + gap, y, cz]} s={[w, 0.06, dd]} c={c} ei={intensity} />
      <Glow p={[x2 - gap, y, cz]} s={[w, 0.06, dd]} c={c} ei={intensity} />
    </group>
  );
}

export function Sconce({ p, r, color, vertical = true, scale = 1, back = '#24211e' }) {
  const d = useDecor();
  const c = color || d.lampHex;
  return (
    <group position={p} rotation={r}>
      <B s={[0.32 * scale, vertical ? 0.56 * scale : 0.32 * scale, 0.08 * scale]} c={back} metal={0.6} rough={0.35} cast={false} />
      <Glow p={[0, 0, 0.07 * scale]} s={[vertical ? 0.11 * scale : 0.3 * scale, vertical ? 0.42 * scale : 0.1 * scale, 0.08 * scale]} c={c} ei={2.4} />
    </group>
  );
}

// ---------------------------------------------------------------------------
// Plants (procedural, varied)
// ---------------------------------------------------------------------------
const GREENS = ['#3f6b43', '#4e7d4b', '#5f8f54', '#35603c', '#6e9b5d', '#47734b'];

function Leaf({ p, r, len = 1, wid = 0.36, c = '#4e7d4b' }) {
  return (
    <mesh position={p} rotation={r} scale={[wid, 0.035, len]} castShadow>
      <sphereGeometry args={[1, 10, 6]} />
      <meshStandardMaterial color={c} roughness={0.62} metalness={0.02} />
    </mesh>
  );
}

export function Plant({ p = [0, 0, 0], variant = 'tall', scale = 1, pot = '#d8cbb8', potR = 0.5, accent = false, rotation = 0 }) {
  const y0 = 0;
  const potH = potR * 1.65;
  const topY = potH;
  const leaves = [];
  let n = 0;

  if (variant === 'snake') {
    for (let i = 0; i < 9; i++) {
      const a = (i / 9) * Math.PI * 2;
      const rad = 0.12 + (i % 3) * 0.1;
      const hgt = 1.4 + (i % 4) * 0.32;
      leaves.push({
        p: [Math.cos(a) * rad, topY + hgt / 2, Math.sin(a) * rad],
        r: [Math.sin(a) * 0.15, a, Math.cos(a) * 0.15],
        s: [0.13, hgt, 0.045],
        c: GREENS[i % GREENS.length],
      });
    }
  } else if (variant === 'palm' || variant === 'areca') {
    const stems = variant === 'areca' ? 6 : 5;
    for (let s = 0; s < stems; s++) {
      const a = (s / stems) * Math.PI * 2 + 0.4;
      const lean = 0.35 + (s % 3) * 0.16;
      const sh = variant === 'areca' ? 2.5 + (s % 2) * 0.5 : 3.2 + (s % 3) * 0.45;
      const bx = Math.cos(a) * lean * 0.4;
      const bz = Math.sin(a) * lean * 0.4;
      const tx = Math.cos(a) * (lean + 0.55);
      const tz = Math.sin(a) * (lean + 0.55);
      // curved stem approximated with 2 cylinders
      for (let seg = 0; seg < 2; seg++) {
        const f = 0.25 + seg * 0.5;
        leaves.push({
          stem: true,
          p: [bx + (tx - bx) * f, topY + sh * f, bz + (tz - bz) * f],
          r: [Math.sin(a) * 0.25, 0, -Math.cos(a) * 0.25],
          s: [0.045, sh * 0.56, 0.045],
          c: '#4f6f3f',
        });
      }
      // fronds at top
      const fronds = 7;
      for (let l = 0; l < fronds; l++) {
        const la = a + (l / fronds) * Math.PI * 2;
        const droop = 0.35 + (l % 2) * 0.25;
        leaves.push({
          leaf: true,
          p: [tx + Math.cos(la) * 0.55, topY + sh - 0.15 - droop * 0.35, tz + Math.sin(la) * 0.55],
          r: [0, -la, Math.PI / 2 - droop - 0.25],
          len: 1.15 + (l % 3) * 0.15,
          wid: 0.2,
          c: GREENS[(l + s) % GREENS.length],
        });
      }
    }
  } else if (variant === 'bonsai') {
    // small tabletop tree
    leaves.push({ stem: true, p: [0.12, topY + 0.6, 0], r: [0, 0, -0.28], s: [0.08, 1.3, 0.08], c: '#59402e' });
    for (let i = 0; i < 3; i++) {
      leaves.push({ blob: true, p: [0.05 + (i - 1) * 0.46, topY + 1.15 + i * 0.22, (i % 2) * 0.18], s: [0.55 - i * 0.07, 0.28, 0.45 - i * 0.05], c: GREENS[i + 1] });
    }
  } else {
    // tall fiddle-leaf / ficus
    const trunkH = variant === 'small' ? 1.15 : 3.3 + (variant === 'fiddle' ? 0.5 : 0);
    leaves.push({ stem: true, p: [0.04, topY + trunkH / 2, 0], r: [0.03, 0, -0.06], s: [0.11, trunkH, 0.11], c: '#5f4733' });
    const count = variant === 'small' ? 10 : 22;
    for (let i = 0; i < count; i++) {
      n++;
      const t = i / count;
      const ang = i * 2.399 + (i % 3) * 0.4;
      const rad = (variant === 'small' ? 0.26 : 0.42) + (1 - t) * 0.5 + (i % 3) * 0.1;
      const yy = topY + 0.7 + t * (trunkH - 0.45);
      const len = (variant === 'small' ? 0.42 : 0.72) + (i % 3) * 0.09;
      // branch
      if (variant !== 'small') {
        leaves.push({
          stem: true,
          p: [Math.cos(ang) * rad * 0.45, yy - 0.05, Math.sin(ang) * rad * 0.45],
          r: [0, -ang, Math.PI / 2 - 0.25],
          s: [0.035, rad, 0.035],
          c: '#5c4530',
        });
      }
      leaves.push({
        leaf: true,
        p: [Math.cos(ang) * rad, yy + 0.1 * Math.sin(i * 2.1), Math.sin(ang) * rad],
        r: [0.25 + Math.sin(i) * 0.35, -ang, 0.55 + (i % 4) * 0.2],
        len,
        wid: len * 0.58,
        c: GREENS[i % GREENS.length],
      });
      if (variant === 'small' && i === count - 1) {
        leaves.push({ leaf: true, p: [0, topY + trunkH + 0.15, 0], r: [0.1, 0, 0], len: 0.5, wid: 0.34, c: GREENS[4] });
      }
    }
  }

  return (
    <group position={p} rotation={[0, rotation, 0]} scale={scale}>
      {variant !== 'tree' && (
        <>
          <Cyl p={[0, potH / 2, 0]} rt={potR} rb={potR * 0.74} h={potH} seg={22} c={pot} rough={0.72} />
          <Cyl p={[0, potH - 0.06, 0]} rt={potR * 1.04} rb={potR * 1.04} h={0.14} seg={22} c={pot} rough={0.68} />
          <Cyl p={[0, potH - 0.01, 0]} rt={potR * 0.9} rb={potR * 0.9} h={0.05} seg={22} c="#3a2a1d" rough={1} />
          {accent && <Torus p={[0, potH * 0.5, 0]} r={potR * 0.985} tube={0.035} rs={[Math.PI / 2, 0, 0]} c="#c9a86a" cast={false} />}
        </>
      )}
      {leaves.map((l, i) => {
        if (l.stem) return <B key={i} p={l.p} s={l.s} r={l.r} c={l.c} rough={0.9} cast={false} />;
        if (l.blob) return <Sph key={i} p={l.p} s={l.s} radius={1} c={l.c} rough={0.75} seg={12} />;
        return <Leaf key={i} p={l.p} r={l.r} len={l.len} wid={l.wid} c={l.c} />;
      })}
    </group>
  );
}

// Full-size garden tree used for the Aangan planter and landscaping.
export function Tree({ p = [0, 0, 0], h = 9, canopy = 3.2, seed = 1, pot = null, scale = 1, leafColor }) {
  const blobs = useMemo(() => {
    const arr = [];
    const N = 9;
    for (let i = 0; i < N; i++) {
      const a = (i / N) * Math.PI * 2 + seed;
      const rr = i === 0 ? 0 : canopy * (0.45 + ((i * 37 + seed * 13) % 10) / 22);
      const yy = h + (i === 0 ? 0.6 : ((i * 17 + seed * 7) % 9) / 9 - 0.5) * 2.4;
      arr.push({
        p: [Math.cos(a) * rr, yy, Math.sin(a) * rr],
        s: canopy * (0.55 + ((i * 29 + seed) % 7) / 22),
        c: leafColor || GREENS[(i + seed) % GREENS.length],
      });
    }
    return arr;
  }, [h, canopy, seed, leafColor]);
  return (
    <group position={p} scale={scale}>
      {pot ? (
        <>
          <Cyl p={[0, 0.55, 0]} rt={2.05} rb={1.82} h={1.1} seg={40} c="#d8ccb8" rough={0.72} />
          <Cyl p={[0, 1.13, 0]} rt={2.14} rb={2.14} h={0.16} seg={40} c="#e6dcc9" rough={0.68} />
          <Cyl p={[0, 1.2, 0]} rt={1.95} rb={1.95} h={0.08} seg={40} c="#3a2b1d" rough={1} />
        </>
      ) : null}
      <Cyl p={[0.1, (pot ? 1.2 : 0) + (h - (pot ? 1.2 : 0)) / 2, 0.05]} rt={0.2} rb={0.34} h={h - (pot ? 1.2 : 0)} seg={12} c="#69503a" rough={0.95} />
      <Cyl p={[0.85, h * 0.62, 0.25]} rt={0.09} rb={0.17} h={h * 0.45} seg={10} r={[0.15, 0, -0.72]} c="#69503a" rough={0.95} />
      <Cyl p={[-0.7, h * 0.68, -0.2]} rt={0.08} rb={0.15} h={h * 0.4} seg={10} r={[-0.15, 0, 0.65]} c="#69503a" rough={0.95} />
      {blobs.map((b, i) => (
        <Sph key={i} p={b.p} radius={1} s={[b.s * 1.06, b.s * 0.86, b.s]} c={b.c} rough={0.82} seg={11} cast />
      ))}
    </group>
  );
}

export function Shrub({ p = [0, 0, 0], r = 0.7, c = '#4e7448', seed = 0 }) {
  const blobs = [
    [0, 0.62, 0, 1.0],
    [0.42, 0.48, 0.12, 0.72],
    [-0.38, 0.46, -0.12, 0.68],
    [0.05, 0.5, -0.36, 0.62],
    [0.04, 0.86, 0.1, 0.66],
  ];
  return (
    <group position={p}>
      {blobs.map((b, i) => (
        <Sph
          key={i}
          p={[b[0] * r, b[1] * r, b[2] * r]}
          s={[r * b[3], r * b[3] * 0.82, r * b[3]]}
          radius={1}
          c={i % 2 ? c : seed % 2 ? '#5e8454' : '#44693f'}
          rough={0.88}
          seg={9}
          cast
        />
      ))}
    </group>
  );
}

export function PlanterBox({ p, s = [3, 1.3, 1], c = '#d5c8b4', top = true, children }) {
  return (
    <group position={p}>
      <B p={[0, s[1] / 2, 0]} s={s} c={c} rough={0.82} />
      <B p={[0, s[1] + 0.03, 0]} s={[s[0] - 0.14, 0.06, s[2] - 0.14]} c="#3e3024" rough={1} cast={false} />
      <B p={[0, 0.1, 0]} s={[s[0] + 0.08, 0.2, s[2] + 0.08]} c="#b8ab97" rough={0.8} />
      {children}
    </group>
  );
}
