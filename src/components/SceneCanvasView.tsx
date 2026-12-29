import { useEffect, useRef, useState } from 'react';
import { Box, Layers } from 'lucide-react';
import { useLanguage } from '../i18n';
import { formatBearingCardinal, formatDegrees } from '../lib/dijkstra';
import { renderSceneToCanvas } from '../lib/sceneRenderer';
import type { SceneItem, WayfindingNode } from '../types';

const MIN_ZOOM = 0.5;
const MAX_ZOOM = 2.8;

function clampZoom(z: number): number {
  return Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, Number(z.toFixed(2))));
}

interface SceneCanvasViewProps {
  node: WayfindingNode;
  caption?: string;
  defaultTilt3D?: boolean;
  tilt3D?: boolean;
  onTilt3DChange?: (next: boolean) => void;
  showQrOriginBadge?: boolean;
  fullScreen?: boolean;
  hideCameraToggle?: boolean;
  liveHeadingDelta?: number | null;
  zoom?: number;
  onZoomChange?: (next: number) => void;
  pan?: { x: number; y: number };
  onPanChange?: (next: { x: number; y: number }) => void;
}

/**
 * Renders a node's JSON `sceneItems` directly onto a crisp high-DPI HTML5 <canvas>
 * in 3D Navigation-App perspective with full mouse-wheel zoom, 2-finger pinch-to-zoom, and drag-to-pan.
 */
export function SceneCanvasView({
  node,
  caption,
  defaultTilt3D = true,
  tilt3D: controlledTilt3D,
  onTilt3DChange,
  showQrOriginBadge = false,
  fullScreen = false,
  hideCameraToggle = false,
  liveHeadingDelta = null,
  zoom: controlledZoom,
  onZoomChange,
  pan: controlledPan,
  onPanChange,
}: SceneCanvasViewProps) {
  const { lang } = useLanguage();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [internalTilt3D, setInternalTilt3D] = useState<boolean>(defaultTilt3D);
  const [internalZoom, setInternalZoom] = useState<number>(1);
  const [internalPan, setInternalPan] = useState<{ x: number; y: number }>({ x: 0, y: 0 });

  const tilt3D = controlledTilt3D !== undefined ? controlledTilt3D : internalTilt3D;
  const setTilt3D = (next: boolean) => {
    if (onTilt3DChange) onTilt3DChange(next);
    else setInternalTilt3D(next);
  };

  const zoom = controlledZoom !== undefined ? controlledZoom : internalZoom;
  const setZoom = (next: number) => {
    const clamped = clampZoom(next);
    if (onZoomChange) onZoomChange(clamped);
    else setInternalZoom(clamped);
  };

  const pan = controlledPan !== undefined ? controlledPan : internalPan;
  const setPan = (next: { x: number; y: number }) => {
    if (onPanChange) onPanChange(next);
    else setInternalPan(next);
  };

  // Multi-touch pinch-to-zoom & single-finger pan tracking
  const pointersRef = useRef<Map<number, { x: number; y: number }>>(new Map());
  const pinchStartRef = useRef<{ dist: number; startZoom: number } | null>(null);
  const panStartRef = useRef<{ x: number; y: number; startPanX: number; startPanY: number } | null>(
    null
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const draw = () => {
      renderSceneToCanvas(canvas, node.sceneItems ?? [], {
        showGrid: true,
        lang,
        nodeTitle: node.name,
        tilt3D,
        showQrOriginBadge,
        fillContainer: fullScreen,
        liveHeadingDelta,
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
  }, [
    node.sceneItems,
    node.name,
    lang,
    tilt3D,
    showQrOriginBadge,
    fullScreen,
    liveHeadingDelta,
    zoom,
    pan.x,
    pan.y,
  ]);

  const handleWheel = (e: React.WheelEvent<HTMLCanvasElement>) => {
    if (!fullScreen) return;
    e.preventDefault();
    const factor = e.deltaY < 0 ? 1.12 : 0.89;
    setZoom(zoom * factor);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!fullScreen) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    pointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });

    if (pointersRef.current.size === 1) {
      panStartRef.current = {
        x: e.clientX,
        y: e.clientY,
        startPanX: pan.x,
        startPanY: pan.y,
      };
      pinchStartRef.current = null;
    } else if (pointersRef.current.size === 2) {
      const pts = Array.from(pointersRef.current.values());
      const dist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
      pinchStartRef.current = { dist: Math.max(1, dist), startZoom: zoom };
      panStartRef.current = null;
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!fullScreen || !pointersRef.current.has(e.pointerId)) return;
    pointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });

    if (pointersRef.current.size === 2 && pinchStartRef.current) {
      const pts = Array.from(pointersRef.current.values());
      const dist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
      const ratio = dist / pinchStartRef.current.dist;
      setZoom(pinchStartRef.current.startZoom * ratio);
    } else if (pointersRef.current.size === 1 && panStartRef.current) {
      const dx = e.clientX - panStartRef.current.x;
      const dy = e.clientY - panStartRef.current.y;
      setPan({
        x: Math.max(-1400, Math.min(1400, panStartRef.current.startPanX + dx)),
        y: Math.max(-1200, Math.min(1200, panStartRef.current.startPanY + dy)),
      });
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLCanvasElement>) => {
    pointersRef.current.delete(e.pointerId);
    if (pointersRef.current.size < 2) {
      pinchStartRef.current = null;
    }
    if (pointersRef.current.size === 0) {
      panStartRef.current = null;
    }
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // ignore if already released
    }
  };

  if (fullScreen) {
    return (
      <div className="fixed inset-0 z-0 w-screen h-[100dvh] bg-[#EAE7DF]">
        <canvas
          ref={canvasRef}
          aria-label={node.name}
          onWheel={handleWheel}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className="block w-full h-full touch-none cursor-grab active:cursor-grabbing"
        />

        {!hideCameraToggle && (
          <div
            role="group"
            aria-label={lang === 'en' ? 'Map camera angle' : 'Sudut pandangan peta'}
            className="fixed right-3 top-16 z-20 inline-flex flex-col items-center p-1 rounded-2xl bg-white/92 backdrop-blur-xl border border-stone-200/90 shadow-lg shadow-stone-900/10 gap-1"
          >
            <button
              type="button"
              onClick={() => setTilt3D(true)}
              aria-pressed={tilt3D}
              className={`min-h-[38px] min-w-[46px] px-2.5 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1 whitespace-nowrap ${
                tilt3D
                  ? 'bg-gradient-to-r from-[#0F766E] to-[#0D9488] text-white shadow-xs'
                  : 'text-slate-600 hover:bg-teal-50 hover:text-slate-900'
              }`}
            >
              <Box className="w-3.5 h-3.5 shrink-0" />
              3D
            </button>
            <button
              type="button"
              onClick={() => setTilt3D(false)}
              aria-pressed={!tilt3D}
              className={`min-h-[38px] min-w-[46px] px-2.5 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1 whitespace-nowrap ${
                !tilt3D
                  ? 'bg-gradient-to-r from-[#0F766E] to-[#0D9488] text-white shadow-xs'
                  : 'text-slate-600 hover:bg-teal-50 hover:text-slate-900'
              }`}
            >
              <Layers className="w-3.5 h-3.5 shrink-0" />
              2D
            </button>
          </div>
        )}
      </div>
    );
  }

  return (
    <figure className="relative overflow-hidden rounded-2xl border border-stone-200 bg-white">
      <div className="relative w-full aspect-[4/3] bg-[#EAE7DF]">
        <canvas
          ref={canvasRef}
          aria-label={node.name}
          className="block w-full h-full"
        />

        {!hideCameraToggle && (
          <div
            role="group"
            aria-label={lang === 'en' ? 'Map camera angle' : 'Sudut pandangan peta'}
            className="absolute top-2.5 right-2.5 inline-flex items-center p-0.5 rounded-xl bg-white/92 backdrop-blur-md border border-stone-200/90 shadow-sm"
          >
            <button
              type="button"
              onClick={() => setTilt3D(true)}
              aria-pressed={tilt3D}
              className={`min-h-[32px] px-2.5 rounded-[10px] text-[11px] font-bold transition-colors flex items-center gap-1 whitespace-nowrap ${
                tilt3D
                  ? 'bg-[#0F766E] text-white'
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
              className={`min-h-[32px] px-2.5 rounded-[10px] text-[11px] font-bold transition-colors flex items-center gap-1 whitespace-nowrap ${
                !tilt3D
                  ? 'bg-[#0F766E] text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Layers className="w-3.5 h-3.5 shrink-0" />
              2D
            </button>
          </div>
        )}
      </div>

      {caption && (
        <figcaption className="px-4 py-2.5 border-t border-slate-100 bg-slate-50/70 text-xs text-slate-600 flex items-center justify-between gap-2">
          <span className="truncate font-medium text-slate-700">{caption}</span>
          <span className="font-mono text-[11px] text-slate-500 tabular-nums shrink-0">
            {formatDegrees(node.bearing)} {formatBearingCardinal(node.bearing, lang)}
          </span>
        </figcaption>
      )}
    </figure>
  );
}

/**
 * Compact HTML5 <canvas> thumbnail for Builder node lists.
 */
export function SceneCanvasThumb({ items }: { items: SceneItem[] }) {
  const { lang } = useLanguage();
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    renderSceneToCanvas(canvas, items ?? [], {
      showGrid: false,
      lang,
      tilt3D: true,
      fillContainer: false,
    });
  }, [items, lang]);

  return (
    <canvas
      ref={canvasRef}
      className="block w-full h-full"
    />
  );
}
