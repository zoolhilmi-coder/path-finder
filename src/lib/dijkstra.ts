import type { Language } from '../i18n';
import type { ComputedRoute, RouteStep, WayfindingEdge, WayfindingNode } from '../types';

/**
 * Computes the shortest walking path between startId and destinationId
 * using Dijkstra's algorithm weighted by distanceMeters.
 */
export function findShortestPath(
  nodes: WayfindingNode[],
  edges: WayfindingEdge[],
  startId: string,
  destinationId: string
): ComputedRoute | null {
  if (!startId || !destinationId) return null;

  const nodeMap = new Map<string, WayfindingNode>(nodes.map((n) => [n.id, n]));
  if (!nodeMap.has(startId) || !nodeMap.has(destinationId)) return null;

  if (startId === destinationId) {
    const startNode = nodeMap.get(startId)!;
    return {
      startId,
      destinationId,
      steps: [{ index: 0, node: startNode, isArrival: true }],
      totalMeters: 0,
      totalSteps: 0,
    };
  }

  // Build adjacency list
  const adjacency = new Map<string, WayfindingEdge[]>();
  for (const node of nodes) {
    adjacency.set(node.id, []);
  }
  for (const edge of edges) {
    if (adjacency.has(edge.from) && nodeMap.has(edge.to)) {
      adjacency.get(edge.from)!.push(edge);
    }
  }

  const distances = new Map<string, number>();
  const previousNode = new Map<string, string>();
  const previousEdge = new Map<string, WayfindingEdge>();
  const unvisited = new Set<string>(nodes.map((n) => n.id));

  for (const node of nodes) {
    distances.set(node.id, node.id === startId ? 0 : Infinity);
  }

  while (unvisited.size > 0) {
    let currentId: string | null = null;
    let smallestDist = Infinity;

    for (const id of unvisited) {
      const d = distances.get(id) ?? Infinity;
      if (d < smallestDist) {
        smallestDist = d;
        currentId = id;
      }
    }

    if (currentId === null || smallestDist === Infinity) break;
    if (currentId === destinationId) break;

    unvisited.delete(currentId);

    const outgoing = adjacency.get(currentId) ?? [];
    for (const edge of outgoing) {
      if (!unvisited.has(edge.to)) continue;
      const weight = Math.max(1, Number(edge.distanceMeters) || 1);
      const candidate = smallestDist + weight;
      if (candidate < (distances.get(edge.to) ?? Infinity)) {
        distances.set(edge.to, candidate);
        previousNode.set(edge.to, currentId);
        previousEdge.set(edge.to, edge);
      }
    }
  }

  if (!previousNode.has(destinationId)) {
    return null;
  }

  // Reconstruct ordered node sequence & edge sequence
  const nodePath: string[] = [];
  const edgePath: WayfindingEdge[] = [];
  let cursor: string | undefined = destinationId;

  while (cursor) {
    nodePath.unshift(cursor);
    const prevEdge = previousEdge.get(cursor);
    if (prevEdge) edgePath.unshift(prevEdge);
    cursor = previousNode.get(cursor);
  }

  let totalMeters = 0;
  let totalSteps = 0;

  const steps: RouteStep[] = nodePath.map((nodeId, index) => {
    const node = nodeMap.get(nodeId)!;
    const outgoingEdge = edgePath[index];
    const nextNodeId = nodePath[index + 1];
    const nextNode = nextNodeId ? nodeMap.get(nextNodeId) : undefined;

    if (outgoingEdge) {
      totalMeters += outgoingEdge.distanceMeters;
      totalSteps += outgoingEdge.distanceSteps;
    }

    return {
      index,
      node,
      outgoingEdge,
      nextNode,
      isArrival: index === nodePath.length - 1,
    };
  });

  return {
    startId,
    destinationId,
    steps,
    totalMeters,
    totalSteps,
  };
}

export function normalizeBearing(deg: number): number {
  const rounded = Math.round(deg);
  return ((rounded % 360) + 360) % 360;
}

export function reverseBearing(deg: number): number {
  return normalizeBearing(deg + 180);
}

export function reverseInstruction(instruction: string): string {
  const trimmed = instruction.trim();
  const map: Record<string, string> = {
    'Belok kiri': 'Belok kanan',
    'Belok kanan': 'Belok kiri',
    'Serong kiri': 'Serong kanan',
    'Serong kanan': 'Serong kiri',
    'Naik tangga': 'Turun tangga',
    'Turun tangga': 'Naik tangga',
    'Naik lif': 'Turun lif',
    'Turun lif': 'Naik lif',
    Terus: 'Terus',
    'Melintas halaman': 'Melintas halaman',
    'Turn left': 'Turn right',
    'Turn right': 'Turn left',
    'Bear left': 'Bear right',
    'Bear right': 'Bear left',
    'Go up the stairs': 'Go down the stairs',
    'Go down the stairs': 'Go up the stairs',
    'Take the lift up': 'Take the lift down',
    'Take the lift down': 'Take the lift up',
    'Go straight': 'Go straight',
    'Cross the courtyard': 'Cross the courtyard',
  };
  return map[trimmed] ?? trimmed;
}

export function metersToSteps(meters: number): number {
  return Math.max(1, Math.round(meters / 0.73));
}

export function stepsToMeters(steps: number): number {
  return Math.max(0, Math.round(steps * 0.73));
}

export function slugifyNodeId(name: string): string {
  const base = name
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 42);
  return base || `simpang-${Date.now().toString(36)}`;
}

export function formatBearingCardinal(deg: number, lang: Language = 'ms'): string {
  const normalized = normalizeBearing(deg);
  const dirsMs = [
    'Utara',
    'Timur Laut',
    'Timur',
    'Tenggara',
    'Selatan',
    'Barat Daya',
    'Barat',
    'Barat Laut',
  ];
  const dirsEn = [
    'North',
    'Northeast',
    'East',
    'Southeast',
    'South',
    'Southwest',
    'West',
    'Northwest',
  ];
  const idx = Math.round(normalized / 45) % 8;
  return lang === 'en' ? dirsEn[idx] : dirsMs[idx];
}

export function formatDegrees(deg: number): string {
  return `${String(normalizeBearing(deg)).padStart(3, '0')}°`;
}

/**
 * Signed smallest angular difference from currentHeading to targetBearing in [-180, 180].
 * Positive = turn right (clockwise), Negative = turn left (counter-clockwise).
 */
export function shortestAngleDelta(currentHeading: number, targetBearing: number): number {
  let diff = normalizeBearing(targetBearing) - normalizeBearing(currentHeading);
  if (diff > 180) diff -= 360;
  if (diff < -180) diff += 360;
  return diff;
}

export function describeTurnAlignment(
  delta: number,
  lang: Language = 'ms'
): {
  aligned: boolean;
  label: string;
  direction: 'straight' | 'right' | 'left' | 'behind';
} {
  const abs = Math.abs(delta);
  if (abs <= 18) {
    return {
      aligned: true,
      label:
        lang === 'en'
          ? 'On target — Walk straight ahead'
          : 'Arah tepat — Terus berjalan ke hadapan',
      direction: 'straight',
    };
  }
  if (abs >= 150) {
    return {
      aligned: false,
      label: lang === 'en' ? 'Turn around (180°)' : 'Pusing ke belakang (180°)',
      direction: 'behind',
    };
  }
  if (delta > 0) {
    return {
      aligned: false,
      label:
        lang === 'en'
          ? abs <= 50
            ? `Bear slightly right (${Math.round(abs)}°)`
            : `Turn right (${Math.round(abs)}°)`
          : abs <= 50
          ? `Pusing sedikit ke kanan (${Math.round(abs)}°)`
          : `Pusing ke kanan (${Math.round(abs)}°)`,
      direction: 'right',
    };
  }
  return {
    aligned: false,
    label:
      lang === 'en'
        ? abs <= 50
          ? `Bear slightly left (${Math.round(abs)}°)`
          : `Turn left (${Math.round(abs)}°)`
        : abs <= 50
        ? `Pusing sedikit ke kiri (${Math.round(abs)}°)`
        : `Pusing ke kiri (${Math.round(abs)}°)`,
    direction: 'left',
  };
}
