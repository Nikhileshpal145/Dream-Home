import React, { useMemo } from 'react';
import { B, RB, Cyl, Sph, Torus, Glow, RoomLight, Sconce, Plant, GlassMat } from './core.jsx';
import { Art, useWood } from './Furniture.jsx';
import { DIM } from '../data/house.js';

const G = DIM.groundY; // 0.5
const F = DIM.firstY; // 11.25
const FC = DIM.firstTop; // 21.2
const BRASS = '#c7a467';

// 16 risers of 0.671875 ft; 10.1 in going = 0.84167 ft
const RISER = (F - G) / 16;
const GOING = 0.84;
const LANDING_Y = G + 8 * RISER; // 5.875
const Z_START = -12.8; // front edge of the stair void
const Z_LAND_FRONT = Z_START - 7 * GOING; // -18.68
const Z_REAR = -21.7;
const STONE = '#5b5651';

function Tread({ x, w, zc, d, topY, thick = 0.44, wood, nosingDir = 1, led = true, ledIntensity = 2.3 }) {
  // Stair supports under this tread: go down to the floor / hidden mass
  return (
    <group>
      {/* dark stone body rising from the floor */}
      <B p={[x, (G + topY - 0.12) / 2, zc]} s={[w - 0.16, topY - 0.12 - G, d]} c={STONE} rough={0.72} />
      {/* oak / walnut tread cap with small bullnose overhang */}
      <RB p={[x, topY - 0.11, zc + nosingDir * 0.05]} s={[w, 0.24, d + 0.16]} radius={0.07} c="#ffffff" map={wood.map} rough={0.48} />
      {/* shadow reveal + LED strip under the nosing */}
      <B p={[x, topY - 0.28, zc + nosingDir * (d / 2 + 0.045)]} s={[w - 0.2, 0.1, 0.05]} c="#1d1b19" rough={0.7} />
      {led && <Glow p={[x, topY - 0.35, zc + nosingDir * (d / 2 + 0.055)]} s={[w - 0.42, 0.055, 0.045]} ei={ledIntensity} />}
    </group>
  );
}

export function Stairs() {
  const { wood } = useWood();

  const flightA = [];
  for (let k = 1; k <= 7; k++) {
    flightA.push({
      top: G + k * RISER,
      zc: Z_START - (k - 0.5) * GOING,
    });
  }
  const flightB = [];
  for (let m = 1; m <= 7; m++) {
    flightB.push({
      top: LANDING_Y + m * RISER,
      zc: Z_LAND_FRONT + (m - 0.5) * GOING,
    });
  }

  // Sloped glass for flight B (open east side of the upper flight), rising toward -z
  const slopeAngle = Math.atan((7 * RISER) / (7 * GOING));
  const runLen = Math.hypot(7 * GOING, 7 * RISER);
  const panelY = (LANDING_Y + F) / 2 + 1.62;
  const panelZ = (Z_LAND_FRONT + Z_START) / 2;

  const rails = [
    // landing-side guard along the west edge of the stair void (first floor)
    { x: 9.56, z: -17.25, len: 8.7, rotY: 0, y: F + 1.72, post: [-21.7, -17.25, -12.8] },
    // guard between arrival landing and the void over flight A
    { x: 16.18, z: -12.86, len: 4.1, rotY: Math.PI / 2, y: F + 1.72, post: [14.08, 16.18, 18.28] },
    // upper landing edge guard behind flight B? (rear is wall)
  ];

  return (
    <group>
      {/* ---- Flight A: ground to half landing (east side, ascending toward rear) ---- */}
      {flightA.map((s, i) => (
        <Tread key={`a${i}`} x={16.3} w={3.9} zc={s.zc} d={GOING + 0.02} topY={s.top} wood={wood} nosingDir={1} />
      ))}
      {/* central divider spine between the two flights */}
      <B p={[14.16, (G + F) / 2, (Z_START + Z_LAND_FRONT) / 2]} s={[0.3, F - G + 0.2, Z_START - Z_LAND_FRONT + 0.1]} c="#3c3835" rough={0.7} />
      <B p={[16.3, G + 0.06, Z_START - 0.4]} s={[3.9, 0.12, 0.8]} c="#6c665f" rough={0.7} />

      {/* ---- Half landing ---- */}
      <B p={[13.9, LANDING_Y - 0.32, (Z_LAND_FRONT + Z_REAR) / 2]} s={[8.8, 0.64, Z_LAND_FRONT - Z_REAR]} c={STONE} rough={0.72} />
      <RB p={[16.05, LANDING_Y - 0.08, (Z_LAND_FRONT + Z_REAR) / 2]} s={[4.28, 0.2, Z_LAND_FRONT - Z_REAR - 0.12]} radius={0.06} c="#ffffff" map={wood.map} rough={0.48} />
      <B p={[12.0, LANDING_Y - 0.07, (Z_LAND_FRONT + Z_REAR) / 2 - 0.4]} s={[4.1, 0.16, 2.0]} c="#ffffff" map={wood.map} rough={0.5} />
      <Glow p={[16.05, LANDING_Y - 0.24, Z_LAND_FRONT + 0.02]} s={[4.0, 0.055, 0.05]} ei={2.2} />
      {/* landingside guard on the void edge of the half landing */}
      <mesh position={[14.12, LANDING_Y + 1.6, (Z_LAND_FRONT + Z_REAR) / 2]} renderOrder={3}>
        <boxGeometry args={[0.055, 3.0, Z_LAND_FRONT - Z_REAR - 0.1]} />
        <GlassMat tint="#cfe3e8" />
      </mesh>
      <Cyl p={[14.12, LANDING_Y + 3.15, (Z_LAND_FRONT + Z_REAR) / 2]} rt={0.065} rb={0.065} h={Z_LAND_FRONT - Z_REAR} seg={12} r={[Math.PI / 2, 0, 0]} c={BRASS} metal={0.88} rough={0.26} />

      {/* ---- Flight B: half landing to first floor (west side, ascending toward front) ---- */}
      {flightB.map((s, i) => (
        <Tread key={`b${i}`} x={12.0} w={3.9} zc={s.zc} d={GOING + 0.02} topY={s.top} wood={wood} nosingDir={-1} />
      ))}

      {/* sloped glass screen + walnut handrail on the open side of flight B */}
      <group position={[14.02, panelY, panelZ]} rotation={[-slopeAngle, 0, 0]}>
        <mesh renderOrder={3}>
          <boxGeometry args={[0.055, 3.15, runLen + 0.55]} />
          <GlassMat tint="#cfe3e8" />
        </mesh>
        <Cyl p={[0, 1.66, 0]} rt={0.07} rb={0.07} h={runLen + 0.3} seg={12} r={[Math.PI / 2, 0, 0]} c="#5c3b27" rough={0.42} />
        <Cyl p={[0, 0.02, 0]} rt={0.05} rb={0.05} h={runLen + 0.2} seg={10} r={[Math.PI / 2, 0, 0]} c={BRASS} metal={0.88} rough={0.26} />
      </group>

      {/* wall-mounted brass handrail on flight A (east wall) */}
      <group position={[18.32, (LANDING_Y + G) / 2 + 2.55, (Z_START + Z_LAND_FRONT) / 2]} rotation={[slopeAngle, 0, 0]}>
        <Cyl rt={0.065} rb={0.065} h={runLen + 0.5} seg={12} r={[Math.PI / 2, 0, 0]} c={BRASS} metal={0.88} rough={0.26} />
      </group>

      {/* first-floor glass balustrades around the stair void */}
      {rails.map((r, i) => (
        <group key={i} position={[r.x, 0, r.z]}>
          <mesh position={[0, r.y, 0]} rotation={[0, r.rotY, 0]} renderOrder={3}>
            <boxGeometry args={[0.055, 3.24, r.len - 0.08]} />
            <GlassMat tint="#cfe3e8" />
          </mesh>
          <Cyl p={[0, r.y + 1.64, 0]} rt={0.075} rb={0.075} h={r.len + 0.06} seg={12} r={[Math.PI / 2, 0, r.rotY]} c={BRASS} metal={0.88} rough={0.26} />
          {r.post.map((pz, k) => (
            <B key={k} p={[0, r.y - 0.02, pz - r.z]} s={[0.085, 3.3, 0.085]} c={BRASS} metal={0.88} rough={0.26} />
          ))}
          <B p={[0, F + 0.06, 0]} rotation={[0, r.rotY, 0]} s={[0.12, 0.12, r.len]} c="#3a3632" metal={0.5} rough={0.4} />
        </group>
      ))}

      {/* warm accent lighting down the stairwell void */}
      <Cyl p={[14.0, (F + FC) / 2 + 0.8, -16.5]} rt={0.03} rb={0.03} h={FC - F - 2.4} seg={8} c={BRASS} metal={0.9} rough={0.25} />
      {[0, 1, 2].map((i) => {
        const a = (i / 3) * Math.PI * 2;
        return (
          <group key={i} position={[14.0 + Math.cos(a) * 0.55, FC - 2.15 - (i % 2) * 0.5, -16.5 + Math.sin(a) * 0.55]}>
            <Sph radius={0.2} c="#ffe0b0" em="#ffd9a0" ei={3.4} cast={false} />
            <Sph radius={0.42} c="#fff1dd" op={0.14} cast={false} />
          </group>
        );
      })}
      <Torus p={[14.0, FC - 1.55, -16.5]} r={0.95} tube={0.055} rs={[Math.PI / 2, 0, 0]} c={BRASS} metal={0.88} rough={0.26} />

      {/* stairwell dressing: tall plant, art & sconces */}
      <Plant p={[17.7, G, -9.55]} variant="fiddle" scale={1.08} pot="#3d3a36" rotation={1.4} accent />
      <Art p={[16.6, G + 5.7, -8.95]} w={3.0} h={3.8} variant="arches" frame="gold" />
      <Sconce p={[13.1, G + 5.1, -8.95]} scale={1.35} />
      <Sconce p={[18.42, G + 6.2, -11.2]} r={[0, -Math.PI / 2, 0]} scale={1.3} />
      <RoomLight p={[15.7, G + 5.4, -10.6]} intensity={0.95} distance={17} />
      <RoomLight p={[15.8, LANDING_Y + 4.8, -17.2]} intensity={0.95} distance={20} />
      <RoomLight p={[14.0, FC - 2.3, -16.3]} intensity={0.9} distance={22} />
    </group>
  );
}
