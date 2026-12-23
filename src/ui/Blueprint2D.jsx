import React, { useMemo } from 'react';
import { ROOMS, CIRCULATION, ASSUMPTIONS, PLOT } from '../data/house.js';

// Plan → sheet coordinate mapping (1 ft = 14 px)
const S = 14;
const X = (x) => 72 + (x + 19) * S;
const Z = (z) => 94 + (z + 22.5) * S;
const rX = (rect) => X(rect[0]);
const rZ = (rect) => Z(rect[1]);
const rW = (rect) => (rect[2] - rect[0]) * S;
const rH = (rect) => (rect[3] - rect[1]) * S;

const KIND_FILL = {
  courtyard: '#efe2c8',
  living: '#f3e7d6',
  kitchen: '#eee4d4',
  wet: '#e4e7e1',
  stair: '#e6dccd',
  bedroom: '#f2e6d5',
  outdoor: '#e3ead8',
};

const OPENINGS = {
  ground: {
    windows: [
      // back
      { side: 'h', z: -22.4, a: -2.2, b: 2.2 },
      { side: 'h', z: -22.4, a: 10.6, b: 14.6 },
      // left
      { side: 'v', x: -19, a: -17.4, b: -11.9 },
      { side: 'v', x: -19, a: -3.6, b: -1.6 },
      { side: 'v', x: -19, a: 7.2, b: 11.6 },
      // right (stair side only)
      { side: 'v', x: 19, a: -18.2, b: -14.0 },
      // front
      { side: 'h', z: 16.4, a: -16.8, b: -12.3 },
      { side: 'h', z: 16.4, a: -7.6, b: -5.6 },
      { side: 'h', z: 16.4, a: -3.2, b: -1.2 },
      { side: 'h', z: 16.4, a: 6.8, b: 8.9 },
    ],
    doors: [
      { side: 'h', z: 16.4, a: 1.2, b: 4.8 },
    ],
  },
  first: {
    windows: [
      { side: 'h', z: -22.1, a: -18.15, b: -17.15 },
      { side: 'h', z: -22.1, a: -8.05, b: -7.05 },
      { side: 'h', z: -22.1, a: -5.9, b: -4.6 },
      { side: 'h', z: -22.1, a: 3.4, b: 4.7 },
      { side: 'h', z: -22.1, a: 11.0, b: 15.0 },
      { side: 'v', x: -19, a: -17.8, b: -13.2 },
      { side: 'v', x: -19, a: -6.0, b: -1.8 },
      { side: 'v', x: -19, a: 7.4, b: 11.6 },
      { side: 'v', x: 19, a: -18.0, b: -14.0 },
      { side: 'v', x: 19, a: 8.4, b: 12.2 },
      { side: 'h', z: 16.4, a: -14.9, b: -9.9 },
      { side: 'h', z: 16.4, a: -5.6, b: -3.5 },
      { side: 'h', z: 16.4, a: 3.5, b: 5.6 },
      { side: 'h', z: 16.4, a: 9.9, b: 14.9 },
    ],
    doors: [
      { side: 'h', z: 16.4, a: -1.75, b: 1.75 },
      // internal bedroom doors
      { side: 'h', z: -8.9, a: -9.2, b: -6.7, inner: true },
      { side: 'h', z: -8.9, a: -5.8, b: -3.3, inner: true },
      { side: 'v', x: -7.6, a: -4.7, b: -2.3, inner: true },
      { side: 'v', x: -6.6, a: 4.2, b: 6.7, inner: true },
      { side: 'v', x: 6.6, a: 4.2, b: 6.7, inner: true },
    ],
  },
};

function Label({ x, y, title, sub, w, h, small = false, dark = false }) {
  const tw = w / Math.max(4, title.length * 0.62);
  const fs = Math.max(6.5, Math.min(small ? 9.5 : 12.2, tw, h / 3.9));
  const subFs = Math.max(6, fs * 0.74);
  return (
    <g pointerEvents="none">
      <rect
        x={x - Math.min(w * 0.44, Math.max(title.length * fs * 0.3, sub ? 26 : 18))}
        y={y - fs * (sub ? 1.15 : 0.72)}
        width={Math.min(w * 0.88, Math.max(title.length * fs * 0.6, sub ? 52 : 36))}
        height={fs * (sub ? 2.45 : 1.45)}
        rx={2}
        fill="#f6efdf"
        opacity={0.78}
      />
      <text x={x} y={y} textAnchor="middle" fontFamily="'Manrope', sans-serif" fontWeight={700} fontSize={fs} fill={dark ? '#211f1c' : '#332f29'} letterSpacing={0.35}>
        {title}
      </text>
      {sub && (
        <text x={x} y={y + subFs + 4} textAnchor="middle" fontFamily="'Manrope', sans-serif" fontWeight={500} fontSize={subFs} fill="#7d6a4d" letterSpacing={0.5}>
          {sub}
        </text>
      )}
    </g>
  );
}

export default function Blueprint2D({ floor = 'ground', onSelectRoom }) {
  const rooms = useMemo(() => ROOMS.filter((r) => r.floor === floor), [floor]);
  const circ = CIRCULATION[floor] || [];
  const op = OPENINGS[floor];

  const roomNode = (r) => {
    const w = rW(r.rect);
    const h = rH(r.rect);
    const cx = rX(r.rect) + w / 2;
    const cy = rZ(r.rect) + h / 2;
    const fill = KIND_FILL[r.kind] || '#efe6d8';
    // nudge label into clear paper area for rooms with big symbols
    let lx = cx, ly = cy;
    if (r.id === 'aangan') ly = cy - 2.5;
    if (r.id === 'staircase') ly = cy + 12;
    return (
      <g key={r.id} className="bp-room" onClick={() => onSelectRoom && onSelectRoom(r.id)} style={{ cursor: 'pointer' }}>
        <title>{`${r.name} — ${r.dims[0]}′ × ${r.dims[1]}′ · click to view in 3D`}</title>
        <rect x={rX(r.rect)} y={rZ(r.rect)} width={w} height={h} fill={fill} stroke="#3e3933" strokeWidth={1.5} />
        <Label x={lx} y={ly} title={r.name} sub={`${r.dims[0]}′ × ${r.dims[1]}′`} w={w} h={h} />
      </g>
    );
  };

  return (
    <svg viewBox="0 0 700 815" className="bp-svg" role="img" aria-label={`${floor} floor blueprint`}>
      <defs>
        <pattern id="bp-grid" width="14" height="14" patternUnits="userSpaceOnUse">
          <path d="M 14 0 L 0 0 0 14" fill="none" stroke="#cbbf9f" strokeWidth="0.35" opacity="0.5" />
        </pattern>
        <pattern id="bp-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="8" stroke="#b9a684" strokeWidth="1.1" />
        </pattern>
        <pattern id="bp-void" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)">
          <line x1="0" y1="0" x2="0" y2="10" stroke="#c7b596" strokeWidth="1" opacity="0.8" />
        </pattern>
        <filter id="bp-shadow" x="-5%" y="-5%" width="110%" height="110%">
          <feDropShadow dx="0" dy="2" stdDeviation="2.5" floodColor="#5c4a2c" floodOpacity="0.18" />
        </filter>
      </defs>

      {/* paper */}
      <rect x="0" y="0" width="700" height="815" fill="#f5eedf" />
      <rect x="16" y="16" width="668" height="783" fill="none" stroke="#c9b992" strokeWidth="1" />
      <rect x="22" y="22" width="656" height="771" fill="none" stroke="#d9cbaa" strokeWidth="0.6" />

      {/* sheet header */}
      <text x="72" y="50" fontFamily="'Cormorant Garamond', serif" fontWeight={600} fontSize="25" fill="#26231f" letterSpacing="1.2">
        My Dream Home
      </text>
      <text x="72" y="68" fontFamily="'Manrope', sans-serif" fontWeight={600} fontSize="8.4" fill="#8c7650" letterSpacing="2.2">
        {floor === 'ground' ? 'GROUND FLOOR PLAN' : 'FIRST FLOOR PLAN'} · CONCEPT ARCHITECTURAL DRAWING
      </text>
      <text x="628" y="48" textAnchor="end" fontFamily="'Manrope', sans-serif" fontWeight={600} fontSize="8.5" fill="#8c7650" letterSpacing="1.6">
        SHEET 0{floor === 'ground' ? '1' : '2'} / 02
      </text>
      <text x="628" y="63" textAnchor="end" fontFamily="'Manrope', sans-serif" fontWeight={500} fontSize="8" fill="#9b8a69" letterSpacing="1.2">
        38′-0″ × 45′-0″ · 1,710 SQ FT
      </text>
      <line x1="72" y1="76" x2="628" y2="76" stroke="#b9a781" strokeWidth="0.8" />

      {/* plot boundary + grid */}
      <rect x={X(-19)} y={Z(-22.5)} width={38 * S} height={45 * S} fill="url(#bp-grid)" stroke="#a8946e" strokeWidth="1.2" strokeDasharray="7 4" />
      <text x={X(-19) + 6} y={Z(-22.5) + 12} fontFamily="'Manrope', sans-serif" fontSize="7.2" fontWeight={600} fill="#9a855e" letterSpacing="1.4">
        PLOT BOUNDARY · 38′ × 45′ (1,710 SQ FT)
      </text>

      {/* footprint shading */}
      {floor === 'ground' ? (
        <>
          <rect x={X(-19)} y={Z(-22.4)} width={38 * S} height={38.8 * S} fill="#f8f2e5" stroke="none" />
        </>
      ) : (
        <>
          <rect x={X(-19)} y={Z(-22.4)} width={38 * S} height={38.8 * S} fill="#f8f2e5" stroke="none" />
          <rect x={X(-19)} y={Z(16.4)} width={38 * S} height={6 * S} fill="#e9eedf" stroke="#3e3933" strokeWidth={1.5} />
        </>
      )}

      {/* circulation first so room fills sit over it */}
      {circ.map((c) => (
        <g key={c.id}>
          <rect
            x={rX(c.rect)}
            y={rZ(c.rect)}
            width={rW(c.rect)}
            height={rH(c.rect)}
            fill={c.outdoor ? 'url(#bp-void)' : '#f1e9d9'}
            stroke="#8c7d63"
            strokeWidth={0.9}
            strokeDasharray="3 2.5"
          />
        </g>
      ))}

      {/* site features */}
      {floor === 'ground' && (
        <>
          {/* landscaped front garden */}
          <rect x={X(-18.4)} y={Z(17.2)} width={13.2 * S} height={4.4 * S} fill="#dfe7cf" stroke="#7f9270" strokeWidth="0.8" opacity={0.9} />
          <rect x={X(10.7)} y={Z(17.2)} width={7.6 * S} height={4.4 * S} fill="#dfe7cf" stroke="#7f9270" strokeWidth="0.8" opacity={0.9} />
          {[-15.8, -12.4, -9.0, -5.8].map((x, i) => (
            <g key={i}>
              <circle cx={X(x)} cy={Z(21.1)} r={8.5 + (i % 2) * 2} fill="#b6c6a5" stroke="#6f8560" strokeWidth="0.8" />
              <circle cx={X(x)} cy={Z(21.1)} r={2.2} fill="#7d916b" />
            </g>
          ))}
          {[12.4, 15.5].map((x, i) => (
            <g key={i}>
              <circle cx={X(x)} cy={Z(21.1)} r={10 + i * 2} fill="#b6c6a5" stroke="#6f8560" strokeWidth="0.8" />
              <circle cx={X(x)} cy={Z(21.1)} r={2.4} fill="#7d916b" />
            </g>
          ))}
          {/* path */}
          <rect x={X(0.2)} y={Z(19.6)} width={5.2 * S} height={2.8 * S} fill="#eadfca" stroke="#a8987a" strokeWidth={0.7} />
          {/* gate */}
          <line x1={X(-4.8)} y1={Z(22.15)} x2={X(4.8)} y2={Z(22.15)} stroke="#3e3933" strokeWidth={3} />
          <circle cx={X(-5.3)} cy={Z(22.15)} r={4.5} fill="#3e3933" />
          <circle cx={X(5.3)} cy={Z(22.15)} r={4.5} fill="#3e3933" />
          <rect x={X(-18.85)} y={Z(22.05)} width={13.05 * S} height={3} fill="#3e3933" />
          <rect x={X(5.8)} y={Z(22.05)} width={13.05 * S} height={3} fill="#3e3933" />
          <text x={X(0)} y={Z(23.1)} textAnchor="middle" fontFamily="'Manrope', sans-serif" fontSize="7" fontWeight={700} fill="#6f5f45" letterSpacing="1.2">
            DECORATIVE GATE · ROAD
          </text>
        </>
      )}

      {/* rooms */}
      {rooms.map(roomNode)}

      {/* first-floor atrium void + stair void */}
      {floor === 'first' && (
        <>
          <g pointerEvents="none">
            <rect x={X(-1.8)} y={Z(5.1)} width={8 * S} height={7.4 * S} fill="#f5eedf" fillOpacity={0.2} stroke="#9a835d" strokeWidth={1.4} strokeDasharray="5 3" />
            <rect x={X(-1.8)} y={Z(5.1)} width={8 * S} height={7.4 * S} fill="url(#bp-hatch)" opacity={0.5} />
            <rect x={X(-1.42)} y={Z(9.4)} width={76} height={25} rx={3} fill="#f6efdf" opacity={0.92} />
            <text x={X(2.2)} y={Z(9.4) + 10.5} textAnchor="middle" fontFamily="'Manrope', sans-serif" fontSize="7.6" fontWeight={700} fill="#6d5a3a" letterSpacing="1.1">
              OPEN TO SKY
            </text>
            <text x={X(2.2)} y={Z(9.4) + 20} textAnchor="middle" fontFamily="'Manrope', sans-serif" fontSize="6.4" fontWeight={500} fill="#8a7756" letterSpacing="0.8">
              ATRIUM VOID · 8′ × 7.4′
            </text>
          </g>
          <g pointerEvents="none">
            <rect x={X(9.5)} y={Z(-21.7)} width={8.8 * S} height={8.9 * S} fill="#f5eedf" fillOpacity={0.1} stroke="#7d6e56" strokeWidth={1.1} strokeDasharray="4 3" />
            <rect x={X(9.5)} y={Z(-21.7)} width={8.8 * S} height={8.9 * S} fill="url(#bp-hatch)" opacity={0.35} />
            <text x={X(13.9)} y={Z(-16.8)} textAnchor="middle" fontFamily="'Manrope', sans-serif" fontSize="7.2" fontWeight={700} fill="#6d5a3a" letterSpacing="1.1">
              STAIR VOID
            </text>
            <text x={X(13.9)} y={Z(-16.8) + 10} textAnchor="middle" fontFamily="'Manrope', sans-serif" fontSize="6.2" fill="#8a7756" letterSpacing="0.8">
              GLASS BALUSTRADE
            </text>
          </g>
        </>
      )}

      {/* Aangan tree & planter ring on ground plan */}
      {floor === 'ground' && (
        <g pointerEvents="none">
          <circle cx={X(2.2)} cy={Z(8.8)} r={2.05 * S} fill="#d6e0c6" fillOpacity={0.72} stroke="#8fa07d" strokeWidth={1.2} />
          <circle cx={X(2.2)} cy={Z(8.8)} r={2.8 * S} fill="none" stroke="#b6a37d" strokeWidth={0.7} strokeDasharray="3 3" />
          <circle cx={X(2.2)} cy={Z(8.8)} r={0.55 * S} fill="#9db18b" stroke="#718266" strokeWidth="0.8" />
          <text x={X(2.2)} y={Z(8.8) + 3} textAnchor="middle" fontFamily="'Manrope', sans-serif" fontSize="7.5" fontWeight={700} fill="#4f6145" letterSpacing="0.8">
            TREE
          </text>
          <text x={X(2.2)} y={Z(9.4) + 16} textAnchor="middle" fontFamily="'Manrope', sans-serif" fontSize="6.4" fontWeight={500} fill="#6d6a52" letterSpacing="0.7">
            OPEN-TO-SKY PLANTER
          </text>
        </g>
      )}

      {/* staircase geometry */}
      {floor === 'ground' && (
        <g pointerEvents="none" stroke="#4b443a" strokeWidth="1" fill="none">
          {/* flight A, ascending to rear */}
          {Array.from({ length: 7 }).map((_, i) => {
            const z = -12.8 - (i + 1) * 0.8417;
            return <line key={`a${i}`} x1={X(14.3)} y1={Z(z)} x2={X(18.3)} y2={Z(z)} strokeWidth={i % 2 ? 0.9 : 1.2} />;
          })}
          <rect x={X(14.3)} y={Z(-18.69)} width={4.0 * S} height={6.31 * S} fill="none" stroke="#5a5146" strokeWidth={1.1} />
          <line x1={X(14.3)} y1={Z(-12.8)} x2={X(14.3)} y2={Z(-18.69)} strokeWidth={1.3} />
          <line x1={X(18.3)} y1={Z(-12.8)} x2={X(18.3)} y2={Z(-18.69)} strokeWidth={1.3} />
          {/* half landing */}
          <rect x={X(10.0)} y={Z(-21.7)} width={8.3 * S} height={3.0 * S} fill="#e9dfce" stroke="#5a5146" strokeWidth={1.3} />
          <text x={X(14.15)} y={Z(-20.15) + 3} textAnchor="middle" fontFamily="'Manrope', sans-serif" fontSize="6.8" fontWeight={700} fill="#6a5c47" letterSpacing="0.8">
            HALF LANDING
          </text>
          {/* flight B, landing to first floor */}
          {Array.from({ length: 7 }).map((_, i) => {
            const z = -18.68 + (i + 1) * 0.8417;
            return <line key={`b${i}`} x1={X(10.0)} y1={Z(z)} x2={X(14.0)} y2={Z(z)} strokeWidth={i % 2 ? 0.9 : 1.2} />;
          })}
          <line x1={X(10.0)} y1={Z(-18.68)} x2={X(10.0)} y2={Z(-12.8)} strokeWidth={1.3} />
          <line x1={X(14.0)} y1={Z(-18.68)} x2={X(14.0)} y2={Z(-12.8)} strokeWidth={1.3} />
          {/* direction arrows */}
          <path d={`M ${X(16.3)} ${Z(-13.2)} L ${X(16.3)} ${Z(-18.1)}`} stroke="#a07f4b" strokeWidth="1.4" fill="none" />
          <path d={`M ${X(16.3)} ${Z(-18.1)} l -4 6 l 8 0 z`} fill="#a07f4b" stroke="none" />
          <path d={`M ${X(12.0)} ${Z(-18.3)} L ${X(12.0)} ${Z(-13.3)}`} stroke="#a07f4b" strokeWidth="1.4" fill="none" />
          <path d={`M ${X(12.0)} ${Z(-13.3)} l -4 -6 l 8 0 z`} fill="#a07f4b" stroke="none" />
          <text x={X(15.2)} y={Z(-15.7)} fontFamily="'Manrope', sans-serif" fontSize="6.4" fontWeight={700} fill="#8a6d3f" letterSpacing="0.6" transform={`rotate(-90 ${X(15.2)} ${Z(-15.7)})`} textAnchor="middle">
            UP 8 RISERS
          </text>
          <text x={X(12.95)} y={Z(-15.7)} fontFamily="'Manrope', sans-serif" fontSize="6.4" fontWeight={700} fill="#8a6d3f" letterSpacing="0.6" transform={`rotate(-90 ${X(12.95)} ${Z(-15.7)})`} textAnchor="middle">
            UP 8 RISERS
          </text>
        </g>
      )}

      {/* exterior wall envelope */}
      {floor === 'ground' ? (
        <>
          <rect x={X(-19)} y={Z(-22.4)} width={38 * S} height={38.8 * S} fill="none" stroke="#2e2a25" strokeWidth={4.2} />
          {/* open covered sit-out is open on its outer edges: re-draw dashed */}
          <line x1={X(10.9)} y1={Z(16.4)} x2={X(19)} y2={Z(16.4)} stroke="#f5eedf" strokeWidth={5.2} />
          <line x1={X(19)} y1={Z(-8.7)} x2={X(19)} y2={Z(16.4)} stroke="#f5eedf" strokeWidth={5.2} />
          <line x1={X(10.9)} y1={Z(16.4)} x2={X(19)} y2={Z(16.4)} stroke="#5d5447" strokeWidth={1.4} strokeDasharray="4 3" />
          <line x1={X(19)} y1={Z(-8.7)} x2={X(19)} y2={Z(16.4)} stroke="#5d5447" strokeWidth={1.4} strokeDasharray="4 3" />
        </>
      ) : (
        <>
          <rect x={X(-19)} y={Z(-22.4)} width={38 * S} height={38.8 * S} fill="none" stroke="#2e2a25" strokeWidth={4.2} />
          <rect x={X(-19)} y={Z(16.4)} width={38 * S} height={6 * S} fill="none" stroke="#3e3933" strokeWidth={2.2} />
          <line x1={X(-18.9)} y1={Z(22.34)} x2={X(18.9)} y2={Z(22.34)} stroke="#8a6d3f" strokeWidth={1.6} strokeDasharray="2 2" />
        </>
      )}

      {/* windows (gold marks) and doors (returns) */}
      {op.windows.map((w, i) =>
        w.side === 'h' ? (
          <line key={`w${i}`} x1={X(w.a)} y1={Z(w.z)} x2={X(w.b)} y2={Z(w.z)} stroke="#b98a3e" strokeWidth={w.inner ? 3.0 : 5.6} strokeLinecap="butt" />
        ) : (
          <line key={`w${i}`} x1={X(w.x)} y1={Z(w.a)} x2={X(w.x)} y2={Z(w.b)} stroke="#b98a3e" strokeWidth={w.inner ? 3.0 : 5.6} strokeLinecap="butt" />
        )
      )}
      {op.doors.map((d, i) =>
        d.side === 'h' ? (
          <g key={`d${i}`}>
            <line x1={X(d.a)} y1={Z(d.z)} x2={X(d.b)} y2={Z(d.z)} stroke="#f5eedf" strokeWidth={d.inner ? 3.2 : 5.4} />
            <line x1={X(d.a)} y1={Z(d.z)} x2={X(d.b)} y2={Z(d.z)} stroke="#7b5d3d" strokeWidth={1.2} strokeDasharray={d.inner ? '2 2' : '5 3'} />
            {!d.inner && (
              <path d={`M ${X(d.a)} ${Z(d.z)} A ${(d.b - d.a) * S} ${(d.b - d.a) * S} 0 0 1 ${X(d.b)} ${Z(d.z) + (d.b - d.a) * S}`} fill="none" stroke="#b9a37d" strokeWidth="0.7" strokeDasharray="2 2" />
            )}
          </g>
        ) : (
          <g key={`d${i}`}>
            <line x1={X(d.x)} y1={Z(d.a)} x2={X(d.x)} y2={Z(d.b)} stroke="#f5eedf" strokeWidth={3.2} />
            <line x1={X(d.x)} y1={Z(d.a)} x2={X(d.x)} y2={Z(d.b)} stroke="#7b5d3d" strokeWidth={1.2} strokeDasharray="2 2" />
          </g>
        )
      )}

      {/* internal wall breaks for first-floor partitions drawn over room borders */}
      {floor === 'first' && (
        <g stroke="#2e2a25" strokeWidth={2.6}>
          <line x1={X(5.4)} y1={Z(-22)} x2={X(5.4)} y2={Z(-9)} />
          <line x1={X(-18.6)} y1={Z(3)} x2={X(-6.4)} y2={Z(3)} />
          <line x1={X(6.4)} y1={Z(3)} x2={X(18.6)} y2={Z(3)} />
          <line x1={X(-6.6)} y1={Z(-22)} x2={X(-6.6)} y2={Z(-9)} />
          <line x1={X(-9.36)} y1={Z(-9)} x2={X(-9.36)} y2={Z(-6.04)} />
          <line x1={X(-9.36)} y1={Z(-6.04)} x2={X(-7.44)} y2={Z(-6.04)} />
        </g>
      )}

      {/* dimension lines */}
      <g fontFamily="'Manrope', sans-serif" fill="#6f5f45" fontWeight={600}>
        <line x1={X(-19)} y1={Z(-22.5) - 10} x2={X(19)} y2={Z(-22.5) - 10} stroke="#9d8a66" strokeWidth="0.7" />
        <line x1={X(-19)} y1={Z(-22.5) - 15} x2={X(-19)} y2={Z(-22.5) - 5} stroke="#9d8a66" strokeWidth="0.7" />
        <line x1={X(19)} y1={Z(-22.5) - 15} x2={X(19)} y2={Z(-22.5) - 5} stroke="#9d8a66" strokeWidth="0.7" />
        <rect x={X(0) - 23} y={Z(-22.5) - 17} width={46} height={13} fill="#f5eedf" />
        <text x={X(0)} y={Z(-22.5) - 7} textAnchor="middle" fontSize="8.6" letterSpacing="0.8">38′-0″</text>

        <line x1={X(19) + 16} y1={Z(-22.5)} x2={X(19) + 16} y2={Z(22.5)} stroke="#9d8a66" strokeWidth="0.7" />
        <line x1={X(19) + 11} y1={Z(-22.5)} x2={X(19) + 21} y2={Z(-22.5)} stroke="#9d8a66" strokeWidth="0.7" />
        <line x1={X(19) + 11} y1={Z(22.5)} x2={X(19) + 21} y2={Z(22.5)} stroke="#9d8a66" strokeWidth="0.7" />
        <rect x={X(19) + 10} y={Z(0) - 24} width={13} height={48} fill="#f5eedf" />
        <text x={X(19) + 20} y={Z(0)} textAnchor="middle" fontSize="8.6" letterSpacing="0.8" transform={`rotate(90 ${X(19) + 20} ${Z(0)})`}>45′-0″</text>
      </g>

      {/* footer / title block */}
      <line x1="72" y1="742" x2="628" y2="742" stroke="#b9a781" strokeWidth="0.8" />
      <text x="72" y="760" fontFamily="'Cormorant Garamond', serif" fontWeight={600} fontSize="16" fill="#26231f" letterSpacing="0.6">
        {floor === 'ground' ? 'Ground Floor — Aangan, Living, Kitchen & Stair' : 'First Floor — Five Bedrooms, Balcony & Gallery'}
      </text>
      <text x="72" y="776" fontFamily="'Manrope', sans-serif" fontSize="7.4" fontWeight={500} fill="#8c7a5b" letterSpacing="1.1">
        ALL DIMENSIONS IN FEET · ROOM SIZES PER BRIEF · CIRCULATION &amp; STRUCTURE AS ASSUMED · NOT FOR CONSTRUCTION
      </text>
      <text x="72" y="789" fontFamily="'Manrope', sans-serif" fontSize="7" fontWeight={500} fill="#9e8d6d" letterSpacing="1">
        MY DREAM HOME · 1,710 SQ FT · G+1 MODERN INDIAN RESIDENCE
      </text>

      {/* golden key + scale */}
      <g transform="translate(522, 752)">
        <line x1="0" y1="0" x2="84" y2="0" stroke="#6f5f45" strokeWidth="1.2" />
        <line x1="0" y1="-4" x2="0" y2="4" stroke="#6f5f45" strokeWidth="1" />
        <line x1="42" y1="-4" x2="42" y2="4" stroke="#6f5f45" strokeWidth="1" />
        <line x1="84" y1="-4" x2="84" y2="4" stroke="#6f5f45" strokeWidth="1" />
        <rect x="0" y="-2" width="42" height="4" fill="#6f5f45" />
        <text x="0" y="14" fontFamily="'Manrope', sans-serif" fontSize="6.8" fill="#8c7a5b" fontWeight={600}>0</text>
        <text x="42" y="14" textAnchor="middle" fontFamily="'Manrope', sans-serif" fontSize="6.8" fill="#8c7a5b" fontWeight={600}>3′</text>
        <text x="84" y="14" textAnchor="middle" fontFamily="'Manrope', sans-serif" fontSize="6.8" fill="#8c7a5b" fontWeight={600}>6′</text>
      </g>
    </svg>
  );
}

// Sidebar notes used by the blueprint modal
export function BlueprintNotes({ floor }) {
  return (
    <div className="space-y-5">
      <div>
        <div className="eyebrow mb-2">Drawing legend</div>
        <div className="grid grid-cols-2 gap-2 text-[11px] text-ivory/70">
          <Legend color="#f3e7d6" border="#3e3933" label="Enclosed room" />
          <Legend color="#e9eedf" border="#3e3933" label="Covered sit-out / balcony" />
          <Legend color="#f1e9d9" border="#8c7d63" dashed label="Circulation (assumed)" />
          <Legend color="#d9e2cb" border="#718266" label="Planting / tree" />
          <Legend color="#b98a3e" border="#b98a3e" line label="Window opening" />
          <Legend color="#ebe1ce" border="#b9a684" hatch label="Atrium / stair void" />
        </div>
      </div>
      <div>
        <div className="eyebrow mb-2">Floor summary · {floor === 'ground' ? 'Ground' : 'First'}</div>
        <div className="space-y-1.5">
          {ROOMS.filter((r) => r.floor === floor).map((r) => (
            <div key={r.id} className="flex items-center justify-between gap-3 text-[11.5px] border-b border-white/[0.05] pb-1.5">
              <span className="text-ivory/80">{r.name}</span>
              <span className="text-gold/90 font-medium tabular-nums">{r.dims[0]}′ × {r.dims[1]}′</span>
            </div>
          ))}
        </div>
      </div>
      <div>
        <div className="eyebrow mb-2">Assumptions &amp; clarifications</div>
        <ul className="space-y-2.5">
          {ASSUMPTIONS.map((a, i) => (
            <li key={i} className="flex gap-2.5 text-[11.5px] leading-relaxed text-ivory/62">
              <span className="mt-[3px] shrink-0 font-serif text-gold text-[13px] leading-none">{String(i + 1).padStart(2, '0')}</span>
              <span>{a}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function Legend({ color, border, label, dashed, hatch, line }) {
  return (
    <div className="flex items-center gap-2">
      <span
        className="inline-block h-4 w-6 shrink-0 rounded-[2px]"
        style={{
          background: hatch ? `repeating-linear-gradient(45deg, #c7b596 0 1px, #f1eadb 1px 5px)` : line ? 'transparent' : color,
          border: line ? 'none' : `1.2px ${dashed ? 'dashed' : 'solid'} ${border}`,
          borderTop: line ? `4px solid ${border}` : undefined,
          height: line ? '9px' : '16px',
        }}
      />
      <span>{label}</span>
    </div>
  );
}
