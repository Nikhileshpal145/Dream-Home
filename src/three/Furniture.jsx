import React, { useMemo } from 'react';
import * as THREE from 'three';
import { B, RB, Cyl, Sph, Torus, Glow, useDecor } from './core.jsx';
import { getWoodTexture, getFabricTexture, getRugTexture, getArtTexture } from './textures.js';

// ---------------------------------------------------------------------------
// Shared material helpers
// ---------------------------------------------------------------------------
export function useWood() {
  const { wood } = useDecor();
  return useMemo(() => {
    const out = { map: getWoodTexture(wood.hex, wood.dark, wood.light), hex: wood.hex, dark: wood.dark, light: wood.light };
    // support both `const wd = useWood()` and `const { wood } = useWood()`
    return { ...out, wood: out };
  }, [wood]);
}

const BRASS = '#c7a467';

// ---------------------------------------------------------------------------
// Sofas & seating
// ---------------------------------------------------------------------------
export function Sofa({
  p = [0, 0, 0],
  rot = [0, 0, 0],
  w = 7.6,
  d = 3.15,
  color = '#e3d8c6',
  backColor,
  accent = '#c9a86a',
  accent2 = '#8d8b83',
  returnSide = null,
  returnLen = 4.6,
  leg = 'gold',
  pillows = true,
}) {
  const { wood } = useWood();
  const faint = useMemo(() => getFabricTexture(color), [color]);
  const darker = backColor || shadeHex(color, -18);
  const dmap = useMemo(() => getFabricTexture(darker), [darker]);
  const seatCount = Math.max(2, Math.round((w - 1.1) / 2.25));
  const cw = (w - 1.15) / seatCount;
  const legC = leg === 'gold' ? BRASS : leg === 'dark' ? '#2b2723' : wood.hex;
  const legM = leg === 'gold' ? 0.85 : 0.1;
  const legs = [];
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) legs.push([sx * (w / 2 - 0.42), 0.19, sz * (d / 2 - 0.38)]);

  const x0 = -w / 2 + 0.58;
  const span = w - 1.16;
  const seatW = span / seatCount;

  return (
    <group position={p} rotation={rot}>
      {legs.map((l, i) => (
        <Cyl key={i} p={l} rt={0.09} rb={0.06} h={0.38} seg={10} c={legC} metal={legM} rough={0.3} />
      ))}
      {/* plinth + seat deck */}
      <RB p={[0, 0.62, 0.02]} s={[w, 0.62, d]} radius={0.14} c={darker} map={dmap} rough={0.9} />
      {/* back */}
      <RB p={[0, 1.82, -d / 2 + 0.4]} s={[w, 2.25, 0.78]} radius={0.26} c={darker} map={dmap} rough={0.9} />
      {/* arms */}
      <RB p={[-w / 2 + 0.3, 1.5, 0.06]} s={[0.62, 1.78, d * 0.96]} radius={0.22} c={darker} map={dmap} rough={0.9} />
      <RB p={[w / 2 - 0.3, 1.5, 0.06]} s={[0.62, 1.78, d * 0.96]} radius={0.22} c={darker} map={dmap} rough={0.9} />
      {/* seat + back cushions */}
      {Array.from({ length: seatCount }).map((_, i) => {
        const x = x0 + seatW * (i + 0.5);
        return (
          <group key={i}>
            <RB p={[x, 1.22, 0.27]} s={[seatW - 0.08, 0.44, d - 1.15]} radius={0.17} c={color} map={faint} rough={0.95} />
            <RB p={[x, 2.05, -d / 2 + 0.93]} s={[seatW - 0.12, 1.28, 0.52]} radius={0.22} c={color} map={faint} rough={0.95} r={[-0.13, 0, 0]} />
          </group>
        );
      })}
      {/* chaise return */}
      {returnSide && (
        <>
          <RB
            p={[returnSide * (w / 2 - 1.38), 0.62, d / 2 - 0.12 + returnLen / 2]}
            s={[2.76, 0.62, returnLen + 0.2]}
            radius={0.14}
            c={darker}
            map={dmap}
            rough={0.9}
          />
          <RB
            p={[returnSide * (w / 2 - 1.38), 1.22, d / 2 + 0.12 + (returnLen - 0.2) / 2]}
            s={[2.5, 0.44, returnLen - 0.25]}
            radius={0.17}
            c={color}
            map={faint}
            rough={0.95}
          />
          <RB
            p={[returnSide * (w / 2 - 0.26), 1.42, d / 2 + returnLen / 2 - 0.08]}
            s={[0.56, 1.6, returnLen + 0.05]}
            radius={0.22}
            c={darker}
            map={dmap}
            rough={0.9}
          />
          <RB
            p={[returnSide * (w / 2 - 1.42), 1.48, d / 2 + returnLen - 0.42]}
            s={[1.2, 0.2, 0.9]}
            radius={0.09}
            c={accent}
            map={faint}
            rough={0.95}
            r={[0.05, 0.2, 0]}
          />
        </>
      )}
      {/* throw pillows */}
      {pillows && (
        <>
          <RB p={[-w / 2 + 1.12, 2.02, -d / 2 + 1.36]} s={[0.86, 0.86, 0.3]} radius={0.16} c={accent} map={getFabricTexture(accent)} rough={0.95} r={[-0.28, 0.15, 0.12]} />
          <RB p={[-w / 2 + 1.72, 1.98, -d / 2 + 1.32]} s={[0.76, 0.76, 0.28]} radius={0.15} c={accent2} map={getFabricTexture(accent2)} rough={0.95} r={[-0.25, -0.12, -0.14]} />
          <RB p={[w / 2 - 1.12, 2.02, -d / 2 + 1.36]} s={[0.86, 0.86, 0.3]} radius={0.16} c={accent2} map={getFabricTexture(accent2)} rough={0.95} r={[-0.28, -0.15, -0.1]} />
          <RB p={[w / 2 - 1.7, 1.98, -d / 2 + 1.32]} s={[0.74, 0.74, 0.28]} radius={0.15} c={accent} map={getFabricTexture(accent)} rough={0.95} r={[-0.25, 0.12, 0.14]} />
        </>
      )}
    </group>
  );
}

export function Armchair({ p = [0, 0, 0], rot = [0, 0, 0], w = 2.7, d = 2.85, color = '#e3d8c6', accent = '#c9a86a', leg = 'gold' }) {
  const { wood } = useWood();
  const fm = useMemo(() => getFabricTexture(color), [color]);
  const darker = shadeHex(color, -20);
  const dm = useMemo(() => getFabricTexture(darker), [darker]);
  const legC = leg === 'gold' ? BRASS : leg === 'dark' ? '#2b2723' : wood.hex;
  const legM = leg === 'gold' ? 0.85 : 0.1;
  return (
    <group position={p} rotation={rot}>
      {[-1, 1].map((sx) =>
        [-1, 1].map((sz) => (
          <Cyl key={`${sx}${sz}`} p={[sx * (w / 2 - 0.3), 0.2, sz * (d / 2 - 0.3)]} rt={0.075} rb={0.05} h={0.42} seg={10} c={legC} metal={legM} rough={0.3} />
        ))
      )}
      <RB p={[0, 0.66, 0]} s={[w - 0.25, 0.6, d - 0.2]} radius={0.14} c={darker} map={dm} rough={0.9} />
      <RB p={[0, 1.85, -d / 2 + 0.38]} s={[w, 2.15, 0.72]} radius={0.26} c={darker} map={dm} rough={0.9} />
      <RB p={[-w / 2 + 0.25, 1.48, 0.02]} s={[0.5, 1.55, d * 0.92]} radius={0.2} c={darker} map={dm} rough={0.9} />
      <RB p={[w / 2 - 0.25, 1.48, 0.02]} s={[0.5, 1.55, d * 0.92]} radius={0.2} c={darker} map={dm} rough={0.9} />
      <RB p={[0, 1.24, 0.2]} s={[w - 0.98, 0.42, d - 0.92]} radius={0.16} c={color} map={fm} rough={0.95} />
      <RB p={[0, 2.02, -d / 2 + 0.86]} s={[w - 1.0, 1.22, 0.46]} radius={0.2} c={color} map={fm} rough={0.95} r={[-0.14, 0, 0]} />
      <RB p={[0.12, 2.02, -d / 2 + 1.26]} s={[0.7, 0.72, 0.26]} radius={0.14} c={accent} map={getFabricTexture(accent)} rough={0.95} r={[-0.3, 0.18, 0.1]} />
    </group>
  );
}

export function Pouf({ p = [0, 0, 0], r = 0.95, h = 1.45, color = '#d8c9b4' }) {
  return (
    <group position={p}>
      <Cyl p={[0, h / 2 + 0.08, 0]} rt={r} rb={r * 0.94} h={h} seg={24} c={color} map={getFabricTexture(color)} rough={0.95} />
      <Torus p={[0, h + 0.1, 0]} r={r * 0.82} tube={0.07} rs={[Math.PI / 2, 0, 0]} c={shadeHex(color, -18)} metal={0} rough={0.9} />
    </group>
  );
}

// ---------------------------------------------------------------------------
// Tables
// ---------------------------------------------------------------------------
export function CoffeeTable({ p = [0, 0, 0], w = 4.0, d = 2.2, h = 1.45, shape = 'rect', top = '#ebe3d5', base = BRASS, topMap, woodTop = false }) {
  const { wood } = useWood();
  const topMapFinal = topMap || (woodTop ? wood.map : undefined);
  if (shape === 'round') {
    const r = w / 2;
    return (
      <group position={p}>
        <Cyl p={[0, h, 0]} rt={r} rb={r} h={0.16} seg={40} c={topMapFinal ? '#ffffff' : top} map={topMapFinal} rough={woodTop ? 0.5 : 0.32} metal={woodTop ? 0 : 0.05} />
        <Torus p={[0, h - 0.02, 0]} r={r + 0.02} tube={0.05} rs={[Math.PI / 2, 0, 0]} c={BRASS} />
        <Cyl p={[0, h / 2, 0]} rt={r * 0.24} rb={r * 0.42} h={h} seg={28} c={base} rough={0.32} metal={0.8} />
        <Cyl p={[0, 0.08, 0]} rt={r * 0.55} rb={r * 0.6} h={0.14} seg={32} c={base} rough={0.32} metal={0.8} />
        <Cyl p={[0, h - 0.1, 0]} rt={r * 0.9} rb={r * 0.9} h={0.05} seg={32} c={BRASS} rough={0.3} metal={0.85} />
      </group>
    );
  }
  return (
    <group position={p}>
      <RB p={[0, h, 0]} s={[w, 0.18, d]} radius={0.09} c={topMapFinal ? '#ffffff' : top} map={topMapFinal} rough={woodTop ? 0.52 : 0.32} metal={woodTop ? 0 : 0.06} />
      <RB p={[0, 0.55, 0]} s={[w * 0.82, 0.14, d * 0.78]} radius={0.07} c={wood.hex} map={wood.map} rough={0.55} />
      {[-1, 1].map((sx) =>
        [-1, 1].map((sz) => (
          <B key={`${sx}${sz}`} p={[sx * (w / 2 - 0.24), h / 2 + 0.08, sz * (d / 2 - 0.2)]} s={[0.1, h - 0.12, 0.1]} c={base} metal={0.85} rough={0.3} />
        ))
      )}
      <B p={[0, 1.08, d / 2 - 0.12]} s={[w - 0.6, 0.1, 0.06]} c={base} metal={0.85} rough={0.3} />
    </group>
  );
}

export function SideTable({ p = [0, 0, 0], rot = [0, 0, 0], w = 1.7, d = 1.5, h = 2.05, top = '#e9e0d1', wood = true, knobs = true }) {
  const wd = useWood();
  return (
    <group position={p} rotation={rot}>
      <RB p={[0, h, 0]} s={[w + 0.12, 0.14, d + 0.12]} radius={0.06} c={wood ? '#ffffff' : top} map={wood ? wd.map : undefined} rough={wood ? 0.5 : 0.35} />
      <RB p={[0, h - 0.55, 0]} s={[w, 0.82, d]} radius={0.07} c={wood ? wd.hex : top} map={wood ? wd.map : undefined} rough={0.55} />
      <RB p={[0, h - 1.48, 0]} s={[w - 0.16, 0.14, d - 0.16]} radius={0.05} c={wood ? wd.hex : top} map={wood ? wd.map : undefined} rough={0.55} />
      {[-1, 1].map((sx) =>
        [-1, 1].map((sz) => (
          <B key={`${sx}${sz}`} p={[sx * (w / 2 - 0.14), (h - 1.2) / 2, sz * (d / 2 - 0.14)]} s={[0.075, h - 1.15, 0.075]} c={BRASS} metal={0.85} rough={0.3} />
        ))
      )}
      {knobs && <Sph p={[0, h - 0.52, d / 2 + 0.05]} radius={0.07} c={BRASS} metal={0.9} rough={0.25} />}
    </group>
  );
}

export function TableLamp({ p = [0, 0, 0], scale = 1, color, base = '#d8c7ae', shade = '#f1e7d6' }) {
  const d = useDecor();
  const c = color || d.lampHex;
  return (
    <group position={p} scale={scale}>
      <Cyl p={[0, 0.12, 0]} rt={0.3} rb={0.36} h={0.24} seg={24} c={base} rough={0.45} metal={0.2} />
      <Cyl p={[0, 0.58, 0]} rt={0.13} rb={0.27} h={0.75} seg={22} c={base} rough={0.38} metal={0.25} />
      <Cyl p={[0, 1.07, 0]} rt={0.09} rb={0.09} h={0.3} seg={14} c={BRASS} metal={0.9} rough={0.25} />
      <Cyl p={[0, 1.6, 0]} rt={0.42} rb={0.6} h={0.84} seg={28} c={shade} rough={0.85} open />
      <Cyl p={[0, 1.6, 0]} rt={0.4} rb={0.57} h={0.8} seg={24} c={c} em={c} ei={2.1 + d.glow} rough={0.6} op={0.88} cast={false} />
      <Sph p={[0, 1.55, 0]} radius={0.17} c={c} em={c} ei={4} />
    </group>
  );
}

export function FloorLamp({ p = [0, 0, 0], color, shade = '#efe4d2', h = 5.6 }) {
  const d = useDecor();
  const c = color || d.lampHex;
  return (
    <group position={p}>
      <Cyl p={[0, 0.08, 0]} rt={0.52} rb={0.6} h={0.16} seg={28} c={BRASS} metal={0.85} rough={0.3} />
      <Cyl p={[0, h / 2, 0]} rt={0.06} rb={0.06} h={h} seg={12} c={BRASS} metal={0.9} rough={0.25} />
      <Cyl p={[0, h + 0.2, 0]} rt={0.46} rb={0.72} h={1.05} seg={30} c={shade} rough={0.86} open />
      <Cyl p={[0, h + 0.2, 0]} rt={0.42} rb={0.67} h={0.98} seg={24} c={c} em={c} ei={1.8 + d.glow} rough={0.6} op={0.86} cast={false} />
      <Sph p={[0, h + 0.05, 0]} radius={0.18} c={c} em={c} ei={4} />
    </group>
  );
}

// ---------------------------------------------------------------------------
// TV / media walls
// ---------------------------------------------------------------------------
export function TVUnit({ p = [0, 0, 0], rot = [0, 0, 0], w = 7.6, consoleH = 1.7, screen = true, accent = BRASS, wallMounted = false }) {
  const { wood } = useWood();
  const art = useMemo(() => getArtTexture('abstract'), []);
  return (
    <group position={p} rotation={rot}>
      {!wallMounted && (
        <>
          <RB p={[0, 0.95, 0.08]} s={[w, 1.05, 1.55]} radius={0.07} c={wood.dark} map={wood.map} rough={0.52} />
          <B p={[0, 0.26, 0.08]} s={[w - 0.5, 0.3, 1.3]} c="#1c1916" rough={0.7} />
          <B p={[0, 1.51, 0.1]} s={[w + 0.1, 0.1, 1.64]} c="#d9d0c2" rough={0.35} metal={0.05} />
          {Array.from({ length: 5 }).map((_, i) => (
            <B
              key={i}
              p={[-w / 2 + 0.35 + (i + 0.5) * ((w - 0.7) / 5), 0.96, 0.88]}
              s={[0.045, 0.86, 0.04]}
              c={accent}
              metal={0.85}
              rough={0.3}
            />
          ))}
          {/* décor on console */}
          <Cyl p={[-w / 2 + 1.1, 1.95, 0.22]} rt={0.22} rb={0.3} h={0.8} seg={18} c="#d7c7b0" rough={0.6} />
          <Sph p={[-w / 2 + 1.1, 2.5, 0.22]} radius={0.34} c="#6f8a63" rough={0.85} />
          <B p={[w / 2 - 1.1, 1.7, 0.2]} s={[1.2, 0.22, 0.72]} c="#d9cfbf" rough={0.7} r={[0, 0.15, 0]} />
          <B p={[w / 2 - 1.15, 1.92, 0.2]} s={[0.95, 0.18, 0.62]} c="#7e6a56" rough={0.7} r={[0, -0.1, 0]} />
        </>
      )}
      {screen && (
        <>
          <B p={[0, 3.75, -0.66]} s={[w * 0.86, w * 0.5, 0.12]} c="#0e0f11" metal={0.5} rough={0.28} />
          <mesh position={[0, 3.75, -0.592]}>
            <planeGeometry args={[w * 0.86 - 0.24, w * 0.5 - 0.24]} />
            <meshStandardMaterial map={art} color="#b9b2a6" roughness={0.25} metalness={0.2} emissive="#ffffff" emissiveMap={art} emissiveIntensity={0.42} toneMapped={false} />
          </mesh>
          <Glow p={[0, 3.75 - w * 0.25 - 0.14, -0.5]} s={[w * 0.8, 0.045, 0.06]} c="#ffd7a0" ei={1.6} />
        </>
      )}
    </group>
  );
}

// ---------------------------------------------------------------------------
// Wall art, mirrors, curtains
// ---------------------------------------------------------------------------
export function Art({ p = [0, 0, 0 ], rot = [0, 0, 0], w = 2.4, h = 3.0, variant = 'arches', frame = 'gold', mat = true }) {
  const tex = useMemo(() => getArtTexture(variant), [variant]);
  const frameC = frame === 'gold' ? '#b9965d' : frame === 'walnut' ? '#4a2f1f' : frame === 'black' ? '#1c1a18' : '#cfc3b1';
  return (
    <group position={p} rotation={rot}>
      <B s={[w + 0.22, h + 0.22, 0.12]} c={frameC} metal={frame === 'gold' ? 0.75 : 0.1} rough={frame === 'gold' ? 0.32 : 0.55} cast={false} />
      {mat && <B p={[0, 0, 0.07]} s={[w + 0.04, h + 0.04, 0.02]} c="#f1eadf" rough={0.85} cast={false} />}
      <mesh position={[0, 0, 0.088]}>
        <planeGeometry args={[mat ? w - 0.28 : w, mat ? h - 0.28 : h]} />
        <meshStandardMaterial map={tex} roughness={0.78} />
      </mesh>
    </group>
  );
}

export function RoundMirror({ p = [0, 0, 0], rot = [0, 0, 0], r = 1.5, halo = true, frame = BRASS }) {
  return (
    <group position={p} rotation={rot}>
      <Torus p={[0, 0, 0.03]} r={r} tube={0.07} c={frame} metal={0.85} rough={0.25} />
      <mesh position={[0, 0, 0.02]}>
        <circleGeometry args={[r - 0.02, 48]} />
        <meshStandardMaterial color="#c5ced2" metalness={1} roughness={0.06} envMapIntensity={1.5} />
      </mesh>
      {halo && <Torus p={[0, 0, -0.02]} r={r + 0.13} tube={0.035} c="#ffd9a0" metal={0} rough={0.4} cast={false} />}
    </group>
  );
}

function FoldPanelX({ xc, z, width, height, yMid, color, phase = 0, sheer = false }) {
  const folds = 4;
  const fw = width / folds;
  return (
    <group>
      {Array.from({ length: folds }).map((_, i) => (
        <B
          key={i}
          p={[xc - width / 2 + fw * (i + 0.5), yMid, z + (i % 2 ? 0.06 : -0.05) * (sheer ? 0.6 : 1)]}
          s={[fw * 0.86, height, 0.06]}
          c={color}
          rough={0.95}
          op={sheer ? 0.42 : 1}
          cast={false}
          recv={false}
        />
      ))}
    </group>
  );
}

export function CurtainsX({ x1, x2, z, top, bottom, color = '#e7dccb', sheer = '#f4eee4', rod = true, panelRatio = 0.24, drop = 0.42, yTop }) {
  const cx = (x1 + x2) / 2;
  const span = x2 - x1;
  const rodY = (yTop ?? top) - drop;
  const yBottom = bottom + 0.08;
  const h = rodY - yBottom;
  const yMid = (rodY + yBottom) / 2;
  const pw = span * panelRatio;
  const fmap = useMemo(() => getFabricTexture(color), [color]);
  return (
    <group>
      {rod && (
        <>
          <Cyl p={[cx, rodY, z]} rt={0.055} rb={0.055} h={span + 1.1} seg={10} r={[0, 0, Math.PI / 2]} c={BRASS} metal={0.85} rough={0.3} />
          <Sph p={[x1 - 0.58, rodY, z]} radius={0.12} c={BRASS} metal={0.85} rough={0.25} />
          <Sph p={[x2 + 0.58, rodY, z]} radius={0.12} c={BRASS} metal={0.85} rough={0.25} />
        </>
      )}
      <FoldPanelX xc={x1 + pw / 2} z={z} width={pw} height={h} yMid={yMid} color={color} />
      <FoldPanelX xc={x2 - pw / 2} z={z} width={pw} height={h} yMid={yMid} color={color} />
      {sheer && <B p={[cx, yMid, z - 0.08]} s={[span - pw * 0.6, h - 0.05, 0.035]} c={sheer} rough={0.9} op={0.4} cast={false} recv={false} />}
    </group>
  );
}

export function CurtainsZ({ z1, z2, x, top, bottom, color = '#e7dccb', sheer = '#f4eee4', rod = true, panelRatio = 0.24, drop = 0.42, yTop }) {
  const cz = (z1 + z2) / 2;
  const span = z2 - z1;
  const rodY = (yTop ?? top) - drop;
  const yBottom = bottom + 0.08;
  const h = rodY - yBottom;
  const yMid = (rodY + yBottom) / 2;
  const pw = span * panelRatio;
  const folds = 4;
  const panel = (zc) => (
    <group>
      {Array.from({ length: folds }).map((_, i) => (
        <B
          key={i}
          p={[x + (i % 2 ? 0.06 : -0.05), yMid, zc - pw / 2 + (pw / folds) * (i + 0.5)]}
          s={[0.06, h, (pw / folds) * 0.86]}
          c={color}
          rough={0.95}
          cast={false}
          recv={false}
        />
      ))}
    </group>
  );
  return (
    <group>
      {rod && (
        <>
          <Cyl p={[x, rodY, cz]} rt={0.055} rb={0.055} h={span + 1.1} seg={10} r={[Math.PI / 2, 0, 0]} c={BRASS} metal={0.85} rough={0.3} />
          <Sph p={[x, rodY, z1 - 0.58]} radius={0.12} c={BRASS} metal={0.85} rough={0.25} />
          <Sph p={[x, rodY, z2 + 0.58]} radius={0.12} c={BRASS} metal={0.85} rough={0.25} />
        </>
      )}
      {panel(z1 + pw / 2)}
      {panel(z2 - pw / 2)}
      {sheer && <B p={[x - 0.08, yMid, cz]} s={[0.035, h - 0.05, span - pw * 0.6]} c={sheer} rough={0.9} op={0.4} cast={false} recv={false} />}
    </group>
  );
}

// ---------------------------------------------------------------------------
// Rugs
// ---------------------------------------------------------------------------
export function Rug({ p = [0, 0, 0], w = 7.5, d = 9.2, style = 'ivory', rot = 0, y = 0.03 }) {
  const tex = useMemo(() => getRugTexture(style), [style]);
  return (
    <mesh position={[p[0], p[1] + y, p[2]]} rotation={[-Math.PI / 2, 0, rot]} receiveShadow>
      <planeGeometry args={[w, d]} />
      <meshStandardMaterial map={tex} roughness={0.98} metalness={0} side={THREE.DoubleSide} />
    </mesh>
  );
}

// ---------------------------------------------------------------------------
// Lighting fixtures
// ---------------------------------------------------------------------------
export function Chandelier({ p = [0, 0, 0], type = 'ring', drop = 2.2, r = 1.4, w = 5.5, bulbs = 8, color, brass = BRASS, intensity = 2.6 }) {
  const d = useDecor();
  const c = color || d.lampHex;
  if (type === 'ring') {
    const pts = Array.from({ length: bulbs }, (_, i) => {
      const a = (i / bulbs) * Math.PI * 2;
      return [Math.cos(a) * r, -drop, Math.sin(a) * r];
    });
    return (
      <group position={p}>
        <Cyl p={[0, -0.04, 0]} rt={0.34} rb={0.34} h={0.08} seg={24} c={brass} metal={0.85} rough={0.3} />
        <Cyl p={[0, -drop * 0.5, 0]} rt={0.045} rb={0.045} h={drop - 0.1} seg={10} c={brass} metal={0.9} rough={0.25} />
        <Torus p={[0, -drop, 0]} r={r} tube={0.075} rs={[Math.PI / 2, 0, 0]} c={brass} />
        <Torus p={[0, -drop + 0.32, 0]} r={r * 0.72} tube={0.045} rs={[Math.PI / 2, 0, 0]} c={brass} />
        {[0, 1, 2, 3].map((i) => {
          const a = (i / 4) * Math.PI * 2 + 0.4;
          return <B key={i} p={[Math.cos(a) * r * 0.5, -drop + 0.12, Math.sin(a) * r * 0.5]} s={[r * 0.75, 0.045, 0.045]} r={[0, -a, 0]} c={brass} metal={0.88} rough={0.25} />;
        })}
        <Sph p={[0, -drop - 0.18, 0]} radius={0.42} c={c} em={c} ei={2.6 + d.glow} rough={0.3} op={0.86} cast={false} />
        {pts.map((q, i) => (
          <group key={i} position={q}>
            <Cyl p={[0, 0.14, 0]} rt={0.06} rb={0.06} h={0.3} c={brass} metal={0.9} rough={0.25} />
            <Sph radius={0.16} c={c} em={c} ei={4.2 + d.glow} rough={0.3} cast={false} />
            <Cyl p={[0, -0.34, 0]} rt={0.09} rb={0.005} h={0.48} seg={8} c="#f7e6c5" em={c} ei={0.8 * (0.4 + d.glow)} rough={0.15} op={0.72} cast={false} />
          </group>
        ))}
      </group>
    );
  }
  if (type === 'cluster') {
    const rings = [
      { y: -drop, r },
      { y: -drop + 0.55, r: r * 0.68 },
      { y: -drop + 1.1, r: r * 0.4 },
    ];
    return (
      <group position={p}>
        <Cyl p={[0, -0.04, 0]} rt={0.36} rb={0.36} h={0.08} seg={24} c={brass} metal={0.85} rough={0.3} />
        <Cyl p={[0, -drop * 0.5, 0]} rt={0.05} rb={0.05} h={drop - 0.05} seg={10} c={brass} metal={0.9} rough={0.25} />
        {rings.map((ring, ri) => (
          <group key={ri}>
            <Torus p={[0, ring.y, 0]} r={ring.r} tube={0.07} rs={[Math.PI / 2, 0, 0]} c={brass} />
            {Array.from({ length: 6 + ri * 2 }).map((_, i) => {
              const a = (i / (6 + ri * 2)) * Math.PI * 2 + ri * 0.6;
              return (
                <Sph key={i} p={[Math.cos(a) * ring.r, ring.y - 0.02, Math.sin(a) * ring.r]} radius={0.14 - ri * 0.015} c={c} em={c} ei={4 + d.glow} rough={0.3} cast={false} />
              );
            })}
          </group>
        ))}
        <Sph p={[0, -drop - 0.28, 0]} radius={0.3} c={c} em={c} ei={3 + d.glow} rough={0.3} op={0.88} cast={false} />
      </group>
    );
  }
  if (type === 'linear') {
    const n = bulbs;
    return (
      <group position={p}>
        {[-1, 1].map((s) => (
          <Cyl key={s} p={[s * (w / 2 - 0.3), -drop / 2, 0]} rt={0.04} rb={0.04} h={drop} seg={8} c={brass} metal={0.9} rough={0.25} />
        ))}
        <B p={[0, -drop, 0]} s={[w, 0.14, 0.18]} c={brass} metal={0.88} rough={0.25} />
        {Array.from({ length: n }).map((_, i) => {
          const x = -w / 2 + 0.3 + (i * (w - 0.6)) / Math.max(1, n - 1);
          return (
            <group key={i} position={[x, -drop - 0.05, 0]}>
              <Cyl p={[0, -0.16, 0]} rt={0.05} rb={0.05} h={0.3} c={brass} metal={0.9} rough={0.25} />
              <Sph p={[0, -0.48, 0]} radius={0.17} c={c} em={c} ei={4.2 + d.glow} rough={0.3} cast={false} />
            </group>
          );
        })}
      </group>
    );
  }
  if (type === 'lantern') {
    return (
      <group position={p}>
        <Cyl p={[0, -0.04, 0]} rt={0.24} rb={0.24} h={0.08} seg={20} c={brass} metal={0.85} rough={0.3} />
        <Cyl p={[0, -drop * 0.5, 0]} rt={0.04} rb={0.04} h={drop} seg={8} c={brass} metal={0.9} rough={0.25} />
        <group position={[0, -drop - 0.62, 0]}>
          {[-1, 1].map((sx) =>
            [-1, 1].map((sz) => <B key={`${sx}${sz}`} p={[sx * 0.34, 0, sz * 0.34]} s={[0.055, 1.35, 0.055]} c={brass} metal={0.88} rough={0.25} />)
          )}
          <B p={[0, 0.68, 0]} s={[0.78, 0.07, 0.78]} c={brass} metal={0.88} rough={0.25} />
          <B p={[0, -0.68, 0]} s={[0.78, 0.07, 0.78]} c={brass} metal={0.88} rough={0.25} />
          <Cyl p={[0, 0, 0]} rt={0.27} rb={0.27} h={1.05} seg={18} c={c} em={c} ei={2.4 + d.glow} rough={0.5} op={0.8} cast={false} />
          <Sph radius={0.16} c={c} em={c} ei={4.4 + d.glow} cast={false} />
        </group>
      </group>
    );
  }
  if (type === 'drum') {
    return (
      <group position={p}>
        <Cyl p={[0, -0.04, 0]} rt={0.26} rb={0.26} h={0.08} seg={20} c={brass} metal={0.85} rough={0.3} />
        <Cyl p={[0, -drop * 0.5, 0]} rt={0.04} rb={0.04} h={drop} seg={8} c={brass} metal={0.9} rough={0.25} />
        <Cyl p={[0, -drop - 0.45, 0]} rt={r * 0.8} rb={r * 0.8} h={0.08} seg={36} c={brass} metal={0.88} rough={0.25} open />
        <Cyl p={[0, -drop - 0.45, 0]} rt={r * 0.78} rb={r * 0.78} h={0.9} seg={36} c="#f1e3cd" rough={0.9} open />
        <Cyl p={[0, -drop - 0.45, 0]} rt={r * 0.48} rb={r * 0.48} h={0.86} seg={28} c={c} em={c} ei={2.2 + d.glow} rough={0.5} op={0.9} cast={false} />
        <Torus p={[0, -drop - 0.02, 0]} r={r * 0.8} tube={0.04} rs={[Math.PI / 2, 0, 0]} c={brass} />
      </group>
    );
  }
  if (type === 'globe') {
    return (
      <group position={p}>
        <Cyl p={[0, -0.04, 0]} rt={0.2} rb={0.2} h={0.08} seg={20} c={brass} metal={0.85} rough={0.3} />
        <Cyl p={[0, -drop * 0.5, 0]} rt={0.035} rb={0.035} h={drop} seg={8} c={brass} metal={0.9} rough={0.25} />
        <Cyl p={[0, -drop - 0.06, 0]} rt={0.26} rb={0.3} h={0.16} seg={20} c={brass} metal={0.88} rough={0.25} />
        <Sph p={[0, -drop - 0.72, 0]} radius={r} c={c} em={c} ei={2.4 + d.glow} rough={0.15} metal={0.1} op={0.72} cast={false} />
        <Sph p={[0, -drop - 0.72, 0]} radius={r * 0.42} c={c} em={c} ei={4.6 + d.glow} cast={false} />
      </group>
    );
  }
  // default pendant disc
  return (
    <group position={p}>
      <Cyl p={[0, -0.04, 0]} rt={0.2} rb={0.2} h={0.08} seg={20} c={brass} metal={0.85} rough={0.3} />
      <Cyl p={[0, -drop * 0.5, 0]} rt={0.03} rb={0.03} h={drop} seg={8} c={brass} metal={0.9} rough={0.25} />
      <Cyl p={[0, -drop, 0]} rt={0.24} rb={0.6} h={0.36} seg={28} c={brass} metal={0.85} rough={0.3} />
      <Sph p={[0, -drop - 0.2, 0]} radius={0.2} c={c} em={c} ei={4.2 + d.glow} cast={false} />
    </group>
  );
}

export function Pendant({ p = [0, 0, 0], drop = 2.4, r = 0.4, color, mode = 'globe', shade = '#e9d8bd' }) {
  const d = useDecor();
  const c = color || d.lampHex;
  return (
    <group position={p}>
      <Cyl p={[0, -0.03, 0]} rt={0.14} rb={0.14} h={0.06} seg={18} c={BRASS} metal={0.88} rough={0.3} />
      <Cyl p={[0, -drop * 0.5, 0]} rt={0.025} rb={0.025} h={drop} seg={8} c={BRASS} metal={0.9} rough={0.25} />
      {mode === 'globe' ? (
        <>
          <Cyl p={[0, -drop - 0.04, 0]} rt={0.15} rb={0.17} h={0.14} seg={16} c={BRASS} metal={0.88} rough={0.25} />
          <Sph p={[0, -drop - 0.55, 0]} radius={r} c={c} em={c} ei={2.6 + d.glow} rough={0.18} op={0.7} cast={false} />
          <Sph p={[0, -drop - 0.55, 0]} radius={r * 0.45} c={c} em={c} ei={4.6 + d.glow} cast={false} />
        </>
      ) : (
        <>
          <Cyl p={[0, -drop - 0.26, 0]} rt={r * 0.6} rb={r} h={r * 1.1} seg={26} c={shade} rough={0.88} open />
          <Sph p={[0, -drop - 0.3, 0]} radius={r * 0.42} c={c} em={c} ei={4.4 + d.glow} cast={false} />
        </>
      )}
    </group>
  );
}

export function Fan({ p = [0, 0, 0], r = 2.0, color = '#3b3733' }) {
  const blades = [0, 1, 2];
  return (
    <group position={p}>
      <Cyl p={[0, -0.35, 0]} rt={0.035} rb={0.035} h={0.7} seg={8} c={color} metal={0.6} rough={0.35} />
      <Cyl p={[0, -0.78, 0]} rt={0.34} rb={0.3} h={0.32} seg={20} c={color} metal={0.65} rough={0.3} />
      {blades.map((i) => (
        <B key={i} p={[0, -0.82, 0]} s={[r, 0.05, 0.42]} r={[0, (i * Math.PI * 2) / 3 + 0.35, 0]} c={color} metal={0.3} rough={0.45} position={[Math.cos((i * Math.PI * 2) / 3 + 0.35) * (r / 2 + 0.2), -0.82, Math.sin((i * Math.PI * 2) / 3 + 0.35) * (r / 2 + 0.2)]} />
      ))}
      <Cyl p={[0, -1.0, 0]} rt={0.2} rb={0.24} h={0.2} seg={20} c="#f3dfb9" op={0.8} em="#ffe2ac" ei={0.4} />
    </group>
  );
}

// ---------------------------------------------------------------------------
// Bedroom furniture
// ---------------------------------------------------------------------------
export function Bed({
  p = [0, 0, 0],
  rot = [0, 0, 0],
  w = 6.0,
  l = 6.7,
  headColor = '#e3d8c6',
  duvet = '#f4efe7',
  throwColor = '#b58f5e',
  accent = '#c9a86a',
  accent2 = '#8d8b83',
  frameColor,
  tuft = 'channel',
  legs = true,
}) {
  const wd = useWood();
  const frameC = frameColor || wd.hex;
  const frameMap = frameColor ? undefined : wd.map;
  const hm = useMemo(() => getFabricTexture(headColor), [headColor]);
  const dm = useMemo(() => getFabricTexture(duvet), [duvet]);
  const tm = useMemo(() => getFabricTexture(throwColor), [throwColor]);
  const n = Math.max(5, Math.round(w / 0.62));
  const cw = (w + 0.34) / n;
  return (
    <group position={p} rotation={rot}>
      {/* legs */}
      {legs &&
        [-1, 1].map((sx) =>
          [-1, 1].map((sz) => (
            <B key={`${sx}${sz}`} p={[sx * (w / 2 - 0.12), 0.22, sz * (l / 2 - 0.22)]} s={[0.28, 0.44, 0.28]} c={BRASS} metal={0.8} rough={0.32} />
          ))
        )}
      {/* upholstered base */}
      <RB p={[0, 0.68, 0]} s={[w + 0.18, 0.74, l + 0.1]} radius={0.15} c={frameC} map={frameMap} rough={0.62} />
      {/* headboard panel */}
      <RB p={[0, 2.35, -l / 2 - 0.12]} s={[w + 0.5, 4.65, 0.36]} radius={0.15} c={headColor} map={hm} rough={0.95} />
      {/* vertical channel tufting */}
      {Array.from({ length: n }).map((_, i) => {
        const x = -(w + 0.34) / 2 + cw * (i + 0.5);
        return <RB key={i} p={[x, 2.42, -l / 2 + 0.1]} s={[cw - 0.035, 4.15, 0.24]} radius={0.16} c={headColor} map={hm} rough={0.95} />;
      })}
      {tuft === 'gold' && <B p={[0, 4.58, -l / 2 + 0.24]} s={[w + 0.42, 0.06, 0.05]} c={BRASS} metal={0.88} rough={0.25} />}
      {tuft === 'wing' && (
        <>
          <RB p={[-w / 2 - 0.16, 2.3, -l / 2 + 0.55]} s={[0.28, 4.3, 1.35]} radius={0.14} c={headColor} map={hm} rough={0.95} />
          <RB p={[w / 2 + 0.16, 2.3, -l / 2 + 0.55]} s={[0.28, 4.3, 1.35]} radius={0.14} c={headColor} map={hm} rough={0.95} />
        </>
      )}
      {/* mattress */}
      <RB p={[0, 1.14, 0.06]} s={[w - 0.16, 0.52, l - 0.22]} radius={0.2} c="#f3eee5" rough={0.92} />
      {/* duvet */}
      <RB p={[0, 1.46, l * 0.13]} s={[w + 0.02, 0.4, l * 0.72]} radius={0.22} c={duvet} map={dm} rough={0.96} />
      {/* duvet side drape */}
      <RB p={[w / 2 + 0.05, 1.22, l * 0.13]} s={[0.12, 0.82, l * 0.68]} radius={0.05} c={duvet} map={dm} rough={0.96} />
      <RB p={[-w / 2 - 0.05, 1.22, l * 0.13]} s={[0.12, 0.82, l * 0.68]} radius={0.05} c={duvet} map={dm} rough={0.96} />
      {/* throw at foot */}
      <RB p={[0, 1.68, l / 2 - 0.75]} s={[w + 0.06, 0.14, 1.0]} radius={0.06} c={throwColor} map={tm} rough={0.96} />
      <RB p={[w / 2 + 0.08, 1.32, l / 2 - 0.7]} s={[0.12, 0.86, 1.0]} radius={0.05} c={throwColor} map={tm} rough={0.96} />
      {/* sleeping pillows */}
      <RB p={[-w * 0.23, 1.93, -l / 2 + 1.02]} s={[w * 0.4, 0.3, 1.35]} radius={0.15} c="#f7f2ea" rough={0.95} r={[-0.28, 0.02, 0]} />
      <RB p={[w * 0.23, 1.93, -l / 2 + 1.02]} s={[w * 0.4, 0.3, 1.35]} radius={0.15} c="#f7f2ea" rough={0.95} r={[-0.28, -0.02, 0]} />
      {/* accent cushions */}
      <RB p={[-w * 0.23, 2.27, -l / 2 + 1.78]} s={[w * 0.3, 0.72, 0.32]} radius={0.14} c={accent} map={getFabricTexture(accent)} rough={0.95} r={[-0.38, 0.05, 0.02]} />
      <RB p={[w * 0.23, 2.27, -l / 2 + 1.78]} s={[w * 0.3, 0.72, 0.32]} radius={0.14} c={accent} map={getFabricTexture(accent)} rough={0.95} r={[-0.38, -0.05, -0.02]} />
      <RB p={[0, 2.05, -l / 2 + 2.12]} s={[w * 0.34, 0.46, 0.28]} radius={0.13} c={accent2} map={getFabricTexture(accent2)} rough={0.95} r={[-0.4, 0, 0]} />
    </group>
  );
}

export function Wardrobe({ p = [0, 0, 0], rot = [0, 0, 0], w = 7.0, h = 9.4, d = 0.64, style = 'fluted', color, frameColor, accent = BRASS }) {
  const wd = useWood();
  const doorC = color || wd.hex;
  const dmap = style === 'glass' || style === 'mirror' ? undefined : wd.map;
  const panels = Math.max(2, Math.round(w / 2.0));
  const pw = w / panels;
  return (
    <group position={p} rotation={rot}>
      <B p={[0, h / 2, 0]} s={[w, h, d]} c={wd.dark} map={wd.map} rough={0.55} />
      <B p={[0, h + 0.06, 0.02]} s={[w + 0.08, 0.12, d + 0.08]} c={frameColor || wd.dark} map={frameColor ? undefined : wd.map} rough={0.5} />
      <B p={[0, 0.12, 0.02]} s={[w + 0.04, 0.24, d + 0.04]} c={wd.dark} map={wd.map} rough={0.55} />
      {Array.from({ length: panels }).map((_, i) => {
        const x = -w / 2 + pw * (i + 0.5);
        if (style === 'glass') {
          return (
            <group key={i}>
              <B p={[x, h / 2 + 0.08, d / 2 + 0.02]} s={[pw - 0.08, h - 0.3, 0.07]} c="#3a3c3f" metal={0.75} rough={0.12} />
              <B p={[x, h / 2 + 0.08, d / 2 + 0.065]} s={[0.04, h - 0.34, 0.03]} c={frameColor || wd.hex} map={frameColor ? undefined : wd.map} metal={frameColor ? 0.2 : 0} rough={0.4} />
              <B p={[x + pw / 2 - 0.13, h * 0.52, d / 2 + 0.1]} s={[0.045, 2.2, 0.06]} c={accent} metal={0.88} rough={0.25} />
            </group>
          );
        }
        if (style === 'mirror') {
          return (
            <group key={i}>
              <B p={[x, h / 2 + 0.08, d / 2 + 0.03]} s={[pw - 0.08, h - 0.28, 0.06]} c={doorC} map={wd.map} rough={0.5} />
              <B p={[x, h / 2 + 0.25, d / 2 + 0.07]} s={[pw - 0.38, h - 1.2, 0.03]} c="#b8c1c6" metal={0.95} rough={0.08} />
              <B p={[x + pw / 2 - 0.15, h * 0.52, d / 2 + 0.1]} s={[0.045, 2.0, 0.055]} c={accent} metal={0.88} rough={0.25} />
            </group>
          );
        }
        const flutes = style === 'fluted' ? 6 : 0;
        return (
          <group key={i}>
            <B p={[x, h / 2 + 0.08, d / 2 + 0.03]} s={[pw - 0.08, h - 0.28, 0.07]} c={doorC} map={dmap} rough={0.5} />
            {Array.from({ length: flutes }).map((_, f) => (
              <RB
                key={f}
                p={[x - pw / 2 + 0.2 + (f + 0.5) * ((pw - 0.4) / flutes), h / 2 + 0.08, d / 2 + 0.1]}
                s={[(pw - 0.42) / flutes - 0.025, h - 0.42, 0.07]}
                radius={0.035}
                c={doorC}
                map={dmap}
                rough={0.48}
              />
            ))}
            <B p={[x + pw / 2 - 0.14, h * 0.52, d / 2 + 0.1]} s={[0.045, 2.1, 0.06]} c={accent} metal={0.88} rough={0.25} />
          </group>
        );
      })}
    </group>
  );
}

export function Bench({ p = [0, 0, 0], rot = [0, 0, 0], w = 3.8, d = 1.3, h = 1.55, color = '#d9c8b0', legColor = BRASS, leg = 'gold' }) {
  const wd = useWood();
  const lc = leg === 'gold' ? BRASS : wd.hex;
  return (
    <group position={p} rotation={rot}>
      {[-1, 1].map((sx) =>
        [-1, 1].map((sz) => (
          <B key={`${sx}${sz}`} p={[sx * (w / 2 - 0.22), (h - 0.3) / 2, sz * (d / 2 - 0.17)]} s={[0.09, h - 0.3, 0.09]} c={lc} metal={leg === 'gold' ? 0.85 : 0.1} rough={0.3} />
        ))
      )}
      <B p={[0, h - 0.42, 0]} s={[w, 0.12, d]} c={leg === 'gold' ? wd.hex : legColor} map={leg === 'gold' ? wd.map : undefined} rough={0.55} />
      <RB p={[0, h - 0.05, 0]} s={[w - 0.08, 0.48, d - 0.06]} radius={0.16} c={color} map={getFabricTexture(color)} rough={0.95} />
    </group>
  );
}

// ---------------------------------------------------------------------------
// Kitchen / bath / dining
// ---------------------------------------------------------------------------
export function DiningTable({ p = [0, 0, 0], w = 2.6, l = 4.2, h = 3.0 }) {
  const wd = useWood();
  return (
    <group position={p}>
      <RB p={[0, h, 0]} s={[w, 0.19, l]} radius={0.11} c={wd.hex} map={wd.map} rough={0.5} />
      {[-1, 1].map((s) => (
        <group key={s}>
          <B p={[0, (h - 0.15) / 2, s * (l / 2 - 0.5)]} s={[w * 0.62, h - 0.15, 0.22]} c={wd.dark} map={wd.map} rough={0.55} />
          <B p={[0, 0.12, s * (l / 2 - 0.5)]} s={[w * 0.74, 0.24, 0.5]} c={BRASS} metal={0.75} rough={0.32} />
        </group>
      ))}
      <B p={[0, 0.85, 0]} s={[0.18, 0.14, l - 1.6]} c={BRASS} metal={0.8} rough={0.3} />
    </group>
  );
}

export function Chair({ p = [0, 0, 0], rot = [0, 0, 0], seatColor = null, wood = true, w = 1.5, d = 1.65, backH = 3.0 }) {
  const wd = useWood();
  const d2 = useDecor();
  const sc = seatColor || d2.fabric.hex;
  const wc = wd.hex;
  const wmap = wd.map;
  return (
    <group position={p} rotation={rot}>
      {/* seat */}
      <RB p={[0, 1.52, 0.02]} s={[w - 0.1, 0.34, d - 0.14]} radius={0.14} c={sc} map={getFabricTexture(sc)} rough={0.95} />
      <B p={[0, 1.31, 0]} s={[w, 0.1, d]} c={wood ? wc : '#2d2a27'} map={wood ? wmap : undefined} rough={0.5} />
      {/* legs */}
      {[-1, 1].map((sx) =>
        [-1, 1].map((sz) => (
          <B key={`${sx}${sz}`} p={[sx * (w / 2 - 0.13), 0.68, sz * (d / 2 - 0.15)]} s={[0.1, 1.3, 0.1]} c={wood ? wc : '#2d2a27'} map={wood ? wmap : undefined} rough={0.5} />
        ))
      )}
      {/* back posts + curved back */}
      {[-1, 1].map((sx) => (
        <B key={sx} p={[sx * (w / 2 - 0.12), 2.2, -d / 2 + 0.1]} s={[0.1, 2.2, 0.1]} c={wood ? wc : '#2d2a27'} map={wood ? wmap : undefined} rough={0.5} r={[-0.07, 0, 0]} />
      ))}
      <RB p={[0, 2.35, -d / 2 + 0.05]} s={[w - 0.16, backH * 0.62, 0.22]} radius={0.11} c={sc} map={getFabricTexture(sc)} rough={0.95} r={[-0.1, 0, 0]} />
      {[-1, 1].map((sx) => (
        <RB key={sx} p={[sx * (w / 2 - 0.02), 1.9, -d / 2 + 0.12]} s={[0.12, 0.72, d * 0.72]} radius={0.08} c={wood ? wc : '#2d2a27'} map={wood ? wmap : undefined} rough={0.5} r={[-0.06, 0, 0]} />
      ))}
    </group>
  );
}

export function Counter({ p = [0, 0, 0], rot = [0, 0, 0], w = 6.0, d = 2.2, h = 2.9, cabinet = '#343230', top = '#e8e0d2', topMap, doorColor = null, style = 'handleless', handle = BRASS }) {
  const wd = useWood();
  const dc = doorColor || cabinet;
  const dm = doorColor ? wd.map : undefined;
  const panels = Math.max(2, Math.round(w / 2.0));
  const pw = (w - 0.1) / panels;
  return (
    <group position={p} rotation={rot}>
      {/* toe kick */}
      <B p={[0, 0.18, -0.05]} s={[w - 0.18, 0.36, d - 0.3]} c="#191817" rough={0.75} />
      {/* carcass */}
      <B p={[0, (h - 0.16) / 2 + 0.16, 0]} s={[w, h - 0.32, d - 0.12]} c="#262422" rough={0.6} />
      <B p={[0, h + 0.05, 0.04]} s={[w + 0.06, 0.18, d + 0.08]} c={topMap ? '#ffffff' : top} map={topMap} rough={0.26} metal={0.04} />
      {/* doors / drawers */}
      {Array.from({ length: panels }).map((_, i) => {
        const x = -w / 2 + 0.05 + pw * (i + 0.5);
        return (
          <group key={i}>
            <B p={[x, (h - 0.18) / 2 + 0.18, d / 2 - 0.02]} s={[pw - 0.05, h - 0.4, 0.09]} c={dc} map={dm} rough={0.46} />
            {style === 'handleless' ? (
              <B p={[x, h - 0.56, d / 2 + 0.045]} s={[pw - 0.14, 0.045, 0.045]} c={handle} metal={0.85} rough={0.28} />
            ) : (
              <B p={[x + (i % 2 ? -1 : 1) * (pw / 2 - 0.18), h * 0.55, d / 2 + 0.06]} s={[0.05, 1.2, 0.06]} c={handle} metal={0.88} rough={0.26} />
            )}
          </group>
        );
      })}
    </group>
  );
}

export function UpperCabinets({ p = [0, 0, 0], rot = [0, 0, 0], w = 5.5, h = 2.7, d = 1.2, color = '#343230', doorColor, underGlow = true }) {
  const wd = useWood();
  const dc = doorColor || color;
  const dm = doorColor ? wd.map : undefined;
  const panels = Math.max(2, Math.round(w / 1.6));
  const pw = w / panels;
  return (
    <group position={p} rotation={rot}>
      <B p={[0, h / 2, 0]} s={[w, h, d]} c={dc} map={dm} rough={0.46} />
      {Array.from({ length: panels }).map((_, i) => (
        <B key={i} p={[-w / 2 + pw * (i + 0.5), h / 2, d / 2 + 0.035]} s={[pw - 0.05, h - 0.08, 0.07]} c={dc} map={dm} rough={0.44} />
      ))}
      {underGlow && <Glow p={[0, -0.03, d / 2 - 0.16]} s={[w - 0.25, 0.05, 0.09]} c="#ffcf8f" ei={2.4} />}
    </group>
  );
}

export function Fridge({ p = [0, 0, 0 ], rot = [0, 0, 0], w = 2.75, d = 2.5, h = 8.3 }) {
  return (
    <group position={p} rotation={rot}>
      <B p={[0, h / 2, 0]} s={[w, h, d]} c="#3c3e42" metal={0.72} rough={0.34} />
      <B p={[0, h * 0.66, d / 2 + 0.025]} s={[w - 0.07, h * 0.62, 0.06]} c="#45484d" metal={0.78} rough={0.28} />
      <B p={[0, h * 0.2, d / 2 + 0.025]} s={[w - 0.07, h * 0.3, 0.06]} c="#42454a" metal={0.78} rough={0.28} />
      <B p={[w / 2 - 0.24, h * 0.58, d / 2 + 0.08]} s={[0.055, 2.6, 0.07]} c={BRASS} metal={0.88} rough={0.25} />
      <B p={[w / 2 - 0.24, h * 0.19, d / 2 + 0.08]} s={[0.055, 1.2, 0.07]} c={BRASS} metal={0.88} rough={0.25} />
      <B p={[w / 2 - 0.24, h * 0.86, d / 2 + 0.035]} s={[0.26, 0.5, 0.05]} c="#16181b" metal={0.3} rough={0.2} />
    </group>
  );
}

export function TallOven({ p = [0, 0, 0 ], rot = [0, 0, 0], w = 2.3, d = 2.55, h = 8.3 }) {
  const wd = useWood();
  return (
    <group position={p} rotation={rot}>
      <B p={[0, h / 2, 0]} s={[w, h, d]} c="#2c2a28" rough={0.5} />
      <B p={[0, h / 2, d / 2 + 0.03]} s={[w - 0.06, 2.95, 0.08]} c={wd.hex} map={wd.map} rough={0.46} />
      <B p={[0, h - 1.65, d / 2 + 0.03]} s={[w - 0.06, 2.95, 0.08]} c={wd.hex} map={wd.map} rough={0.46} />
      {/* oven */}
      <B p={[0, 4.85, d / 2 + 0.07]} s={[w - 0.18, 2.15, 0.08]} c="#131518" metal={0.5} rough={0.16} />
      <B p={[0, 5.45, d / 2 + 0.12]} s={[w - 0.5, 0.42, 0.04]} c="#24282d" metal={0.6} rough={0.12} em="#ffb25e" ei={0.35} />
      <B p={[0, 4.12, d / 2 + 0.14]} s={[w - 0.34, 0.07, 0.08]} c={BRASS} metal={0.9} rough={0.24} />
      {/* microwave */}
      <B p={[0, 6.7, d / 2 + 0.07]} s={[w - 0.18, 1.25, 0.08]} c="#15171a" metal={0.5} rough={0.16} />
      <B p={[0, 6.75, d / 2 + 0.12]} s={[w - 0.48, 0.62, 0.04]} c="#23272c" metal={0.6} rough={0.12} em="#ffb25e" ei={0.25} />
      <B p={[0, 6.2, d / 2 + 0.14]} s={[w - 0.34, 0.06, 0.08]} c={BRASS} metal={0.9} rough={0.24} />
    </group>
  );
}

// ---------------------------------------------------------------------------
// Bathroom fixtures
// ---------------------------------------------------------------------------
export function Vanity({ p = [0, 0, 0], rot = [0, 0, 0], w = 2.7, d = 1.6, h = 2.65, top = '#e7dfd2', cabinet = '#4b3b2e', basin = 'round', mirror = true, mirrorR = 1.05, mirrorY = 4.7, glow = true }) {
  const wd = useWood();
  return (
    <group position={p} rotation={rot}>
      {/* wall-hung cabinet */}
      <RB p={[0, h - 0.68, 0.06]} s={[w, 1.0, d]} radius={0.07} c={cabinet} map={wd.map} rough={0.52} />
      <B p={[0, h + 0.04, 0.08]} s={[w + 0.08, 0.16, d + 0.1]} c={top} rough={0.28} metal={0.05} />
      {/* drawer lines + brass pulls */}
      <B p={[0, h - 0.68, d / 2 + 0.075]} s={[0.04, 0.92, 0.03]} c={BRASS} metal={0.85} rough={0.28} />
      <B p={[-w / 4, h - 0.25, d / 2 + 0.1]} s={[0.9, 0.045, 0.05]} c={BRASS} metal={0.88} rough={0.26} />
      <B p={[w / 4, h - 0.25, d / 2 + 0.1]} s={[0.9, 0.045, 0.05]} c={BRASS} metal={0.88} rough={0.26} />
      <Glow p={[0, h - 1.2, d / 2 - 0.1]} s={[w - 0.4, 0.05, 0.08]} c="#ffd39a" ei={2.2} />
      {/* vessel basin */}
      {basin === 'round' ? (
        <>
          <Cyl p={[0, h + 0.42, 0.12]} rt={0.68} rb={0.52} h={0.62} seg={32} c="#f3f0ea" rough={0.22} metal={0.02} />
          <Cyl p={[0, h + 0.74, 0.12]} rt={0.58} rb={0.58} h={0.04} seg={32} c="#d8d2c8" rough={0.35} />
        </>
      ) : (
        <>
          <RB p={[0, h + 0.32, 0.12]} s={[w * 0.6, 0.56, d * 0.58]} radius={0.18} c="#f3f0ea" rough={0.22} />
          <RB p={[0, h + 0.58, 0.12]} s={[w * 0.5, 0.06, d * 0.44]} radius={0.05} c="#cfc9be" rough={0.35} />
        </>
      )}
      {/* wall-mounted brass faucet */}
      <Cyl p={[0, h + 1.05, -d / 2 + 0.15]} rt={0.055} rb={0.055} h={0.8} seg={12} r={[Math.PI / 2, 0, 0]} c={BRASS} metal={0.9} rough={0.24} />
      <Cyl p={[0, h + 0.85, 0.48]} rt={0.05} rb={0.05} h={0.42} seg={12} c={BRASS} metal={0.9} rough={0.24} />
      <Sph p={[0, h + 1.05, -d / 2 + 0.2]} radius={0.11} c={BRASS} metal={0.9} rough={0.25} />
      {/* soap bottle & tray */}
      <B p={[w * 0.3, h + 0.2, 0.15]} s={[0.55, 0.08, 0.38]} c="#c9a86a" metal={0.5} rough={0.4} />
      <Cyl p={[w * 0.36, h + 0.5, 0.16]} rt={0.11} rb={0.13} h={0.5} seg={14} c="#e7dccb" rough={0.4} />
      <Cyl p={[w * 0.36, h + 0.8, 0.16]} rt={0.06} rb={0.06} h={0.12} seg={10} c={BRASS} metal={0.9} rough={0.25} />
      {mirror && (
        <group position={[0, mirrorY, -d / 2 + 0.02]}>
          {glow && <Torus r={mirrorR + 0.14} tube={0.035} c="#ffd9a0" metal={0} rough={0.4} cast={false} />}
          <Torus r={mirrorR} tube={0.055} c={BRASS} metal={0.88} rough={0.26} />
          <mesh position={[0, 0, 0.01]}>
            <circleGeometry args={[mirrorR - 0.02, 48]} />
            <meshStandardMaterial color="#c4cdd1" metalness={1} roughness={0.06} envMapIntensity={1.5} />
          </mesh>
        </group>
      )}
    </group>
  );
}

export function Toilet({ p = [0, 0, 0], rot = [0, 0, 0], wall = true }) {
  return (
    <group position={p} rotation={rot}>
      <RB p={[0, 1.2, 0.2]} s={[1.2, 0.66, 1.8]} radius={0.32} c="#f5f2ec" rough={0.22} />
      <RB p={[0, 1.58, 0.32]} s={[1.16, 0.14, 1.72]} radius={0.22} c="#f7f4ef" rough={0.2} />
      {!wall && <Cyl p={[0, 0.55, -0.28]} rt={0.34} rb={0.42} h={1.0} seg={20} c="#f3f0ea" rough={0.24} />}
      {/* flush plate */}
      <B p={[0, 2.55, -0.62]} s={[0.72, 0.46, 0.05]} c="#c7a467" metal={0.78} rough={0.28} />
      <B p={[0, 2.55, -0.592]} s={[0.26, 0.26, 0.02]} c="#3b3631" metal={0.5} rough={0.3} />
    </group>
  );
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------
export function shadeHex(hex, amt) {
  if (!hex || hex[0] !== '#') return hex;
  const n = parseInt(hex.slice(1), 16);
  const r = Math.max(0, Math.min(255, (n >> 16) + amt));
  const g = Math.max(0, Math.min(255, ((n >> 8) & 255) + amt));
  const b = Math.max(0, Math.min(255, (n & 255) + amt));
  return `#${[r, g, b].map((v) => v.toString(16).padStart(2, '0')).join('')}`;
}
