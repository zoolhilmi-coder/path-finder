import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Box,
  Copy,
  Layers,
  Minus,
  Plus,
  RotateCcw,
  RotateCw,
  Shapes,
  Trash2,
  X,
} from 'lucide-react';
import { useLanguage } from '../i18n';
import {
  clientToSceneCoords,
  drawSceneItemShape,
  getPaletteItem,
  getPaletteItemLabel,
  hitTestSceneItem,
  renderSceneToCanvas,
  SCENE_HEIGHT,
  SCENE_PALETTE,
  SCENE_WIDTH,
} from '../lib/sceneRenderer';
import type { SceneItem, SceneItemCategory, SceneItemKind } from '../types';

const MIN_ZOOM = 0.5;
const MAX_ZOOM = 2.8;

function clampZoom(z: number): number {
  return Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, Number(z.toFixed(2))));
}

interface SceneCanvasEditorProps {
  items: SceneItem[];
  onChange: (nextItems: SceneItem[]) => void;
  interactive?: boolean;
  hideOverlays?: boolean;
}

/**
 * Crisp miniature <canvas> 3D icon preview rendered directly from the same vector drawing code.
 */
function PaletteItemPreview({ kind }: { kind: SceneItemKind }) {
  const { lang } = useLanguage();
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const size = 44;
    canvas.width = size * dpr;
    canvas.height = size * dpr;

    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, size, size);
    ctx.translate(size / 2, size / 2);

    const def = getPaletteItem(kind);
    const fitScale = 17 / Math.max(48, def.hitRadius);
    ctx.scale(fitScale, fitScale);

    drawSceneItemShape(
      ctx,
      {
        id: 'preview',
        kind,
        x: 0,
        y: 0,
        rotation: 0,
        scale: 1,
        label: kind === 'label' ? (lang === 'en' ? 'POI' : 'TEKS') : undefined,
      },
      lang
    );
    ctx.restore();
  }, [kind, lang]);

  return <canvas ref={canvasRef} className="w-10 h-10 shrink-0 pointer-events-none" />;
}

/**
 * Full-screen interactive HTML5 <canvas> 3D Scene Builder with zoom/pan,
 * clean floating icon controls, and collapsible 3D item dock.
 */
export function SceneCanvasEditor({
  items,
  onChange,
  interactive = true,
  hideOverlays = false,
}: SceneCanvasEditorProps) {
  const { lang, t } = useLanguage();
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [activeCategory, setActiveCategory] = useState<SceneItemCategory>('roads');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [tilt3D, setTilt3D] = useState<boolean>(true);
  const [paletteOpen, setPaletteOpen] = useState<boolean>(false);
  const [zoom, setZoom] = useState<number>(1);
  const [pan, setPan] = useState<{ x: number; y: number }>({ x: 0, y: 0 });

  const pointersRef = useRef<Map<number, { x: number; y: number }>>(new Map());
  const pinchStartRef = useRef<{ dist: number; startZoom: number } | null>(null);
  const draggingItemRef = useRef<{
    id: string;
    offsetX: number;
    offsetY: number;
  } | null>(null);
  const panningRef = useRef<{
    x: number;
    y: number;
    startPanX: number;
    startPanY: number;
  } | null>(null);

  const selectedItem = useMemo(
    () => items.find((i) => i.id === selectedId) ?? null,
    [items, selectedId]
  );

  // Redraw full-screen canvas whenever items, selection, language, camera zoom/pan, or viewport size changes
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const draw = () => {
      renderSceneToCanvas(canvas, items, {
        selectedItemId: interactive ? selectedId : null,
        showGrid: true,
        lang,
        tilt3D,
        fillContainer: true,
        zoom,
        panX: pan.x,
        panY: pan.y,
      });
    };

    draw();
    const observer = new ResizeObserver(() => draw());
    observer.observe(canvas);
    window.addEventListener('resize', draw);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', draw);
    };
  }, [items, selectedId, lang, tilt3D, interactive, zoom, pan.x, pan.y]);

  const toCanvasCoords = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: SCENE_WIDTH / 2, y: SCENE_HEIGHT / 2 };
    return clientToSceneCoords(canvas, e.clientX, e.clientY, tilt3D, true, {
      zoom,
      panX: pan.x,
      panY: pan.y,
    });
  };

  const handleWheel = (e: React.WheelEvent<HTMLCanvasElement>) => {
    if (!interactive) return;
    e.preventDefault();
    const factor = e.deltaY < 0 ? 1.12 : 0.89;
    setZoom((prev) => clampZoom(prev * factor));
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!interactive) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    pointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });

    // 2-finger pinch-to-zoom overrides item dragging
    if (pointersRef.current.size === 2) {
      const pts = Array.from(pointersRef.current.values());
      const dist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
      pinchStartRef.current = { dist: Math.max(1, dist), startZoom: zoom };
      draggingItemRef.current = null;
      panningRef.current = null;
      return;
    }

    const pt = toCanvasCoords(e);
    const hit = hitTestSceneItem(items, pt.x, pt.y);
    if (hit) {
      setSelectedId(hit.id);
      draggingItemRef.current = {
        id: hit.id,
        offsetX: hit.x - pt.x,
        offsetY: hit.y - pt.y,
      };
      panningRef.current = null;
    } else {
      // Dragging empty canvas pans the view smoothly!
      setSelectedId(null);
      draggingItemRef.current = null;
      panningRef.current = {
        x: e.clientX,
        y: e.clientY,
        startPanX: pan.x,
        startPanY: pan.y,
      };
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!interactive || !pointersRef.current.has(e.pointerId)) return;
    pointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });

    if (pointersRef.current.size === 2 && pinchStartRef.current) {
      const pts = Array.from(pointersRef.current.values());
      const dist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
      setZoom(clampZoom(pinchStartRef.current.startZoom * (dist / pinchStartRef.current.dist)));
      return;
    }

    const drag = draggingItemRef.current;
    if (drag) {
      const pt = toCanvasCoords(e);
      const nextX = Math.max(-2400, Math.min(3400, Math.round(pt.x + drag.offsetX)));
      const nextY = Math.max(-2000, Math.min(2800, Math.round(pt.y + drag.offsetY)));

      onChange(
        items.map((item) =>
          item.id === drag.id ? { ...item, x: nextX, y: nextY } : item
        )
      );
      return;
    }

    const panDrag = panningRef.current;
    if (panDrag) {
      const dx = e.clientX - panDrag.x;
      const dy = e.clientY - panDrag.y;
      setPan({
        x: Math.max(-1400, Math.min(1400, panDrag.startPanX + dx)),
        y: Math.max(-1200, Math.min(1200, panDrag.startPanY + dy)),
      });
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLCanvasElement>) => {
    pointersRef.current.delete(e.pointerId);
    if (pointersRef.current.size < 2) pinchStartRef.current = null;
    if (pointersRef.current.size === 0) {
      draggingItemRef.current = null;
      panningRef.current = null;
    }
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // ignore if already released
    }
  };

  const handleAddItem = (kind: SceneItemKind) => {
    const def = getPaletteItem(kind);
    const offset = (items.length % 5) * 22 - 44;
    const canvas = canvasRef.current;
    let centerX = SCENE_WIDTH / 2;
    let centerY = SCENE_HEIGHT / 2;
    if (canvas) {
      const rect = canvas.getBoundingClientRect();
      const centerPt = clientToSceneCoords(
        canvas,
        rect.left + rect.width / 2,
        rect.top + rect.height / 2,
        tilt3D,
        true,
        { zoom, panX: pan.x, panY: pan.y }
      );
      centerX = centerPt.x;
      centerY = centerPt.y;
    }

    const newItem: SceneItem = {
      id: `item-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
      kind,
      x: Math.round(centerX + offset),
      y: Math.round(centerY + offset * 0.7),
      rotation: 0,
      scale: def.defaultScale,
      label: kind === 'label' ? (lang === 'en' ? 'Landmark' : 'Mercu Tanda') : undefined,
    };
    onChange([...items, newItem]);
    setSelectedId(newItem.id);
  };

  const updateSelected = (updater: (item: SceneItem) => SceneItem) => {
    if (!selectedId) return;
    onChange(items.map((i) => (i.id === selectedId ? updater(i) : i)));
  };

  const handleDuplicateSelected = () => {
    if (!selectedItem) return;
    const copy: SceneItem = {
      ...selectedItem,
      id: `item-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
      x: Math.min(3360, selectedItem.x + 48),
      y: Math.min(2760, selectedItem.y + 40),
    };
    onChange([...items, copy]);
    setSelectedId(copy.id);
  };

  const handleDeleteSelected = () => {
    if (!selectedId) return;
    onChange(items.filter((i) => i.id !== selectedId));
    setSelectedId(null);
  };

  const handleClearCanvas = () => {
    onChange([]);
    setSelectedId(null);
  };

  const handleZoomIn = () => setZoom((z) => clampZoom(z * 1.22));
  const handleZoomOut = () => setZoom((z) => clampZoom(z / 1.22));
  const handleResetView = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  const categoryItems = useMemo(
    () => SCENE_PALETTE.filter((p) => p.category === activeCategory),
    [activeCategory]
  );

  const isCameraMoved = Math.abs(zoom - 1) > 0.03 || Math.abs(pan.x) > 4 || Math.abs(pan.y) > 4;

  return (
    <>
      {/* FULL-SCREEN EDGE-TO-EDGE INTERACTIVE 3D CANVAS */}
      <div className="fixed inset-0 z-0 w-screen h-[100dvh] bg-[#EAE7DF]">
        <canvas
          ref={canvasRef}
          onWheel={handleWheel}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className={`block w-full h-full touch-none ${
            interactive ? 'cursor-grab active:cursor-grabbing' : 'pointer-events-none'
          }`}
        />
      </div>

      {/* PROFESSIONAL RIGHT-SIDE ICON RAIL (3D/2D, ZOOM +/-, CLEAR) */}
      {!hideOverlays && (
        <div className="fixed right-3 top-28 sm:top-28 z-20 flex flex-col items-center gap-2 pointer-events-none">
          <button
            type="button"
            onClick={() => setTilt3D((prev) => !prev)}
            aria-label={tilt3D ? 'Switch to 2D' : 'Switch to 3D'}
            title={tilt3D ? '3D View (Tap for 2D)' : '2D Plan (Tap for 3D)'}
            className="pointer-events-auto w-11 h-11 rounded-2xl bg-white/92 backdrop-blur-xl border border-stone-200/90 text-[#0F766E] shadow-lg shadow-stone-900/10 hover:bg-white active:scale-95 transition-all flex flex-col items-center justify-center"
          >
            {tilt3D ? <Box className="w-4 h-4" /> : <Layers className="w-4 h-4" />}
            <span className="text-[9px] font-extrabold leading-none mt-0.5">
              {tilt3D ? '3D' : '2D'}
            </span>
          </button>

          {/* Zoom In / Zoom Out / Reset Control */}
          <div className="pointer-events-auto flex flex-col items-center rounded-2xl bg-white/92 backdrop-blur-xl border border-stone-200/90 shadow-lg shadow-stone-900/10 overflow-hidden divide-y divide-stone-100">
            <button
              type="button"
              onClick={handleZoomIn}
              aria-label="Zoom in"
              title={lang === 'en' ? 'Zoom in' : 'Zum masuk'}
              className="w-11 h-10 text-slate-700 hover:bg-teal-50 hover:text-[#0F766E] flex items-center justify-center"
            >
              <Plus className="w-4 h-4" />
            </button>
            {isCameraMoved && (
              <button
                type="button"
                onClick={handleResetView}
                aria-label="Reset zoom"
                title={lang === 'en' ? 'Reset view' : 'Set semula zum'}
                className="w-11 h-8 text-[10px] font-mono font-bold text-[#0F766E] bg-teal-50/70 hover:bg-teal-100 flex items-center justify-center tabular-nums"
              >
                {Math.round(zoom * 100)}%
              </button>
            )}
            <button
              type="button"
              onClick={handleZoomOut}
              aria-label="Zoom out"
              title={lang === 'en' ? 'Zoom out' : 'Zum keluar'}
              className="w-11 h-10 text-slate-700 hover:bg-teal-50 hover:text-[#0F766E] flex items-center justify-center"
            >
              <Minus className="w-4 h-4" />
            </button>
          </div>

          {items.length > 0 && (
            <button
              type="button"
              onClick={handleClearCanvas}
              aria-label={t.canvasClearBtn}
              title={t.canvasClearBtn}
              className="pointer-events-auto w-11 h-11 rounded-2xl bg-white/92 backdrop-blur-xl border border-red-200 text-red-600 hover:bg-red-50 shadow-lg shadow-stone-900/10 active:scale-95 transition-all flex items-center justify-center"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          )}
        </div>
      )}

      {/* FLOATING BOTTOM CONTROLS (SELECTED INSPECTOR + COMPACT ITEM PICKER TRIGGER/DOCK) */}
      {!hideOverlays && (
        <div className="fixed bottom-3 left-3 right-3 z-20 pointer-events-none flex flex-col items-center gap-2">
          {/* Selected Item Floating Inspector Bar */}
          {selectedItem && (
            <div className="pointer-events-auto w-full max-w-2xl rounded-2xl bg-white/95 backdrop-blur-xl border border-teal-200 shadow-xl shadow-stone-900/15 px-3 py-2.5 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-extrabold text-[#0F766E]">
                  {getPaletteItemLabel(selectedItem.kind, lang)}
                  <span className="font-mono font-normal text-slate-500 ml-2 tabular-nums">
                    {selectedItem.rotation}° · {Math.round(selectedItem.scale * 100)}%
                  </span>
                </span>

                <div className="flex flex-wrap items-center gap-1">
                  <button
                    type="button"
                    onClick={() =>
                      updateSelected((i) => ({ ...i, rotation: (i.rotation + 315) % 360 }))
                    }
                    className="min-h-[34px] px-2 rounded-xl border border-stone-200 bg-stone-50 text-slate-800 text-[11px] font-bold hover:bg-teal-50 flex items-center gap-1"
                  >
                    <RotateCcw className="w-3 h-3" />
                    -45°
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      updateSelected((i) => ({ ...i, rotation: (i.rotation + 45) % 360 }))
                    }
                    className="min-h-[34px] px-2 rounded-xl border border-stone-200 bg-stone-50 text-slate-800 text-[11px] font-bold hover:bg-teal-50 flex items-center gap-1"
                  >
                    <RotateCw className="w-3 h-3" />
                    +45°
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      updateSelected((i) => ({ ...i, rotation: (i.rotation + 90) % 360 }))
                    }
                    className="min-h-[34px] px-2 rounded-xl border border-stone-200 bg-stone-50 text-slate-800 text-[11px] font-bold hover:bg-teal-50"
                  >
                    +90°
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      updateSelected((i) => ({
                        ...i,
                        scale: Math.max(0.5, Number((i.scale - 0.15).toFixed(2))),
                      }))
                    }
                    aria-label="Shrink item"
                    className="w-8 h-8 rounded-xl border border-stone-200 bg-stone-50 text-slate-800 hover:bg-teal-50 flex items-center justify-center"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      updateSelected((i) => ({
                        ...i,
                        scale: Math.min(2.4, Number((i.scale + 0.15).toFixed(2))),
                      }))
                    }
                    aria-label="Enlarge item"
                    className="w-8 h-8 rounded-xl border border-stone-200 bg-stone-50 text-slate-800 hover:bg-teal-50 flex items-center justify-center"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={handleDuplicateSelected}
                    title={t.canvasDuplicateBtn}
                    className="w-8 h-8 rounded-xl border border-stone-200 bg-white text-slate-700 hover:bg-teal-50 flex items-center justify-center"
                  >
                    <Copy className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={handleDeleteSelected}
                    title={t.canvasDeleteItemBtn}
                    className="w-8 h-8 rounded-xl border border-red-200 bg-red-50 text-red-700 hover:bg-red-100 flex items-center justify-center"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <input
                type="text"
                value={selectedItem.label ?? ''}
                onChange={(e) =>
                  updateSelected((i) => ({
                    ...i,
                    label: e.target.value,
                  }))
                }
                placeholder={t.canvasLabelPlaceholder}
                className="w-full min-h-[36px] rounded-xl border border-stone-200 bg-stone-50 px-3 py-1 text-xs text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0D9488]"
              />
            </div>
          )}

          {/* Clean Toggleable 3D Item Palette Dock (Collapsed to sleek icon button when closed!) */}
          {!paletteOpen ? (
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              className="pointer-events-auto min-h-[46px] px-5 rounded-full bg-gradient-to-r from-[#0F766E] to-[#0D9488] text-white font-display font-bold text-xs sm:text-sm shadow-xl shadow-teal-900/25 hover:brightness-105 active:scale-95 transition-all flex items-center gap-2"
            >
              <Shapes className="w-4 h-4 shrink-0" />
              <span>{lang === 'en' ? 'Add 3D Items' : 'Tambah Item 3D'}</span>
            </button>
          ) : (
            <div className="pointer-events-auto w-full max-w-3xl rounded-3xl bg-white/94 backdrop-blur-xl border border-stone-200/90 shadow-2xl shadow-stone-900/15 p-2.5 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1 p-0.5 bg-stone-100/90 border border-stone-200/80 rounded-xl overflow-x-auto">
                  {(
                    [
                      { id: 'roads', label: t.paletteRoads },
                      { id: 'objects', label: t.paletteObjects },
                      { id: 'arrows', label: t.paletteArrows },
                      { id: 'labels', label: t.paletteLabels },
                    ] as const
                  ).map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setActiveCategory(cat.id)}
                      className={`min-h-[34px] px-3 py-1 rounded-lg text-xs font-bold transition-all whitespace-nowrap shrink-0 ${
                        activeCategory === cat.id
                          ? 'bg-gradient-to-r from-[#0F766E] to-[#0D9488] text-white shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => setPaletteOpen(false)}
                  aria-label="Close item picker"
                  className="w-9 h-9 rounded-xl bg-stone-100 text-slate-600 hover:bg-teal-50 hover:text-[#0F766E] flex items-center justify-center shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="flex items-center gap-2 overflow-x-auto pb-0.5">
                {categoryItems.map((def) => (
                  <button
                    key={def.kind}
                    type="button"
                    onClick={() => handleAddItem(def.kind)}
                    className="min-w-[82px] min-h-[76px] px-2 py-1.5 rounded-2xl border border-stone-200/90 bg-white hover:border-[#0D9488] hover:bg-teal-50/70 active:scale-[0.96] transition-all flex flex-col items-center justify-center gap-1 text-center shrink-0"
                  >
                    <PaletteItemPreview kind={def.kind} />
                    <span className="text-[10px] font-bold text-slate-800 leading-tight line-clamp-1">
                      {lang === 'en' ? def.nameEn : def.nameMs}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </>
  );
}
