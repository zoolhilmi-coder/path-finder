import { useEffect, useRef, useState } from 'react';
import { Box, Layers } from 'lucide-react';
import { useLanguage } from '../i18n';
import { formatBearingCardinal, formatDegrees } from '../lib/dijkstra';
import { renderSceneToCanvas } from '../lib/sceneRenderer';
import type { SceneItem, WayfindingNode } from '../types';

interface SceneCanvasViewProps {
  node: WayfindingNode;
  caption?: string;
  defaultTilt3D?: boolean;
  showQrOriginBadge?: boolean;
}

/**
 * Renders a node's JSON `sceneItems` directly onto a crisp high-DPI HTML5 <canvas>
 * in 3D Navigation-App perspective (with one-tap 3D Nav / 2D Plan switch).
 */
export function SceneCanvasView({
  node,
  caption,
  defaultTilt3D = true,
  showQrOriginBadge = false,
}: SceneCanvasViewProps) {
  const { lang } = useLanguage();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [tilt3D, setTilt3D] = useState<boolean>(defaultTilt3D);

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
      });
    };

    draw();

    const observer = new ResizeObserver(() => draw());
    observer.observe(canvas);
    return () => observer.disconnect();
  }, [node.sceneItems, node.name, lang, tilt3D, showQrOriginBadge]);

  return (
    <figure className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white">
      <div className="relative w-full aspect-[4/3] bg-[#E8EFF5]">
        <canvas
          ref={canvasRef}
          aria-label={node.name}
          className="block w-full h-full"
        />

        {/* Floating 3D Nav / 2D View Switch (like Google Maps / Apple Maps) */}
        <div
          role="group"
          aria-label={lang === 'en' ? 'Map camera angle' : 'Sudut pandangan peta'}
          className="absolute top-2.5 right-2.5 inline-flex items-center p-0.5 rounded-xl bg-white/92 backdrop-blur-md border border-slate-200/90 shadow-sm"
        >
          <button
            type="button"
            onClick={() => setTilt3D(true)}
            aria-pressed={tilt3D}
            className={`min-h-[32px] px-2.5 rounded-[10px] text-[11px] font-bold transition-colors flex items-center gap-1 whitespace-nowrap ${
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
            className={`min-h-[32px] px-2.5 rounded-[10px] text-[11px] font-bold transition-colors flex items-center gap-1 whitespace-nowrap ${
              !tilt3D
                ? 'bg-[#0F4C81] text-white'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Layers className="w-3.5 h-3.5 shrink-0" />
            2D
          </button>
        </div>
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
    });
  }, [items, lang]);

  return (
    <canvas
      ref={canvasRef}
      className="block w-full h-full"
    />
  );
}
