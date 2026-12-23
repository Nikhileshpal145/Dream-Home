import React, { useMemo } from 'react';
import { B, RB, Cyl, Sph, Torus, useDecor } from './core.jsx';
import { useWood } from './Furniture.jsx';
import { getFloorTexture, getFabricTexture } from './textures.js';

export const BRASS = '#c7a467';

// A thin finish layer laid over the structural slab.
export function FloorPatch({ rect, y, kind = 'slate', tile = 3, color = '#ffffff', opacity = 1, rough = 0.6, offset = true }) {
  const [x1, z1, x2, z2] = rect;
  const w = x2 - x1;
  const d = z2 - z1;
  const tex = useMemo(() => getFloorTexture(kind, tile, w, d, offset), [kind, tile, w, d, offset]);
  return (
    <mesh position={[(x1 + x2) / 2, y + 0.012, (z1 + z2) / 2]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
      <planeGeometry args={[w, d]} />
      <meshStandardMaterial map={tex} color={color} roughness={rough} metalness={0.02} transparent={opacity < 1} opacity={opacity} />
    </mesh>
  );
}

// Chest of drawers / console / vanity base, front facing local +z.
export function Dresser({ p, rot = [0, 0, 0], w = 3.6, h = 2.55, d = 1.25, top = '#e6ddd0', accent = BRASS, legs = true }) {
  const wd = useWood();
  const cols = Math.max(2, Math.round(w / 1.2));
  const cw = (w - 0.12) / cols;
  return (
    <group position={p} rotation={rot}>
      {legs &&
        [-1, 1].map((sx) =>
          [-1, 1].map((sz) => (
            <Cyl key={`${sx}${sz}`} p={[sx * (w / 2 - 0.16), 0.26, sz * (d / 2 - 0.16)]} rt={0.06} rb={0.045} h={0.52} seg={10} c={accent} metal={0.85} rough={0.28} />
          ))
        )}
      <RB p={[0, 0.42 + (h - 0.42) / 2, 0]} s={[w, h - 0.42, d]} radius={0.07} c={wd.hex} map={wd.map} rough={0.5} />
      <B p={[0, h + 0.06, 0.02]} s={[w + 0.08, 0.13, d + 0.08]} c={top} rough={0.34} metal={0.04} />
      {Array.from({ length: cols }).map((_, i) => {
        const x = -w / 2 + 0.06 + cw * (i + 0.5);
        return (
          <group key={i}>
            <B p={[x, 0.42 + (h - 0.42) * 0.31, d / 2 + 0.03]} s={[cw - 0.05, (h - 0.56) * 0.29, 0.07]} c={wd.hex} map={wd.map} rough={0.48} />
            <B p={[x, 0.42 + (h - 0.42) * 0.71, d / 2 + 0.03]} s={[cw - 0.05, (h - 0.56) * 0.37, 0.07]} c={wd.hex} map={wd.map} rough={0.48} />
            <Sph p={[x, 0.42 + (h - 0.42) * 0.71, d / 2 + 0.1]} radius={0.075} c={accent} metal={0.9} rough={0.24} />
            <Sph p={[x, 0.42 + (h - 0.42) * 0.31, d / 2 + 0.1]} radius={0.075} c={accent} metal={0.9} rough={0.24} />
          </group>
        );
      })}
    </group>
  );
}

// Decorative bowl / styling object for table tops.
export function StylingBowl({ p, r = 0.42, color = '#d8c7ad', fruit = true }) {
  return (
    <group position={p}>
      <Cyl p={[0, 0.1, 0]} rt={r} rb={r * 0.55} h={0.24} seg={24} c={color} rough={0.38} metal={0.15} />
      {fruit && (
        <>
          <Sph p={[-r * 0.35, 0.3, 0]} radius={r * 0.32} c="#d79a3b" rough={0.6} />
          <Sph p={[r * 0.28, 0.31, 0.08]} radius={r * 0.34} c="#c9862e" rough={0.6} />
          <Sph p={[0.02, 0.33, -r * 0.24]} radius={r * 0.3} c="#e2ad4c" rough={0.6} />
          <Sph p={[-r * 0.08, 0.48, r * 0.06]} radius={r * 0.26} c="#7d9a58" rough={0.72} />
        </>
      )}
    </group>
  );
}

export function Vase({ p, h = 1.05, r = 0.24, color = '#d9cdbc', stems = true }) {
  const d = useDecor();
  return (
    <group position={p}>
      <Cyl p={[0, h * 0.32, 0]} rt={r * 0.6} rb={r} h={h * 0.62} seg={22} c={color} rough={0.4} />
      <Cyl p={[0, h * 0.75, 0]} rt={r * 0.42} rb={r * 0.62} h={h * 0.32} seg={22} c={color} rough={0.4} />
      {stems && (
        <>
          {[-0.4, 0.1, 0.45].map((a, i) => (
            <group key={i} position={[0, h * 0.9, 0]} rotation={[0, 0, a]}>
              <Cyl p={[0, 0.55, 0]} rt={0.022} rb={0.025} h={1.15} seg={6} c="#6f654a" rough={0.9} cast={false} />
              {[0.35, 0.62, 0.9, 1.08].map((yy, j) => (
                <Sph key={j} p={[(j % 2 ? 1 : -1) * 0.18, yy, 0.02 * j]} radius={0.14} s={[1.35, 0.7, 0.55]} c={j % 2 ? d.fabric.hex : '#8f9f80'} rough={0.85} cast={false} />
              ))}
            </group>
          ))}
        </>
      )}
    </group>
  );
}

// Simple decorative out-of-view helper
export function LEDBar({ p, s, c, ei = 2.2 }) {
  const d = useDecor();
  return <B p={p} s={s} c={c || d.lampHex} em={c || d.lampHex} ei={ei} rough={0.4} cast={false} recv={false} />;
}
