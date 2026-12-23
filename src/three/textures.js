import * as THREE from 'three';

// ---------------------------------------------------------------------------
// Procedural canvas textures — no external assets, everything is editable.
// ---------------------------------------------------------------------------
const cache = new Map();

function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function canvasTexture(key, w, h, draw, repeat = false) {
  const k = `${key}:${w}x${h}`;
  if (cache.has(k)) return cache.get(k);
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d');
  draw(ctx, w, h);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = repeat ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping;
  tex.anisotropy = 8;
  cache.set(k, tex);
  return tex;
}

function shade(hex, amt) {
  const n = parseInt(hex.replace('#', ''), 16);
  let r = (n >> 16) + amt;
  let g = ((n >> 8) & 255) + amt;
  let b = (n & 255) + amt;
  r = Math.max(0, Math.min(255, r));
  g = Math.max(0, Math.min(255, g));
  b = Math.max(0, Math.min(255, b));
  return `rgb(${r},${g},${b})`;
}

// --------------------------- FLOORS ---------------------------------------
function floorCanvas(kind, size = 512) {
  const key = `floor-${kind}`;
  return canvasTexture(
    key,
    size,
    size,
    (ctx, w, h) => {
      const R = rng(kind.length * 977 + 13);
      ctx.fillStyle = '#ddd3c2';
      ctx.fillRect(0, 0, w, h);

      if (kind === 'marble') {
        const g = ctx.createLinearGradient(0, 0, w, h);
        g.addColorStop(0, '#f2ece0');
        g.addColorStop(0.5, '#e8dfd0');
        g.addColorStop(1, '#f4eee4');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
        for (let i = 0; i < 26; i++) {
          const x = R() * w;
          const y = R() * h;
          const r = 40 + R() * 110;
          const rg = ctx.createRadialGradient(x, y, 0, x, y, r);
          rg.addColorStop(0, i % 2 ? 'rgba(190,176,158,0.16)' : 'rgba(255,255,250,0.25)');
          rg.addColorStop(1, 'rgba(255,255,255,0)');
          ctx.fillStyle = rg;
          ctx.fillRect(x - r, y - r, r * 2, r * 2);
        }
        ctx.lineCap = 'round';
        for (let i = 0; i < 14; i++) {
          ctx.beginPath();
          let x = R() * w;
          let y = R() * h;
          ctx.moveTo(x, y);
          const steps = 4 + Math.floor(R() * 3);
          for (let s = 0; s < steps; s++) {
            const nx = x + (R() - 0.35) * 130;
            const ny = y + (R() - 0.4) * 100;
            ctx.quadraticCurveTo(x + (R() - 0.5) * 85, y + (R() - 0.5) * 85, nx, ny);
            x = nx;
            y = ny;
          }
          ctx.strokeStyle = i % 3 === 0 ? 'rgba(128,116,102,0.26)' : 'rgba(163,148,129,0.18)';
          ctx.lineWidth = 0.8 + R() * 2.1;
          ctx.stroke();
        }
        // 2 × 2 large format slabs per tile
        ctx.strokeStyle = 'rgba(128,119,106,0.35)';
        ctx.lineWidth = 2.5;
        for (let i = 0; i <= 2; i++) {
          ctx.beginPath();
          ctx.moveTo((i * w) / 2, 0);
          ctx.lineTo((i * w) / 2, h);
          ctx.moveTo(0, (i * h) / 2);
          ctx.lineTo(w, (i * h) / 2);
          ctx.stroke();
        }
        ctx.strokeStyle = 'rgba(255,255,255,0.35)';
        ctx.lineWidth = 1;
        for (let i = 0; i <= 2; i++) {
          ctx.beginPath();
          ctx.moveTo((i * w) / 2 + 2, 0);
          ctx.lineTo((i * w) / 2 + 2, h);
          ctx.moveTo(0, (i * h) / 2 + 2);
          ctx.lineTo(w, (i * h) / 2 + 2);
          ctx.stroke();
        }
      }

      if (kind === 'oak') {
        ctx.fillStyle = '#b78d5f';
        ctx.fillRect(0, 0, w, h);
        const rows = 6;
        const rh = h / rows;
        for (let r = 0; r < rows; r++) {
          const base = 176 + Math.floor(R() * 28);
          const off = (r % 2) * (w / 3) + R() * 30;
          for (let seg = -1; seg < 2; seg++) {
            const x0 = off + seg * (w / 2);
            const col = `rgb(${base + 8},${base - 44},${base - 88})`;
            ctx.fillStyle = col;
            ctx.fillRect(x0, r * rh, w / 2, rh);
            ctx.strokeStyle = 'rgba(74,48,26,0.32)';
            ctx.lineWidth = 2;
            ctx.strokeRect(x0, r * rh, w / 2, rh);
            ctx.save();
            ctx.beginPath();
            ctx.rect(x0, r * rh, w / 2, rh);
            ctx.clip();
            for (let i = 0; i < 22; i++) {
              const y = r * rh + R() * rh;
              ctx.beginPath();
              ctx.moveTo(x0, y);
              ctx.bezierCurveTo(x0 + 60, y + (R() - 0.5) * 12, x0 + 140, y + (R() - 0.5) * 10, x0 + w / 2, y + (R() - 0.5) * 8);
              ctx.strokeStyle = i % 3 === 0 ? 'rgba(83,53,29,0.22)' : 'rgba(231,197,153,0.16)';
              ctx.lineWidth = 0.8 + R() * 1.6;
              ctx.stroke();
            }
            ctx.restore();
          }
        }
      }

      if (kind === 'travertine') {
        ctx.fillStyle = '#cdb898';
        ctx.fillRect(0, 0, w, h);
        for (let i = 0; i < 75; i++) {
          const y = R() * h;
          const bh = 1 + R() * 5;
          ctx.fillStyle = R() > 0.5 ? 'rgba(236,221,198,0.5)' : 'rgba(164,139,108,0.35)';
          ctx.fillRect(0, y, w, bh);
        }
        for (let i = 0; i < 450; i++) {
          const x = R() * w;
          const y = R() * h;
          ctx.fillStyle = 'rgba(112,91,66,0.32)';
          ctx.beginPath();
          ctx.ellipse(x, y, 1 + R() * 4, 0.5 + R() * 1.2, 0, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.strokeStyle = 'rgba(107,90,68,0.45)';
        ctx.lineWidth = 2.5;
        for (let i = 0; i <= 2; i++) {
          ctx.beginPath();
          ctx.moveTo((i * w) / 2, 0);
          ctx.lineTo((i * w) / 2, h);
          ctx.moveTo(0, (i * h) / 2);
          ctx.lineTo(w, (i * h) / 2);
          ctx.stroke();
        }
      }

      if (kind === 'slate') {
        ctx.fillStyle = '#504d49';
        ctx.fillRect(0, 0, w, h);
        for (let i = 0; i < 38; i++) {
          const x = R() * w;
          const y = R() * h;
          const r = 30 + R() * 90;
          const rg = ctx.createRadialGradient(x, y, 0, x, y, r);
          rg.addColorStop(0, R() > 0.5 ? 'rgba(110,106,99,0.28)' : 'rgba(38,36,34,0.34)');
          rg.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = rg;
          ctx.fillRect(x - r, y - r, r * 2, r * 2);
        }
        ctx.strokeStyle = 'rgba(24,23,22,0.74)';
        ctx.lineWidth = 4;
        for (let i = 0; i <= 2; i++) {
          ctx.beginPath();
          ctx.moveTo((i * w) / 2, 0);
          ctx.lineTo((i * w) / 2, h);
          ctx.moveTo(0, (i * h) / 2);
          ctx.lineTo(w, (i * h) / 2);
          ctx.stroke();
        }
        ctx.strokeStyle = 'rgba(150,145,136,0.16)';
        ctx.lineWidth = 1.4;
        for (let i = 0; i < 2; i++) {
          ctx.beginPath();
          ctx.moveTo((i * w) / 2 + 3, 0);
          ctx.lineTo((i * w) / 2 + 3, h);
          ctx.moveTo(0, (i * h) / 2 + 3);
          ctx.lineTo(w, (i * h) / 2 + 3);
          ctx.stroke();
        }
      }

      if (kind === 'terrazzo') {
        ctx.fillStyle = '#ded5c5';
        ctx.fillRect(0, 0, w, h);
        const chips = ['#b9a58e', '#8d8275', '#c8a882', '#6f6a63', '#f3ede2', '#b98f72', '#a6aa9c'];
        for (let i = 0; i < 900; i++) {
          const x = R() * w;
          const y = R() * h;
          const s = 1.5 + R() * 5.5;
          ctx.fillStyle = chips[Math.floor(R() * chips.length)];
          ctx.globalAlpha = 0.55 + R() * 0.35;
          ctx.beginPath();
          const n = 3 + Math.floor(R() * 3);
          for (let p = 0; p < n; p++) {
            const a = (p / n) * Math.PI * 2 + R() * 0.6;
            const rx = x + Math.cos(a) * s * (0.6 + R() * 0.6);
            const ry = y + Math.sin(a) * s * (0.6 + R() * 0.6);
            p === 0 ? ctx.moveTo(rx, ry) : ctx.lineTo(rx, ry);
          }
          ctx.closePath();
          ctx.fill();
        }
        ctx.globalAlpha = 1;
        ctx.strokeStyle = 'rgba(120,110,98,0.35)';
        ctx.lineWidth = 2.5;
        for (let i = 0; i <= 2; i++) {
          ctx.beginPath();
          ctx.moveTo((i * w) / 2, 0);
          ctx.lineTo((i * w) / 2, h);
          ctx.moveTo(0, (i * h) / 2);
          ctx.lineTo(w, (i * h) / 2);
          ctx.stroke();
        }
      }
    },
    true
  );
}

export function getFloorTexture(kind, tile = 4, width = 10, depth = 10, offset = false) {
  const base = floorCanvas(kind);
  const rx = Math.max(0.5, width / tile);
  const ry = Math.max(0.5, depth / tile);
  const off = offset ? '_off' : '';
  const k = `floorinst-${kind}-${rx.toFixed(2)}-${ry.toFixed(2)}${off}`;
  if (cache.has(k)) return cache.get(k);
  const t = base.clone();
  t.needsUpdate = true;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(rx, ry);
  if (offset) t.offset.set(0.5, 0.5);
  cache.set(k, t);
  return t;
}

// --------------------------- WOOD -----------------------------------------
export function getWoodTexture(tone = '#7a5236', dark = '#4b3020', light = '#a77a52') {
  const key = `wood-${tone}-${dark}-${light}`;
  return canvasTexture(key, 512, 512, (ctx, w, h) => {
    const R = rng(tone.length * 331 + 7);
    ctx.fillStyle = tone;
    ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 110; i++) {
      const y = R() * h;
      const amp = 4 + R() * 16;
      ctx.beginPath();
      ctx.moveTo(0, y);
      for (let x = 0; x <= w; x += 32) {
        ctx.lineTo(x, y + Math.sin(x * 0.012 + i) * amp * 0.25 + (R() - 0.5) * 6);
      }
      ctx.strokeStyle = i % 4 === 0 ? dark : light;
      ctx.globalAlpha = 0.08 + R() * 0.24;
      ctx.lineWidth = 0.6 + R() * 2.2;
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
    for (let i = 0; i < 4; i++) {
      const x = R() * w;
      const y = R() * h;
      ctx.strokeStyle = dark;
      ctx.globalAlpha = 0.22;
      ctx.lineWidth = 2;
      for (let k = 0; k < 3; k++) {
        ctx.beginPath();
        ctx.ellipse(x, y, 26 + k * 8, 6 + k * 3, 0.1, 0, Math.PI * 2);
        ctx.stroke();
      }
    }
    ctx.globalAlpha = 1;
  });
}

// --------------------------- STONE ----------------------------------------
export function getStoneTexture() {
  return canvasTexture('stone-charcoal', 512, 512, (ctx, w, h) => {
    const R = rng(4211);
    ctx.fillStyle = '#2e2d2b';
    ctx.fillRect(0, 0, w, h);
    const rows = 12;
    const rh = h / rows;
    for (let r = 0; r < rows; r++) {
      let x = -R() * 80;
      while (x < w) {
        const bw = 55 + R() * 120;
        const l = 36 + Math.floor(R() * 28);
        ctx.fillStyle = `rgb(${l + 4},${l + 2},${l - 1})`;
        ctx.fillRect(x, r * rh + 1.5, bw - 3, rh - 3);
        // slate grain
        for (let i = 0; i < 16; i++) {
          ctx.fillStyle = R() > 0.5 ? 'rgba(110,105,98,0.12)' : 'rgba(10,10,10,0.2)';
          ctx.fillRect(x + R() * bw, r * rh + R() * rh, 8 + R() * 36, 1 + R() * 2);
        }
        ctx.fillStyle = 'rgba(160,150,136,0.12)';
        ctx.fillRect(x, r * rh + 2, bw - 4, 1.6);
        x += bw;
      }
    }
  });
}

export function getPlasterTexture(base = '#ece3d3') {
  const k = `plaster-${base}`;
  return canvasTexture(k, 256, 256, (ctx, w, h) => {
    const R = rng(99);
    ctx.fillStyle = base;
    ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 1600; i++) {
      ctx.fillStyle = R() > 0.5 ? 'rgba(255,255,255,0.05)' : 'rgba(80,64,44,0.045)';
      const s = 1 + R() * 5;
      ctx.fillRect(R() * w, R() * h, s, s);
    }
  });
}

export function getFabricTexture(hex) {
  return canvasTexture(`fabric-${hex}`, 256, 256, (ctx, w, h) => {
    const R = rng(hex.length * 71 + 3);
    ctx.fillStyle = hex;
    ctx.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 3) {
      ctx.fillStyle = y % 6 === 0 ? 'rgba(255,255,255,0.055)' : 'rgba(0,0,0,0.05)';
      ctx.fillRect(0, y, w, 1);
    }
    for (let x = 0; x < w; x += 4) {
      ctx.fillStyle = 'rgba(0,0,0,0.035)';
      ctx.fillRect(x, 0, 1, h);
    }
    for (let i = 0; i < 1300; i++) {
      ctx.fillStyle = R() > 0.5 ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.09)';
      ctx.fillRect(R() * w, R() * h, 1.5, 1.5);
    }
  });
}

// --------------------------- RUGS ------------------------------------------
export function getRugTexture(style = 'ivory') {
  return canvasTexture(`rug-${style}`, 512, 640, (ctx, w, h) => {
    const R = rng(style.length * 131 + 11);
    const palettes = {
      ivory: ['#d8c8af', '#c0aa8c', '#8d6b4a', '#f2eadc', '#b28a5d'],
      indigo: ['#3d4d60', '#2e3a49', '#c7b18d', '#dfd5c5', '#7c8fa1'],
      sage: ['#8e9c86', '#73816d', '#e9e0cf', '#c9b593', '#d7cbb7'],
      blush: ['#b98779', '#9f6f62', '#eadccd', '#d4b093', '#c9a37f'],
      charcoal: ['#383736', '#4b4946', '#b79a6d', '#d9cfbf', '#776a59'],
      blue: ['#556b82', '#3f5166', '#d9cfc0', '#b99b70', '#8fa2b5'],
    };
    const [a, b, c, d, e] = palettes[style] || palettes.ivory;
    ctx.fillStyle = c;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = a;
    ctx.fillRect(18, 18, w - 36, h - 36);
    ctx.strokeStyle = d;
    ctx.lineWidth = 8;
    ctx.strokeRect(36, 36, w - 72, h - 72);
    ctx.strokeStyle = e;
    ctx.lineWidth = 3;
    ctx.strokeRect(52, 52, w - 104, h - 104);
    // central medallion
    ctx.save();
    ctx.translate(w / 2, h / 2);
    ctx.fillStyle = b;
    ctx.beginPath();
    ctx.ellipse(0, 0, 130, 190, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = d;
    ctx.lineWidth = 5;
    ctx.stroke();
    ctx.fillStyle = e;
    for (let ring = 0; ring < 3; ring++) {
      const rx = 48 + ring * 30;
      const ry = 72 + ring * 42;
      ctx.beginPath();
      for (let i = 0; i < 16; i++) {
        const ang = (i / 16) * Math.PI * 2;
        const k = i % 2 === 0 ? 1 : 0.72;
        const px = Math.cos(ang) * rx * k;
        const py = Math.sin(ang) * ry * k;
        i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.globalAlpha = 0.65;
      ctx.strokeStyle = d;
      ctx.lineWidth = 4;
      ctx.stroke();
      ctx.globalAlpha = 1;
    }
    ctx.restore();
    // geometric scatter
    for (let i = 0; i < 90; i++) {
      const edge = i % 4;
      let x = R() * w;
      let y = R() * h;
      if (edge === 0) y = 76 + R() * 44;
      if (edge === 1) y = h - 76 - R() * 44;
      if (edge === 2) x = 72 + R() * 40;
      if (edge === 3) x = w - 72 - R() * 40;
      ctx.strokeStyle = R() > 0.5 ? e : d;
      ctx.globalAlpha = 0.5;
      ctx.lineWidth = 2.5;
      const s = 5 + R() * 6;
      ctx.beginPath();
      ctx.moveTo(x, y - s);
      ctx.lineTo(x + s, y);
      ctx.lineTo(x, y + s);
      ctx.lineTo(x - s, y);
      ctx.closePath();
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
    // fringe
    ctx.strokeStyle = '#f0e6d6';
    ctx.lineWidth = 2;
    for (let i = 0; i < 160; i++) {
      const x = 12 + i * ((w - 24) / 160);
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x + (R() - 0.5) * 3, 14);
      ctx.moveTo(x, h);
      ctx.lineTo(x + (R() - 0.5) * 3, h - 14);
      ctx.stroke();
    }
  });
}

// --------------------------- ARTWORK ---------------------------------------
export function getArtTexture(variant = 'arches') {
  return canvasTexture(`art-${variant}`, 420, 520, (ctx, w, h) => {
    const R = rng(variant.length * 57 + 5);
    const pal = {
      arches: ['#e7dcc9', '#c9a36c', '#8b6640', '#3e3a35'],
      botanical: ['#d9d8c9', '#7f8d77', '#b9a486', '#4a5345'],
      abstract: ['#2e2d2b', '#c8a56e', '#e8dcc9', '#8a765d'],
      blush: ['#e8d7ca', '#c58d7d', '#e3c5a5', '#8f5f53'],
      line: ['#efe7da', '#2f2c29', '#c59f66', '#8e7c63'],
      palm: ['#25332f', '#c2a26a', '#e7d7b8', '#6d8a77'],
      geo: ['#3c4c5d', '#d2b584', '#e8dcc8', '#26313d'],
    }[variant] || ['#e7dcc9', '#c9a36c', '#8b6640', '#3e3a35'];
    const [bg, a, b, c] = pal;
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);
    // paper grain
    for (let i = 0; i < 1500; i++) {
      ctx.fillStyle = R() > 0.5 ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.035)';
      ctx.fillRect(R() * w, R() * h, 3, 3);
    }
    ctx.save();
    ctx.translate(w / 2, h / 2);

    if (variant === 'arches') {
      for (let i = 0; i < 3; i++) {
        ctx.fillStyle = i === 0 ? a : i === 1 ? b : c;
        const ww = 250 - i * 58;
        const hh = 330 - i * 62;
        ctx.beginPath();
        ctx.moveTo(-ww / 2, 150 - i * 14);
        ctx.lineTo(-ww / 2, -20 + i * 12);
        ctx.arc(0, -20 + i * 12, ww / 2, Math.PI, 0);
        ctx.lineTo(ww / 2, 150 - i * 14);
        ctx.closePath();
        ctx.fill();
      }
      ctx.fillStyle = '#f2e7d5';
      ctx.beginPath();
      ctx.arc(0, 66, 36, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = c;
      ctx.fillRect(-150, 176, 300, 4);
    }

    if (variant === 'botanical') {
      ctx.strokeStyle = c;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(0, 190);
      ctx.bezierCurveTo(-30, 60, 30, -60, 0, -190);
      ctx.stroke();
      for (let i = 0; i < 9; i++) {
        const y = 140 - i * 38;
        const side = i % 2 ? 1 : -1;
        ctx.save();
        ctx.translate(side * 8, y);
        ctx.rotate(side * (0.65 + R() * 0.2));
        ctx.fillStyle = i % 3 === 0 ? a : i % 3 === 1 ? b : c;
        ctx.beginPath();
        ctx.ellipse(side * 54, 0, 64, 22, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = 'rgba(45,50,40,0.35)';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(side * 8, 0);
        ctx.lineTo(side * 106, 0);
        ctx.stroke();
        ctx.restore();
      }
      ctx.strokeStyle = b;
      ctx.lineWidth = 3;
      ctx.strokeRect(-170, -220, 340, 440);
    }

    if (variant === 'abstract') {
      ctx.fillStyle = a;
      ctx.beginPath();
      ctx.arc(0, -20, 145, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = c;
      ctx.beginPath();
      ctx.arc(-66, 60, 86, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = b;
      ctx.beginPath();
      ctx.arc(86, 110, 60, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#e8dcc9';
      ctx.lineWidth = 4;
      for (let i = 0; i < 5; i++) {
        ctx.beginPath();
        ctx.arc(0, -20, 72 + i * 18, -0.9, 0.9);
        ctx.stroke();
      }
      ctx.fillStyle = a;
      ctx.fillRect(-160, 175, 320, 5);
    }

    if (variant === 'blush') {
      ctx.fillStyle = '#f1e4d7';
      ctx.beginPath();
      ctx.arc(0, -40, 150, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = a;
      ctx.lineWidth = 34;
      ctx.beginPath();
      ctx.arc(-30, 30, 120, Math.PI * 0.85, Math.PI * 1.85);
      ctx.stroke();
      ctx.strokeStyle = b;
      ctx.lineWidth = 22;
      ctx.beginPath();
      ctx.arc(56, -46, 96, -0.3, 1.3);
      ctx.stroke();
      ctx.fillStyle = c;
      ctx.beginPath();
      ctx.arc(72, 96, 46, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = a;
      for (let i = 0; i < 5; i++) {
        ctx.beginPath();
        ctx.arc(-130 + i * 62, 200, 5, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    if (variant === 'line') {
      ctx.strokeStyle = a;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.arc(0, -50, 112, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, -50, 72, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-160, 140);
      ctx.bezierCurveTo(-80, 20, 80, 20, 160, 140);
      ctx.stroke();
      ctx.fillStyle = b;
      ctx.beginPath();
      ctx.arc(64, -96, 30, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = c;
      ctx.fillRect(-154, 180, 308, 4);
      ctx.fillRect(-154, -226, 308, 4);
    }

    if (variant === 'palm') {
      ctx.strokeStyle = b;
      ctx.lineWidth = 7;
      ctx.beginPath();
      ctx.moveTo(0, 200);
      ctx.quadraticCurveTo(-22, 30, 10, -170);
      ctx.stroke();
      for (let i = 0; i < 9; i++) {
        const t = i / 8;
        const y = 170 - t * 330;
        const dir = i % 2 ? 1 : -1;
        ctx.save();
        ctx.translate(2, y);
        ctx.rotate(dir * (0.9 - t * 0.3));
        ctx.fillStyle = i % 3 === 0 ? c : i % 3 === 1 ? '#7a9a86' : b;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.quadraticCurveTo(60, -34, 138 - t * 40, -6);
        ctx.quadraticCurveTo(62, 18, 0, 0);
        ctx.fill();
        ctx.restore();
      }
      ctx.fillStyle = b;
      ctx.beginPath();
      ctx.arc(0, 200, 22, Math.PI, 0);
      ctx.fill();
    }

    if (variant === 'geo') {
      ctx.strokeStyle = a;
      ctx.lineWidth = 6;
      for (let i = 0; i < 4; i++) {
        const s = 80 + i * 42;
        ctx.beginPath();
        ctx.moveTo(0, -s);
        ctx.lineTo(s, 0);
        ctx.lineTo(0, s);
        ctx.lineTo(-s, 0);
        ctx.closePath();
        ctx.stroke();
      }
      ctx.fillStyle = b;
      ctx.beginPath();
      ctx.arc(0, 0, 44, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = c;
      ctx.beginPath();
      ctx.arc(0, 0, 18, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = b;
      ctx.fillRect(-164, -222, 8, 444);
      ctx.fillRect(156, -222, 8, 444);
    }
    ctx.restore();
  });
}

export function getJaaliTexture() {
  return canvasTexture('jaali-gold', 256, 512, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, '#2c241c');
    g.addColorStop(0.5, '#403225');
    g.addColorStop(1, '#241d17');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#d9b77a';
    ctx.lineWidth = 4;
    const step = 42;
    for (let y = -step; y < h + step; y += step) {
      for (let x = -step; x < w + step; x += step) {
        const ox = (Math.floor(y / step) % 2) * (step / 2);
        ctx.beginPath();
        ctx.moveTo(x + ox, y - step / 2);
        ctx.lineTo(x + ox + step / 2, y);
        ctx.lineTo(x + ox, y + step / 2);
        ctx.lineTo(x + ox - step / 2, y);
        ctx.closePath();
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(x + ox, y, 6, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(217,183,122,0.55)';
        ctx.stroke();
        ctx.strokeStyle = '#d9b77a';
      }
    }
    ctx.strokeStyle = '#c8a46c';
    ctx.lineWidth = 12;
    ctx.strokeRect(8, 8, w - 16, h - 16);
  });
}

export function getAsphaltTexture() {
  return canvasTexture(
    'asphalt',
    256,
    256,
    (ctx, w, h) => {
      const R = rng(441);
      ctx.fillStyle = '#33363a';
      ctx.fillRect(0, 0, w, h);
      for (let i = 0; i < 2800; i++) {
        const g = 40 + Math.floor(R() * 50);
        ctx.fillStyle = `rgba(${g},${g},${g + 3},0.5)`;
        ctx.fillRect(R() * w, R() * h, 1 + R() * 2.5, 1 + R() * 2.5);
      }
    },
    true
  );
}

export function getGrassTexture() {
  return canvasTexture(
    'grass',
    256,
    256,
    (ctx, w, h) => {
      const R = rng(773);
      ctx.fillStyle = '#5c6e45';
      ctx.fillRect(0, 0, w, h);
      for (let i = 0; i < 4000; i++) {
        const pal = ['#4f623b', '#6f8052', '#81905d', '#3f5331', '#93a06c'];
        ctx.strokeStyle = pal[Math.floor(R() * pal.length)];
        ctx.globalAlpha = 0.5 + R() * 0.4;
        ctx.lineWidth = 1;
        const x = R() * w;
        const y = R() * h;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x + (R() - 0.5) * 4, y - 2 - R() * 5);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    },
    true
  );
}
