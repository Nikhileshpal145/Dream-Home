import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Home, Compass, Layers, Box, Sun, Sunset, Moon, Tag, Ruler, Eye, EyeOff, Map, Footprints, X, RotateCcw,
  Sparkles, Palette, Sofa, BedDouble, Bath, TreePine, Armchair, Utensils, Building2, LayoutGrid, Maximize2,
  Minimize2, ChevronRight, Info, Navigation, MousePointer2, Move3d, SlidersHorizontal, Check, Download,
  MoveUp, ArrowLeft, ArrowRight, Plane, Undo2, DoorOpen, CircleDot, Footprints as WalkIcon, PanelLeftOpen,
  PanelRightOpen, SunDim, Clock3,
} from 'lucide-react';
import HouseScene from './three/HouseScene.jsx';
import Blueprint2D, { BlueprintNotes } from './ui/Blueprint2D.jsx';
import {
  ROOMS, roomById, EXTERIOR_VIEWS, WALL_PALETTES, FLOORING, WOOD_TONES, FABRICS, PRESETS, DEFAULT_DESIGN,
  ASSUMPTIONS, FLOOR_LABEL, kelvinToHex, kelvinToRgb,
} from './data/house.js';

// ---------------------------------------------------------------------------
// Small config maps
// ---------------------------------------------------------------------------
const FLOOR_MODES = [
  { id: 'ground', label: 'Ground only', sub: '7 spaces · 10′ clear', icon: Layers },
  { id: 'first', label: 'First only', sub: '5 bedrooms + deck', icon: BedDouble },
  { id: 'all', label: 'Complete', sub: 'G+1 residence', icon: Box },
  { id: 'exploded', label: 'Exploded', sub: 'Storeys separated', icon: LayoutGrid },
];

const ROOM_ICON = {
  aangan: TreePine,
  living: Sofa,
  kitchen: Utensils,
  wet: Bath,
  stair: MoveUp,
  bedroom: BedDouble,
  outdoor: Armchair,
};

const VIEW_ICON = {
  hero: Compass,
  front: Building2,
  back: Undo2,
  left: ArrowLeft,
  right: ArrowRight,
  aerial: Plane,
  terrace: Sun,
  gate: DoorOpen,
};

const THEMES = [
  { id: 'day', label: 'Day', icon: Sun },
  { id: 'dusk', label: 'Dusk', icon: Sunset },
  { id: 'night', label: 'Night', icon: Moon },
];

const OVERVIEW = {
  ground: { pos: [44, 38, 68], target: [3, 4.5, -2], fov: 36 },
  first: { pos: [42, 46, 62], target: [3, 16.6, -1.4], fov: 36 },
  all: { pos: EXTERIOR_VIEWS[0].pos, target: EXTERIOR_VIEWS[0].target, fov: EXTERIOR_VIEWS[0].fov },
  exploded: { pos: [62, 50, 86], target: [3, 16, -1], fov: 36 },
};
const VIEW_TITLES = Object.fromEntries(EXTERIOR_VIEWS.map((v) => [v.id, v.label]));

const tempHex = (k) => kelvinToHex(k);
const tempRgb = (k) => kelvinToRgb(k);

// ---------------------------------------------------------------------------
// App
// ---------------------------------------------------------------------------
export default function App() {
  const [theme, setTheme] = useState('dusk');
  const [floorMode, setFloorMode] = useState('all');
  const [design, setDesign] = useState(DEFAULT_DESIGN);
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [labelsOn, setLabelsOn] = useState(true);
  const [dimsOn, setDimsOn] = useState(true);
  const [activeView, setActiveView] = useState('hero');
  const [walkRoomId, setWalkRoomId] = useState(null);
  const [blueprintOpen, setBlueprintOpen] = useState(false);
  const [bpFloor, setBpFloor] = useState('ground');
  const [notesOpen, setNotesOpen] = useState(false);
  const [roomTab, setRoomTab] = useState('ground');
  const [mobilePanel, setMobilePanel] = useState(null);
  const [ready, setReady] = useState(false);
  const [isFull, setIsFull] = useState(false);

  const nonce = useRef(0);
  const sheetRef = useRef(null);
  const sendCamera = useCallback((pos, target, fov = 34) => {
    nonce.current += 1;
    return { pos, target, fov, nonce: nonce.current };
  }, []);
  const [camCmd, setCamCmd] = useState(() => ({ ...EXTERIOR_VIEWS[0], nonce: 0 }));

  const selected = useMemo(() => roomById(selectedRoom), [selectedRoom]);
  const activePreset = useMemo(
    () => PRESETS.find((p) => p.wall === design.wall && p.floor === design.floor && p.wood === design.wood && p.fabric === design.fabric && p.kelvin === design.kelvin) || null,
    [design]
  );

  // ----- camera & mode commands -------------------------------------------
  const goOverview = useCallback((mode) => {
    const o = OVERVIEW[mode] || OVERVIEW.all;
    setCamCmd(sendCamera(o.pos, o.target, o.fov));
  }, [sendCamera]);

  const applyFloorMode = useCallback((mode) => {
    setFloorMode(mode);
    setSelectedRoom(null);
    setActiveView(mode === 'all' ? 'hero' : null);
    setRoomTab(mode === 'first' ? 'first' : 'ground');
    setMobilePanel(null);
    if (mode === 'all' || mode === 'exploded') {
      setLabelsOn(true);
    }
    goOverview(mode);
  }, [goOverview]);

  const applyView = useCallback((v) => {
    setFloorMode('all');
    setSelectedRoom(null);
    setActiveView(v.id);
    setMobilePanel(null);
    setCamCmd(sendCamera(v.pos, v.target, v.fov));
  }, [sendCamera]);

  const focusRoom = useCallback((id) => {
    const r = roomById(id);
    if (!r) return;
    setFloorMode(r.floor === 'ground' ? 'ground' : 'first');
    setSelectedRoom(id);
    setRoomTab(r.floor);
    setActiveView(null);
    setMobilePanel(null);
    setBlueprintOpen(false);
    setCamCmd(sendCamera(r.camera.pos, r.camera.target, r.fov || 55));
  }, [sendCamera]);

  const startWalk = useCallback((id) => {
    const rid = id || selectedRoom || 'aangan';
    const r = roomById(rid);
    if (!r) return;
    setSelectedRoom(rid);
    setFloorMode(r.floor === 'ground' ? 'ground' : 'first');
    setActiveView(null);
    setWalkRoomId(rid);
    setMobilePanel(null);
  }, [selectedRoom]);

  const exitWalk = useCallback(() => {
    setWalkRoomId(null);
    const r = roomById(selectedRoom);
    if (r) setCamCmd(sendCamera(r.camera.pos, r.camera.target, r.fov || 55));
    else goOverview(floorMode);
  }, [selectedRoom, floorMode, sendCamera, goOverview]);

  const resetAll = useCallback(() => {
    setWalkRoomId(null);
    setSelectedRoom(null);
    setTheme('dusk');
    setDesign(DEFAULT_DESIGN);
    setFloorMode('all');
    setActiveView('hero');
    setLabelsOn(true);
    setDimsOn(true);
    setRoomTab('ground');
    setCamCmd(sendCamera(EXTERIOR_VIEWS[0].pos, EXTERIOR_VIEWS[0].target, EXTERIOR_VIEWS[0].fov));
  }, [sendCamera]);

  const openBlueprint = useCallback(() => {
    if (selected) setBpFloor(selected.floor);
    else if (floorMode === 'first') setBpFloor('first');
    else if (floorMode === 'ground') setBpFloor('ground');
    setBlueprintOpen(true);
  }, [selected, floorMode]);

  // Escape closes overlays / leaves walkthrough
  useEffect(() => {
    const onKey = (e) => {
      if (e.key !== 'Escape') return;
      if (walkRoomId) exitWalk();
      else if (blueprintOpen) setBlueprintOpen(false);
      else if (notesOpen) setNotesOpen(false);
      else setMobilePanel(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [walkRoomId, exitWalk, blueprintOpen, notesOpen]);

  useEffect(() => {
    const onFs = () => setIsFull(!!document.fullscreenElement);
    document.addEventListener('fullscreenchange', onFs);
    return () => document.removeEventListener('fullscreenchange', onFs);
  }, []);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) document.documentElement.requestFullscreen?.().catch(() => {});
    else document.exitFullscreen?.().catch(() => {});
  };

  const patchDesign = (patch) => setDesign((d) => ({ ...d, ...patch }));
  const applyPreset = (p) => setDesign({ wall: p.wall, floor: p.floor, wood: p.wood, fabric: p.fabric, kelvin: p.kelvin });

  const saveSvg = () => {
    const svg = sheetRef.current?.querySelector('svg');
    if (!svg) return;
    const clone = svg.cloneNode(true);
    clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
    const xml = new XMLSerializer().serializeToString(clone);
    const blob = new Blob([`<?xml version="1.0" standalone="no"?>\n${xml}`], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `my-dream-home-${bpFloor}-floor-plan.svg`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  const walkRoom = roomById(walkRoomId);
  const statusLine = selected
    ? `${FLOOR_LABEL[selected.floor]} · ${selected.name}`
    : floorMode === 'all'
      ? `${VIEW_TITLES[activeView] || 'Exterior'} · Complete residence`
      : `${FLOOR_MODES.find((m) => m.id === floorMode)?.label} presentation`;

  return (
    <div className={`app-root ${walkRoomId ? 'is-walking' : ''} ${theme}`}>
      {/* ================= 3D SCENE ================= */}
      <HouseScene
        design={design}
        theme={theme}
        floorMode={floorMode}
        labelsOn={labelsOn}
        dimsOn={dimsOn}
        cmd={camCmd}
        walkRoomId={walkRoomId}
        focusRoomId={selectedRoom}
        onReady={() => setReady(true)}
      />

      {/* subtle vignette for legibility */}
      <div className="scene-vignette" aria-hidden="true" />

      {/* ================= TOP BAR ================= */}
      <header className="topbar">
        <button className="brand group" onClick={resetAll} title="Reset to hero view">
          <span className="brand-mark">M</span>
          <span className="text-left">
            <span className="brand-name block">MY DREAM HOME</span>
            <span className="brand-sub block">38 × 45 FT · 1,710 SQ FT · G+1 RESIDENCE</span>
          </span>
        </button>

        <div className="top-status hidden xl:flex">
          <span className="status-dot" />
          <span>{statusLine}</span>
          <span className="status-sep" />
          <span className="capitalize">{theme} lighting</span>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <div className="seg" role="group" aria-label="Lighting time of day">
            {THEMES.map((t) => {
              const Icon = t.icon;
              return (
                <button key={t.id} className={theme === t.id ? 'active' : ''} onClick={() => setTheme(t.id)} title={`${t.label} lighting`}>
                  <Icon size={12} strokeWidth={2.2} />
                  <span className="hidden md:inline">{t.label}</span>
                </button>
              );
            })}
          </div>
          <span className="top-divider" />
          <button
            className={`icon-pill ${labelsOn ? 'active' : ''}`}
            onClick={() => setLabelsOn((v) => !v)}
            title="Toggle room labels"
          >
            {labelsOn ? <Tag size={13} /> : <Tag size={13} className="opacity-50" />}
            <span className="hidden lg:inline">Labels</span>
          </button>
          <button
            className={`icon-pill ${dimsOn ? 'active' : ''}`}
            onClick={() => { setDimsOn((v) => !v); if (!labelsOn) setLabelsOn(true); }}
            title="Toggle room dimensions"
          >
            <Ruler size={13} />
            <span className="hidden lg:inline">Dims</span>
          </button>
          <button className="icon-pill hidden sm:flex" onClick={toggleFullscreen} title="Toggle fullscreen">
            {isFull ? <Minimize2 size={13} /> : <Maximize2 size={13} />}
          </button>
          <button className="btn-gold hidden md:inline-flex" onClick={openBlueprint}>
            <Map size={14} />
            Blueprints
          </button>
        </div>
      </header>

      {/* ================= MOBILE PANEL TOGGLES ================= */}
      <div className="mobile-panel-btns">
        <button className={`icon-pill ${mobilePanel === 'explore' ? 'active' : ''}`} onClick={() => setMobilePanel((p) => (p === 'explore' ? null : 'explore'))}>
          <PanelLeftOpen size={14} /> Explore
        </button>
        <button className={`icon-pill ${mobilePanel === 'design' ? 'active' : ''}`} onClick={() => setMobilePanel((p) => (p === 'design' ? null : 'design'))}>
          <SlidersHorizontal size={14} /> Design
        </button>
      </div>
      {mobilePanel && <div className="mobile-scrim" onClick={() => setMobilePanel(null)} />}

      {/* ================= LEFT: EXPLORE PANEL ================= */}
      <aside className={`panel panel-left ${mobilePanel === 'explore' ? 'is-open' : ''}`}>
        <div className="panel-head">
          <div className="eyebrow flex items-center gap-2"><Compass size={11} /> Interactive 3D tour</div>
          <h1 className="panel-title">Explore the residence</h1>
          <p className="panel-sub">Orbit, zoom and step inside every room of the house.</p>
        </div>

        <div className="panel-scroll">
          {/* presentation */}
          <section>
            <div className="flex items-center justify-between mb-2.5">
              <span className="eyebrow">Presentation</span>
              <span className="text-[9.5px] text-ivory/35 font-medium">storey visibility</span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {FLOOR_MODES.map((m) => {
                const Icon = m.icon;
                const active = floorMode === m.id;
                return (
                  <button key={m.id} className={`mode-btn ${active ? 'active' : ''}`} onClick={() => applyFloorMode(m.id)}>
                    <span className="flex items-center gap-1.5">
                      <Icon size={12.5} className={active ? 'text-gold-light' : 'text-ivory/50'} />
                      <span className={`text-[11.5px] font-semibold tracking-wide ${active ? 'text-ivory' : 'text-ivory/80'}`}>{m.label}</span>
                    </span>
                    <span className="text-[9px] text-ivory/40 font-medium">{m.sub}</span>
                  </button>
                );
              })}
            </div>
          </section>

          {/* exterior views */}
          <section className="mt-6">
            <div className="flex items-center justify-between mb-2.5">
              <span className="eyebrow">Exterior views</span>
              <span className="text-[9.5px] text-ivory/35 font-medium">cinematic angles</span>
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              {EXTERIOR_VIEWS.map((v) => {
                const Icon = VIEW_ICON[v.id] || Compass;
                const active = activeView === v.id && floorMode === 'all';
                return (
                  <button key={v.id} className={`view-btn ${active ? 'active' : ''}`} onClick={() => applyView(v)}>
                    <Icon size={13} strokeWidth={active ? 2.3 : 1.9} />
                    <span>{v.label}</span>
                  </button>
                );
              })}
            </div>
          </section>

          {/* room list */}
          <section className="mt-6">
            <div className="flex items-center justify-between mb-2.5">
              <span className="eyebrow">Rooms &amp; spaces</span>
              <span className="text-[9.5px] text-ivory/35 font-medium">13 destinations</span>
            </div>
            <div className="tabs mb-2.5">
              {['ground', 'first'].map((f) => {
                const count = ROOMS.filter((r) => r.floor === f).length;
                return (
                  <button key={f} className={`tab ${roomTab === f ? 'active' : ''}`} onClick={() => setRoomTab(f)}>
                    {FLOOR_LABEL[f]}
                    <span className="tab-count">{count}</span>
                  </button>
                );
              })}
            </div>
            <div className="space-y-1">
              {ROOMS.filter((r) => r.floor === roomTab).map((r) => {
                const Icon = ROOM_ICON[r.kind] || Home;
                const active = selectedRoom === r.id;
                return (
                  <button key={r.id} className={`room-row ${active ? 'active' : ''}`} onClick={() => focusRoom(r.id)}>
                    <span className="icon-box"><Icon size={14.5} strokeWidth={1.8} /></span>
                    <span className="min-w-0 flex-1">
                      <span className={`block truncate text-[11.5px] font-semibold tracking-wide ${active ? 'text-ivory' : 'text-ivory/82'}`}>{r.name}</span>
                      <span className="block truncate text-[9.5px] text-ivory/40 mt-0.5">{r.subtitle}</span>
                    </span>
                    <span className="text-[9.5px] tabular-nums text-gold/75 font-semibold shrink-0">{r.dims[0]}′×{r.dims[1]}′</span>
                    <ChevronRight size={12} className={`shrink-0 transition ${active ? 'text-gold' : 'text-ivory/25'}`} />
                  </button>
                );
              })}
            </div>
          </section>

          <div className="mt-5 rounded-xl border border-gold/15 bg-gold/[0.05] px-3 py-2.5 flex items-start gap-2.5">
            <Sparkles size={13} className="text-gold mt-0.5 shrink-0" />
            <p className="text-[10px] leading-relaxed text-ivory/50">
              Everything is procedurally modelled from the supplied 38′ × 45′ plan. Unlabelled circulation &amp; structural details are documented as assumptions.
            </p>
          </div>
        </div>
      </aside>

      {/* ================= RIGHT: DESIGN STUDIO ================= */}
      <aside className={`panel panel-right ${mobilePanel === 'design' ? 'is-open' : ''}`}>
        <div className="panel-head">
          <div className="eyebrow flex items-center gap-2"><Palette size={11} /> Material studio</div>
          <h2 className="panel-title text-[25px]">Style your home</h2>
          <p className="panel-sub">Live material &amp; light-temperature customisation.</p>
        </div>

        <div className="panel-scroll">
          {/* presets */}
          <section>
            <div className="flex items-center justify-between mb-2.5">
              <span className="eyebrow">Curated palettes</span>
              {activePreset && <span className="flex items-center gap-1 text-[9px] text-gold font-semibold uppercase tracking-widest"><Check size={10} /> Applied</span>}
            </div>
            <div className="grid grid-cols-2 gap-2">
              {PRESETS.map((p) => {
                const active = activePreset?.id === p.id;
                return (
                  <button key={p.id} className={`preset-btn ${active ? 'active' : ''}`} onClick={() => applyPreset(p)} title={`Apply ${p.name}`}>
                    <span className="flex gap-1 shrink-0">
                      {p.swatch.map((c, i) => (
                        <span key={i} className="h-4 w-4 rounded-full border border-white/15" style={{ background: c }} />
                      ))}
                    </span>
                    <span className={`text-[10.5px] font-semibold tracking-wide ${active ? 'text-gold-light' : 'text-ivory/75'}`}>{p.name}</span>
                  </button>
                );
              })}
            </div>
          </section>

          {/* wall finish */}
          <section className="mt-5">
            <div className="flex items-center justify-between mb-2.5">
              <span className="eyebrow">Wall finish</span>
              <span className="text-[9.5px] text-ivory/45">{WALL_PALETTES.find((w) => w.id === design.wall)?.name}</span>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {WALL_PALETTES.map((w) => (
                <button
                  key={w.id}
                  className={`swatch ${design.wall === w.id ? 'active' : ''}`}
                  style={{ background: w.hex }}
                  onClick={() => patchDesign({ wall: w.id })}
                  title={w.name}
                  aria-label={`Wall finish ${w.name}`}
                />
              ))}
            </div>
          </section>

          {/* flooring */}
          <section className="mt-5">
            <div className="flex items-center justify-between mb-2.5">
              <span className="eyebrow">Flooring</span>
              <span className="text-[9.5px] text-ivory/45">{FLOORING.find((f) => f.id === design.floor)?.name}</span>
            </div>
            <div className="grid grid-cols-1 gap-1.5">
              {FLOORING.map((f) => {
                const active = design.floor === f.id;
                return (
                  <button key={f.id} className={`floor-btn ${active ? 'active' : ''}`} onClick={() => patchDesign({ floor: f.id })}>
                    <span className="floor-chip" style={{ background: f.swatch }} />
                    <span className="flex-1 text-left text-[11px] font-medium">{f.name}</span>
                    {active && <Check size={12} className="text-gold" />}
                  </button>
                );
              })}
            </div>
          </section>

          {/* wood tones */}
          <section className="mt-5">
            <div className="flex items-center justify-between mb-2.5">
              <span className="eyebrow">Timber &amp; joinery</span>
              <span className="text-[9.5px] text-ivory/45">{WOOD_TONES.find((w) => w.id === design.wood)?.name}</span>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {WOOD_TONES.map((w) => (
                <button
                  key={w.id}
                  className={`swatch ${design.wood === w.id ? 'active' : ''}`}
                  style={{ background: `linear-gradient(135deg, ${w.light}, ${w.hex} 48%, ${w.dark})` }}
                  onClick={() => patchDesign({ wood: w.id })}
                  title={w.name}
                  aria-label={`Timber ${w.name}`}
                />
              ))}
            </div>
          </section>

          {/* fabrics */}
          <section className="mt-5">
            <div className="flex items-center justify-between mb-2.5">
              <span className="eyebrow">Upholstery &amp; textiles</span>
              <span className="text-[9.5px] text-ivory/45">{FABRICS.find((f) => f.id === design.fabric)?.name}</span>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {FABRICS.map((f) => (
                <button
                  key={f.id}
                  className={`swatch ${design.fabric === f.id ? 'active' : ''}`}
                  style={{ background: f.hex }}
                  onClick={() => patchDesign({ fabric: f.id })}
                  title={f.name}
                  aria-label={`Fabric ${f.name}`}
                />
              ))}
            </div>
          </section>

          {/* light temperature */}
          <section className="mt-5 rounded-xl border border-white/[0.06] bg-white/[0.025] p-3.5">
            <div className="flex items-center justify-between mb-1">
              <span className="eyebrow flex items-center gap-1.5"><SunDim size={11} /> Light temperature</span>
              <span className="text-[11px] font-bold text-gold-light tabular-nums">{design.kelvin} K</span>
            </div>
            <p className="text-[9.5px] text-ivory/40 mb-3">Warm amber 2700 K → crisp neutral 4500 K</p>
            <input
              type="range"
              min="2700"
              max="4500"
              step="50"
              value={design.kelvin}
              onChange={(e) => patchDesign({ kelvin: Number(e.target.value) })}
              className="temp-range"
              aria-label="Light temperature in Kelvin"
            />
            <div className="flex justify-between text-[8.5px] text-ivory/35 font-medium mt-2 tabular-nums">
              <span>2700 K</span><span>3000 K</span><span>3500 K</span><span>4000 K</span><span>4500 K</span>
            </div>
            <div className="mt-3 flex items-center gap-2">
              <span
                className="h-6 w-6 rounded-full border border-white/20 shrink-0"
                style={{ background: tempHex(design.kelvin), boxShadow: `0 0 16px ${tempHex(design.kelvin)}` }}
              />
              <span className="text-[9.5px] text-ivory/45 leading-snug">
                RGB {tempRgb(design.kelvin).join(' · ')} — applied to every fixture, cove &amp; step light.
              </span>
            </div>
          </section>

          <div className="mt-4 flex items-center justify-between gap-2">
            <p className="text-[9.5px] text-ivory/35 leading-snug">Changes apply live across both floors.</p>
            <button className="reset-btn" onClick={() => setDesign(DEFAULT_DESIGN)}>
              <RotateCcw size={11} /> Reset design
            </button>
          </div>
        </div>
      </aside>

      {/* ================= SELECTED ROOM CARD ================= */}
      {selected && !walkRoomId && (
        <div className="room-info">
          <div className="room-info-row">
            <div className="min-w-0 flex-1">
              <div className="eyebrow flex items-center gap-1.5">
                <CircleDot size={10} />
                {selected.floor === 'ground' ? 'Ground floor' : 'First floor'} · Now exploring
              </div>
              <div className="flex items-baseline gap-2.5 mt-1 flex-wrap">
                <h3 className="font-serif text-[25px] leading-none text-ivory">{selected.name}</h3>
                <span className="text-[10px] tracking-[0.14em] uppercase text-gold/85 font-semibold">{selected.subtitle}</span>
                <span className="meta-chip ml-1"><Ruler size={10} /> {selected.dims[0]}′ × {selected.dims[1]}′</span>
              </div>
              <div className="room-info-extra">
                <p className="room-desc text-[11px] leading-relaxed text-ivory/58 mt-2.5">{selected.description}</p>
                <div className="flex flex-wrap items-center gap-1.5 mt-2.5">
                  {selected.features.map((f) => <span key={f} className="feat-chip">{f}</span>)}
                </div>
              </div>
            </div>
            <div className="room-info-actions">
              <button className="btn-gold !h-[33px]" onClick={() => startWalk(selected.id)}>
                <WalkIcon size={13} /> Walk inside
              </button>
              <button className="btn-ghost" onClick={() => setBlueprintOpen(true)}>
                <Map size={12} /> See on plan
              </button>
            </div>
            <button className="close-mini" onClick={() => { setSelectedRoom(null); goOverview(floorMode); }} aria-label="Close room details">
              <X size={13} />
            </button>
          </div>
        </div>
      )}

      {/* ================= TOOLBAR ================= */}
      {!walkRoomId && (
        <>
          <div className="controls-hint hidden 2xl:flex">
            <span className="flex items-center gap-1.5"><MousePointer2 size={11} /> Drag to orbit</span>
            <span className="hint-dot" />
            <span className="flex items-center gap-1.5"><Move3d size={11} /> Right-drag to pan</span>
            <span className="hint-dot" />
            <span className="flex items-center gap-1.5"><Navigation size={11} /> Scroll to zoom</span>
          </div>
          <div className="toolbar">
            <button className="tool-btn primary" onClick={openBlueprint}>
              <Map size={13.5} /> Blueprints
            </button>
            <span className="tool-divider" />
            <button className="tool-btn" onClick={() => startWalk(selectedRoom)} title="First-person room walkthrough">
              <Footprints size={13.5} /> Walkthrough
            </button>
            <button className="tool-btn" onClick={() => applyFloorMode('exploded')} title="Exploded storey view">
              <Layers size={13.5} /> <span className="hidden sm:inline">Exploded</span>
            </button>
            <span className="tool-divider" />
            <button className="tool-btn" onClick={() => { setSelectedRoom(null); setActiveView('hero'); setFloorMode('all'); setCamCmd(sendCamera(EXTERIOR_VIEWS[0].pos, EXTERIOR_VIEWS[0].target, EXTERIOR_VIEWS[0].fov)); }} title="Reset to hero view">
              <RotateCcw size={13.5} /> <span className="hidden sm:inline">Reset view</span>
            </button>
            <button className="tool-btn" onClick={() => setNotesOpen(true)} title="Assumptions & drawing notes">
              <Info size={13.5} /> <span className="hidden md:inline">Notes</span>
            </button>
          </div>
        </>
      )}

      {/* ================= WALKTHROUGH HUD ================= */}
      {walkRoomId && walkRoom && (
        <>
          <div className="walk-badge">
            <span className="walk-pulse" />
            <span className="font-semibold tracking-[0.16em] uppercase text-[10px] text-gold-light">Walkthrough</span>
            <span className="text-ivory/30">/</span>
            <span className="font-serif text-[17px] text-ivory leading-none">{walkRoom.name}</span>
            <span className="text-[10px] text-ivory/45 hidden sm:inline">{walkRoom.dims[0]}′ × {walkRoom.dims[1]}′</span>
          </div>
          <div className="walk-reticle" aria-hidden="true" />
          <div className="walk-hud">
            <div className="flex items-center gap-4">
              <div>
                <div className="eyebrow mb-1.5 flex items-center gap-1.5"><Footprints size={11} /> First-person tour</div>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[10.5px] text-ivory/70">
                  <span className="flex items-center gap-1"><KeyCap>W</KeyCap><KeyCap>A</KeyCap><KeyCap>S</KeyCap><KeyCap>D</KeyCap> move</span>
                  <span className="text-ivory/20">·</span>
                  <span className="flex items-center gap-1.5"><MousePointer2 size={11} className="text-gold/80" /> drag to look around</span>
                  <span className="text-ivory/20 hidden md:inline">·</span>
                  <span className="hidden md:flex items-center gap-1.5"><KeyCap>Esc</KeyCap> exit</span>
                </div>
              </div>
              <button className="btn-gold shrink-0 !h-[36px] !px-4" onClick={exitWalk}>
                <X size={13} /> Exit tour
              </button>
            </div>
          </div>
        </>
      )}

      {/* ================= BLUEPRINT MODAL ================= */}
      {blueprintOpen && (
        <div className="modal-backdrop" onClick={() => setBlueprintOpen(false)}>
          <div className="bp-modal" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true" aria-label="2D floor blueprints">
            <div className="bp-head">
              <div className="flex items-center gap-3 min-w-0">
                <span className="brand-mark !h-9 !w-9 !text-[20px] !rounded-[10px]">M</span>
                <div className="min-w-0">
                  <div className="eyebrow">2D architectural plans</div>
                  <div className="font-serif text-[23px] leading-tight text-ivory truncate">Floor blueprints &amp; dimensions</div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="bp-tabs">
                  <button className={bpFloor === 'ground' ? 'active' : ''} onClick={() => setBpFloor('ground')}>
                    <Layers size={13} /> Ground floor
                  </button>
                  <button className={bpFloor === 'first' ? 'active' : ''} onClick={() => setBpFloor('first')}>
                    <BedDouble size={13} /> First floor
                  </button>
                </div>
                <button className="icon-pill !h-9" onClick={saveSvg} title="Download the current plan as SVG">
                  <Download size={13} /> <span className="hidden md:inline">Save SVG</span>
                </button>
                <button className="close-btn" onClick={() => setBlueprintOpen(false)} aria-label="Close blueprints">
                  <X size={16} />
                </button>
              </div>
            </div>
            <div className="bp-body">
              <div className="bp-sheet-area">
                <div className="bp-paper" ref={sheetRef}>
                  <Blueprint2D floor={bpFloor} onSelectRoom={focusRoom} />
                </div>
              </div>
              <aside className="bp-side">
                <div className="rounded-xl border border-gold/20 bg-gold/[0.07] p-3.5 mb-5">
                  <div className="flex items-start gap-2.5">
                    <Info size={14} className="text-gold mt-0.5 shrink-0" />
                    <p className="text-[10.5px] leading-relaxed text-ivory/65">
                      Click any room on the drawing to jump straight into its 3D view. Switch between ground and first floor above.
                    </p>
                  </div>
                </div>
                <BlueprintNotes floor={bpFloor} />
                <div className="mt-6 pt-5 border-t border-white/[0.07] flex items-center justify-between gap-2">
                  <span className="text-[10px] text-ivory/40">Explore {bpFloor === 'ground' ? 'ground floor in 3D' : 'first floor in 3D'}</span>
                  <button className="btn-gold !h-[34px]" onClick={() => { setBlueprintOpen(false); applyFloorMode(bpFloor); }}>
                    View in 3D <ChevronRight size={13} />
                  </button>
                </div>
              </aside>
            </div>
          </div>
        </div>
      )}

      {/* ================= ASSUMPTIONS / NOTES MODAL ================= */}
      {notesOpen && (
        <div className="modal-backdrop" onClick={() => setNotesOpen(false)}>
          <div className="notes-modal" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true" aria-label="Assumptions and drawing notes">
            <div className="flex items-start justify-between gap-4 mb-5">
              <div>
                <div className="eyebrow flex items-center gap-2"><Info size={11} /> Transparency &amp; accuracy</div>
                <h3 className="font-serif text-[28px] leading-tight text-ivory mt-1">Assumptions &amp; clarifications</h3>
                <p className="text-[11px] text-ivory/45 mt-1.5 max-w-[520px] leading-relaxed">
                  Where the supplied plan was silent or schematic, these are the design decisions and standard dimensions used in this visualisation.
                </p>
              </div>
              <button className="close-btn" onClick={() => setNotesOpen(false)} aria-label="Close notes"><X size={16} /></button>
            </div>
            <ol className="space-y-3 max-h-[55vh] overflow-y-auto pr-2">
              {ASSUMPTIONS.map((a, i) => (
                <li key={i} className="flex gap-3 rounded-xl border border-white/[0.05] bg-white/[0.025] p-3">
                  <span className="font-serif text-gold text-[18px] leading-none mt-0.5 w-6 shrink-0">{String(i + 1).padStart(2, '0')}</span>
                  <p className="text-[11.5px] leading-relaxed text-ivory/70">{a}</p>
                </li>
              ))}
            </ol>
            <div className="mt-5 flex items-center justify-between gap-3">
              <span className="text-[10px] text-ivory/35">Concept visualisation · dimensions in feet · not for construction</span>
              <button className="btn-gold !h-[34px]" onClick={() => { setNotesOpen(false); setBpFloor(floorMode === 'first' ? 'first' : 'ground'); setBlueprintOpen(true); }}>
                <Map size={13} /> Open blueprints
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================= LOADING VEIL ================= */}
      <div className={`loading-veil ${ready ? 'is-done' : ''}`} aria-hidden={ready}>
        <div className="flex flex-col items-center gap-5">
          <div className="brand-mark !h-14 !w-14 !text-[34px] !rounded-2xl">M</div>
          <div className="text-center">
            <div className="font-serif text-[30px] leading-none tracking-[0.14em] text-ivory">MY DREAM HOME</div>
            <div className="text-[9px] tracking-[0.3em] text-gold/80 font-semibold mt-2">38 × 45 FT · 1,710 SQ FT · G+1 RESIDENCE</div>
          </div>
          <div className="loading-bar"><span /></div>
          <div className="text-[10px] tracking-[0.2em] uppercase text-ivory/40">Crafting your residence</div>
        </div>
      </div>
    </div>
  );
}

function KeyCap({ children }) {
  return <kbd className="keycap">{children}</kbd>;
}
