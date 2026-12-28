import { localizeNode, useLanguage } from '../i18n';
import type { ComputedRoute, WayfindingEdge, WayfindingNode } from '../types';

interface CampusSchematicProps {
  nodes: WayfindingNode[];
  edges: WayfindingEdge[];
  route?: ComputedRoute | null;
  currentNodeId?: string;
  onSelectNode?: (nodeId: string) => void;
}

function getNodeCoords(node: WayfindingNode, index: number, total: number): { x: number; y: number } {
  if (typeof node.x === 'number' && typeof node.y === 'number') {
    return { x: node.x, y: node.y };
  }
  const angle = (index / Math.max(1, total)) * Math.PI * 2 - Math.PI / 2;
  return {
    x: Math.round(50 + Math.cos(angle) * 34),
    y: Math.round(50 + Math.sin(angle) * 34),
  };
}

export function CampusSchematic({
  nodes,
  edges,
  route,
  currentNodeId,
  onSelectNode,
}: CampusSchematicProps) {
  const { lang, t } = useLanguage();

  const coordMap = new Map<string, { x: number; y: number }>();
  nodes.forEach((node, idx) => {
    coordMap.set(node.id, getNodeCoords(node, idx, nodes.length));
  });

  const routeNodeIds = new Set(route?.steps.map((s) => s.node.id) ?? []);
  const routeEdgePairs = new Set<string>();
  if (route) {
    for (let i = 0; i < route.steps.length - 1; i++) {
      routeEdgePairs.add(`${route.steps[i].node.id}->${route.steps[i + 1].node.id}`);
      routeEdgePairs.add(`${route.steps[i + 1].node.id}->${route.steps[i].node.id}`);
    }
  }

  const drawnPairs = new Set<string>();

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-4">
      <div className="flex items-center justify-between gap-2 mb-3">
        <h3 className="font-display text-sm font-bold text-slate-900">{t.schematicTitle}</h3>
        <span className="text-xs text-slate-500 tabular-nums">
          {t.schematicCount(nodes.length, edges.length)}
        </span>
      </div>

      <div className="rounded-xl border border-slate-200/80 bg-[#F8FAFC] drafting-grid overflow-hidden">
        <svg viewBox="0 0 100 100" className="w-full h-56 sm:h-64 select-none">
          {edges.map((edge) => {
            const pairKey = [edge.from, edge.to].sort().join('::');
            if (drawnPairs.has(pairKey)) return null;
            drawnPairs.add(pairKey);

            const fromPos = coordMap.get(edge.from);
            const toPos = coordMap.get(edge.to);
            if (!fromPos || !toPos) return null;

            const isRouteEdge = routeEdgePairs.has(`${edge.from}->${edge.to}`);
            return (
              <line
                key={edge.id}
                x1={fromPos.x}
                y1={fromPos.y}
                x2={toPos.x}
                y2={toPos.y}
                stroke={isRouteEdge ? '#0F4C81' : '#CBD5E1'}
                strokeWidth={isRouteEdge ? '1.8' : '0.9'}
                strokeDasharray={isRouteEdge ? undefined : '1.6 1.2'}
              />
            );
          })}

          {nodes.map((rawNode) => {
            const node = localizeNode(rawNode, lang);
            const pos = coordMap.get(node.id);
            if (!pos) return null;

            const isCurrent = node.id === currentNodeId;
            const isOnRoute = routeNodeIds.has(node.id);
            const fill = isCurrent
              ? '#047857'
              : node.type === 'destination'
              ? '#0F4C81'
              : node.type === 'start'
              ? '#1E293B'
              : isOnRoute
              ? '#3B82F6'
              : '#FFFFFF';

            const stroke = isCurrent
              ? '#047857'
              : node.type === 'destination' || isOnRoute
              ? '#0F4C81'
              : '#475569';

            return (
              <g
                key={node.id}
                onClick={() => onSelectNode?.(node.id)}
                className={onSelectNode ? 'cursor-pointer' : undefined}
              >
                {isCurrent && (
                  <circle cx={pos.x} cy={pos.y} r="5.6" fill="#047857" fillOpacity="0.16" />
                )}
                <circle
                  cx={pos.x}
                  cy={pos.y}
                  r={isCurrent ? '3.3' : node.type === 'junction' ? '2.4' : '2.9'}
                  fill={fill}
                  stroke={stroke}
                  strokeWidth="0.9"
                />
                <text
                  x={pos.x}
                  y={pos.y > 88 ? pos.y - 4.8 : pos.y + 6.2}
                  textAnchor="middle"
                  className="fill-slate-800 font-semibold"
                  style={{ fontSize: '3.2px', fontFamily: 'var(--font-sans)' }}
                >
                  {node.name.length > 18 ? `${node.name.slice(0, 17)}…` : node.name}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 mt-3 text-[11px] text-slate-600">
        <span className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-slate-800 inline-block" />
          {t.legendStart}
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-white border border-slate-500 inline-block" />
          {t.legendJunction}
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-[#0F4C81] inline-block" />
          {t.legendDestination}
        </span>
        {currentNodeId && (
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-700 inline-block" />
            {t.legendCurrent}
          </span>
        )}
      </div>
    </div>
  );
}
