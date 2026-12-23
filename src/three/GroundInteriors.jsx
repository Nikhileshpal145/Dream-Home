import React, { useMemo } from 'react';
import { B, RB, Cyl, Sph, Torus, Glow, RoomLight, Cove, Sconce, Plant, Tree, GlassMat } from './core.jsx';
import {
  Sofa, Armchair, CoffeeTable, SideTable, TableLamp, FloorLamp, TVUnit, Art, Rug, Chandelier, Fan,
  Chair, Counter, CurtainsZ, DiningTable, Fridge, Pendant, TallOven, Toilet, UpperCabinets, Vanity,
  useWood, shadeHex,
} from './Furniture.jsx';
import { getFloorTexture, getFabricTexture, getJaaliTexture } from './textures.js';
import { DIM } from '../data/house.js';
import { BRASS, StylingBowl, Vase, LEDBar } from './helpers.jsx';

const G = DIM.groundY;
const GC = DIM.groundTop;
const BLUE = '#50657d';

// ===========================================================================
// AANGAN — open-to-sky courtyard, 15 × 14 ft
// ===========================================================================
export function AanganInterior() {
  const d = useDecorSafe();
  const { wood } = useWood();
  const jaali = useMemo(() => getJaaliTexture(), []);
  const fmap = useMemo(() => getFabricTexture(d.fabric.hex), [d.fabric.hex]);
  const stone = '#d3c5b1';
  const panelsZ = [5.15, 8.8, 12.45];

  const bench = (x, z, len, alongZ, pillowA, pillowB) => (
    <group>
      {alongZ ? (
        <>
          <B p={[x, G + 0.38, z]} s={[1.06, 0.76, len]} c={stone} rough={0.72} />
          <B p={[x - 0.08, G + 0.78, z]} s={[1.16, 0.12, len + 0.1]} c="#c2b39d" rough={0.68} />
          <RB p={[x + 0.02, G + 1.03, z]} s={[1.0, 0.46, len - 0.18]} radius={0.14} c={d.fabric.hex} map={fmap} rough={0.95} />
          <RB p={[x - 0.02, G + 1.58, z - len / 2 + 0.65]} s={[0.34, 0.72, 0.78]} radius={0.14} c={pillowA} map={getFabricTexture(pillowA)} rough={0.95} r={[0.1, 0, 0.32]} />
          <RB p={[x - 0.02, G + 1.58, z + len / 2 - 0.65]} s={[0.34, 0.72, 0.78]} radius={0.14} c={pillowB} map={getFabricTexture(pillowB)} rough={0.95} r={[-0.1, 0, 0.32]} />
        </>
      ) : (
        <>
          <B p={[x, G + 0.38, z]} s={[len, 0.76, 0.98]} c={stone} rough={0.72} />
          <B p={[x, G + 0.78, z - 0.06]} s={[len + 0.1, 0.12, 1.08]} c="#c2b39d" rough={0.68} />
          <RB p={[x, G + 1.03, z + 0.02]} s={[len - 0.18, 0.46, 0.94]} radius={0.14} c={d.fabric.hex} map={fmap} rough={0.95} />
          <RB p={[x - len / 2 + 0.62, G + 1.58, z - 0.02]} s={[0.76, 0.72, 0.34]} radius={0.14} c={pillowA} map={getFabricTexture(pillowA)} rough={0.95} r={[0.32, 0, 0.08]} />
          <RB p={[x + len / 2 - 0.62, G + 1.58, z - 0.02]} s={[0.76, 0.72, 0.34]} radius={0.14} c={pillowB} map={getFabricTexture(pillowB)} rough={0.95} r={[0.32, 0, -0.08]} />
        </>
      )}
    </group>
  );

  return (
    <group>
      {/* fluted circular planter under the open sky */}
      <Tree p={[2.2, G, 8.8]} h={11.2} canopy={2.9} seed={3} pot />
      {Array.from({ length: 26 }).map((_, i) => {
        const a = (i / 26) * Math.PI * 2;
        return <Cyl key={i} p={[2.2 + Math.cos(a) * 2.08, G + 0.5, 8.8 + Math.sin(a) * 2.08]} rt={0.075} rb={0.075} h={0.9} seg={8} c="#c8b9a2" rough={0.72} />;
      })}
      <Torus p={[2.2, G + 0.035, 8.8]} r={2.78} tube={0.04} rs={[Math.PI / 2, 0, 0]} c={BRASS} cast={false} />
      <Torus p={[2.2, G + 0.035, 8.8]} r={3.35} tube={0.022} rs={[Math.PI / 2, 0, 0]} c="#b9a37f" metal={0.5} cast={false} />

      {/* stone benches with slatted walnut back panels */}
      {bench(-3.8, 5.55, 4.7, true, '#8d9b83', '#c99076')}
      <B p={[-4.28, G + 3.05, 5.55]} s={[0.1, 3.55, 4.85]} c={wood.hex} map={wood.map} rough={0.55} />
      {Array.from({ length: 17 }).map((_, i) => (
        <B key={i} p={[-4.2, G + 3.1, 3.3 + i * 0.28]} s={[0.09, 3.3, 0.13]} c={i % 2 ? wood.light : wood.hex} map={wood.map} rough={0.5} />
      ))}
      <Glow p={[-4.24, G + 4.88, 5.55]} s={[0.05, 0.05, 4.5]} ei={1.8} />

      {bench(7.7, 15.34, 3.4, false, '#c99076', '#8d9b83')}
      <B p={[7.7, G + 3.05, 15.8]} s={[3.55, 3.55, 0.1]} c={wood.hex} map={wood.map} rough={0.55} />
      {Array.from({ length: 13 }).map((_, i) => (
        <B key={i} p={[6.05 + i * 0.275, G + 3.1, 15.72]} s={[0.13, 3.3, 0.09]} c={i % 2 ? wood.light : wood.hex} map={wood.map} rough={0.5} />
      ))}
      <Glow p={[7.7, G + 4.88, 15.76]} s={[3.2, 0.05, 0.05]} ei={1.8} />

      {/* backlit laser-cut jaali feature wall */}
      {panelsZ.map((zc, i) => (
        <group key={i}>
          <mesh position={[10.43, G + 4.85, zc]} rotation={[0, -Math.PI / 2, 0]}>
            <planeGeometry args={[2.66, 6.4]} />
            <meshStandardMaterial map={jaali} emissiveMap={jaali} emissive="#ffd29a" emissiveIntensity={0.55 + d.glow * 0.7} roughness={0.5} metalness={0.2} toneMapped={false} />
          </mesh>
          <B p={[10.37, G + 4.85, zc - 1.4]} s={[0.22, 6.84, 0.16]} c={wood.dark} map={wood.map} rough={0.5} />
          <B p={[10.37, G + 4.85, zc + 1.4]} s={[0.22, 6.84, 0.16]} c={wood.dark} map={wood.map} rough={0.5} />
          <B p={[10.37, G + 1.52, zc]} s={[0.22, 0.16, 2.96]} c={wood.dark} map={wood.map} rough={0.5} />
          <B p={[10.37, G + 8.18, zc]} s={[0.22, 0.16, 2.96]} c={wood.dark} map={wood.map} rough={0.5} />
          <Glow p={[10.45, G + 8.32, zc]} s={[0.04, 0.045, 2.7]} ei={2.2} color="#ffd29a" />
        </group>
      ))}
      <B p={[10.4, G + 4.85, 3.48]} s={[0.24, 8.3, 0.32]} c={wood.dark} map={wood.map} rough={0.5} />
      <B p={[10.4, G + 4.85, 14.12]} s={[0.24, 8.3, 0.32]} c={wood.dark} map={wood.map} rough={0.5} />

      {/* tropical planting */}
      <Plant p={[-3.9, G, 2.75]} variant="areca" scale={1.15} pot="#cbbda8" rotation={0.4} />
      <Plant p={[9.65, G, 2.9]} variant="palm" scale={1.12} pot="#3c3935" rotation={1.2} accent />
      <Plant p={[-3.85, G, 13.4]} variant="fiddle" scale={1.0} pot="#cbbda8" rotation={2.1} />
      <Plant p={[9.7, G, 14.45]} variant="areca" scale={1.0} pot="#cbbda8" rotation={0.2} accent />
      <Plant p={[-2.8, G, 12.1]} variant="snake" scale={0.85} pot="#3a3733" rotation={0.5} />
      <Plant p={[7.4, G, 4.35]} variant="bonsai" scale={0.9} pot="#cbbda8" rotation={0.9} />
      <Plant p={[7.55, G, 13.85]} variant="bonsai" scale={0.85} pot="#d8ccb8" rotation={2.4} />

      {/* wall sconces & subtle warmth */}
      <Sconce p={[-4.34, G + 5.6, 12.9]} r={[0, Math.PI / 2, 0]} scale={1.25} />
      <Sconce p={[-4.34, G + 5.6, 2.9]} r={[0, Math.PI / 2, 0]} scale={1.25} />
      <Glow p={[0.0, GC - 0.25, 15.4]} s={[7.5, 0.05, 0.06]} ei={1.9} />
      <RoomLight p={[2.0, GC - 1.4, 12.6]} intensity={0.95} distance={24} />
      <RoomLight p={[10.0, G + 5.2, 8.8]} intensity={0.55} distance={12} />
    </group>
  );
}

// ===========================================================================
// LIVING ROOM 1 — formal lounge, 14 × 16 ft
// ===========================================================================
export function Living1Interior() {
  const d = useDecorSafe();
  const { wood } = useWood();
  const featureZ = -21.84;
  const marbleMap = useMemo(() => getFloorTexture('travertine', 2.6, 6.4, 6.6, true), []);
  const fabric = d.fabric.hex;
  const curtainColor = shadeHex(fabric, -14);

  return (
    <group>
      {/* walnut feature wall with stone TV panel */}
      <B p={[-12.0, G + 4.75, featureZ]} s={[12.0, 9.4, 0.12]} c={wood.dark} map={wood.map} rough={0.52} />
      {Array.from({ length: 25 }).map((_, i) => {
        const x = -17.7 + i * 0.475;
        if (x > -15.25 && x < -8.75) return null;
        return <B key={i} p={[x, G + 4.85, featureZ + 0.11]} s={[0.22, 9.2, 0.14]} c={i % 3 === 0 ? wood.light : wood.hex} map={wood.map} rough={0.5} />;
      })}
      <B p={[-12.0, G + 4.85, featureZ + 0.17]} s={[6.45, 6.7, 0.12]} c="#ffffff" map={marbleMap} rough={0.28} metal={0.04} />
      <B p={[-12.0, G + 8.26, featureZ + 0.25]} s={[6.6, 0.08, 0.06]} c={BRASS} metal={0.86} rough={0.26} />
      <B p={[-12.0, G + 1.44, featureZ + 0.25]} s={[6.6, 0.08, 0.06]} c={BRASS} metal={0.86} rough={0.26} />
      <Glow p={[-12.0, G + 8.38, featureZ + 0.28]} s={[6.2, 0.045, 0.05]} ei={2.0} />
      <Glow p={[-12.0, G + 1.56, featureZ + 0.28]} s={[6.2, 0.045, 0.05]} ei={1.6} />
      <B p={[-6.02, G + 4.85, featureZ + 0.11]} s={[0.3, 9.3, 0.26]} c={wood.light} map={wood.map} rough={0.48} />
      <B p={[-17.98, G + 4.85, featureZ + 0.11]} s={[0.3, 9.3, 0.26]} c={wood.light} map={wood.map} rough={0.48} />

      <TVUnit p={[-12.0, G, -21.05]} w={8.0} />

      {/* cream L-shaped sectional */}
      <Rug p={[-11.2, G, -13.4]} w={7.8} d={9.3} style="ivory" />
      <Sofa
        p={[-11.9, G, -9.6]}
        rot={[0, Math.PI, 0]}
        w={8.2}
        d={3.15}
        color={fabric}
        backColor={shadeHex(fabric, -16)}
        accent="#b58f63"
        accent2={shadeHex(fabric, -32)}
        returnSide="right"
        returnLen={5.4}
      />
      <CoffeeTable p={[-11.15, G, -13.75]} w={4.2} d={2.35} shape="rect" topMap={marbleMap} h={1.35} />
      <StylingBowl p={[-11.55, G + 1.46, -13.8]} r={0.45} color="#c7a467" />
      <B p={[-10.3, G + 1.45, -13.65]} s={[0.95, 0.14, 0.68]} c="#d7cbbb" rough={0.6} r={[0, 0.2, 0]} />
      <B p={[-10.32, G + 1.56, -13.65]} s={[0.82, 0.08, 0.58]} c="#4f5d68" rough={0.7} r={[0, 0.2, 0]} />

      {/* accent armchair + reading corner */}
      <Armchair p={[-7.3, G, -15.2]} rot={[0, -Math.PI / 2, 0]} w={2.7} d={2.9} color={shadeHex(fabric, -22)} accent="#b58f63" />
      <SideTable p={[-7.35, G, -17.45]} w={1.6} d={1.4} h={2.0} />
      <TableLamp p={[-7.35, G + 2.12, -17.45]} scale={0.68} shade="#ecdfc9" />
      <FloorLamp p={[-6.0, G, -19.7]} h={5.8} />
      <Plant p={[-5.35, G, -20.9]} variant="fiddle" scale={0.95} pot="#3b3834" rotation={1.2} accent />
      <Plant p={[ -17.8, G, -20.7 ]} variant="bonsai" scale={1.0} pot="#d4c6b2" rotation={0.2} />

      {/* curtains on the side window */}
      <CurtainsZ x={-18.36} z1={-18.15} z2={-12.75} top={GC} bottom={G} color={curtainColor} sheer="#f4eee4" />

      {/* ceiling: chandelier, cove & fan-less formal lounge */}
      <Cove x1={-18.25} x2={-4.75} z1={-21.65} z2={-6.15} y={GC - 0.18} intensity={2.2} />
      <Chandelier p={[-11.35, GC, -12.8]} type="cluster" drop={1.75} r={1.55} bulbs={8} />
      <RoomLight p={[-11.4, GC - 2.5, -12.8]} intensity={1.12} distance={26} />
      <Chandelier p={[-7.35, GC, -15.2]} type="lantern" drop={2.7} color={d.lampHex} />
    </group>
  );
}

// ===========================================================================
// LIVING ROOM 2 — family media lounge, 13 × 15 ft
// ===========================================================================
export function Living2Interior() {
  const d = useDecorSafe();
  const featureZ = -12.92;
  const lit = d.lampHex;
  const accent = d.fabric.hex;
  return (
    <group>
      {/* fluted greige stone feature wall with floating media unit */}
      <B p={[4.58, G + 4.75, featureZ]} s={[9.0, 9.4, 0.12]} c="#b8a996" rough={0.6} />
      {Array.from({ length: 31 }).map((_, i) => (
        <RB
          key={i}
          p={[0.18 + i * 0.295, G + 4.75, featureZ + 0.115]}
          s={[0.2, 9.15, 0.17]}
          radius={0.075}
          c={i % 2 ? '#cdbfad' : '#c4b4a0'}
          rough={0.56}
        />
      ))}
      <B p={[4.58, G + 9.0, featureZ + 0.2]} s={[9.0, 0.08, 0.22]} c={BRASS} metal={0.86} rough={0.3} />
      <B p={[4.58, G + 0.52, featureZ + 0.2]} s={[9.0, 0.08, 0.22]} c={BRASS} metal={0.86} rough={0.3} />
      <Glow p={[4.58, G + 8.92, featureZ + 0.22]} s={[8.6, 0.045, 0.06]} ei={2.0} />
      <Glow p={[4.58, G + 0.6, featureZ + 0.22]} s={[8.6, 0.045, 0.06]} ei={1.8} />
      <B p={[0.02, G + 4.8, featureZ + 0.12]} s={[0.3, 9.35, 0.28]} c="#2e2a26" rough={0.5} />
      <B p={[9.14, G + 4.8, featureZ + 0.12]} s={[0.3, 9.35, 0.28]} c="#2e2a26" rough={0.5} />

      <TVUnit p={[4.55, G, -11.9]} w={7.3} />

      <Rug p={[2.1, G, -7.65]} w={7.8} d={8.2} style="blue" />
      <Sofa
        p={[2.25, G, -3.65]}
        rot={[0, Math.PI, 0]}
        w={8.3}
        d={3.2}
        color={BLUE}
        backColor="#3f5167"
        accent={accent}
        accent2="#c9a86a"
      />
      <Armchair p={[7.55, G, -8.1]} rot={[0, -Math.PI / 2, 0]} w={2.65} d={2.85} color="#637b95" accent="#c9a86a" />
      <Armchair p={[-0.9, G, -8.75]} rot={[0, Math.PI / 2, 0]} w={2.65} d={2.85} color="#5a7189" accent={accent} />
      <CoffeeTable p={[2.3, G, -8.05]} w={3.9} d={3.9} shape="round" top="#e8dfd1" base={BRASS} h={1.35} />
      <StylingBowl p={[2.15, G + 1.46, -8.15]} r={0.48} color="#b9935c" />
      <B p={[2.9, G + 1.44, -7.75]} s={[0.9, 0.12, 0.62]} c="#d6cabb" rough={0.6} r={[0, -0.35, 0]} />
      <B p={[2.93, G + 1.55, -7.75]} s={[0.8, 0.07, 0.54]} c="#b9a68d" rough={0.7} r={[0, -0.35, 0]} />

      <SideTable p={[7.95, G, -10.95]} w={1.65} d={1.45} h={2.0} />
      <TableLamp p={[7.95, G + 2.12, -10.95]} scale={0.7} shade="#eadfce" />
      <FloorLamp p={[8.85, G, -1.35]} h={5.7} color={lit} />
      <Plant p={[8.7, G, -11.75]} variant="areca" scale={1.05} pot="#3b3834" rotation={0.8} accent />
      <Plant p={[-2.95, G, 1.05]} variant="bonsai" scale={0.95} pot="#d2c4af" rotation={2.2} />

      {/* pair of framed studies on the passage wall */}
      <Art p={[-3.34, G + 5.1, -6.9]} rot={[0, Math.PI / 2, 0]} w={2.25} h={2.85} variant="arches" frame="gold" />
      <Art p={[-3.34, G + 5.1, -4.15]} rot={[0, Math.PI / 2, 0]} w={2.25} h={2.85} variant="line" frame="gold" />

      <Cove x1={-3.2} x2={9.2} z1={-12.85} z2={2.0} y={GC - 0.18} intensity={2.1} />
      <Chandelier p={[2.25, GC, -8.05]} type="ring" drop={1.9} r={1.35} bulbs={8} />
      <RoomLight p={[2.25, GC - 2.6, -7.9]} intensity={1.08} distance={24} />
      <Fan p={[2.0, GC, -4.2]} r={2.2} />
    </group>
  );
}

// Local safe decor hook — avoids circular import surprises and keeps this file standalone.
import { useDecor } from './core.jsx';
function useDecorSafe() {
  return useDecor();
}

// ===========================================================================
// KITCHEN — modular family kitchen, 10 × 12 ft
// ===========================================================================
export function KitchenInterior() {
  const d = useDecorSafe();
  const { wood } = useWood();
  const marbleTop = useMemo(() => getFloorTexture('travertine', 2.2, 5.5, 2.5, true), []);
  const CT = G + 2.89; // finished countertop height

  return (
    <group>
      {/* tall appliance wall + counter run */}
      <Fridge p={[-17.15, G, 5.15]} w={2.66} d={2.42} h={8.3} />
      <Counter p={[-13.33, G, 5.05]} w={4.95} d={2.2} h={2.75} cabinet="#343230" top="#ffffff" topMap={marbleTop} handle={BRASS} />
      <TallOven p={[-9.74, G, 5.13]} w={2.24} d={2.46} h={8.3} />
      <B p={[-13.33, G + 4.05, 3.96]} s={[4.9, 2.15, 0.06]} c="#ffffff" map={marbleTop} rough={0.28} />
      <B p={[-13.33, G + 4.0, 3.99]} s={[4.95, 0.06, 0.08]} c={BRASS} metal={0.85} rough={0.3} />

      {/* counter along the window wall with sink */}
      <Counter p={[-17.38, G, 9.55]} rot={[0, Math.PI / 2, 0]} w={6.0} d={2.2} h={2.75} cabinet="#3a3836" top="#ffffff" topMap={marbleTop} handle={BRASS} />
      <B p={[-18.44, G + 3.82, 9.4]} s={[0.06, 2.05, 5.9]} c="#ffffff" map={marbleTop} rough={0.28} />
      {/* double undermount sink */}
      <B p={[-17.6, CT + 0.02, 8.78]} s={[1.45, 0.05, 1.05]} c="#b7bab9" metal={0.85} rough={0.24} />
      <B p={[-17.6, CT + 0.035, 9.95]} s={[1.45, 0.05, 1.05]} c="#b7bab9" metal={0.85} rough={0.24} />
      <B p={[-17.6, CT + 0.06, 8.78]} s={[1.2, 0.04, 0.8]} c="#7b7f80" metal={0.8} rough={0.3} />
      <B p={[-17.6, CT + 0.06, 9.95]} s={[1.2, 0.04, 0.8]} c="#7b7f80" metal={0.8} rough={0.3} />
      <Cyl p={[-18.1, CT + 0.45, 9.36]} rt={0.055} rb={0.065} h={0.86} seg={14} c={BRASS} metal={0.9} rough={0.24} />
      <Torus p={[-17.82, CT + 0.88, 9.36]} r={0.28} tube={0.052} rs={[0, 0, 0]} c={BRASS} metal={0.9} rough={0.24} />
      <Cyl p={[-17.55, CT + 0.62, 9.36]} rt={0.052} rb={0.052} h={0.55} seg={12} c={BRASS} metal={0.9} rough={0.24} />
      {/* gooseneck spout */}
      <Cyl p={[-17.82, CT + 1.16, 9.62]} rt={0.05} rb={0.05} h={0.45} seg={10} r={[Math.PI / 2, 0, 0]} c={BRASS} metal={0.9} rough={0.24} />

      {/* hob + hood on back run */}
      {[[-14.55, 4.86], [-13.82, 4.86], [-14.55, 5.42], [-13.82, 5.42]].map(([x, z], i) => (
        <group key={i}>
          <Cyl p={[x, CT + 0.035, z]} rt={0.27} rb={0.27} h={0.035} seg={24} c="#151616" metal={0.6} rough={0.28} />
          <Torus p={[x, CT + 0.07, z]} r={0.22} tube={0.022} rs={[Math.PI / 2, 0, 0]} c="#3d3e3e" metal={0.7} rough={0.3} />
        </group>
      ))}
      <B p={[-14.2, CT + 0.2, 4.35]} s={[1.65, 0.26, 0.66]} c="#212223" metal={0.55} rough={0.28} />
      <B p={[-14.2, CT + 0.55, 4.5]} s={[1.3, 0.3, 0.85]} c="#b78a55" metal={0.55} rough={0.3} />
      {/* hood */}
      <B p={[-14.2, G + 6.72, 4.75]} s={[1.75, 0.46, 1.25]} c="#a7a9a8" metal={0.82} rough={0.28} />
      <B p={[-14.2, G + 8.35, 4.28]} s={[0.62, 2.8, 0.55]} c="#a7a9a8" metal={0.82} rough={0.28} />
      <Glow p={[-14.2, G + 6.46, 4.75]} s={[1.4, 0.04, 0.7]} c="#ffe2b8" ei={1.8} />
      {/* upper cabinets either side of hood */}
      <UpperCabinets p={[-15.58, G + 5.6, 4.62]} w={0.92} h={2.45} d={1.15} color="#343230" doorColor={wood.hex} />
      <UpperCabinets p={[-12.2, G + 5.6, 4.62]} w={2.3} h={2.45} d={1.15} color="#343230" doorColor={wood.hex} />
      {/* open shelf above window with jars */}
      <B p={[-18.25, G + 8.0, 9.4]} s={[0.65, 0.1, 5.3]} c={wood.hex} map={wood.map} rough={0.5} />
      {[7.6, 9.1, 10.6].map((z, i) => (
        <Cyl key={i} p={[-18.25, G + 8.36, z]} rt={0.2} rb={0.22} h={0.62} seg={16} c={i % 2 ? '#c9b596' : '#e8dfd1'} rough={0.35} />
      ))}

      {/* breakfast table for four */}
      <DiningTable p={[-11.55, G, 12.65]} w={2.55} l={4.3} h={3.0} />
      {[[-13.48, 11.55, Math.PI / 2], [-13.48, 13.75, Math.PI / 2], [-9.63, 11.55, -Math.PI / 2], [-9.63, 13.75, -Math.PI / 2]].map(([x, z, r], i) => (
        <Chair key={i} p={[x, G, z]} rot={[0, r, 0]} seatColor={d.fabric.hex} wood w={1.35} d={1.55} />
      ))}
      <StylingBowl p={[-11.5, G + 3.12, 12.5]} r={0.46} color="#b9935c" />
      <Vase p={[-11.45, G + 3.12, 14.0]} h={0.9} r={0.22} color="#ded3c2" />
      <B p={[-11.9, G + 3.12, 11.4]} s={[0.5, 0.08, 0.85]} c="#e7ddce" rough={0.6} r={[0, 0.2, 0]} />

      {/* countertop styling */}
      <Cyl p={[-16.3, CT + 0.62, 11.95]} rt={0.24} rb={0.3} h={1.24} seg={20} c="#222427" metal={0.55} rough={0.3} />
      <Cyl p={[-16.3, CT + 1.27, 11.95]} rt={0.18} rb={0.22} h={0.1} seg={20} c="#c9a467" metal={0.5} rough={0.3} />
      <B p={[-16.55, CT + 0.06, 7.3]} s={[0.72, 0.1, 1.25]} c={wood.hex} map={wood.map} rough={0.55} />
      <Cyl p={[-16.8, CT + 0.26, 7.15]} rt={0.14} rb={0.16} h={0.36} seg={18} c="#dcd3c4" rough={0.4} />
      <Cyl p={[-16.4, CT + 0.24, 7.35]} rt={0.12} rb={0.14} h={0.3} seg={18} c="#c4b092" rough={0.4} />
      <Plant p={[-9.05, G, 15.15]} variant="snake" scale={0.72} pot="#3c3935" rotation={0.4} />

      {/* pendants over the table */}
      <Pendant p={[-11.55, GC, 11.45]} drop={3.7} r={0.34} mode="globe" />
      <Pendant p={[-11.55, GC, 13.4]} drop={3.7} r={0.34} mode="globe" />
      <Glow p={[-9.25, G + 8.44, 7.9]} s={[0.05, 0.05, 7.5]} ei={1.8} />
      <RoomLight p={[-13.25, GC - 1.3, 9.8]} intensity={1.0} distance={22} />
      <RoomLight p={[-11.55, GC - 1.1, 13.2]} intensity={0.55} distance={14} />
    </group>
  );
}

// ===========================================================================
// WASHROOM (left, 6 × 7) & BATHROOM (right, 6 × 7)
// ===========================================================================
export function WashroomInterior() {
  const d = useDecorSafe();
  const stoneMap = useMemo(() => getFloorTexture('slate', 2.5, 5.9, 6.9, true), []);
  const groove = '#3d3a37';
  return (
    <group>
      {/* stone wainscot + fluted feature panel */}
      <B p={[-15.5, G + 2.05, -5.26]} s={[5.95, 4.1, 0.1]} c="#77726a" rough={0.62} />
      {Array.from({ length: 19 }).map((_, i) => (
        <B key={i} p={[-18.35 + i * 0.312, G + 2.05, -5.2]} s={[0.045, 3.95, 0.055]} c={groove} rough={0.55} />
      ))}
      <B p={[-15.5, G + 4.14, -5.2]} s={[5.95, 0.07, 0.08]} c={BRASS} metal={0.82} rough={0.3} />
      <Glow p={[-15.5, G + 4.26, -5.16]} s={[5.6, 0.04, 0.05]} ei={1.8} />

      <Toilet p={[-15.25, G, -4.52]} />
      {/* niche with amber glow + amenities */}
      <B p={[-15.25, G + 6.15, -5.26]} s={[2.0, 1.5, 0.09]} c="#2d2b29" rough={0.5} />
      <B p={[-15.25, G + 6.92, -5.19]} s={[2.14, 0.08, 0.1]} c={BRASS} metal={0.85} rough={0.28} />
      <B p={[-15.25, G + 5.4, -5.19]} s={[2.14, 0.08, 0.1]} c={BRASS} metal={0.85} rough={0.28} />
      <Glow p={[-15.25, G + 6.8, -5.19]} s={[1.7, 0.04, 0.05]} ei={2.2} />
      {[-16.0, -15.3, -14.6].map((x, i) => (
        <Cyl key={i} p={[x, G + 5.86, -5.15]} rt={0.12} rb={0.15} h={i === 1 ? 0.62 : 0.44} seg={16} c={['#d8c9b3', '#4a5a52', '#c7a467'][i]} rough={0.38} />
      ))}
      <RB p={[-15.25, G + 5.67, -5.1]} s={[1.1, 0.16, 0.34]} radius={0.05} c="#ece2d3" rough={0.85} />
      <Cyl p={[-14.2, G + 5.7, -5.1]} rt={0.2} rb={0.22} h={0.3} seg={18} c="#d5c5ac" rough={0.6} />
      <Plant p={[-14.2, G + 5.86, -5.1]} variant="snake" scale={0.32} pot="#c7a467" rotation={0.5} />

      {/* floating oak vanity on the right wall */}
      <Vanity p={[-13.36, G, -1.1]} rot={[0, -Math.PI / 2, 0]} w={2.5} d={1.55} h={2.55} cabinet={d.wood.hex} top="#e8e0d3" basin="rect" mirrorR={0.96} mirrorY={4.85} />
      <B p={[-15.25, G + 3.55, -5.19]} s={[0.9, 0.08, 0.12]} c={BRASS} metal={0.85} rough={0.28} />
      <Torus p={[-15.25, G + 3.22, -5.12]} r={0.26} tube={0.035} c={BRASS} metal={0.88} rough={0.26} />
      <RB p={[-15.25, G + 2.36, -5.08]} s={[0.7, 1.45, 0.2]} radius={0.08} c={d.fabric.hex} map={getFabricTexture(d.fabric.hex)} rough={0.95} />

      {/* extract grille */}
      <B p={[-17.6, G + 8.55, -5.25]} s={[1.15, 0.42, 0.08]} c="#d9d0c1" rough={0.5} />
      {Array.from({ length: 5 }).map((_, i) => (
        <B key={i} p={[-17.6, G + 8.39 + i * 0.08, -5.19]} s={[1.0, 0.03, 0.04]} c="#8d857a" rough={0.5} />
      ))}

      {/* bath mat & accessories */}
      <RB p={[-14.6, G + 0.06, 0.55]} s={[2.2, 0.1, 1.1]} radius={0.06} c="#8a9a8d" map={getFabricTexture('#8a9a8d')} rough={0.98} />
      <RB p={[-17.9, G + 0.06, 0.9]} s={[1.0, 0.1, 0.75]} radius={0.06} c={d.fabric.hex} map={getFabricTexture(d.fabric.hex)} rough={0.98} />
      <RoomLight p={[-15.4, GC - 0.9, -1.8]} intensity={0.72} distance={15} />
    </group>
  );
}

export function BathroomInterior() {
  const d = useDecorSafe();
  const slabs = useMemo(() => getFloorTexture('travertine', 2.6, 3.0, 6.8, true), []);
  const wallSlab = useMemo(() => getFloorTexture('travertine', 3.0, 3.0, 3.4, true), []);
  const marbleDark = '#676461';
  return (
    <group>
      {/* marble-clad shower wall */}
      <B p={[-10.9, G + 4.3, -5.26]} s={[2.95, 8.6, 0.1]} c="#ffffff" map={wallSlab} rough={0.32} />
      <B p={[-8.02, G + 2.15, -5.26]} s={[2.86, 4.3, 0.1]} c="#817b72" rough={0.62} />
      <B p={[-8.02, G + 4.32, -5.2]} s={[2.86, 0.07, 0.08]} c={BRASS} metal={0.85} rough={0.28} />
      {/* gold veining strips on shower wall */}
      {[0, 1, 2].map((i) => (
        <B key={i} p={[-12.25 + i * 0.26, G + 4.3, -5.19]} s={[0.035, 8.45, 0.03]} c={BRASS} metal={0.45} rough={0.36} />
      ))}

      {/* walk-in shower: tray, glass screen, rain head, niche */}
      <B p={[-10.9, G + 0.08, -3.65]} s={[2.95, 0.16, 3.4]} c="#77736d" map={slabs} rough={0.72} />
      <B p={[-10.9, G + 0.17, -3.65]} s={[2.55, 0.03, 3.0]} c="#8a8680" rough={0.8} />
      <mesh position={[-10.9, G + 4.02, -1.94]} renderOrder={3}>
        <boxGeometry args={[2.92, 7.72, 0.055]} />
        <GlassMat tint="#b7d5e2" />
      </mesh>
      <B p={[-10.9, G + 7.92, -1.94]} s={[2.96, 0.1, 0.1]} c={BRASS} metal={0.86} rough={0.26} />
      <B p={[-10.9, G + 0.15, -1.94]} s={[2.96, 0.1, 0.14]} c={BRASS} metal={0.86} rough={0.26} />
      <B p={[-9.44, G + 3.9, -1.94]} s={[0.08, 7.55, 0.1]} c={BRASS} metal={0.86} rough={0.26} />
      <B p={[-10.25, G + 4.2, -2.0]} s={[0.07, 1.25, 0.08]} c={BRASS} metal={0.88} rough={0.25} />
      <Cyl p={[-10.0, G + 4.9, -2.0]} rt={0.045} rb={0.045} h={1.1} seg={10} c={BRASS} metal={0.9} rough={0.24} />

      {/* rain shower */}
      <Cyl p={[-10.9, G + 8.35, -5.1]} rt={0.055} rb={0.055} h={0.85} seg={12} r={[Math.PI / 2, 0, 0]} c={BRASS} metal={0.9} rough={0.24} />
      <Cyl p={[-10.9, G + 8.16, -4.25]} rt={0.56} rb={0.56} h={0.1} seg={36} c={BRASS} metal={0.88} rough={0.24} />
      <Cyl p={[-10.9, G + 8.095, -4.25]} rt={0.46} rb={0.46} h={0.03} seg={32} c="#4d4b48" rough={0.4} />
      {/* mixer + hand shower */}
      <B p={[-10.9, G + 3.5, -5.17]} s={[0.95, 0.24, 0.1]} c={BRASS} metal={0.9} rough={0.24} />
      {[-11.15, -10.65].map((x, i) => (
        <Cyl key={i} p={[x, G + 3.5, -5.02]} rt={0.17} rb={0.17} h={0.18} seg={20} r={[Math.PI / 2, 0, 0]} c={BRASS} metal={0.9} rough={0.24} />
      ))}
      <Cyl p={[-9.86, G + 4.9, -5.15]} rt={0.045} rb={0.045} h={2.9} seg={10} c={BRASS} metal={0.9} rough={0.24} />
      <Cyl p={[-9.86, G + 5.8, -4.95]} rt={0.13} rb={0.09} h={0.42} seg={14} r={[0.5, 0, 0]} c={BRASS} metal={0.9} rough={0.24} />
      <Cyl p={[-9.86, G + 5.3, -5.0]} rt={0.03} rb={0.03} h={1.2} seg={8} r={[-0.5, 0, 0]} c="#d9d2c6" rough={0.5} />

      {/* shower niche */}
      <B p={[-11.65, G + 5.0, -5.25]} s={[1.7, 1.35, 0.1]} c="#2d2b29" rough={0.5} />
      <B p={[-11.65, G + 5.72, -5.18]} s={[1.84, 0.07, 0.1]} c={BRASS} metal={0.86} rough={0.28} />
      <B p={[-11.65, G + 4.28, -5.18]} s={[1.84, 0.07, 0.1]} c={BRASS} metal={0.86} rough={0.28} />
      <Glow p={[-11.65, G + 5.62, -5.16]} s={[1.5, 0.04, 0.05]} ei={2.2} />
      {[-12.25, -11.65, -11.05].map((x, i) => (
        <Cyl key={i} p={[x, G + 4.78, -5.12]} rt={0.11} rb={0.14} h={i === 1 ? 0.78 : 0.55} seg={16} c={['#d8c9b3', '#5d6f64', '#c7a467'][i]} rough={0.38} />
      ))}

      {/* wall-hung WC on the back wall */}
      <Toilet p={[-8.1, G, -4.5]} />

      {/* floating vanity with backlit round mirror on the left wall */}
      <Vanity p={[-11.68, G, -0.3]} rot={[0, Math.PI / 2, 0]} w={2.5} d={1.55} h={2.55} cabinet={d.wood.hex} top="#e8e0d3" basin="round" mirrorR={1.0} mirrorY={4.95} />
      <Plant p={[-11.78, G + 2.92, 0.55]} variant="snake" scale={0.36} pot="#d8ccb7" rotation={0.3} />
      <RB p={[-11.82, G + 2.98, 0.0]} s={[0.5, 0.1, 0.35]} radius={0.04} c="#c7a467" rough={0.5} />

      {/* towel ladder + bath mat + stool */}
      <B p={[-6.44, G + 4.05, -0.4]} s={[0.06, 0.07, 2.2]} c={BRASS} metal={0.86} rough={0.26} />
      <B p={[-6.44, G + 2.9, -0.4]} s={[0.06, 0.07, 2.2]} c={BRASS} metal={0.86} rough={0.26} />
      <Cyl p={[-6.42, G + 4.5, -1.35]} rt={0.045} rb={0.045} h={2.5} seg={10} c={BRASS} metal={0.9} rough={0.24} />
      <Cyl p={[-6.42, G + 4.5, 0.55]} rt={0.045} rb={0.045} h={2.5} seg={10} c={BRASS} metal={0.9} rough={0.24} />
      <RB p={[-6.36, G + 3.25, -0.92]} s={[0.22, 2.15, 0.72]} radius={0.08} c={d.fabric.hex} map={getFabricTexture(d.fabric.hex)} rough={0.96} />
      <RB p={[-6.36, G + 3.55, 0.1]} s={[0.22, 1.65, 0.62]} radius={0.08} c="#efe7da" map={getFabricTexture('#efe7da')} rough={0.96} />
      <RB p={[-8.65, G + 0.06, 0.62]} s={[2.3, 0.1, 1.15]} radius={0.06} c="#8a9a8d" map={getFabricTexture('#8a9a8d')} rough={0.98} />
      <RB p={[-7.15, G + 0.52, -0.75]} s={[1.2, 0.9, 1.2]} radius={0.22} c="#c9a86a" map={getFabricTexture('#c9a86a')} rough={0.95} />
      <RoomLight p={[-9.4, GC - 0.95, -1.3]} intensity={0.72} distance={16} />
    </group>
  );
}

// ===========================================================================
// Ground floor composition
// ===========================================================================
export function GroundInteriors() {
  return (
    <group>
      <AanganInterior />
      <Living1Interior />
      <Living2Interior />
      <KitchenInterior />
      <WashroomInterior />
      <BathroomInterior />
    </group>
  );
}
