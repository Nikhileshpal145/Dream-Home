// ---------------------------------------------------------------------------
// MY DREAM HOME — single source of truth for plans, cameras, materials & copy.
// All dimensions are in FEET. Plot: 38 ft (x) × 45 ft (z), front = +z.
// ---------------------------------------------------------------------------

export const PLOT = {
  width: 38,
  depth: 45,
  area: 1710,
  x1: -19,
  x2: 19,
  z1: -22.5,
  z2: 22.5,
};

export const DIM = {
  x1: -19,
  x2: 19,
  backZ: -22.4,
  frontZ: 16.4,
  balconyZ: 22.4,
  groundY: 0.5,
  groundH: 10.1,
  slab: 0.65,
  firstY: 11.25,
  firstH: 9.95,
  roofY: 21.85,
  parapet: 24.55,
  w: 0.5, // exterior wall
  iw: 0.32, // interior partition
};

// First-floor ceiling / roof slab level helpers
DIM.groundTop = DIM.groundY + DIM.groundH; // 10.6
DIM.firstTop = DIM.firstY + DIM.firstH; // 21.2

export const ATRIUM = { x1: -1.8, x2: 6.2, z1: 5.1, z2: 12.5 };
export const STAIRWELL = { x1: 9.45, x2: 18.3, z1: -21.7, z2: -9.1 };

export const EYE = 4.9;

// rect = [x1, z1, x2, z2] in feet, measured to finished wall faces.
export const ROOMS = [
  {
    id: 'aangan',
    floor: 'ground',
    name: 'Aangan',
    subtitle: 'Open-to-sky courtyard',
    dims: [15, 14],
    rect: [-4.5, 1.9, 10.5, 15.9],
    kind: 'courtyard',
    accent: '#b9905b',
    description:
      'A light-filled family courtyard at the heart of the home — a circular planter under an open sky, a carved jaali feature wall, bench seating and lush tropical planting.',
    features: ['Open-to-sky atrium', 'Backlit jaali wall', 'Circular tree planter', 'Stone bench seating'],
    camera: { pos: [-3.0, 5.6, 14.6], target: [6.4, 4.4, 7.2], fov: 62 },
    walkStart: [3.0, 14.4, Math.PI],
    walkLook: [3.0, 6.0],
    planNote: 'Clear floor 15′ × 14′; atrium opening above',
  },
  {
    id: 'living1',
    floor: 'ground',
    name: 'Living Room 1',
    subtitle: 'Formal lounge',
    dims: [14, 16],
    rect: [-18.5, -21.9, -4.5, -5.9],
    kind: 'living',
    accent: '#8a5d3b',
    description:
      'The formal reception lounge. A generous cream L-shaped sectional faces a walnut feature wall and floating TV console, under a hand-finished brass chandelier.',
    features: ['Cream L-shaped sofa', 'Walnut feature wall + TV', 'Brass chandelier', 'Italian marble floor'],
    camera: { pos: [-6.1, 5.55, -8.0], target: [-12.7, 4.2, -16.0] },
    walkStart: [-6.1, -9.1, Math.PI + 0.6],
    walkLook: [-12.7, -16.0],
    planNote: 'Clear floor 14′ × 16′',
  },
  {
    id: 'living2',
    floor: 'ground',
    name: 'Living Room 2',
    subtitle: 'Family media lounge',
    dims: [13, 15],
    rect: [-3.5, -13.1, 9.5, 1.9],
    kind: 'living',
    accent: '#4d6278',
    description:
      'A relaxed family lounge dressed in blue-grey velvet. Deep seating gathers around a round stone coffee table and a streamlined entertainment wall.',
    features: ['Blue-grey sofa set', 'Round stone coffee table', 'Entertainment wall', 'Warm cove lighting'],
    camera: { pos: [2.1, 5.5, 0.3], target: [1.3, 4.1, -9.6] },
    walkStart: [2.1, -0.4, Math.PI],
    walkLook: [1.5, -10],
    planNote: 'Clear floor 13′ × 15′',
  },
  {
    id: 'kitchen',
    floor: 'ground',
    name: 'Kitchen',
    subtitle: 'Modular family kitchen',
    dims: [10, 12],
    rect: [-18.5, 3.9, -8.5, 15.9],
    kind: 'kitchen',
    accent: '#3c3a38',
    description:
      'A handleless modular kitchen with two-tone cabinetry, quartz countertops, tall appliance wall, and a four-seat breakfast table by the window.',
    features: ['Two-tone modular cabinets', 'Quartz countertop', 'Built-in oven & fridge', '4-seat breakfast table'],
    camera: { pos: [-9.15, 6.2, 15.2], target: [-14.2, 4.1, 7.4], fov: 62 },
    walkStart: [-9.9, 7.4, Math.PI + 0.8],
    walkLook: [-14.8, 12.0],
    planNote: 'Clear floor 10′ × 12′',
  },
  {
    id: 'wash',
    floor: 'ground',
    name: 'Washroom',
    subtitle: 'Separate powder & WC',
    dims: [6, 7],
    rect: [-18.5, -5.4, -12.5, 1.6],
    kind: 'wet',
    accent: '#77736d',
    description:
      'A separate guest washroom with a wall-hung WC, stone vanity and a full-height ventilation window for cross-breeze.',
    features: ['Wall-hung WC', 'Stone vanity', 'Full-height ventilation', 'Anti-skid flooring'],
    camera: { pos: [-13.4, 5.4, 0.8], target: [-16.1, 3.4, -2.8] },
    walkStart: [-14.4, 0.7, Math.PI + 0.5],
    walkLook: [-16.2, -4.2],
    planNote: 'Clear floor 6′ × 7′; window on west wall',
  },
  {
    id: 'bath',
    floor: 'ground',
    name: 'Bathroom',
    subtitle: 'Spa bathroom',
    dims: [6, 7],
    rect: [-12.5, -5.4, -6.5, 1.6],
    kind: 'wet',
    accent: '#77736d',
    description:
      'A hotel-style bathroom with a glass walk-in rain shower, floating vanity, backlit mirror and wall-mounted brass fittings.',
    features: ['Glass rain shower', 'Floating vanity', 'Wall-mounted fittings', 'Anti-skid floor'],
    camera: { pos: [-7.4, 5.4, 0.6], target: [-10.1, 3.4, -3.0] },
    walkStart: [-8.4, 0.5, Math.PI + 0.6],
    walkLook: [-10.3, -4.3],
    planNote: 'Clear floor 6′ × 7′; mechanical extract',
  },
  {
    id: 'staircase',
    floor: 'ground',
    name: 'Staircase',
    subtitle: 'Floating stone & oak stair',
    dims: [9, 13],
    rect: [9.5, -21.9, 18.5, -8.9],
    kind: 'stair',
    accent: '#a47e4f',
    description:
      'A sculptural U-shaped stair in warm oak and stone, with glass balustrades, a walnut handrail and concealed warm LED strips under every nosing.',
    features: ['Oak treads on stone base', 'Frameless glass railing', 'Warm step lighting', 'Arched wall niche'],
    camera: { pos: [10.4, 5.6, -10.2], target: [14.4, 7.4, -16.8] },
    walkStart: [10.4, -10.2, Math.PI + 0.2],
    walkLook: [14.4, -17],
    planNote: 'Stairwell 9′ × 13′ (assumed clear size; 16 risers)',
  },
  {
    id: 'bedroom1',
    floor: 'first',
    name: 'Bedroom 1',
    subtitle: 'Ivory & cocoa suite',
    dims: [12, 13],
    rect: [-18.6, -22.0, -6.6, -9.0],
    kind: 'bedroom',
    accent: '#b89a76',
    theme: 'Ivory & Cocoa',
    description:
      'The primary suite: a king bed with channel-tufted headboard against a full-height walnut panel wall, ivory linens, brass pendants and a generous wardrobe.',
    features: ['King bed 6′ × 6.5′', 'Walnut feature wall', 'Wardrobe + dressing', 'Balcony-side window'],
    camera: { pos: [-7.6, 16.2, -10.2], target: [-12.8, 15.2, -17.0] },
    walkStart: [-8.0, -10.5, Math.PI + 0.55],
    walkLook: [-13, -18],
    planNote: 'Clear floor 12′ × 13′',
  },
  {
    id: 'bedroom2',
    floor: 'first',
    name: 'Bedroom 2',
    subtitle: 'Indigo calm',
    dims: [12, 13],
    rect: [-6.6, -22.0, 5.4, -9.0],
    kind: 'bedroom',
    accent: '#536577',
    theme: 'Indigo Calm',
    description:
      'A serene guest bedroom in layered indigo and soft grey, with a fluted upholstered headboard, slim pendant lights and warm oak wardrobes.',
    features: ['Queen bed 5′ × 6.5′', 'Fluted indigo headboard', 'Full-height wardrobe', 'Reading pendants'],
    camera: { pos: [3.6, 16.2, -10.1], target: [-0.7, 15.2, -17.0] },
    walkStart: [2.8, -10.5, Math.PI - 0.35],
    walkLook: [-0.7, -18],
    planNote: 'Clear floor 12′ × 13′',
  },
  {
    id: 'bedroom3',
    floor: 'first',
    name: 'Bedroom 3',
    subtitle: 'Sage retreat',
    dims: [11, 12],
    rect: [-18.6, -9.0, -7.6, 3.0],
    kind: 'bedroom',
    accent: '#8d9b83',
    theme: 'Sage Retreat',
    description:
      'A calm, botanical bedroom with a sage green panel wall, natural oak bed, linen lampshades and framed botanical studies.',
    features: ['Queen bed 5′ × 6.5′', 'Sage panelled wall', 'Two oak wardrobes', 'Garden-facing window'],
    camera: { pos: [-8.5, 16.2, -0.2], target: [-13.8, 15.2, -3.7] },
    walkStart: [-8.7, -0.4, -Math.PI / 2 - 0.25],
    walkLook: [-18, -3.4],
    planNote: 'Clear floor 11′ × 12′',
  },
  {
    id: 'bedroom4',
    floor: 'first',
    name: 'Bedroom 4',
    subtitle: 'Blush terracotta',
    dims: [12, 13],
    rect: [-18.6, 3.0, -6.6, 16.0],
    kind: 'bedroom',
    accent: '#c08e7f',
    theme: 'Blush Terracotta',
    description:
      'A warm, romantic room in blush and terracotta with a scalloped channel headboard, fluted feature wall, brass sconces and direct balcony access.',
    features: ['Queen bed 5′ × 6.5′', 'Blush channel headboard', 'Balcony sliding door', 'Brass reading sconces'],
    camera: { pos: [-7.7, 16.2, 5.1], target: [-14.3, 15.2, 9.1] },
    walkStart: [-8.0, 5.4, -Math.PI / 2 - 0.5],
    walkLook: [-18, 9.2],
    planNote: 'Clear floor 12′ × 13′; balcony access',
  },
  {
    id: 'bedroom5',
    floor: 'first',
    name: 'Bedroom 5',
    subtitle: 'Charcoal & gold',
    dims: [12, 13],
    rect: [6.6, 3.0, 18.6, 16.0],
    kind: 'bedroom',
    accent: '#3b3a38',
    theme: 'Charcoal & Gold',
    description:
      'A moody, tailored bedroom with a charcoal fluted headboard wall, champagne-gold accents, smoked glass wardrobe doors and a sculptural ring pendant.',
    features: ['Queen bed 5′ × 6.5′', 'Charcoal fluted wall', 'Smoked glass wardrobe', 'Balcony sliding door'],
    camera: { pos: [7.7, 16.2, 5.1], target: [14.3, 15.2, 9.1] },
    walkStart: [8.0, 5.4, Math.PI / 2 + 0.5],
    walkLook: [18, 9.2],
    planNote: 'Clear floor 12′ × 13′; balcony access',
  },
  {
    id: 'balcony',
    floor: 'first',
    name: 'Balcony',
    subtitle: '6 ft deep sky deck',
    dims: [38, 6],
    rect: [-19, 16.4, 19, 22.4],
    kind: 'outdoor',
    accent: '#9a7b55',
    description:
      'A 6 ft deep balcony spanning the entire front elevation — transparent glass balustrade, timber soffit with warm LEDs, lounge seating and fragrant planters.',
    features: ['6 ft deep × 38 ft wide', 'Frameless glass railing', 'Timber ceiling + LEDs', 'Lounge seating & planters'],
    camera: { pos: [-14.8, 15.6, 21.7], target: [7.5, 14.2, 17.2] },
    walkStart: [-16.5, 19.3, Math.PI / 2 - 0.3],
    walkLook: [8, 20],
    planNote: 'Full-width balcony 38′ × 6′ deep',
  },
];

export const roomById = (id) => ROOMS.find((r) => r.id === id);

// Unlabelled circulation / voids from the supplied plans (documented assumptions)
export const CIRCULATION = {
  ground: [
    { id: 'lobby', name: 'Stair lobby', rect: [-4.5, -21.9, 9.5, -13.1], note: 'Passage' },
    { id: 'pass1', name: 'Passage', rect: [-18.5, 1.6, -6.5, 3.9], note: 'Passage' },
    { id: 'pass2', name: 'Passage', rect: [-6.5, -5.4, -3.5, 3.9], note: 'Passage' },
    { id: 'pass3', name: 'Passage', rect: [-8.5, 3.9, -4.5, 15.9], note: 'Passage' },
    { id: 'sitout', name: 'Covered sit-out', rect: [10.5, -8.9, 19, 16.4], note: 'Open sit-out', outdoor: true },
  ],
  first: [
    { id: 'landing', name: 'Stair landing', rect: [5.4, -22.0, 8.5, -9.0], note: 'Landing' },
    { id: 'galleryA', name: 'Upper gallery', rect: [-7.6, -9.0, 9.5, 3.0], note: 'Gallery' },
    { id: 'galleryB', name: 'Upper gallery', rect: [-6.6, 3.0, 6.6, 16.0], note: 'Gallery' },
  ],
};

export const ASSUMPTIONS = [
  'Plot boundary is fixed at 38 ft × 45 ft (1,710 sq ft); the house body is 38 ft wide and 38.8 ft deep, set back to allow the 6 ft balcony and entrance steps inside the plot.',
  'Rooms are modelled to the clear internal dimensions stated on the brief. Unlabelled circulation (stair lobby, passages, upper gallery and covered sit-out) is measured from the plan arrangement, not invented as habitable rooms.',
  'Wall thickness: 6 in external walls, 4 in internal partitions. Floor-to-floor height: 10.75 ft; clear room height 10.1 ft on ground and 9.95 ft on first floor.',
  'Door openings are 3 ft × 8 ft (main door 3.6 ft × 8.6 ft); bedroom windows 5 ft × 4.2 ft; living room windows 5.5 ft × 6.4 ft.',
  'A 8 ft × 7.4 ft cut-out in the first-floor slab and roof terrace turns the Aangan into a genuine open-to-sky courtyard; it is not an additional room.',
  'Balcony is 6 ft deep × 38 ft wide along the front (south) elevation, with a 4 ft timber-clad canopy and 2 ft open-to-sky edge.',
  'Staircase is a 16-riser U-shaped stair (8.06 in rise, 10.1 in going) with a rear half-landing, inside a 9 ft × 13 ft stairwell (assumed clear size). Rooftop stair mumty sits directly above.',
  'The right-front ground zone is a covered open sit-out beneath Bedroom 5 (not an enclosed room), matching the open area shown on the ground-floor plan.',
  'Day / Dusk / Night lighting is a visualisation setting only; all fixtures are shown with a tunable 2700 K–4500 K temperature.',
];

// ---------------------------------------------------------------------------
// Design options
// ---------------------------------------------------------------------------
export const WALL_PALETTES = [
  { id: 'ivory', name: 'Ivory Cream', hex: '#eee5d5' },
  { id: 'beige', name: 'Warm Beige', hex: '#d9c6ab' },
  { id: 'sand', name: 'Sandstone', hex: '#c9b08f' },
  { id: 'sage', name: 'Sage Mist', hex: '#aab5a0' },
  { id: 'blush', name: 'Clay Blush', hex: '#d3a898' },
  { id: 'greige', name: 'Warm Greige', hex: '#beb3a3' },
  { id: 'charcoal', name: 'Soft Charcoal', hex: '#696660' },
];

export const FLOORING = [
  { id: 'marble', name: 'Statuario Marble', swatch: '#e9e2d5', tile: 4 },
  { id: 'oak', name: 'Honey Oak Plank', swatch: '#b78d5f', tile: 5 },
  { id: 'travertine', name: 'Travertine', swatch: '#cdb898', tile: 4 },
  { id: 'slate', name: 'Graphite Slate', swatch: '#54514d', tile: 3 },
  { id: 'terrazzo', name: 'Ivory Terrazzo', swatch: '#ddd4c4', tile: 4 },
];

export const WOOD_TONES = [
  { id: 'walnut', name: 'Walnut', hex: '#5c3b27', dark: '#3d2719', light: '#7d5538' },
  { id: 'teak', name: 'Teak', hex: '#91623c', dark: '#6d482b', light: '#b28256' },
  { id: 'oak', name: 'Natural Oak', hex: '#b68a5b', dark: '#8d6843', light: '#d0aa7d' },
  { id: 'espresso', name: 'Espresso', hex: '#3c2c23', dark: '#261b16', light: '#584237' },
  { id: 'ivory', name: 'Ivory Lacquer', hex: '#e4d8c4', dark: '#c8b99f', light: '#f4ecdd' },
];

export const FABRICS = [
  { id: 'ivory', name: 'Ivory Bouclé', hex: '#e3d8c6' },
  { id: 'cognac', name: 'Cognac Leather', hex: '#9c5c36' },
  { id: 'sage', name: 'Sage Linen', hex: '#8c9a82' },
  { id: 'slate', name: 'Slate Velvet', hex: '#4c5e70' },
  { id: 'blush', name: 'Blush Velvet', hex: '#c08f83' },
  { id: 'charcoal', name: 'Charcoal Weave', hex: '#3d3c3b' },
];

export const PRESETS = [
  { id: 'golden', name: 'Golden Walnut', wall: 'ivory', floor: 'marble', wood: 'walnut', fabric: 'ivory', kelvin: 3000, swatch: ['#5c3b27', '#eee5d5', '#c9a86a'] },
  { id: 'sage', name: 'Sage Atelier', wall: 'sage', floor: 'oak', wood: 'oak', fabric: 'sage', kelvin: 3600, swatch: ['#8c9a82', '#b68a5b', '#aab5a0'] },
  { id: 'noir', name: 'Noir Luxe', wall: 'charcoal', floor: 'slate', wood: 'espresso', fabric: 'charcoal', kelvin: 2800, swatch: ['#3d3c3b', '#54514d', '#c9a86a'] },
  { id: 'blush', name: 'Clay Heritage', wall: 'blush', floor: 'travertine', wood: 'teak', fabric: 'blush', kelvin: 3100, swatch: ['#c08f83', '#91623c', '#cdb898'] },
];

export const DEFAULT_DESIGN = {
  wall: 'ivory',
  floor: 'marble',
  wood: 'walnut',
  fabric: 'ivory',
  kelvin: 3000,
};

// ---------------------------------------------------------------------------
// Scene / camera presets
// ---------------------------------------------------------------------------
export const EXTERIOR_VIEWS = [
  { id: 'hero', label: 'Hero view', pos: [38, 24, 78], target: [3, 11.6, 0.5], fov: 34 },
  { id: 'front', label: 'Front', pos: [0, 12.5, 80], target: [0, 12.5, 2], fov: 34 },
  { id: 'back', label: 'Rear', pos: [-30, 25, -66], target: [0, 12.5, -3], fov: 35 },
  { id: 'left', label: 'Left', pos: [-76, 18, 3], target: [0, 12.5, 0], fov: 35 },
  { id: 'right', label: 'Right', pos: [76, 18, 4], target: [0, 12.5, -0.5], fov: 35 },
  { id: 'aerial', label: 'Aerial', pos: [36, 76, 60], target: [0, 8.5, 1], fov: 36 },
  { id: 'terrace', label: 'Roof terrace', pos: [30, 44, 44], target: [0, 22.5, 0], fov: 38 },
  { id: 'gate', label: 'Arrival', pos: [9, 8.5, 52], target: [0, 8.5, 14], fov: 38 },
];

export const VIEW_ICONS = ['hero', 'front', 'back', 'left', 'right', 'aerial', 'terrace'];

export const KELVIN_STOPS = [2700, 3000, 3500, 4000, 4500];

export function kelvinToRgb(k) {
  const t = (k - 2700) / (4500 - 2700);
  // 2700K amber → 4500K neutral daylight
  const r = 255;
  const g = Math.round(168 + t * 62);
  const b = Math.round(92 + t * 128);
  return [r, g, b];
}
export function kelvinToHex(k) {
  const [r, g, b] = kelvinToRgb(k);
  return `#${[r, g, b].map((v) => v.toString(16).padStart(2, '0')).join('')}`;
}

export const FLOOR_LABEL = {
  ground: 'Ground floor',
  first: 'First floor',
};
