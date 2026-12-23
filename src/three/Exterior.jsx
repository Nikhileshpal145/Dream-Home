import React, { useMemo } from 'react';
import { B, RB, Cyl, Sph, Torus, Glow, Sconce, Plant, Shrub, GlassMat, useDecor } from './core.jsx';
import { Armchair, CoffeeTable, useWood } from './Furniture.jsx';
import { getStoneTexture, getFloorTexture, getFabricTexture, getPlasterTexture } from './textures.js';
import { G, GC, F, FC, ROOF, PARA, BRASS } from './Structure.jsx';

// ---------------------------------------------------------------------------
// Balcony front: glass balustrade, stone kerb, timber canopy & LED soffit
// ---------------------------------------------------------------------------
export function BalconyFront() {
  const { wood } = useWood();
  const stone = useMemo(() => getStoneTexture(), []);
  const panels = 8;
  const span = 37.4;
  const pw = span / panels;
  const railZ = 22.08;
  const glassH = 3.05;
  const gy = F + 0.3 + glassH / 2;

  return (
    <group>
      {/* stone kerb under the glazing */}
      <B p={[0, F + 0.14, 22.17]} s={[38, 0.28, 0.44]} c="#ffffff" map={stone} rough={0.68} />
      <B p={[0, F + 0.3, 22.17]} s={[38.06, 0.06, 0.1]} c={BRASS} metal={0.86} rough={0.28} />

      {/* front glass panels */}
      {Array.from({ length: panels }).map((_, i) => {
        const cx = -span / 2 + pw * (i + 0.5);
        return (
          <mesh key={i} position={[cx, gy, railZ]} renderOrder={3}>
            <boxGeometry args={[pw - 0.16, glassH, 0.055]} />
            <GlassMat tint="#cfe6ee" />
          </mesh>
        );
      })}
      {Array.from({ length: panels + 1 }).map((_, i) => (
        <B key={i} p={[-span / 2 + pw * i, F + 0.26 + (glassH + 0.12) / 2, railZ]} s={[0.085, glassH + 0.14, 0.1]} c={BRASS} metal={0.9} rough={0.24} />
      ))}
      <Cyl p={[0, F + 3.44, railZ]} rt={0.09} rb={0.09} h={38.05} seg={14} r={[0, 0, Math.PI / 2]} c={BRASS} metal={0.9} rough={0.24} />
      <B p={[0, F + 0.37, railZ]} s={[37.7, 0.07, 0.12]} c={BRASS} metal={0.9} rough={0.24} />

      {/* side glass returns */}
      {[-1, 1].map((sx) => (
        <group key={sx}>
          {Array.from({ length: 2 }).map((_, i) => (
            <mesh key={i} position={[sx * 18.78, gy, 17.42 + 2.36 + i * 2.34]} renderOrder={3}>
              <boxGeometry args={[0.055, glassH, 2.18]} />
              <GlassMat tint="#cfe6ee" />
            </mesh>
          ))}
          <B p={[sx * 18.78, F + 0.26 + (glassH + 0.12) / 2, 19.32]} s={[0.085, glassH + 0.14, 0.1]} c={BRASS} metal={0.9} rough={0.24} />
          <B p={[sx * 18.78, F + 0.26 + (glassH + 0.12) / 2, 22.06]} s={[0.085, glassH + 0.14, 0.1]} c={BRASS} metal={0.9} rough={0.24} />
          <B p={[sx * 18.78, F + 0.26 + (glassH + 0.12) / 2, 16.62]} s={[0.085, glassH + 0.14, 0.1]} c={BRASS} metal={0.9} rough={0.24} />
          <Cyl p={[sx * 18.78, F + 3.44, 19.34]} rt={0.09} rb={0.09} h={5.55} seg={14} r={[Math.PI / 2, 0, 0]} c={BRASS} metal={0.9} rough={0.24} />
        </group>
      ))}

      {/* balcony soffit front fascia */}
      <B p={[0, GC + 0.27, 22.36]} s={[38.1, 0.62, 0.16]} c="#ffffff" map={stone} rough={0.66} />
      <B p={[0, GC + 0.27, 22.28]} s={[37.6, 0.38, 0.2]} c="#ffffff" map={wood.map} rough={0.5} />
      <Glow p={[0, GC + 0.03, 22.2]} s={[36.8, 0.05, 0.06]} ei={1.8} />

      {/* ---- timber canopy over the rear 4 ft of the balcony ---- */}
      <B p={[0, 22.12, 18.4]} s={[38.1, 0.5, 4.05]} c="#ffffff" map={getPlasterCream()} rough={0.86} />
      <B p={[0, 22.02, 20.45]} s={[38.3, 0.74, 0.2]} c="#ffffff" map={wood.dark ? wood.map : wood.map} rough={0.5} />
      <B p={[0, 22.41, 20.45]} s={[38.36, 0.07, 0.24]} c={BRASS} metal={0.86} rough={0.28} />
      {/* dark soffit backing + timber slats */}
      <B p={[0, 21.83, 18.4]} s={[37.8, 0.08, 3.86]} c="#2c221b" rough={0.85} />
      {Array.from({ length: 11 }).map((_, i) => (
        <B key={i} p={[0, 21.72, 16.82 + i * 0.316]} s={[37.7, 0.13, 0.2]} c="#ffffff" map={wood.map} rough={0.48} />
      ))}
      {/* warm LED lines recessed between the slats */}
      <Glow p={[0, 21.64, 17.3]} s={[36.6, 0.035, 0.06]} ei={2.2} />
      <Glow p={[0, 21.64, 19.05]} s={[36.6, 0.035, 0.06]} ei={2.2} />
      <Glow p={[0, 21.64, 20.3]} s={[36.6, 0.035, 0.06]} ei={2.4} />
      {/* slim canopy columns on the open edge */}
      {[-18.5, 18.5].map((x) => (
        <group key={x}>
          <B p={[x, (F + 21.85) / 2, 20.05]} s={[0.52, 21.85 - F, 0.52]} c="#ffffff" map={stone} rough={0.66} />
          <B p={[x, F + 0.4, 20.05]} s={[0.62, 0.3, 0.62]} c={BRASS} metal={0.86} rough={0.28} />
          <B p={[x, F + 6.0, 20.05]} s={[0.58, 0.09, 0.58]} c={BRASS} metal={0.86} rough={0.28} />
          <B p={[x, 21.83, 20.05]} s={[0.66, 0.24, 0.66]} c="#ffffff" map={wood.map} rough={0.5} />
        </group>
      ))}
    </group>
  );
}

let _cream = null;
function getPlasterCream() {
  if (!_cream) _cream = getPlasterTexture('#eadfcd');
  return _cream;
}

// ---------------------------------------------------------------------------
// Entrance portal frame, downlights, sconces and steps
// ---------------------------------------------------------------------------
export function EntrancePortal() {
  const stone = useMemo(() => getStoneTexture(), []);
  const { wood } = useWood();
  const zP = 16.78;
  const pierW = 1.1;
  const piers = [-3.5, 9.2];
  return (
    <group>
      {piers.map((x) => (
        <group key={x}>
          <B p={[x, (G + 9.55) / 2, zP]} s={[pierW, 9.55 - G, 0.95]} c="#ffffff" map={stone} rough={0.66} />
          <B p={[x, G + 1.4, zP + 0.49]} s={[pierW - 0.22, 2.6, 0.05]} c="#ffffff" map={wood.map} rough={0.5} />
          <B p={[x, G + 0.42, zP + 0.48]} s={[pierW + 0.08, 0.2, 0.1]} c={BRASS} metal={0.88} rough={0.26} />
          <B p={[x, 9.3, zP + 0.48]} s={[pierW + 0.08, 0.2, 0.1]} c={BRASS} metal={0.88} rough={0.26} />
          <Sconce p={[x, G + 6.1, zP + 0.52]} scale={2.0} />
          <Sconce p={[x, G + 4.6, zP + 0.52]} scale={1.3} vertical={false} />
        </group>
      ))}
      {/* entablature + timber soffit */}
      <B p={[2.85, (9.58 + 10.6) / 2, zP + 0.02]} s={[13.9, 10.6 - 9.58, 1.02]} c="#ffffff" map={stone} rough={0.66} />
      <B p={[2.85, 9.53, zP - 0.06]} s={[12.6, 0.12, 0.86]} c="#ffffff" map={wood.map} rough={0.5} />
      <B p={[2.85, 9.57, zP + 0.53]} s={[13.6, 0.1, 0.08]} c={BRASS} metal={0.88} rough={0.26} />
      {/* recessed downlights */}
      {[-1.7, 0.7, 3.0, 5.3, 7.6].map((x, i) => (
        <group key={i}>
          <Cyl p={[x, 9.49, zP + 0.1]} rt={0.19} rb={0.19} h={0.04} seg={20} c="#1e1c1a" rough={0.5} />
          <Cyl p={[x, 9.46, zP + 0.1]} rt={0.14} rb={0.14} h={0.03} seg={20} c="#ffe0b0" em="#ffd9a0" ei={2.6 + 0.4} rough={0.4} cast={false} />
        </group>
      ))}
      {/* brass house plaque */}
      <B p={[9.2, G + 3.1, zP + 0.53]} s={[0.62, 0.78, 0.05]} c={BRASS} metal={0.9} rough={0.24} />
      <B p={[9.2, G + 3.24, zP + 0.56]} s={[0.4, 0.05, 0.02]} c="#2a2521" rough={0.5} />
      <B p={[9.2, G + 3.05, zP + 0.56]} s={[0.4, 0.05, 0.02]} c="#2a2521" rough={0.5} />
      <B p={[9.2, G + 2.86, zP + 0.56]} s={[0.28, 0.05, 0.02]} c="#2a2521" rough={0.5} />

      {/* broad travertine steps */}
      <B p={[2.85, 0.085, 18.3]} s={[14.9, 0.17, 3.4]} c="#cfc1aa" map={stoneStep()} rough={0.7} />
      <B p={[2.85, 0.255, 17.9]} s={[14.1, 0.17, 2.8]} c="#d7cab4" map={stoneStep()} rough={0.7} />
      <B p={[2.85, 0.42, 17.45]} s={[13.2, 0.16, 2.2]} c="#dfd3bf" map={stoneStep()} rough={0.68} />
      <Glow p={[2.85, 0.19, 19.94]} s={[13.6, 0.045, 0.05]} ei={1.8} />
      <Glow p={[2.85, 0.36, 19.24]} s={[12.9, 0.04, 0.05]} ei={1.6} />
    </group>
  );
}

let _stepTex = null;
function stoneStep() {
  if (!_stepTex) _stepTex = getFloorTexture('travertine', 3.2, 14, 3.2, true);
  return _stepTex;
}

// ---------------------------------------------------------------------------
// Covered sit-out under Bedroom 5: columns, louvre screen, lounge seating
// ---------------------------------------------------------------------------
export function SitOut() {
  const stone = useMemo(() => getStoneTexture(), []);
  const { wood } = useWood();
  const colZ = [-7.3, 0.4, 8.1, 15.7];
  return (
    <group>
      {/* stone-clad structural columns */}
      {colZ.map((z) => (
        <group key={z}>
          <B p={[18.3, (G + GC) / 2, z]} s={[0.72, GC - G, 0.72]} c="#ffffff" map={stone} rough={0.66} />
          <B p={[18.3, G + 3.1, z]} s={[0.8, 0.12, 0.8]} c={BRASS} metal={0.86} rough={0.28} />
          <B p={[18.3, F - 0.08, z]} s={[0.86, 0.18, 0.86]} c="#d9cdb8" rough={0.62} />
        </group>
      ))}
      {/* timber louvre screen along the east edge */}
      <B p={[18.83, (G + GC) / 2, 9.1]} s={[0.12, GC - G, 12.9]} c="#2b211a" rough={0.85} />
      {Array.from({ length: 30 }).map((_, i) => (
        <B key={i} p={[18.74, (G + GC) / 2, 2.85 + i * 0.43]} s={[0.2, GC - G - 0.5, 0.15]} c="#ffffff" map={wood.map} rough={0.5} />
      ))}
      <B p={[18.74, G + 0.42, 9.1]} s={[0.26, 0.16, 12.9]} c="#ffffff" map={wood.map} rough={0.5} />
      <B p={[18.74, G + 0.9, 9.1]} s={[0.3, 0.1, 12.9]} c="#ffffff" map={wood.map} rough={0.5} />
      <Glow p={[18.66, F - 0.32, 9.1]} s={[0.05, 0.05, 12.4]} ei={1.8} />

      {/* lounge seating */}
      <RB p={[14.3, G + 0.04, 8.6]} s={[7.6, 0.08, 6.4]} radius={0.08} c="#b7a890" map={getFabricTexture('#b7a890')} rough={0.96} />
      <Armchair p={[12.8, G, 7.1]} rot={[0, 0.75, 0]} w={2.5} d={2.65} color="#c9bca6" accent="#8d9b84" />
      <Armchair p={[15.8, G, 7.1]} rot={[0, -0.75, 0]} w={2.5} d={2.65} color="#c9bca6" accent="#8d9b84" />
      <CoffeeTable p={[14.3, G, 9.3]} w={2.5} d={2.5} shape="round" top="#d9cbb6" base={BRASS} h={1.3} />
      <Cyl p={[14.3, G + 1.52, 9.3]} rt={0.34} rb={0.28} h={0.4} seg={22} c="#b9935c" rough={0.38} />
      <Plant p={[12.1, G, 13.7]} variant="areca" scale={1.1} pot="#3d3a36" rotation={0.5} accent />
      <Plant p={[16.9, G, 13.9]} variant="fiddle" scale={1.05} pot="#cdbfa9" rotation={2.0} />
      <Plant p={[11.9, G, 0.9]} variant="snake" scale={1.05} pot="#d4c6b0" rotation={0.3} />
      <Sconce p={[9.72, G + 5.4, 4.6]} r={[0, Math.PI / 2, 0]} scale={1.5} />
    </group>
  );
}

// ---------------------------------------------------------------------------
// Facade accents: stone base bands, stone corner trims, timber louvre panels
// ---------------------------------------------------------------------------
export function FacadeAccents() {
  const stone = useMemo(() => getStoneTexture(), []);
  const { wood } = useWood();
  return (
    <group>
      {/* charcoal stone base / plinth bands */}
      <B p={[-18.97, 1.26, -3.0]} s={[0.14, 1.52, 38.7]} c="#ffffff" map={stone} rough={0.66} />
      <B p={[0, 1.26, -22.37]} s={[38.2, 1.52, 0.14]} c="#ffffff" map={stone} rough={0.66} />
      <B p={[18.97, 1.26, -15.4]} s={[0.14, 1.52, 13.9]} c="#ffffff" map={stone} rough={0.66} />
      <B p={[-11.55, 1.26, 16.37]} s={[15.0, 1.52, 0.14]} c="#ffffff" map={stone} rough={0.66} />
      <B p={[10.33, 1.26, 16.37]} s={[1.15, 1.52, 0.14]} c="#ffffff" map={stone} rough={0.66} />
      <B p={[-18.97, G + 1.56, -3.0]} s={[0.17, 0.07, 38.72]} c={BRASS} metal={0.85} rough={0.3} />
      <B p={[-11.55, G + 1.56, 16.39]} s={[15.0, 0.07, 0.17]} c={BRASS} metal={0.85} rough={0.3} />

      {/* stone corner pilasters (ground + first) */}
      {[-1, 1].map((sx) => (
        <group key={sx}>
          <B p={[sx * 18.5, (G + FC) / 2, 16.38]} s={[1.05, FC - G, 0.15]} c="#ffffff" map={stone} rough={0.66} />
          <B p={[sx * 18.94, (G + FC) / 2, 16.02]} s={[0.16, FC - G, 1.05]} c="#ffffff" map={stone} rough={0.66} />
          <B p={[sx * 18.5, (G + FC) / 2, -22.37]} s={[1.15, FC - G, 0.15]} c="#ffffff" map={stone} rough={0.66} />
        </group>
      ))}
      {/* slim brass corner reveal */}
      <B p={[-18.72, (F + FC) / 2 + 4.6, 16.47]} s={[0.05, 0.08, 0.06]} c={BRASS} metal={0.88} rough={0.26} />

      {/* timber louvre feature panel between kitchen window and passage window */}
      <B p={[-10.1, 6.85, 16.37]} s={[4.5, 7.0, 0.1]} c="#2b211a" rough={0.86} />
      {Array.from({ length: 14 }).map((_, i) => (
        <B key={i} p={[-12.24 + i * 0.33, 6.9, 16.46]} s={[0.17, 6.9, 0.2]} c="#ffffff" map={wood.map} rough={0.5} />
      ))}
      <B p={[-10.1, 10.42, 16.46]} s={[4.6, 0.12, 0.26]} c={BRASS} metal={0.86} rough={0.28} />
      <B p={[-10.1, 3.38, 16.46]} s={[4.6, 0.12, 0.26]} c={BRASS} metal={0.86} rough={0.28} />

      {/* first floor timber louvre panels flanking the gallery doors */}
      {[-7.35, 7.35].map((x) => (
        <group key={x}>
          <B p={[x, F + 4.85, 16.37]} s={[1.8, 8.7, 0.1]} c="#2b211a" rough={0.86} />
          {Array.from({ length: 6 }).map((_, i) => (
            <B key={i} p={[x - 0.75 + i * 0.3, F + 4.9, 16.46]} s={[0.15, 8.55, 0.2]} c="#ffffff" map={wood.map} rough={0.5} />
          ))}
        </group>
      ))}

      {/* first-floor charcoal stone spandrel under the balcony highlight */}
      <B p={[0, FC - 0.1, 16.39]} s={[38.2, 0.2, 0.14]} c={BRASS} metal={0.86} rough={0.3} />

      {/* rear & side charcoal accent fins */}
      {[-1, 1].map((sx) => (
        <group key={sx}>
          {[-19.07, -22.28].map((z, k) => (
            <B key={k} p={[sx * 13.0, (G + FC) / 2, z]} s={[0.42, FC - G, 0.2]} c="#ffffff" map={stone} rough={0.66} />
          ))}
          <B p={[sx * 18.97, (G + FC) / 2, -17.8]} s={[0.16, FC - G, 0.5]} c="#ffffff" map={stone} rough={0.66} />
          <B p={[sx * 18.97, (G + FC) / 2, 4.6]} s={[0.16, FC - G, 0.5]} c="#ffffff" map={stone} rough={0.66} />
        </group>
      ))}
    </group>
  );
}
