import { useCallback, useState } from 'react';
import { SAMPLE_CAMPUS_GRAPH } from '../data/sampleCampus';
import { reverseBearing, reverseInstruction } from '../lib/dijkstra';
import type { CampusGraph, WayfindingEdge, WayfindingNode } from '../types';

const STORAGE_KEY = 'pathfinder_canvas_graph_v2';

function normalizeLoadedGraph(parsed: Partial<CampusGraph>): CampusGraph | null {
  if (!Array.isArray(parsed.nodes) || !Array.isArray(parsed.edges) || parsed.nodes.length === 0) {
    return null;
  }

  const nodes: WayfindingNode[] = parsed.nodes.map((n) => ({
    ...n,
    sceneItems: Array.isArray(n.sceneItems) ? n.sceneItems : [],
  }));

  return {
    mapName: parsed.mapName || 'PathFinder Map',
    nodes,
    edges: parsed.edges,
    updatedAt: typeof parsed.updatedAt === 'number' ? parsed.updatedAt : Date.now(),
  };
}

function loadLocalGraph(): CampusGraph {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return SAMPLE_CAMPUS_GRAPH;
    const parsed = JSON.parse(raw) as Partial<CampusGraph>;
    return normalizeLoadedGraph(parsed) ?? SAMPLE_CAMPUS_GRAPH;
  } catch {
    return SAMPLE_CAMPUS_GRAPH;
  }
}

function saveLocalGraph(graph: CampusGraph): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(graph));
  } catch {
    // Ignore localStorage quota warnings
  }
}

export interface UseGraphStoreReturn {
  graph: CampusGraph;
  updateMapName: (mapName: string) => void;
  saveNode: (node: WayfindingNode) => void;
  deleteNode: (nodeId: string) => void;
  addEdge: (edge: WayfindingEdge, bidirectional: boolean) => void;
  deleteEdge: (edgeId: string) => void;
  importGraphJson: (jsonText: string) => { nodeCount: number; edgeCount: number };
  exportGraphJson: () => string;
  resetToSampleCampus: () => void;
}

export function useGraphStore(): UseGraphStoreReturn {
  const [graph, setGraph] = useState<CampusGraph>(() => loadLocalGraph());

  const persistLocal = useCallback((updater: (prev: CampusGraph) => CampusGraph) => {
    setGraph((prev) => {
      const next = updater(prev);
      saveLocalGraph(next);
      return next;
    });
  }, []);

  const updateMapName = useCallback(
    (mapName: string) => {
      persistLocal((prev) => ({
        ...prev,
        mapName: mapName.trim() || prev.mapName,
        updatedAt: Date.now(),
      }));
    },
    [persistLocal]
  );

  const saveNode = useCallback(
    (node: WayfindingNode) => {
      const enriched: WayfindingNode = {
        ...node,
        sceneItems: Array.isArray(node.sceneItems) ? node.sceneItems : [],
        updatedAt: Date.now(),
        createdAt: node.createdAt ?? Date.now(),
      };
      persistLocal((prev) => {
        const exists = prev.nodes.some((n) => n.id === enriched.id);
        const nodes = exists
          ? prev.nodes.map((n) => (n.id === enriched.id ? enriched : n))
          : [...prev.nodes, enriched];
        return { ...prev, nodes, updatedAt: Date.now() };
      });
    },
    [persistLocal]
  );

  const deleteNode = useCallback(
    (nodeId: string) => {
      persistLocal((prev) => ({
        ...prev,
        nodes: prev.nodes.filter((n) => n.id !== nodeId),
        edges: prev.edges.filter((e) => e.from !== nodeId && e.to !== nodeId),
        updatedAt: Date.now(),
      }));
    },
    [persistLocal]
  );

  const addEdge = useCallback(
    (edge: WayfindingEdge, bidirectional: boolean) => {
      const toSave: WayfindingEdge[] = [edge];

      if (bidirectional) {
        const reverseEdge: WayfindingEdge = {
          id: `edge-${edge.to}-${edge.from}`,
          from: edge.to,
          to: edge.from,
          distanceMeters: edge.distanceMeters,
          distanceSteps: edge.distanceSteps,
          instruction: reverseInstruction(edge.instruction),
          turnBearing: reverseBearing(edge.turnBearing),
          note: edge.note ? `Return: ${edge.note}` : undefined,
        };
        toSave.push(reverseEdge);
      }

      persistLocal((prev) => {
        const incomingIds = new Set(toSave.map((e) => e.id));
        const filtered = prev.edges.filter((e) => !incomingIds.has(e.id));
        return {
          ...prev,
          edges: [...filtered, ...toSave],
          updatedAt: Date.now(),
        };
      });
    },
    [persistLocal]
  );

  const deleteEdge = useCallback(
    (edgeId: string) => {
      persistLocal((prev) => ({
        ...prev,
        edges: prev.edges.filter((e) => e.id !== edgeId),
        updatedAt: Date.now(),
      }));
    },
    [persistLocal]
  );

  const importGraphJson = useCallback((jsonText: string) => {
    const parsed = JSON.parse(jsonText) as Partial<CampusGraph>;
    const normalized = normalizeLoadedGraph(parsed);
    if (!normalized) {
      throw new Error('JSON must contain non-empty "nodes" and "edges" arrays.');
    }
    setGraph(normalized);
    saveLocalGraph(normalized);
    return { nodeCount: normalized.nodes.length, edgeCount: normalized.edges.length };
  }, []);

  const exportGraphJson = useCallback(() => {
    return JSON.stringify(graph, null, 2);
  }, [graph]);

  const resetToSampleCampus = useCallback(() => {
    setGraph(SAMPLE_CAMPUS_GRAPH);
    saveLocalGraph(SAMPLE_CAMPUS_GRAPH);
  }, []);

  return {
    graph,
    updateMapName,
    saveNode,
    deleteNode,
    addEdge,
    deleteEdge,
    importGraphJson,
    exportGraphJson,
    resetToSampleCampus,
  };
}
