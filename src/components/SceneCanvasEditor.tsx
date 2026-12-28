import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Box,
  Copy,
  Layers,
  Minus,
  Plus,
  RotateCcw,
  RotateCw,
  Trash2,
} from 'lucide-react';
import { useLanguage } from '../i18n';
import {
  drawSceneItemShape,
  getPaletteItem,
  getPaletteItemLabel,
  hitTestSceneItem,
  renderSceneToCanvas,
  SCENE_HEIGHT,
  SCENE_PALETTE,
  SCENE_WIDTH,
  unprojectNav3D,
} from '../lib/sceneRenderer';
import type { SceneItem, SceneItemCategory, SceneItemKind } from '../types';

interface SceneCanvasEditorProps {
  items: SceneItem[];
  onChange: (nextItems: SceneItem[]) => void;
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
    const size = 48;
    canvas.width = size * dpr;
    canvas.height = size * dpr;

    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, size, size);
    ctx.translate(size / 2, size / 2);

    const def = getPaletteItem(kind);
    const fitScale = 19 / Math.max(48, def.hitRadius);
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

  return <canvas ref={canvasRef} className="w-11 h-11 shrink-0 pointer-events-none" />;
}

export function SceneCanvasEditor({ items, onChange }: SceneCanvasEditorProps) {
  const { lang, t } = useLanguage();
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [activeCategory, setActiveCategory] = useState<SceneItemCategory>('roads');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [tilt3D, setTilt3D] = useState<boolean>(true);
  const draggingRef = useRef<{
    id: string;
    offsetX: number;
    offsetY: number;
  } | null>(null);

  const selectedItem = useMemo(
    () => items.find((i) => i.id === selectedId) ?? null,
    [items, selectedId]
  );

  // Redraw canvas whenever items, selection, language, 3D tilt, or container size changes
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const draw = () => {
      renderSceneToCanvas(canvas, items, {
        selectedItemId: selectedId,
        showGrid: true,
        lang,
        tilt3D,
      });
    };

    draw();
    const observer = new ResizeObserver(() => draw());
    observer.observe(canvas);
    return () => observer.disconnect();
  }, [items, selectedId, lang, tilt3D]);

  const toCanvasCoords = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: SCENE_WIDTH / 2, y: SCENE_HEIGHT / 2 };
    const rect = canvas.getBoundingClientRect();
    const sx = ((e.clientX - rect.left) / rect.width) * SCENE_WIDTH;
    const sy = ((e.clientY - rect.top) / rect.height) * SCENE_HEIGHT;

    if (tilt3D) {
      return unprojectNav3D(sx, sy);
    }

    return {
      x: Math.max(20, Math.min(SCENE_WIDTH - 20, Math.round(sx))),
      y: Math.max(20, Math.min(SCENE_HEIGHT - 20, Math.round(sy))),
    };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const pt = toCanvasCoords(e);
    const hit = hitTestSceneItem(items, pt.x, pt.y);
    if (hit) {
      setSelectedId(hit.id);
      draggingRef.current = {
        id: hit.id,
        offsetX: hit.x - pt.x,
        offsetY: hit.y - pt.y,
      };
      e.currentTarget.setPointerCapture(e.pointerId);
    } else {
      setSelectedId(null);
      draggingRef.current = null;
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const drag = draggingRef.current;
    if (!drag) return;
    const pt = toCanvasCoords(e);
    const nextX = Math.max(24, Math.min(SCENE_WIDTH - 24, Math.round(pt.x + drag.offsetX)));
    const nextY = Math.max(24, Math.min(SCENE_HEIGHT - 24, Math.round(pt.y + drag.offsetY)));

    onChange(
      items.map((item) =>
        item.id === drag.id ? { ...item, x: nextX, y: nextY } : item
      )
    );
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (draggingRef.current) {
      draggingRef.current = null;
      try {
        e.currentTarget.releasePointerCapture(e.pointerId);
      } catch {
        // ignore if pointer already released
      }
    }
  };

  const handleAddItem = (kind: SceneItemKind) => {
    const def = getPaletteItem(kind);
    const offset = (items.length % 5) * 24 - 48;
    const newItem: SceneItem = {
      id: `item-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
      kind,
      x: Math.round(SCENE_WIDTH / 2 + offset),
      y: Math.round(SCENE_HEIGHT / 2 + offset * 0.7),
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
      x: Math.min(SCENE_WIDTH - 40, selectedItem.x + 48),
      y: Math.min(SCENE_HEIGHT - 40, selectedItem.y + 40),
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

  const categoryItems = useMemo(
    () => SCENE_PALETTE.filter((p) => p.category === activeCategory),
    [activeCategory]
  );

  const jsonKb = useMemo(() => {
    const bytes = new Blob([JSON.stringify(items)]).size;
    return (bytes / 1024).toFixed(1);
  }, [items]);

  return (
    <div className="space-y-3.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-sm font-semibold text-slate-900">{t.canvasEditorTitle}</p>
          <p className="text-xs text-slate-500 mt-0.5 tabular-nums">
            {items.length} {t.canvasItemsUnit} · {jsonKb} KB JSON · {t.canvasDragHint}
          </p>
        </div>

        <div className="flex items-center gap-2">
          {/* 3D Nav / 2D Plan Camera Toggle */}
          <div
            role="group"
            aria-label={lang === 'en' ? 'Canvas perspective' : 'Sudut kanvas'}
            className="inline-flex items-center p-0.5 rounded-lg bg-slate-100 border border-slate-200"
          >
            <button
              type="button"
              onClick={() => setTilt3D(true)}
              aria-pressed={tilt3D}
              className={`min-h-[34px] px-2.5 rounded-md text-xs font-bold transition-colors flex items-center gap-1 whitespace-nowrap ${
                tilt3D
                  ? 'bg-[#0F4C81] text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Box className="w-3.5 h-3.5 shrink-0" />
              3D
            </button>
            <button
              type="button"
              onClick={() => setTilt3D(false)}
              aria-pressed={!tilt3D}
              className={`min-h-[34px] px-2.5 rounded-md text-xs font-bold transition-colors flex items-center gap-1 whitespace-nowrap ${
                !tilt3D
                  ? 'bg-[#0F4C81] text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Layers className="w-3.5 h-3.5 shrink-0" />
              2D
            </button>
          </div>

          {items.length > 0 && (
            <button
              type="button"
              onClick={handleClearCanvas}
              className="min-h-[36px] px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-semibold text-slate-600 hover:bg-red-50 hover:text-red-700 hover:border-red-200 transition-colors whitespace-nowrap"
            >
              {t.canvasClearBtn}
            </button>
          )}
        </div>
      </div>

      {/* Interactive HTML5 <canvas> Workspace */}
      <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden border-2 border-slate-300 bg-[#E8EFF5]">
        <canvas
          ref={canvasRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className="block w-full h-full touch-none cursor-grab active:cursor-grabbing"
        />
      </div>

      {/* Selected Item Controls */}
      {selectedItem && (
        <div className="rounded-xl border border-[#0F4C81]/25 bg-[#0F4C81]/[0.04] p-3.5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-bold text-[#0F4C81]">
              {getPaletteItemLabel(selectedItem.kind, lang)}
              <span className="font-mono font-normal text-slate-500 ml-2 tabular-nums">
                {selectedItem.rotation}° · {Math.round(selectedItem.scale * 100)}%
              </span>
            </span>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={handleDuplicateSelected}
                title={t.canvasDuplicateBtn}
                className="min-h-[38px] px-2.5 rounded-lg border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 text-xs font-semibold flex items-center gap-1 whitespace-nowrap"
              >
                <Copy className="w-3.5 h-3.5" />
                {t.canvasDuplicateBtn}
              </button>
              <button
                type="button"
                onClick={handleDeleteSelected}
                title={t.canvasDeleteItemBtn}
                className="min-h-[38px] px-2.5 rounded-lg border border-red-200 bg-white text-red-700 hover:bg-red-50 text-xs font-semibold flex items-center gap-1 whitespace-nowrap"
              >
                <Trash2 className="w-3.5 h-3.5" />
                {t.canvasDeleteItemBtn}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {/* Rotate Controls */}
            <div className="flex items-center gap-1.5">
              <span className="text-xs font-medium text-slate-600 w-14 shrink-0">
                {t.canvasRotateLabel}
              </span>
              <button
                type="button"
                onClick={() =>
                  updateSelected((i) => ({ ...i, rotation: (i.rotation + 315) % 360 }))
                }
                className="flex-1 min-h-[40px] rounded-lg border border-slate-300 bg-white text-slate-800 text-xs font-semibold hover:bg-slate-50 flex items-center justify-center gap-1"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                -45°
              </button>
              <button
                type="button"
                onClick={() =>
                  updateSelected((i) => ({ ...i, rotation: (i.rotation + 45) % 360 }))
                }
                className="flex-1 min-h-[40px] rounded-lg border border-slate-300 bg-white text-slate-800 text-xs font-semibold hover:bg-slate-50 flex items-center justify-center gap-1"
              >
                <RotateCw className="w-3.5 h-3.5" />
                +45°
              </button>
              <button
                type="button"
                onClick={() =>
                  updateSelected((i) => ({ ...i, rotation: (i.rotation + 90) % 360 }))
                }
                className="flex-1 min-h-[40px] rounded-lg border border-slate-300 bg-white text-slate-800 text-xs font-semibold hover:bg-slate-50"
              >
                +90°
              </button>
            </div>

            {/* Scale Controls */}
            <div className="flex items-center gap-1.5">
              <span className="text-xs font-medium text-slate-600 w-14 shrink-0">
                {t.canvasScaleLabel}
              </span>
              <button
                type="button"
                onClick={() =>
                  updateSelected((i) => ({
                    ...i,
                    scale: Math.max(0.5, Number((i.scale - 0.15).toFixed(2))),
                  }))
                }
                aria-label="Shrink item"
                className="flex-1 min-h-[40px] rounded-lg border border-slate-300 bg-white text-slate-800 hover:bg-slate-50 flex items-center justify-center"
              >
                <Minus className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => updateSelected((i) => ({ ...i, scale: 1.0 }))}
                className="px-2.5 min-h-[40px] rounded-lg border border-slate-300 bg-white text-slate-700 font-mono text-xs font-semibold hover:bg-slate-50 tabular-nums"
              >
                100%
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
                className="flex-1 min-h-[40px] rounded-lg border border-slate-300 bg-white text-slate-800 hover:bg-slate-50 flex items-center justify-center"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Optional Text Label Editor */}
          <div>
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
              className="w-full min-h-[42px] rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0F4C81]"
            />
          </div>
        </div>
      )}

      {/* Categorized 3D Pick-and-Place Item Palette */}
      <div className="space-y-2.5">
        <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-xl overflow-x-auto">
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
              className={`min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                activeCategory === cat.id
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
          {categoryItems.map((def) => (
            <button
              key={def.kind}
              type="button"
              onClick={() => handleAddItem(def.kind)}
              className="min-h-[82px] p-2 rounded-xl border border-slate-200 bg-white hover:border-[#0F4C81] hover:bg-[#0F4C81]/[0.03] active:scale-[0.97] transition-all flex flex-col items-center justify-center gap-1 text-center"
            >
              <PaletteItemPreview kind={def.kind} />
              <span className="text-[11px] font-semibold text-slate-800 leading-tight line-clamp-2">
                {lang === 'en' ? def.nameEn : def.nameMs}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
