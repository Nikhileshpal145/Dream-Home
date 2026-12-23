import React, { useMemo } from 'react';
import { B, RB, Cyl, Sph, Torus, Glow, RoomLight, Cove, Sconce, Plant, Shrub, GlassMat } from './core.jsx';
import {
  Sofa, Armchair, Pouf, CoffeeTable, SideTable, TableLamp, FloorLamp, Art, RoundMirror, CurtainsX, CurtainsZ, Rug,
  Chandelier, Pendant, Bed, Wardrobe, Bench, useWood, shadeHex,
} from './Furniture.jsx';
import { getFabricTexture, getFloorTexture } from './textures.js';
import { DIM, ATRIUM } from '../data/house.js';
import { BRASS, Dresser, StylingBowl, Vase } from './helpers.jsx';

const F = DIM.firstY; // 11.25
const FC = DIM.firstTop; // 21.2
const TOP = DIM.parapet + 1.15; // balcony canopy soffit underside (23.0-ish reference)
const SIDE = 0.12; // half partition thickness

// ===========================================================================
// BEDROOM 1 — Ivory & Cocoa suite, 12 × 13 ft (king bed)
// ===========================================================================
export function Bedroom1Interior() {
  const d = useDecor1();
  const { wood } = useWood();
  const fabric = d.fabric.hex;
  const head = '#d8c5ab';
  const wallZ = -22.0 + SIDE + 0.05; // feature panel face
  const fmap = useMemo(() => getFabricTexture('#d8c5ab'), []);
  return (
    <group>
      {/* walnut feature wall with brass inlays */}
      <B p={[-12.6, F + 4.75, wallZ]} s={[9.3, 9.45, 0.12]} c={wood.dark} map={wood.map} rough={0.52} />
      {Array.from({ length: 24 }).map((_, i) => {
        const x = -17.25 + i * 0.4;
        if (x > -15.95 && x < -9.25) return null;
        return <B key={i} p={[x, F + 4.8, wallZ + 0.1]} s={[0.18, 9.2, 0.15]} c={i % 2 ? wood.light : wood.hex} map={wood.map} rough={0.5} />;
      })}
      {Array.from({ length: 10 }).map((_, i) => (
        <B key={i} p={[-15.75 + i * 0.7, F + 4.8, wallZ + 0.1]} s={[0.035, 9.15, 0.05]} c={BRASS} metal={0.86} rough={0.28} />
      ))}
      <B p={[-12.6, F + 9.08, wallZ + 0.19]} s={[9.36, 0.08, 0.08]} c={BRASS} metal={0.86} rough={0.28} />
      <B p={[-12.6, F + 0.42, wallZ + 0.19]} s={[9.36, 0.08, 0.08]} c={BRASS} metal={0.86} rough={0.28} />
      <Glow p={[-12.6, F + 0.58, wallZ + 0.22]} s={[8.9, 0.045, 0.05]} ei={1.9} />

      <Rug p={[-12.6, F, -16.35]} w={8.2} d={10.0} style="ivory" />
      <Bed p={[-12.6, F, -18.1]} w={6.0} l={6.7} headColor={head} duvet="#f4efe7" throwColor="#9b6f48" accent="#c19a62" accent2={fabric} tuft="channel" />
      <SideTable p={[-16.7, F, -21.25]} w={1.7} d={1.45} h={2.05} />
      <SideTable p={[-8.5, F, -21.25]} w={1.7} d={1.45} h={2.05} />
      <TableLamp p={[-16.7, F + 2.17, -21.25]} scale={0.68} shade="#eee2d0" />
      <TableLamp p={[-8.5, F + 2.17, -21.25]} scale={0.68} shade="#eee2d0" />
      <Bench p={[-12.6, F, -13.98]} w={4.2} d={1.25} h={1.55} color="#d6c5b0" leg="gold" />
      <Vase p={[-14.35, F + 1.78, -13.98]} h={0.95} r={0.22} color="#ad8a5c" />

      {/* full-height mirrored wardrobe */}
      <Wardrobe p={[-7.04, F, -17.35]} rot={[0, -Math.PI / 2, 0]} w={8.0} h={9.35} d={0.62} style="mirror" color={wood.hex} frameColor="#2e2a26" accent={BRASS} />

      {/* reading nook at the window */}
      <Armchair p={[-16.85, F, -11.75]} rot={[0, Math.PI / 2, 0]} w={2.45} d={2.65} color={shadeHex(fabric, -10)} accent="#b58f63" />
      <SideTable p={[-17.3, F, -13.45]} w={1.25} d={1.2} h={1.85} />
      <Plant p={[-17.7, F, -9.8]} variant="snake" scale={1.05} pot="#3e3a35" rotation={0.4} accent />
      <Plant p={[-5.35, F, -20.65]} variant="fiddle" scale={0.9} pot="#d8ccb8" rotation={1.3} />

      <CurtainsZ x={-17.95} z1={-18.2} z2={-12.8} top={FC} bottom={F} color="#d9c7b1" sheer="#f4eee4" />
      <CurtainsX x1={-18.2} x2={-17.1} z={-21.74} top={FC} bottom={F} color="#d9c7b1" sheer="#f4eee4" panelRatio={0.33} drop={0.36} />
      <CurtainsX x1={-8.1} x2={-7.0} z={-21.74} top={FC} bottom={F} color="#d9c7b1" sheer="#f4eee4" panelRatio={0.33} drop={0.36} />

      <Cove x1={-18.3} x2={-6.9} z1={-21.7} z2={-9.25} y={FC - 0.18} intensity={2.1} />
      <Chandelier p={[-12.6, FC, -15.55]} type="cluster" drop={1.45} r={1.45} bulbs={8} />
      <RoomLight p={[-12.6, FC - 2.15, -15.5]} intensity={1.05} distance={24} />
    </group>
  );
}

// ===========================================================================
// BEDROOM 2 — Indigo Calm, 12 × 13 ft
// ===========================================================================
export function Bedroom2Interior() {
  const d = useDecor1();
  const { wood } = useWood();
  const fabric = d.fabric.hex;
  const head = '#4f647c';
  const wallZ = -22.0 + SIDE + 0.05;
  return (
    <group>
      {/* fluted walnut panel with indigo channel headboard */}
      <B p={[-0.55, F + 4.75, wallZ]} s={[7.5, 9.45, 0.12]} c={wood.dark} map={wood.map} rough={0.52} />
      {Array.from({ length: 19 }).map((_, i) => (
        <B key={i} p={[-4.1 + i * 0.4, F + 4.8, wallZ + 0.1]} s={[0.2, 9.2, 0.16]} c={i % 2 ? wood.light : wood.hex} map={wood.map} rough={0.5} />
      ))}
      <B p={[-0.55, F + 9.08, wallZ + 0.19]} s={[7.56, 0.08, 0.08]} c={BRASS} metal={0.86} rough={0.28} />
      <Glow p={[-0.55, F + 0.56, wallZ + 0.22]} s={[7.1, 0.045, 0.05]} ei={1.9} />

      <Rug p={[-0.55, F, -16.2]} w={7.6} d={9.7} style="indigo" />
      <Bed p={[-0.55, F, -18.1]} w={5.0} l={6.5} headColor={head} duvet="#f2efe9" throwColor="#34465c" accent="#d7c4a3" accent2="#92a3b4" tuft="channel" />
      <SideTable p={[-4.03, F, -21.25]} w={1.65} d={1.45} h={2.05} />
      <SideTable p={[2.93, F, -21.25]} w={1.65} d={1.45} h={2.05} />
      <Pendant p={[-4.03, FC, -21.05]} drop={3.55} r={0.34} mode="globe" />
      <Pendant p={[2.93, FC, -21.05]} drop={3.55} r={0.34} mode="globe" />
      <StylingBowl p={[-4.03, F + 2.17, -21.25]} r={0.34} color="#c7a467" fruit={false} />
      <Vase p={[2.93, F + 2.17, -21.25]} h={0.85} r={0.2} color="#d7cabb" stems={false} />
      <Bench p={[-0.55, F, -14.02]} w={3.6} d={1.2} h={1.55} color="#8d9cae" leg="gold" />
      <Vase p={[-1.35, F + 1.78, -14.02]} h={0.85} r={0.2} color="#d8ccb9" />

      <Wardrobe p={[-6.17, F, -15.5]} rot={[0, Math.PI / 2, 0]} w={7.4} h={9.35} d={0.62} style="fluted" color={wood.hex} frameColor="#2f2a26" accent={BRASS} />

      {/* dresser + round mirror on the right wall */}
      <Dresser p={[4.58, F, -15.2]} rot={[0, -Math.PI / 2, 0]} w={3.9} h={2.6} d={1.25} top="#e6ddd0" />
      <RoundMirror p={[5.24, F + 5.85, -15.2]} rot={[0, -Math.PI / 2, 0]} r={1.12} />
      <Plant p={[4.62, F + 2.68, -14.0]} variant="snake" scale={0.38} pot="#d8ccb8" rotation={0.4} />
      <StylingBowl p={[4.55, F + 2.68, -16.25]} r={0.32} color="#c7a467" fruit={false} />
      <Vase p={[4.55, F + 2.68, -15.2]} h={0.8} r={0.19} color="#c9bca9" stems={false} />

      <Armchair p={[-5.25, F, -10.95]} rot={[0, Math.PI / 2, 0]} w={2.45} d={2.6} color="#3f536a" accent="#c7a467" />
      <Pouf p={[-4.1, F, -9.85]} r={0.72} h={1.1} color="#d7cab8" />

      <CurtainsX x1={-6.15} x2={-4.55} z={-21.72} top={FC} bottom={F} color="#91a0b1" sheer="#f4eee4" panelRatio={0.34} drop={0.35} />
      <CurtainsX x1={3.35} x2={4.75} z={-21.72} top={FC} bottom={F} color="#91a0b1" sheer="#f4eee4" panelRatio={0.34} drop={0.35} />

      <Cove x1={-6.3} x2={5.1} z1={-21.7} z2={-9.25} y={FC - 0.18} intensity={2.1} />
      <Chandelier p={[-0.55, FC, -15.5]} type="ring" drop={1.4} r={1.22} bulbs={6} />
      <RoomLight p={[-0.55, FC - 2.0, -15.4]} intensity={1.02} distance={24} />
    </group>
  );
}

// ===========================================================================
// BEDROOM 3 — Sage Retreat, 11 × 12 ft
// ===========================================================================
export function Bedroom3Interior() {
  const d = useDecor1();
  const { wood } = useWood();
  const fabric = d.fabric.hex;
  const sage = '#8d9b84';
  const wallZ = -9.0 + SIDE + 0.05;
  const sageMap = useMemo(() => getFabricTexture(sage), []);
  return (
    <group>
      {/* sage panelled feature wall with oak slats */}
      <B p={[-13.3, F + 4.72, wallZ]} s={[10.2, 9.4, 0.12]} c={sage} map={sageMap} rough={0.92} />
      {Array.from({ length: 13 }).map((_, i) => (
        <B key={i} p={[-17.85 + i * 0.34, F + 4.78, wallZ + 0.11]} s={[0.16, 9.15, 0.14]} c={i % 2 ? wood.light : wood.hex} map={wood.map} rough={0.5} />
      ))}
      {Array.from({ length: 10 }).map((_, i) => (
        <B key={i} p={[-10.6 + i * 0.3, F + 4.78, wallZ + 0.11]} s={[0.14, 9.15, 0.14]} c={i % 2 ? wood.light : wood.hex} map={wood.map} rough={0.5} />
      ))}
      <B p={[-13.3, F + 9.05, wallZ + 0.18]} s={[10.28, 0.07, 0.08]} c={BRASS} metal={0.86} rough={0.3} />
      <Glow p={[-13.3, F + 0.56, wallZ + 0.22]} s={[9.7, 0.045, 0.05]} ei={1.9} />

      <Rug p={[-13.3, F, -3.55]} w={7.2} d={8.7} style="sage" />
      <Bed p={[-13.4, F, -5.1]} w={5.0} l={6.5} headColor={sage} duvet="#f2eee5" throwColor="#73856d" accent="#c4a06c" accent2="#d8cebb" tuft="channel" />
      <SideTable p={[-16.9, F, -8.22]} w={1.55} d={1.4} h={2.0} wood={false} top="#e7ddcd" />
      <SideTable p={[-9.9, F, -8.22]} w={1.55} d={1.4} h={2.0} wood={false} top="#e7ddcd" />
      <TableLamp p={[-16.9, F + 2.12, -8.22]} scale={0.64} shade="#ece2d2" base="#cfc4af" />
      <TableLamp p={[-9.9, F + 2.12, -8.22]} scale={0.64} shade="#ece2d2" base="#cfc4af" />
      <Bench p={[-13.4, F, -1.12]} w={3.5} d={1.2} h={1.52} color="#a2ae99" leg="gold" />
      <Vase p={[-12.6, F + 1.75, -1.12]} h={0.9} r={0.21} color="#d7c8b2" />

      <Wardrobe p={[-13.8, F, 2.56]} rot={[0, Math.PI, 0]} w={5.3} h={9.3} d={0.62} style="fluted" color={wood.hex} frameColor="#2f2a26" accent={BRASS} />

      {/* dresser with round mirror on the passage wall */}
      <Dresser p={[-8.34, F, 0.75]} rot={[0, -Math.PI / 2, 0]} w={3.2} h={2.6} d={1.22} top="#e7decf" />
      <RoundMirror p={[-7.64, F + 5.9, 0.75]} rot={[0, -Math.PI / 2, 0]} r={1.02} />
      <Plant p={[-8.3, F + 2.68, -0.45]} variant="snake" scale={0.32} pot="#d8ccb8" rotation={0.2} />
      <Vase p={[-8.3, F + 2.68, 1.95]} h={0.82} r={0.2} color="#bcc5b4" />

      <Armchair p={[-16.9, F, 0.55]} rot={[0, Math.PI / 2, 0]} w={2.45} d={2.6} color="#8f9e86" accent="#d4b27f" />
      <SideTable p={[-15.9, F, 1.78]} w={1.2} d={1.2} h={1.8} wood={false} top="#d9cdb9" />
      <Plant p={[-17.75, F, -7.0]} variant="fiddle" scale={0.86} pot="#d8ccb8" rotation={2.0} />

      <CurtainsZ x={-18.1} z1={-6.3} z2={-1.5} top={FC} bottom={F} color="#a3b09b" sheer="#f4eee4" panelRatio={0.23} />
      <Cove x1={-18.3} x2={-7.85} z1={-8.7} z2={2.75} y={FC - 0.18} intensity={2.0} />
      <Chandelier p={[-13.4, FC, -3.5]} type="ring" drop={1.55} r={1.16} bulbs={6} />
      <RoomLight p={[-13.4, FC - 2.1, -3.4]} intensity={1.0} distance={23} />
    </group>
  );
}

import { useDecor } from './core.jsx';
function useDecor1() {
  return useDecor();
}

// ===========================================================================
// BEDROOM 4 — Blush Terracotta, 12 × 13 ft, balcony access
// ===========================================================================
export function Bedroom4Interior() {
  const d = useDecor1();
  const { wood } = useWood();
  const fabric = d.fabric.hex;
  const blush = '#c89486';
  const wallX = -18.6 + 0.05;
  const blushMap = useMemo(() => getFabricTexture(blush), []);
  return (
    <group>
      {/* fluted blush feature wall behind the bed (west wall) */}
      <B p={[wallX, F + 4.75, 9.5]} s={[0.12, 9.4, 7.4]} c="#b98a7d" rough={0.9} />
      {Array.from({ length: 26 }).map((_, i) => (
        <RB key={i} p={[wallX + 0.1, F + 4.78, 6.1 + i * 0.27]} s={[0.15, 9.15, 0.19]} radius={0.07} c={i % 2 ? '#d3a595' : blush} map={blushMap} rough={0.92} />
      ))}
      <B p={[wallX + 0.2, F + 9.08, 9.5]} s={[0.08, 0.08, 7.44]} c={BRASS} metal={0.86} rough={0.28} />
      <B p={[wallX + 0.2, F + 0.42, 9.5]} s={[0.08, 0.08, 7.44]} c={BRASS} metal={0.86} rough={0.28} />
      <Glow p={[wallX + 0.23, F + 0.58, 9.5]} s={[0.05, 0.045, 7.0]} ei={1.9} />

      <Rug p={[-14.9, F, 9.5]} w={10.2} d={8.0} style="blush" />
      <Bed p={[-15.1, F, 9.5]} rot={[0, Math.PI / 2, 0]} w={5.0} l={6.5} headColor={blush} duvet="#f5efe6" throwColor="#b8705c" accent="#c9a467" accent2="#e2c9bc" tuft="channel" />

      <SideTable p={[-17.95, F, 6.15]} w={1.55} d={1.4} h={2.0} />
      <SideTable p={[-17.95, F, 12.85]} w={1.55} d={1.4} h={2.0} />
      <TableLamp p={[-17.95, F + 2.12, 6.15]} scale={0.64} shade="#f3e7d8" base="#d4b9a8" />
      <TableLamp p={[-17.95, F + 2.12, 12.85]} scale={0.64} shade="#f3e7d8" base="#d4b9a8" />
      <Bench p={[-11.55, F, 9.5]} rot={[0, Math.PI / 2, 0]} w={3.5} d={1.2} h={1.52} color="#d6a595" leg="gold" />
      <Vase p={[-11.55, F + 1.75, 10.3]} h={0.9} r={0.21} color="#e3c7b6" />

      {/* wardrobe along the north wall */}
      <Wardrobe p={[-14.5, F, 3.42]} w={6.6} h={9.3} d={0.62} style="fluted" color={wood.hex} frameColor="#2f2a26" accent={BRASS} />

      {/* dresser + arched-feel round mirror on the gallery wall */}
      <Dresser p={[-6.98, F, 10.9]} rot={[0, -Math.PI / 2, 0]} w={3.7} h={2.6} d={1.22} top="#efe4d6" />
      <RoundMirror p={[-6.28, F + 5.9, 10.9]} rot={[0, -Math.PI / 2, 0]} r={1.08} />
      <Vase p={[-6.9, F + 2.68, 9.7]} h={0.85} r={0.2} color="#d7c1b2" />
      <StylingBowl p={[-6.9, F + 2.68, 12.0]} r={0.32} color="#c7a467" fruit={false} />

      {/* reading corner by the balcony door */}
      <Armchair p={[-17.1, F, 14.55]} rot={[0, -0.5, 0]} w={2.5} d={2.65} color="#c08b7c" accent="#d9b98a" />
      <SideTable p={[-15.6, F, 14.9]} w={1.25} d={1.25} h={1.85} wood={false} top="#e8d9c8" />
      <Plant p={[-8.05, F, 14.95]} variant="fiddle" scale={0.92} pot="#d8c7b6" rotation={1.2} />
      <Plant p={[-17.85, F, 4.1]} variant="snake" scale={0.9} pot="#3e3a35" rotation={0.5} accent />

      <CurtainsX x1={-15.55} x2={-9.25} z={15.7} top={FC} bottom={F} color="#d7ad9f" sheer="#f7efe6" panelRatio={0.2} />
      <Cove x1={-18.3} x2={-6.9} z1={3.25} z2={15.7} y={FC - 0.18} intensity={2.05} />
      <Chandelier p={[-14.9, FC, 9.5]} type="drum" drop={1.3} r={1.25} color={d.lampHex} />
      <RoomLight p={[-14.6, FC - 2.1, 9.5]} intensity={1.02} distance={24} />
    </group>
  );
}

// ===========================================================================
// BEDROOM 5 — Charcoal & Gold, 12 × 13 ft, balcony access
// ===========================================================================
export function Bedroom5Interior() {
  const d = useDecor1();
  const { wood } = useWood();
  const fabric = d.fabric.hex;
  const charcoal = '#33312f';
  const wallX = 18.6 - 0.05;
  const chMap = useMemo(() => getFabricTexture(charcoal), []);
  return (
    <group>
      {/* charcoal fluted feature wall with champagne-gold reveals (east wall) */}
      <B p={[wallX, F + 4.75, 9.5]} s={[0.12, 9.4, 7.4]} c="#262422" rough={0.85} />
      {Array.from({ length: 26 }).map((_, i) => (
        <RB key={i} p={[wallX - 0.1, F + 4.78, 6.1 + i * 0.27]} s={[0.15, 9.15, 0.19]} radius={0.07} c={i % 2 ? '#403d3a' : charcoal} map={chMap} rough={0.9} />
      ))}
      <B p={[wallX - 0.2, F + 9.08, 9.5]} s={[0.08, 0.08, 7.44]} c={BRASS} metal={0.9} rough={0.24} />
      <B p={[wallX - 0.2, F + 0.42, 9.5]} s={[0.08, 0.08, 7.44]} c={BRASS} metal={0.9} rough={0.24} />
      <B p={[wallX - 0.2, F + 4.78, 9.5]} s={[0.06, 0.06, 7.44]} c={BRASS} metal={0.9} rough={0.24} />
      <Glow p={[wallX - 0.23, F + 0.58, 9.5]} s={[0.05, 0.045, 7.0]} ei={2.0} />
      <Glow p={[wallX - 0.2, F + 4.9, 9.5]} s={[0.04, 0.035, 6.9]} ei={1.6} c="#ffd8a0" />

      <Rug p={[14.9, F, 9.5]} w={10.2} d={8.0} style="charcoal" />
      <Bed p={[15.1, F, 9.5]} rot={[0, -Math.PI / 2, 0]} w={5.0} l={6.5} headColor={charcoal} duvet="#ebe4d9" throwColor="#c7a467" accent="#c7a467" accent2="#5a5651" tuft="gold" />

      <SideTable p={[17.95, F, 6.15]} w={1.55} d={1.4} h={2.0} />
      <SideTable p={[17.95, F, 12.85]} w={1.55} d={1.4} h={2.0} />
      <TableLamp p={[17.95, F + 2.12, 6.15]} scale={0.64} shade="#f0e3d0" base="#2f2b28" />
      <TableLamp p={[17.95, F + 2.12, 12.85]} scale={0.64} shade="#f0e3d0" base="#2f2b28" />
      <Bench p={[11.55, F, 9.5]} rot={[0, -Math.PI / 2, 0]} w={3.5} d={1.2} h={1.52} color="#4a4744" leg="gold" />
      <Vase p={[11.55, F + 1.75, 10.3]} h={0.9} r={0.21} color="#c7a467" />

      {/* smoked glass wardrobe along the north wall */}
      <Wardrobe p={[15.3, F, 3.42]} w={6.0} h={9.3} d={0.62} style="glass" color={wood.dark} frameColor="#232120" accent={BRASS} />

      {/* dresser + round mirror on the gallery wall */}
      <Dresser p={[6.98, F, 10.9]} rot={[0, Math.PI / 2, 0]} w={3.7} h={2.6} d={1.22} top="#efe6d9" />
      <RoundMirror p={[6.28, F + 5.9, 10.9]} rot={[0, Math.PI / 2, 0]} r={1.08} />
      <Vase p={[6.9, F + 2.68, 9.7]} h={0.85} r={0.2} color="#3d3a37" />
      <StylingBowl p={[6.9, F + 2.68, 12.0]} r={0.32} color="#c7a467" fruit={false} />

      {/* reading corner */}
      <Armchair p={[16.9, F, 14.55]} rot={[0, 0.55, 0]} w={2.5} d={2.65} color="#3d3b39" accent="#c7a467" />
      <FloorLamp p={[18.0, F, 14.75]} h={5.2} color={d.lampHex} />
      <Plant p={[7.95, F, 14.95]} variant="fiddle" scale={0.92} pot="#35322f" rotation={1.2} accent />
      <Plant p={[17.85, F, 4.1]} variant="snake" scale={0.9} pot="#35322f" rotation={0.5} accent />

      <CurtainsX x1={9.25} x2={15.55} z={15.7} top={FC} bottom={F} color="#4a4744" sheer="#d9d2c8" panelRatio={0.2} />
      <CurtainsZ x={18.15} z1={8.9} z2={12.0} top={FC} bottom={F} color="#4a4744" sheer="#d9d2c8" panelRatio={0.22} />
      <Cove x1={6.9} x2={18.3} z1={3.25} z2={15.7} y={FC - 0.18} intensity={2.0} />
      <Chandelier p={[14.9, FC, 9.5]} type="cluster" drop={1.45} r={1.2} bulbs={6} color={d.lampHex} />
      <RoomLight p={[14.6, FC - 2.1, 9.5]} intensity={1.0} distance={24} />
    </group>
  );
}

// ===========================================================================
// BALCONY — 38 ft × 6 ft sky deck (canopy covers the rear 4 ft)
// ===========================================================================
export function BalconyInterior() {
  const d = useDecor1();
  return (
    <group>
      {/* left lounge group */}
      <Rug p={[-12.4, F, 19.0]} w={9.2} d={4.1} style="sage" />
      <Sofa p={[-12.5, F, 17.7]} w={6.4} d={2.85} color="#d9cdb9" backColor="#c3b59f" accent="#8d9b84" accent2="#c9a86a" />
      <CoffeeTable p={[-12.5, F, 20.12]} w={2.65} d={1.75} shape="round" top="#d9cdb9" base={BRASS} h={1.3} />
      <StylingBowl p={[-12.55, F + 1.4, 20.1]} r={0.4} color="#b9935c" />
      <Armchair p={[-16.4, F, 19.7]} rot={[0, 0.95, 0]} w={2.45} d={2.6} color="#8d9b84" accent="#d9c5a2" />
      <Armchair p={[-8.55, F, 19.7]} rot={[0, -0.95, 0]} w={2.45} d={2.6} color="#8d9b84" accent="#d9c5a2" />
      <SideTable p={[-17.0, F, 17.3]} w={1.35} d={1.3} h={1.9} wood={false} top="#d9cdb9" />
      <Plant p={[-17.6, F, 17.1]} variant="snake" scale={0.55} pot="#c9a467" rotation={0.2} />

      {/* right conversation nook */}
      <Rug p={[9.2, F, 19.0]} w={9.0} d={4.1} style="ivory" />
      <Armchair p={[6.6, F, 19.9]} rot={[0, 1.05, 0]} w={2.5} d={2.65} color="#c7b9a2" accent="#8d9b84" />
      <Armchair p={[11.8, F, 19.9]} rot={[0, -1.05, 0]} w={2.5} d={2.65} color="#c7b9a2" accent="#8d9b84" />
      <Sofa p={[9.2, F, 17.75]} w={5.6} d={2.8} color="#b9ab94" backColor="#a3957f" accent="#8d9b84" accent2="#c9a86a" />
      <CoffeeTable p={[9.2, F, 20.1]} w={3.0} d={1.9} top="#e8dfd0" woodTop h={1.32} />
      <StylingBowl p={[8.85, F + 1.42, 20.1]} r={0.36} color="#c7a467" fruit={false} />
      <Vase p={[9.6, F + 1.42, 20.15]} h={0.8} r={0.19} color="#d9cdb9" />

      {/* planters along the front edge */}
      {[-16.6, -5.2, 1.6, 15.9].map((x, i) => (
        <group key={i}>
          <RB p={[x, F + 0.72, 21.95]} s={[2.5, 1.44, 0.9]} radius={0.12} c="#b7aa95" rough={0.8} />
          <B p={[x, F + 1.46, 21.95]} s={[2.3, 0.06, 0.72]} c="#3a2c20" rough={1} cast={false} />
          <Shrub p={[x - 0.5, F + 1.36, 21.95]} r={0.55} c="#4e7448" seed={i} />
          <Shrub p={[x + 0.45, F + 1.36, 21.95]} r={0.48} c="#5d8a55" seed={i + 1} />
        </group>
      ))}
      <Plant p={[-18.2, F, 21.5]} variant="areca" scale={0.9} pot="#3e3a35" rotation={0.4} accent />
      <Plant p={[18.2, F, 21.5]} variant="palm" scale={0.86} pot="#3e3a35" rotation={1.4} accent />
      <Plant p={[18.1, F, 16.95]} variant="fiddle" scale={0.86} pot="#cbbda8" rotation={2.2} />

      {/* hanging lanterns under the timber canopy */}
      {[-12.5, 9.2, -1.9].map((x, i) => (
        <Pendant key={i} p={[x, 21.8, 18.7]} drop={i === 2 ? 1.5 : 2.1} r={0.36} mode="globe" color={d.lampHex} />
      ))}
      <RoomLight p={[-12.4, 20.6, 19.2]} intensity={0.55} distance={14} />
      <RoomLight p={[9.2, 20.6, 19.2]} intensity={0.5} distance={14} />
    </group>
  );
}

// ===========================================================================
// FIRST-FLOOR GALLERY, LANDING LOUNGE & ATRIUM BALUSTRADE
// ===========================================================================
function AtriumRail() {
  const pts = [
    [ATRIUM.x1, ATRIUM.z1], [ATRIUM.x2, ATRIUM.z1], [ATRIUM.x2, ATRIUM.z2], [ATRIUM.x1, ATRIUM.z2],
  ];
  return (
    <group>
      {pts.map((a, i) => {
        const b = pts[(i + 1) % 4];
        const dx = b[0] - a[0];
        const dz = b[1] - a[1];
        const len = Math.hypot(dx, dz);
        const cx = (a[0] + b[0]) / 2;
        const cz = (a[1] + b[1]) / 2;
        const rotY = Math.atan2(dx, dz);
        return (
          <group key={i} position={[cx, 0, cz]} rotation={[0, rotY, 0]}>
            <mesh position={[0, F + 1.75, 0]} renderOrder={3}>
              <boxGeometry args={[0.07, 3.15, len - 0.1]} />
              <GlassMat tint="#cfe3e8" />
            </mesh>
            <Cyl p={[0, F + 3.42, 0]} rt={0.075} rb={0.075} h={len + 0.12} seg={12} r={[Math.PI / 2, 0, 0]} c={BRASS} metal={0.88} rough={0.26} />
            <B p={[0, F + 0.1, 0]} s={[0.1, 0.2, len]} c="#3a3632" metal={0.5} rough={0.4} />
            {[-1, 0, 1].map((k) => (
              <B key={k} p={[0, F + 1.7, k * (len / 2 - 0.08)]} s={[0.06, 3.3, 0.06]} c={BRASS} metal={0.88} rough={0.26} />
            ))}
          </group>
        );
      })}
    </group>
  );
}

function Bookcase({ p, rot = [0, 0, 0], w = 6.4, h = 8.4, d = 1.1 }) {
  const { wood } = useWood();
  const shelves = 5;
  const cols = ['#8d6e63', '#c9a467', '#5d6f64', '#d8c7b2', '#4f647c', '#b58a5e', '#6b665f', '#c99076'];
  return (
    <group position={p} rotation={rot}>
      <B p={[0, h / 2, 0]} s={[w, h, d]} c={wood.dark} map={wood.map} rough={0.55} />
      <B p={[0, h / 2, d / 2 - 0.06]} s={[w - 0.3, h - 0.3, 0.06]} c="#221d19" rough={0.85} />
      {Array.from({ length: shelves }).map((_, s) => {
        const y = 0.55 + s * ((h - 1.2) / (shelves - 1));
        return (
          <group key={s}>
            <B p={[0, y - 0.36, d / 2 - 0.02]} s={[w - 0.24, 0.1, 0.5]} c={wood.hex} map={wood.map} rough={0.5} />
            {Array.from({ length: 13 }).map((_, i) => {
              if ((i + s * 3) % 7 === 0) return null;
              const bw = 0.16 + ((i * 7 + s * 3) % 5) * 0.035;
              const bh = 0.85 + ((i * 5 + s) % 4) * 0.14;
              return (
                <B
                  key={i}
                  p={[-w / 2 + 0.3 + i * 0.44, y + bh / 2 - 0.3, d / 2 - 0.07]}
                  s={[bw, bh, 0.55]}
                  c={cols[(i * 3 + s) % cols.length]}
                  rough={0.82}
                  r={[0, 0, i % 9 === 0 ? 0.08 : 0]}
                />
              );
            })}
            {(s === 1 || s === 3) && (
              <Vase p={[w / 2 - 0.85, y + 0.02, d / 2 - 0.06]} h={0.8} r={0.2} color={s === 1 ? '#d8c7b2' : '#c7a467'} stems={false} />
            )}
          </group>
        );
      })}
    </group>
  );
}

export function GalleryInterior() {
  const d = useDecor1();
  return (
    <group>
      <AtriumRail />

      {/* galleryB runner along the atrium's west side */}
      <Rug p={[-4.25, F, 9.5]} w={3.1} d={10.6} style="ivory" />
      <Rug p={[-1.9, F, 14.25]} w={4.4} d={2.3} style="sage" />

      {/* landing lounge (right of the stair arrival) */}
      <Rug p={[14.0, F, -2.8]} w={6.8} d={7.8} style="ivory" />
      <Sofa p={[13.6, F, -4.65]} w={5.4} d={2.75} color={d.fabric.hex} backColor={shadeHex(d.fabric.hex, -18)} accent="#b58f63" accent2="#8d9b84" returnSide="right" returnLen={4.2} />
      <CoffeeTable p={[13.5, F, -1.75]} w={2.6} d={1.75} shape="round" top="#e8dfd0" base={BRASS} h={1.3} />
      <StylingBowl p={[13.4, F + 1.4, -1.75]} r={0.38} color="#b9935c" />
      <Armchair p={[10.6, F, 0.3]} rot={[0, 0.85, 0]} w={2.45} d={2.6} color="#b9ab94" accent="#8d9b84" />
      <FloorLamp p={[16.85, F, 0.75]} h={5.4} />
      <Bookcase p={[17.7, F, -2.4]} rot={[0, -Math.PI / 2, 0]} w={6.6} h={8.5} d={1.15} />
      <Plant p={[17.9, F, 1.9]} variant="fiddle" scale={1.02} pot="#cdbfa9" rotation={1.6} />
      <Plant p={[10.25, F, -8.0]} variant="areca" scale={0.95} pot="#3c3935" rotation={1.1} accent />

      {/* art in the gallery */}
      <Art p={[9.52, F + 5.2, -1.0]} rot={[0, -Math.PI / 2, 0]} w={2.5} h={3.2} variant="arches" frame="gold" />
      <Art p={[-6.32, F + 5.2, 9.6]} rot={[0, Math.PI / 2, 0]} w={2.6} h={3.4} variant="botanical" frame="walnut" />
      <Art p={[6.32, F + 5.2, 9.6]} rot={[0, -Math.PI / 2, 0]} w={2.6} h={3.4} variant="line" frame="gold" />
      <Art p={[4.4, F + 5.2, 3.32]} w={2.3} h={3.0} variant="abstract" frame="black" />

      {/* plants + console in galleryA */}
      <Plant p={[8.9, F, -8.5]} variant="snake" scale={0.95} pot="#d2c4ae" rotation={0.3} />
      <Plant p={[-6.55, F, -8.25]} variant="bonsai" scale={1.15} pot="#cbbda8" rotation={0.7} />
      <Dresser p={[-2.6, F, 3.42]} w={4.2} h={2.6} d={1.1} top="#e7ddcd" />
      <StylingBowl p={[-3.6, F + 2.68, 3.42]} r={0.34} color="#b9935c" />
      <Vase p={[-1.3, F + 2.68, 3.45]} h={0.95} r={0.22} color="#8d9b84" />

      {/* landing arrival console */}
      <Dresser p={[5.4, F, -20.9]} rot={[0, Math.PI / 2, 0]} w={3.0} h={2.55} d={1.1} top="#e7ddcd" />
      <RoundMirror p={[5.92, F + 5.5, -20.9]} rot={[0, Math.PI / 2, 0]} r={1.05} />
      <Plant p={[6.3, F, -21.3]} variant="snake" scale={0.85} pot="#d2c4ae" rotation={0.5} />

      <RoomLight p={[-4.3, FC - 1.3, 9.6]} intensity={0.55} distance={18} />
      <RoomLight p={[1.0, FC - 1.3, 13.9]} intensity={0.5} distance={12} />
      <RoomLight p={[13.9, FC - 1.6, -2.6]} intensity={0.8} distance={20} />
      <RoomLight p={[5.0, FC - 2.2, -16.5]} intensity={0.55} distance={18} />
      <Cove x1={9.7} x2={18.3} z1={-8.7} z2={2.75} y={FC - 0.18} intensity={1.7} />
      <Cove x1={-6.3} x2={-2.0} z1={3.4} z2={15.6} y={FC - 0.18} intensity={1.5} />
    </group>
  );
}

// ===========================================================================
// First floor composition
// ===========================================================================
export function FirstInteriors() {
  return (
    <group>
      <Bedroom1Interior />
      <Bedroom2Interior />
      <Bedroom3Interior />
      <Bedroom4Interior />
      <Bedroom5Interior />
      <BalconyInterior />
      <GalleryInterior />
    </group>
  );
}
