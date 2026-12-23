import React, { useMemo } from 'react';
import { B, RB, Cyl, Sph, Torus, WallX, WallZ, WindowX, WindowZ, GlassMat, useDecor } from './core.jsx';
import { useWood } from './Furniture.jsx';
import { getPlasterTexture, getStoneTexture } from './textures.js';
import { FloorPatch } from './helpers.jsx';
import { DIM } from '../data/house.js';

export const G = DIM.groundY; // 0.5
export const GC = DIM.groundTop; // 10.6
export const F = DIM.firstY; // 11.25
export const FC = DIM.firstTop; // 21.2
export const ROOF = DIM.roofY; // 21.85
export const PARA = DIM.parapet; // 24.55
export const BRASS = '#c7a467';
const STONE_MAP_C = '#ffffff';

// ---------------------------------------------------------------------------
// Exterior wall = outer stone/plaster leaf + inner painted lining, same openings
// ---------------------------------------------------------------------------
function ExtWallX({ z, x1, x2, y0, y1, openings = [], outward = 1, extMap, intColor }) {
  const zo = z + outward * 0.17;
  const zi = z - outward * 0.09;
  return (
    <group>
      <WallX x1={x1} x2={x2} z={zo} y0={y0} y1={y1} t={0.34} c="#ffffff" map={extMap} openings={openings} rough={0.88} />
      <WallX x1={x1} x2={x2} z={zi} y0={y0} y1={y1} t={0.18} c={intColor} openings={openings} rough={0.94} />
    </group>
  );
}

function ExtWallZ({ x, z1, z2, y0, y1, openings = [], outward = 1, extMap, intColor }) {
  const xo = x + outward * 0.17;
  const xi = x - outward * 0.09;
  return (
    <group>
      <WallZ z1={z1} z2={z2} x={xo} y0={y0} y1={y1} t={0.34} c="#ffffff" map={extMap} openings={openings} rough={0.88} />
      <WallZ z1={z1} z2={z2} x={xi} y0={y0} y1={y1} t={0.18} c={intColor} openings={openings} rough={0.94} />
    </group>
  );
}

// ---------------------------------------------------------------------------
// Slabs
// ---------------------------------------------------------------------------
function Slab({ x1, z1, x2, z2, y0, y1, map, c = '#ffffff', rough = 0.9 }) {
  return <B p={[(x1 + x2) / 2, (y0 + y1) / 2, (z1 + z2) / 2]} s={[x2 - x1, y1 - y0, z2 - z1]} c={c} map={map} rough={rough} />;
}

// Frame that trims a floor opening through a slab
function WellTrim({ x1, z1, x2, z2, y0, y1, wood }) {
  const t = 0.12;
  const cx = (x1 + x2) / 2;
  const cz = (z1 + z2) / 2;
  const w = x2 - x1;
  const d = z2 - z1;
  const cy = (y0 + y1) / 2;
  const h = y1 - y0 + 0.04;
  return (
    <group>
      <B p={[cx, cy, z1 + t / 2]} s={[w, h, t]} c="#ffffff" map={wood.map} rough={0.5} />
      <B p={[cx, cy, z2 - t / 2]} s={[w, h, t]} c="#ffffff" map={wood.map} rough={0.5} />
      <B p={[x1 + t / 2, cy, cz]} s={[t, h, d - t * 2]} c="#ffffff" map={wood.map} rough={0.5} />
      <B p={[x2 - t / 2, cy, cz]} s={[t, h, d - t * 2]} c="#ffffff" map={wood.map} rough={0.5} />
    </group>
  );
}

// ---------------------------------------------------------------------------
// Sliding glass door (front elevation) / French door
// ---------------------------------------------------------------------------
function SliderX({ x, z, y0, w, h, panels = 3, frameC = '#26231f' }) {
  const pw = w / panels;
  const fr = 0.16;
  return (
    <group position={[x, y0 + h / 2, z]}>
      <B p={[0, h / 2 - 0.06, 0]} s={[w + 0.1, 0.16, 0.34]} c={frameC} metal={0.5} rough={0.4} />
      <B p={[0, -h / 2 + 0.06, 0]} s={[w + 0.1, 0.14, 0.34]} c={frameC} metal={0.5} rough={0.4} />
      <B p={[-w / 2 + 0.06, 0, 0]} s={[0.14, h, 0.34]} c={frameC} metal={0.5} rough={0.4} />
      <B p={[w / 2 - 0.06, 0, 0]} s={[0.14, h, 0.34]} c={frameC} metal={0.5} rough={0.4} />
      {Array.from({ length: panels }).map((_, i) => {
        const cx = -w / 2 + pw * (i + 0.5);
        const off = (i % 2 ? 0.07 : -0.07);
        return (
          <group key={i} position={[0, 0, off]}>
            <B p={[cx, h / 2 - 0.2, 0]} s={[pw - 0.06, fr, 0.1]} c={frameC} metal={0.55} rough={0.4} />
            <B p={[cx, -h / 2 + 0.2, 0]} s={[pw - 0.06, fr, 0.1]} c={frameC} metal={0.55} rough={0.4} />
            <B p={[cx - pw / 2 + 0.1, 0, 0]} s={[fr, h - 0.1, 0.1]} c={frameC} metal={0.55} rough={0.4} />
            <B p={[cx + pw / 2 - 0.1, 0, 0]} s={[fr, h - 0.1, 0.1]} c={frameC} metal={0.55} rough={0.4} />
            <mesh position={[cx, 0, 0]} renderOrder={2}>
              <boxGeometry args={[pw - 0.26, h - 0.34, 0.04]} />
              <GlassMat tint="#bcd8e6" />
            </mesh>
            <Cyl p={[cx + (i % 2 ? -1 : 1) * (pw / 2 - 0.28), 0.15, 0.12]} rt={0.045} rb={0.045} h={1.7} seg={10} c={BRASS} metal={0.9} rough={0.24} />
          </group>
        );
      })}
    </group>
  );
}

function FrenchDoor({ x, z, y0, w, h, frameC = '#26231f', wood }) {
  const leafW = w / 2;
  return (
    <group position={[x, y0, z]}>
      <B p={[0, h, 0]} s={[w + 0.3, 2.2, 0.36]} c="#ffffff" map={wood.map} rough={0.5} />
      <B p={[-w / 2 - 0.08, (h - 2.1) / 2, 0]} s={[0.18, h - 2.1, 0.36]} c="#ffffff" map={wood.map} rough={0.5} />
      <B p={[w / 2 + 0.08, (h - 2.1) / 2, 0]} s={[0.18, h - 2.1, 0.36]} c="#ffffff" map={wood.map} rough={0.5} />
      {[0, 1].map((i) => {
        const cx = -w / 2 + leafW * (i + 0.5);
        const ly0 = 0.12;
        const lh = h - 2.3;
        return (
          <group key={i} position={[cx, 0, 0]}>
            <B p={[0, ly0 + lh + 0.1, 0]} s={[leafW - 0.04, 0.2, 0.16]} c="#ffffff" map={wood.map} rough={0.48} />
            <B p={[0, ly0 + 1.1, 0]} s={[leafW - 0.04, 2.2, 0.16]} c="#ffffff" map={wood.map} rough={0.48} />
            <B p={[0, ly0 + lh - 0.16, 0]} s={[leafW - 0.04, 0.3, 0.16]} c="#ffffff" map={wood.map} rough={0.48} />
            <B p={[-leafW / 2 + 0.1, ly0 + lh / 2, 0]} s={[0.2, lh, 0.16]} c="#ffffff" map={wood.map} rough={0.48} />
            <B p={[leafW / 2 - 0.1, ly0 + lh / 2, 0]} s={[0.2, lh, 0.16]} c="#ffffff" map={wood.map} rough={0.48} />
            {Array.from({ length: 5 }).map((_, k) => (
              <B key={k} p={[0, ly0 + 2.32 + k * 0.66, 0]} s={[leafW - 0.36, 0.05, 0.1]} c={frameC} metal={0.5} rough={0.4} />
            ))}
            <mesh position={[0, ly0 + 1.1 + (lh - 1.1) / 2 + 0.05, 0]} renderOrder={2}>
              <boxGeometry args={[leafW - 0.38, lh - 1.25, 0.04]} />
              <GlassMat tint="#bcd8e6" />
            </mesh>
            <Cyl p={[i ? -leafW / 2 + 0.26 : leafW / 2 - 0.26, 3.1, 0.16]} rt={0.05} rb={0.05} h={1.5} seg={10} c={BRASS} metal={0.9} rough={0.24} />
          </group>
        );
      })}
    </group>
  );
}

// ---------------------------------------------------------------------------
// Main entrance door
// ---------------------------------------------------------------------------
function MainDoor({ z, wood }) {
  const cx = 3.0;
  const w = 3.6;
  const y0 = G;
  return (
    <group position={[cx, y0, z]}>
      {/* stone frame */}
      <B p={[-w / 2 - 0.14, 4.55, 0]} s={[0.28, 9.1, 0.72]} c="#ffffff" map={getStoneTexture()} rough={0.66} />
      <B p={[w / 2 + 0.14, 4.55, 0]} s={[0.28, 9.1, 0.72]} c="#ffffff" map={getStoneTexture()} rough={0.66} />
      <B p={[0, 8.97, 0]} s={[w + 0.56, 0.28, 0.72]} c="#ffffff" map={getStoneTexture()} rough={0.66} />
      {/* two solid walnut leaves */}
      {[0, 1].map((i) => {
        const sx = i ? 1 : -1;
        const lx = sx * (w / 4 - 0.01);
        const lw = w / 2 - 0.02;
        return (
          <group key={i} position={[lx, 0, 0.02]}>
            <B p={[0, 3.8, 0]} s={[lw, 7.6, 0.2]} c="#ffffff" map={wood.map} rough={0.46} />
            {[-1, 0, 1].map((k) => (
              <RB key={k} p={[k * (lw / 3.2), 2.4 + (k === 0 ? 0.4 : 0), 0.13]} s={[lw / 3.6, 6.5, 0.08]} radius={0.04} c="#ffffff" map={wood.map} rough={0.44} />
            ))}
            {Array.from({ length: 9 }).map((_, k) => (
              <B key={k} p={[0, 0.55 + k * 0.85, 0.19]} s={[lw - 0.25, 0.05, 0.04]} c="#2a211a" rough={0.55} />
            ))}
            <B p={[0, 0.28, 0.14]} s={[lw, 0.5, 0.06]} c={BRASS} metal={0.9} rough={0.24} />
            <Cyl p={[sx * (lw / 2 - 0.3), 3.6, 0.24]} rt={0.065} rb={0.065} h={2.3} seg={12} c={BRASS} metal={0.92} rough={0.22} />
            <Sph p={[sx * (lw / 2 - 0.3), 2.45, 0.24]} radius={0.11} c={BRASS} metal={0.92} rough={0.22} />
            <Sph p={[sx * (lw / 2 - 0.3), 4.75, 0.24]} radius={0.11} c={BRASS} metal={0.92} rough={0.22} />
          </group>
        );
      })}
      {/* transom bar + glass */}
      <B p={[0, 7.72, 0.02]} s={[w, 0.2, 0.34]} c="#26231f" metal={0.5} rough={0.4} />
      <mesh position={[0, 8.36, 0.02]} renderOrder={2}>
        <boxGeometry args={[w - 0.2, 1.05, 0.05]} />
        <GlassMat tint="#ffd9aa" />
      </mesh>
      <B p={[0, 8.25, 0.04]} s={[0.07, 1.05, 0.12]} c="#26231f" metal={0.5} rough={0.4} />
      <B p={[0, 2.0, 0.02]} s={[w, 0.16, 0.34]} c="#26231f" metal={0.5} rough={0.4} />
    </group>
  );
}

// ---------------------------------------------------------------------------
// Facade trims: charcoal stone surrounds around selected windows
// ---------------------------------------------------------------------------
function StoneSurroundX({ x, y, z, w, h, outward = 1, t = 0.14, depth = 0.1 }) {
  const zo = z + outward * depth;
  const m = useMemo(() => getStoneTexture(), []);
  return (
    <group>
      <B p={[x, y + h / 2 + t / 2, zo]} s={[w + t * 2 + 0.3, t, 0.22]} c="#ffffff" map={m} rough={0.66} />
      <B p={[x - w / 2 - t / 2, y, zo]} s={[t, h, 0.22]} c="#ffffff" map={m} rough={0.66} />
      <B p={[x + w / 2 + t / 2, y, zo]} s={[t, h, 0.22]} c="#ffffff" map={m} rough={0.66} />
    </group>
  );
}

function StoneSurroundZ({ x, y, z, w, h, outward = 1, t = 0.14, depth = 0.1 }) {
  const xo = x + outward * depth;
  const m = useMemo(() => getStoneTexture(), []);
  return (
    <group>
      <B p={[xo, y + h / 2 + t / 2, z]} s={[0.22, t, w + t * 2 + 0.3]} c="#ffffff" map={m} rough={0.66} />
      <B p={[xo, y, z - w / 2 - t / 2]} s={[0.22, h, t]} c="#ffffff" map={m} rough={0.66} />
      <B p={[xo, y, z + w / 2 + t / 2]} s={[0.22, h, t]} c="#ffffff" map={m} rough={0.66} />
    </group>
  );
}

// ---------------------------------------------------------------------------
// STRUCTURE
// ---------------------------------------------------------------------------
export function Structure({ mode = 'all' }) {
  const { design, palette } = useDecor();
  const showGround = mode !== 'first';
  const showFirst = mode !== 'ground';
  const showRoof = mode === 'all' || mode === 'exploded';
  const lift = mode === 'exploded' ? 11.5 : 0;
  const floorKind = design.floor.id;
  const floorTile = design.floor.tile;
  const { wood } = useWood();
  const intColor = palette.hex;
  const extMap = useMemo(() => getPlasterTexture('#eadfcd'), []);
  const roofMap = useMemo(() => getPlasterTexture('#e3d7c3'), []);
  const plaster = useMemo(() => getPlasterTexture('#efe8db'), []);
  const roofFinish = useMemo(() => getPlasterTexture('#d7cab4'), []);

  // ---------------- Ground floor exterior openings ----------------
  const gBack = [
    { x1: -2.2, x2: 2.2, y1: 3.4, y2: 8.4 },
    { x1: 10.6, x2: 14.6, y1: 4.8, y2: 9.2 },
  ];
  const gLeft = [
    { z1: -17.4, z2: -11.9, y1: 2.5, y2: 9.0 },
    { z1: -3.6, z2: -1.6, y1: 5.8, y2: 8.2 },
    { z1: 7.2, z2: 11.6, y1: 4.0, y2: 7.9 },
  ];
  const gRight = [{ z1: -18.2, z2: -14.0, y1: 4.9, y2: 9.0 }];
  const gFront = [
    { x1: -16.8, x2: -12.3, y1: 4.0, y2: 8.1 },
    { x1: -7.6, x2: -5.6, y1: 4.2, y2: 8.2 },
    { x1: -3.2, x2: -1.2, y1: 2.3, y2: 8.1 },
    { x1: 1.2, x2: 4.8, y1: 0.5, y2: 9.1 },
    { x1: 6.8, x2: 8.9, y1: 2.3, y2: 8.1 },
  ];

  // ---------------- First floor exterior openings ----------------
  const fBack = [
    { x1: -18.15, x2: -17.15, y1: 14.6, y2: 19.0 },
    { x1: -8.05, x2: -7.05, y1: 14.6, y2: 19.0 },
    { x1: -5.9, x2: -4.6, y1: 14.2, y2: 19.0 },
    { x1: 3.4, x2: 4.7, y1: 14.2, y2: 19.0 },
    { x1: 11.0, x2: 15.0, y1: 15.2, y2: 19.2 },
  ];
  const fLeft = [
    { z1: -17.8, z2: -13.2, y1: 14.0, y2: 18.8 },
    { z1: -6.0, z2: -1.8, y1: 14.2, y2: 18.8 },
    { z1: 7.4, z2: 11.6, y1: 14.2, y2: 18.8 },
  ];
  const fRight = [
    { z1: -18.0, z2: -14.0, y1: 15.0, y2: 19.0 },
    { z1: 8.4, z2: 12.2, y1: 14.2, y2: 18.8 },
  ];
  const fFront = [
    { x1: -14.9, x2: -9.9, y1: 11.25, y2: 19.1 },
    { x1: -5.6, x2: -3.5, y1: 14.2, y2: 18.8 },
    { x1: -1.75, x2: 1.75, y1: 11.25, y2: 19.0 },
    { x1: 3.5, x2: 5.6, y1: 14.2, y2: 18.8 },
    { x1: 9.9, x2: 14.9, y1: 11.25, y2: 19.1 },
  ];

  return (
    <group>
      {/* =================== PLINTH & GROUND SLAB =================== */}
      <B p={[0, 0.24, -3.0]} s={[38.7, 0.48, 40.0]} c="#b7ab98" map={roofFinish} rough={0.8} />
      <B p={[0, 0.46, -3.0]} s={[38.2, 0.08, 39.5]} c="#8f8577" rough={0.7} />

      {showGround && (
        <>
      {/* =================== GROUND FLOOR WALLS =================== */}
      <ExtWallX z={-22.15} x1={-19} x2={19} y0={G} y1={GC} openings={gBack} outward={-1} extMap={extMap} intColor={intColor} />
      <ExtWallZ x={-18.75} z1={-22.4} z2={16.4} y0={G} y1={GC} openings={gLeft} outward={-1} extMap={extMap} intColor={intColor} />
      <ExtWallZ x={18.75} z1={-22.4} z2={-8.6} y0={G} y1={GC} openings={gRight} outward={1} extMap={extMap} intColor={intColor} />
      <ExtWallX z={16.15} x1={-19} x2={10.8} y0={G} y1={GC} openings={gFront} outward={1} extMap={extMap} intColor={intColor} />
      {/* Aangan east wall with a large opening behind the jaali screens */}
      <ExtWallZ
        x={10.75}
        z1={1.9}
        z2={16.15}
        y0={G}
        y1={GC}
        outward={1}
        extMap={extMap}
        intColor={intColor}
        openings={[{ z1: 3.55, z2: 14.15, y1: 1.35, y2: 9.75 }]}
      />
      {/* Stairwell south wall facing the sit-out */}
      <ExtWallX z={-8.74} x1={9.34} x2={19.0} y0={G} y1={GC} outward={1} extMap={extMap} intColor={intColor} />

      {/* ------- Ground interior partitions ------- */}
      <WallZ z1={-21.9} z2={-12.6} x={-4.5} y0={G} y1={GC} t={0.32} c={intColor} openings={[{ z1: -18.6, z2: -15.8, y1: G, y2: 9.5 }]} />
      <WallZ z1={-9.1} z2={-5.72} x={-4.5} y0={G} y1={GC} t={0.32} c={intColor} />
      {/* cased portal between LR1 and LR2 */}
      <B p={[-4.0, 5.25, -12.8]} s={[1.32, 9.5, 0.36]} c={intColor} rough={0.94} />
      <B p={[-4.0, 5.25, -8.9]} s={[1.32, 9.5, 0.36]} c={intColor} rough={0.94} />
      <B p={[-4.0, 9.96, -10.85]} s={[1.32, 1.28, 4.26]} c={intColor} rough={0.94} />
      <B p={[-3.31, 9.58, -10.85]} s={[0.12, 0.22, 4.2]} c="#ffffff" map={wood.map} rough={0.5} />
      <B p={[-4.69, 9.58, -10.85]} s={[0.12, 0.22, 4.2]} c="#ffffff" map={wood.map} rough={0.5} />
      <B p={[-3.32, 5.1, -12.72]} s={[0.1, 9.0, 0.2]} c="#ffffff" map={wood.map} rough={0.5} />
      <B p={[-3.32, 5.1, -8.98]} s={[0.1, 9.0, 0.2]} c="#ffffff" map={wood.map} rough={0.5} />
      <B p={[-4.68, 5.1, -12.72]} s={[0.1, 9.0, 0.2]} c="#ffffff" map={wood.map} rough={0.5} />
      <B p={[-4.68, 5.1, -8.98]} s={[0.1, 9.0, 0.2]} c="#ffffff" map={wood.map} rough={0.5} />

      <WallZ
        z1={-13.1}
        z2={1.9}
        x={-3.5}
        y0={G}
        y1={GC}
        t={0.32}
        c={intColor}
        openings={[
          { z1: -12.6, z2: -9.1, y1: G, y2: 9.8 },
          { z1: -3.9, z2: -1.3, y1: G, y2: 9.4 },
        ]}
      />
      <WallX x1={-18.5} x2={-3.34} z={-5.56} y0={G} y1={GC} t={0.32} c={intColor} />
      <WallZ z1={-5.4} z2={1.6} x={-12.5} y0={G} y1={GC} t={0.32} c={intColor} />
      <WallX
        x1={-18.5}
        x2={-6.34}
        z={1.6}
        y0={G}
        y1={GC}
        t={0.32}
        c={intColor}
        openings={[
          { x1: -16.5, x2: -13.9, y1: G, y2: 8.6 },
          { x1: -11.2, x2: -8.6, y1: G, y2: 8.6 },
        ]}
      />
      <WallZ z1={-5.4} z2={1.6} x={-6.5} y0={G} y1={GC} t={0.32} c={intColor} />
      {/* Aangan north wall with 4 ft opening to LR2 */}
      <WallX x1={-4.5} x2={10.5} z={1.9} y0={G} y1={GC} t={0.32} c={intColor} openings={[{ x1: 1.5, x2: 5.5, y1: G, y2: 9.7 }]} />
      {/* Aangan west wall with opening to the passage */}
      <WallZ z1={1.9} z2={15.9} x={-4.5} y0={G} y1={GC} t={0.32} c={intColor} openings={[{ z1: 8.0, z2: 12.2, y1: G, y2: 9.7 }]} />
      {/* LR2 north wall with wide opening from the stair lobby */}
      <WallX x1={-3.34} x2={9.34} z={-13.16} y0={G} y1={GC} t={0.32} c={intColor} openings={[{ x1: 0.8, x2: 5.2, y1: G, y2: 9.7 }]} />
      {/* Stair / LR2 spine wall */}
      <WallZ
        z1={-21.9}
        z2={1.9}
        x={9.5}
        y0={G}
        y1={GC}
        t={0.32}
        c={intColor}
        openings={[
          { z1: -12.4, z2: -9.3, y1: G, y2: 9.5 },
          { z1: -5.8, z2: -1.8, y1: 4.2, y2: 8.4 },
        ]}
      />
      {/* Kitchen north + east walls */}
      <WallX x1={-18.5} x2={-8.34} z={3.74} y0={G} y1={GC} t={0.32} c={intColor} />
      <WallZ z1={3.9} z2={15.9} x={-8.5} y0={G} y1={GC} t={0.32} c={intColor} openings={[{ z1: 6.8, z2: 10.8, y1: G, y2: 9.7 }]} />

      {/* =================== GROUND GLAZING & DOORS =================== */}
      <WindowX x={0} y={5.9} z={-22.15} w={4.4} h={5.0} cols={3} rows={2} heavy />
      <WindowX x={12.6} y={7.0} z={-22.15} w={4.0} h={4.4} cols={3} rows={2} heavy />
      <WindowZ x={-18.75} y={5.75} z={-14.65} w={5.5} h={6.5} cols={3} rows={2} heavy />
      <WindowZ x={-18.75} y={7.0} z={-2.6} w={2.0} h={2.4} cols={1} rows={2} frosted heavy />
      <WindowZ x={-18.75} y={5.95} z={9.4} w={4.4} h={3.9} cols={3} rows={2} heavy />
      <WindowZ x={18.75} y={6.95} z={-16.1} w={4.2} h={4.1} cols={3} rows={2} heavy />
      <WindowX x={-14.55} y={6.05} z={16.15} w={4.5} h={4.1} cols={3} rows={2} heavy />
      <WindowX x={-6.6} y={6.2} z={16.15} w={2.0} h={4.0} cols={1} rows={2} heavy />
      <WindowX x={-2.2} y={5.2} z={16.15} w={2.0} h={5.8} cols={1} rows={2} heavy sill={false} />
      <WindowX x={7.85} y={5.2} z={16.15} w={2.1} h={5.8} cols={1} rows={2} heavy sill={false} />
      <WindowZ x={9.5} y={6.3} z={-3.8} w={4.0} h={4.2} cols={2} rows={2} heavy />
      <MainDoor z={16.15} wood={wood} />
      {/* charcoal stone surrounds */}
      <StoneSurroundX x={0} y={5.9} z={-22.15} w={4.4} h={5.0} outward={-1} />
      <StoneSurroundZ x={-18.75} y={5.75} z={-14.65} w={5.5} h={6.5} outward={-1} />
      <StoneSurroundZ x={-18.75} y={5.95} z={9.4} w={4.4} h={3.9} outward={-1} />
      <StoneSurroundX x={-14.55} y={6.05} z={16.15} w={4.5} h={4.1} outward={1} />

      {/* ------- Ground flooring finishes ------- */}
      <FloorPatch rect={[-18.5, -21.9, -4.5, -5.9]} y={G} kind={floorKind} tile={floorTile} />
      <FloorPatch rect={[-3.5, -13.1, 9.5, 1.9]} y={G} kind={floorKind} tile={floorTile} />
      <FloorPatch rect={[-18.5, 3.9, -8.5, 15.9]} y={G} kind={floorKind} tile={floorTile} />
      <FloorPatch rect={[-18.5, -5.4, -12.5, 1.6]} y={G} kind="slate" tile={2.2} />
      <FloorPatch rect={[-12.5, -5.4, -6.5, 1.6]} y={G} kind="slate" tile={2.2} />
      <FloorPatch rect={[-4.5, 1.9, 10.5, 15.9]} y={G} kind="travertine" tile={3.2} />
      <FloorPatch rect={[9.5, -21.9, 18.5, -8.9]} y={G} kind="slate" tile={3.2} />
      <FloorPatch rect={[-4.5, -21.9, 9.5, -13.1]} y={G} kind={floorKind} tile={floorTile} />
      <FloorPatch rect={[-4.5, -13.1, -3.5, -9.1]} y={G} kind={floorKind} tile={floorTile} />
      <FloorPatch rect={[-18.5, 1.6, -6.5, 3.9]} y={G} kind={floorKind} tile={floorTile} />
      <FloorPatch rect={[-6.5, -5.4, -3.5, 3.9]} y={G} kind={floorKind} tile={floorTile} />
      <FloorPatch rect={[-8.5, 3.9, -4.5, 15.9]} y={G} kind={floorKind} tile={3.5} />
      <FloorPatch rect={[10.5, -8.9, 19.0, 16.4]} y={G} kind="travertine" tile={4.6} />
        </>
      )}

      {showFirst && (
        <group position={[0, lift, 0]}>
      {/* =================== FIRST FLOOR SLAB =================== */}
      <Slab x1={-19} z1={-22.4} x2={-1.8} z2={16.4} y0={GC} y1={F} map={plaster} />
      <Slab x1={-1.8} z1={-22.4} x2={6.2} z2={5.1} y0={GC} y1={F} map={plaster} />
      <Slab x1={-1.8} z1={12.5} x2={6.2} z2={16.4} y0={GC} y1={F} map={plaster} />
      <Slab x1={6.2} z1={-22.4} x2={9.5} z2={16.4} y0={GC} y1={F} map={plaster} />
      <Slab x1={9.5} z1={-22.4} x2={19} z2={-21.7} y0={GC} y1={F} map={plaster} />
      <Slab x1={9.5} z1={-12.8} x2={19} z2={16.4} y0={GC} y1={F} map={plaster} />
      <Slab x1={18.3} z1={-21.7} x2={19} z2={-12.8} y0={GC} y1={F} map={plaster} />
      {/* balcony slab */}
      <Slab x1={-19} z1={16.4} x2={19} z2={22.4} y0={GC} y1={F} map={plaster} />
      {/* atrium hole trim + stair void trim */}
      <WellTrim x1={-1.8} z1={5.1} x2={6.2} z2={12.5} y0={GC} y1={F} wood={wood} />
      <WellTrim x1={9.5} z1={-21.7} x2={18.3} z2={-12.8} y0={GC} y1={F} wood={wood} />

      {/* =================== FIRST FLOOR WALLS =================== */}
      <ExtWallX z={-22.15} x1={-19} x2={19} y0={F} y1={FC} openings={fBack} outward={-1} extMap={extMap} intColor={intColor} />
      <ExtWallZ x={-18.75} z1={-22.4} z2={16.4} y0={F} y1={FC} openings={fLeft} outward={-1} extMap={extMap} intColor={intColor} />
      <ExtWallZ x={18.75} z1={-22.4} z2={16.4} y0={F} y1={FC} openings={fRight} outward={1} extMap={extMap} intColor={intColor} />
      <ExtWallX z={16.15} x1={-19} x2={19} y0={F} y1={FC} openings={fFront} outward={1} extMap={extMap} intColor={intColor} />

      {/* ------- First floor interior partitions ------- */}
      <WallX
        x1={-18.75}
        x2={5.5}
        z={-8.84}
        y0={F}
        y1={FC}
        t={0.32}
        c={intColor}
        openings={[
          { x1: -9.2, x2: -6.7, y1: F, y2: F + 9.0 },
          { x1: -5.8, x2: -3.3, y1: F, y2: F + 9.0 },
        ]}
      />
      <WallZ z1={-22.0} z2={-9.0} x={-6.6} y0={F} y1={FC} t={0.32} c={intColor} />
      <WallZ z1={-9.0} z2={-6.04} x={-9.36} y0={F} y1={FC} t={0.32} c={intColor} />
      <WallX x1={-9.36} x2={-7.44} z={-6.04} y0={F} y1={FC} t={0.32} c={intColor} />
      <WallZ z1={-6.2} z2={3.0} x={-7.6} y0={F} y1={FC} t={0.32} c={intColor} openings={[{ z1: -4.7, z2: -2.3, y1: F, y2: F + 9.0 }]} />
      <WallX x1={-18.6} x2={-6.44} z={3.0} y0={F} y1={FC} t={0.32} c={intColor} />
      <WallZ z1={3.0} z2={16.0} x={-6.6} y0={F} y1={FC} t={0.32} c={intColor} openings={[{ z1: 4.2, z2: 6.7, y1: F, y2: F + 9.0 }]} />
      <WallZ z1={3.0} z2={16.0} x={6.6} y0={F} y1={FC} t={0.32} c={intColor} openings={[{ z1: 4.2, z2: 6.7, y1: F, y2: F + 9.0 }]} />
      <WallX x1={6.44} x2={18.6} z={3.0} y0={F} y1={FC} t={0.32} c={intColor} />
      <WallZ z1={-22.0} z2={-9.0} x={5.4} y0={F} y1={FC} t={0.32} c={intColor} />

      {/* door casings (walnut) on bedroom doors */}
      {[
        { x: -9.2, z: -8.84, w: 2.5, dir: 'x', s: 1 },
        { x: -5.8, z: -8.84, w: 2.5, dir: 'x', s: 1 },
        { x: -7.6, z: -4.7, w: 2.4, dir: 'z', s: 1 },
        { x: -6.6, z: 4.2, w: 2.5, dir: 'z', s: 1 },
        { x: 6.6, z: 4.2, w: 2.5, dir: 'z', s: 1 },
      ].map((d, i) =>
        d.dir === 'x' ? (
          <group key={i}>
            <B p={[d.x - 0.06, F + 4.5, d.z]} s={[0.12, 9.0, 0.42]} c="#ffffff" map={wood.map} rough={0.5} />
            <B p={[d.x + d.w + 0.06, F + 4.5, d.z]} s={[0.12, 9.0, 0.42]} c="#ffffff" map={wood.map} rough={0.5} />
            <B p={[d.x + d.w / 2, F + 9.06, d.z]} s={[d.w + 0.24, 0.12, 0.42]} c="#ffffff" map={wood.map} rough={0.5} />
          </group>
        ) : (
          <group key={i}>
            <B p={[d.x, F + 4.5, d.z - 0.06]} s={[0.42, 9.0, 0.12]} c="#ffffff" map={wood.map} rough={0.5} />
            <B p={[d.x, F + 4.5, d.z + d.w + 0.06]} s={[0.42, 9.0, 0.12]} c="#ffffff" map={wood.map} rough={0.5} />
            <B p={[d.x, F + 9.06, d.z + d.w / 2]} s={[0.42, 0.12, d.w + 0.24]} c="#ffffff" map={wood.map} rough={0.5} />
          </group>
        )
      )}

      {/* =================== FIRST FLOOR GLAZING & DOORS =================== */}
      <WindowX x={-17.65} y={16.8} z={-22.15} w={1.0} h={4.4} cols={1} rows={3} heavy sill={false} />
      <WindowX x={-7.55} y={16.8} z={-22.15} w={1.0} h={4.4} cols={1} rows={3} heavy sill={false} />
      <WindowX x={-5.25} y={16.6} z={-22.15} w={1.3} h={4.8} cols={1} rows={3} heavy sill={false} />
      <WindowX x={4.05} y={16.6} z={-22.15} w={1.3} h={4.8} cols={1} rows={3} heavy sill={false} />
      <WindowX x={13.0} y={17.2} z={-22.15} w={4.0} h={4.0} cols={3} rows={2} heavy />

      <WindowZ x={-18.75} y={16.4} z={-15.5} w={4.6} h={4.8} cols={3} rows={2} heavy />
      <WindowZ x={-18.75} y={16.5} z={-3.9} w={4.2} h={4.6} cols={3} rows={2} heavy />
      <WindowZ x={-18.75} y={16.5} z={9.5} w={4.2} h={4.6} cols={3} rows={2} heavy />
      <WindowZ x={18.75} y={17.0} z={-16.0} w={4.0} h={4.0} cols={3} rows={2} heavy />
      <WindowZ x={18.75} y={16.5} z={10.3} w={3.8} h={4.6} cols={3} rows={2} heavy />

      <SliderX x={-12.4} z={16.15} y0={F} w={5.0} h={7.85} panels={3} />
      <SliderX x={12.4} z={16.15} y0={F} w={5.0} h={7.85} panels={3} />
      <FrenchDoor x={0} z={16.15} y0={F} w={3.5} h={7.75} wood={wood} />
      <WindowX x={-4.55} y={16.5} z={16.15} w={2.1} h={4.6} cols={2} rows={2} heavy />
      <WindowX x={4.55} y={16.5} z={16.15} w={2.1} h={4.6} cols={2} rows={2} heavy />

      {/* stone surrounds first floor */}
      <StoneSurroundZ x={-18.75} y={16.4} z={-15.5} w={4.6} h={4.8} outward={-1} />
      <StoneSurroundZ x={-18.75} y={16.5} z={-3.9} w={4.2} h={4.6} outward={-1} />
      <StoneSurroundZ x={-18.75} y={16.5} z={9.5} w={4.2} h={4.6} outward={-1} />
      <StoneSurroundZ x={18.75} y={16.5} z={10.3} w={3.8} h={4.6} outward={1} />
      <StoneSurroundX x={-12.4} y={15.1} z={16.15} w={5.0} h={7.8} outward={1} t={0.22} />
      <StoneSurroundX x={12.4} y={15.1} z={16.15} w={5.0} h={7.8} outward={1} t={0.22} />

      {/* ------- First floor finishes ------- */}
      <FloorPatch rect={[-18.6, -22.0, -6.6, -9.0]} y={F} kind={floorKind} tile={floorTile} />
      <FloorPatch rect={[-6.6, -22.0, 5.4, -9.0]} y={F} kind={floorKind} tile={floorTile} />
      <FloorPatch rect={[-18.6, -9.0, -7.6, 3.0]} y={F} kind={floorKind} tile={floorTile} />
      <FloorPatch rect={[-9.2, -9.0, -7.6, -6.2]} y={F} kind={floorKind} tile={floorTile} />
      <FloorPatch rect={[-18.6, 3.0, -6.6, 16.0]} y={F} kind={floorKind} tile={floorTile} />
      <FloorPatch rect={[6.6, 3.0, 18.6, 16.0]} y={F} kind={floorKind} tile={floorTile} />
      <FloorPatch rect={[-7.6, -9.0, 5.4, 3.0]} y={F} kind={floorKind} tile={floorTile} />
      <FloorPatch rect={[5.4, -22.0, 9.5, -9.0]} y={F} kind={floorKind} tile={floorTile} />
      <FloorPatch rect={[9.5, -12.8, 18.5, 3.0]} y={F} kind={floorKind} tile={floorTile} />
      <FloorPatch rect={[-6.6, 3.0, -1.8, 16.0]} y={F} kind={floorKind} tile={floorTile} />
      <FloorPatch rect={[6.2, 3.0, 6.6, 16.0]} y={F} kind={floorKind} tile={floorTile} />
      <FloorPatch rect={[-1.8, 3.0, 6.2, 5.1]} y={F} kind={floorKind} tile={floorTile} />
      <FloorPatch rect={[-1.8, 12.5, 6.2, 16.0]} y={F} kind={floorKind} tile={floorTile} />
      <FloorPatch rect={[-19.0, 16.4, 19.0, 22.4]} y={F} kind="travertine" tile={3.4} />

      {showRoof && (
        <>
      {/* =================== ROOF SLAB, ATRIUM & PARAPET =================== */}
      <Slab x1={-19} z1={-22.4} x2={-1.8} z2={16.4} y0={FC} y1={ROOF} map={plaster} />
      <Slab x1={-1.8} z1={-22.4} x2={6.2} z2={5.1} y0={FC} y1={ROOF} map={plaster} />
      <Slab x1={-1.8} z1={12.5} x2={6.2} z2={16.4} y0={FC} y1={ROOF} map={plaster} />
      <Slab x1={6.2} z1={-22.4} x2={19} z2={16.4} y0={FC} y1={ROOF} map={plaster} />
      <WellTrim x1={-1.8} z1={5.1} x2={6.2} z2={12.5} y0={FC} y1={ROOF} wood={wood} />
      {/* roof terrace finish */}
      <B p={[-7.7, ROOF + 0.026, -3.0]} s={[22.5, 0.05, 38.7]} c="#ffffff" map={roofMap} rough={0.86} />
      <B p={[10.3, ROOF + 0.026, 3.8]} s={[17.3, 0.05, 25.1]} c="#ffffff" map={roofMap} rough={0.86} />
      <B p={[-1.9, ROOF + 0.026, -8.65]} s={[8.1, 0.05, 27.4]} c="#ffffff" map={roofMap} rough={0.86} />
      <B p={[2.2, ROOF + 0.026, 14.45]} s={[8.1, 0.05, 3.8]} c="#ffffff" map={roofMap} rough={0.86} />
      <B p={[2.2, ROOF + 0.026, 8.8]} s={[8.1, 0.05, 7.4]} c="#ffffff" map={roofFinish} rough={0.86} />

      {/* parapet walls */}
      {[
        { p: [0, (ROOF + PARA) / 2, -22.15], s: [38, PARA - ROOF, 0.42] },
        { p: [0, (ROOF + PARA) / 2, 16.15], s: [38, PARA - ROOF, 0.42] },
        { p: [-18.8, (ROOF + PARA) / 2, -3.0], s: [0.42, PARA - ROOF, 38.8] },
        { p: [18.8, (ROOF + PARA) / 2, -3.0], s: [0.42, PARA - ROOF, 38.8] },
      ].map((w, i) => (
        <group key={i}>
          <B p={w.p} s={w.s} c="#ffffff" map={extMap} rough={0.88} />
          <B p={[w.p[0], PARA + 0.07, w.p[2]]} s={[w.s[0] + 0.14, 0.14, w.s[2] + 0.14]} c="#cdbfa9" rough={0.62} />
        </group>
      ))}

      {/* =================== MUMTY (stair head) + WATER TANK =================== */}
      <group>
        <B p={[14.1, (ROOF + 30.3) / 2, -16.3]} s={[9.3, 30.3 - ROOF, 12.1]} c="#ffffff" map={extMap} rough={0.88} />
        {/* charcoal stone base band */}
        <B p={[14.1, ROOF + 1.5, -16.3]} s={[9.42, 3.0, 12.22]} c="#ffffff" map={getStoneTexture()} rough={0.66} />
        <B p={[14.1, 30.42, -16.3]} s={[9.7, 0.24, 12.5]} c="#d9cdb8" rough={0.62} />
        {/* mumty door facing the terrace */}
        <B p={[13.2, ROOF + 3.55, -10.22]} s={[2.8, 7.1, 0.16]} c="#ffffff" map={wood.map} rough={0.48} />
        <B p={[13.2, ROOF + 7.2, -10.18]} s={[3.2, 0.22, 0.3]} c="#2a2724" metal={0.4} rough={0.4} />
        <B p={[12.0, ROOF + 3.55, -10.16]} s={[0.14, 7.0, 0.3]} c="#2a2724" metal={0.4} rough={0.4} />
        <B p={[14.4, ROOF + 3.55, -10.16]} s={[0.14, 7.0, 0.3]} c="#2a2724" metal={0.4} rough={0.4} />
        <Cyl p={[13.95, ROOF + 3.4, -10.06]} rt={0.06} rb={0.06} h={1.1} c={BRASS} metal={0.9} rough={0.24} />
        {/* diagonal louver window */}
        <WindowX x={16.0} y={ROOF + 5.4} z={-10.26} w={1.7} h={1.9} cols={2} rows={2} heavy sill={false} />
        {/* water tank */}
        <Cyl p={[13.6, 33.25, -17.2]} rt={2.3} rb={2.3} h={4.4} seg={36} c="#2f3a3c" rough={0.42} metal={0.35} />
        <Cyl p={[13.6, 35.5, -17.2]} rt={2.36} rb={2.36} h={0.3} seg={36} c="#273133" rough={0.4} metal={0.4} />
        <Cyl p={[13.6, 36.2, -17.2]} rt={0.72} rb={0.86} h={0.62} seg={22} c="#273133" rough={0.4} metal={0.4} />
        <B p={[13.6, 33.3, -14.89]} s={[1.2, 2.3, 0.06]} c="#d9d2c6" rough={0.5} />
      </group>
        </>
      )}
        </group>
      )}
    </group>
  );
}
