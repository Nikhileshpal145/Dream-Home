# My Dream Home — Interactive 3D Residence

A premium, fully interactive browser 3D architectural visualisation of a **38 × 45 ft (1,710 sq ft) G+1 modern Indian residence**, built with React, Vite, Three.js, React Three Fiber, Drei and Tailwind CSS.

## Features

- **Complete procedural 3D home** — exterior facade, covered sit-out, first-floor balcony with glass railing, timber pergola and roof terrace
- **Ground floor interiors** — Aangan open-to-sky courtyard with tree planter and backlit jaali wall, Living Room 1, Living Room 2, modular Kitchen, Bathroom, Washroom and a floating stone-and-oak staircase
- **First floor interiors** — five individually themed bedrooms, gallery and balcony lounge
- **Presentation modes** — Ground only, First only, Complete and Exploded storey view
- **Exterior camera presets** — Hero, Front, Rear, Left, Right, Aerial, Roof terrace and Arrival
- **First-person walkthrough** — walk every room with WASD / arrow keys and drag-to-look
- **2D blueprints** — full ground and first floor plans with dimensions, legend, assumptions and SVG download; click any room to jump to it in 3D
- **Material studio** — wall palettes, flooring, timber, upholstery, four curated presets and live light-temperature control (2700 K – 4500 K)
- **Day / Dusk / Night lighting** with smooth camera transitions
- **Documented assumptions** — every unlabelled or assumed dimension is listed in-app

## Getting started

```bash
npm install
npm run dev      # http://localhost:5173
npm run build
npm run preview
```

## Tech stack

| Layer | Tools |
| --- | --- |
| App | React 18, Vite 6, Tailwind CSS 3 |
| 3D | Three.js, @react-three/fiber, @react-three/drei |
| UI | lucide-react, Cormorant Garamond, Manrope |

All geometry and textures are generated procedurally at runtime — there are no external models, HDRIs or image assets.
