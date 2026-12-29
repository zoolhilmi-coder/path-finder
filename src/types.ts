export type NodeType = 'start' | 'junction' | 'destination';

export type SceneItemKind =
  // Indoor Corridors, Floors & Vertical Access (Koridor & Lantai Dalaman)
  | 'road-straight'
  | 'road-turn-left'
  | 'road-turn-right'
  | 'junction-3'
  | 'junction-4'
  | 'hall-floor'
  | 'corridor-carpet'
  | 'stairs'
  | 'escalator'
  // Indoor Building Structure, Doors, Lifts & Facilities (Item Dalaman Bangunan)
  | 'wall-straight'
  | 'wall-glass'
  | 'room-box'
  | 'door'
  | 'door-left'
  | 'door-right'
  | 'door-double'
  | 'fire-exit'
  | 'lift'
  | 'lift-left'
  | 'lift-right'
  | 'security-gate'
  | 'toilet'
  | 'surau'
  | 'reception'
  | 'counter'
  | 'atm-kiosk'
  | 'vending'
  | 'sofa'
  | 'cafe-table'
  | 'chair'
  | 'plant-pot'
  | 'pillar'
  | 'signboard'
  | 'signboard-left'
  | 'signboard-right'
  | 'tree'
  // Directional Arrows (Anak Panah Arah)
  | 'arrow-up'
  | 'arrow-down'
  | 'arrow-left'
  | 'arrow-right'
  | 'arrow-turn-left'
  | 'arrow-turn-right'
  | 'marker-here'
  // Text Label
  | 'label';

export type SceneItemCategory = 'roads' | 'objects' | 'arrows' | 'labels';

export interface SceneItem {
  id: string;
  kind: SceneItemKind;
  /** Normalized X coordinate on canvas (0..1000) */
  x: number;
  /** Normalized Y coordinate on canvas (0..750) */
  y: number;
  /** Rotation in degrees (0..359) */
  rotation: number;
  /** Uniform scale multiplier (0.4..2.5) */
  scale: number;
  /** Optional custom text label displayed with the item */
  label?: string;
}

export interface WayfindingNode {
  id: string;
  name: string;
  type: NodeType;
  /** Compass heading in degrees (0-359) facing the landmark/corridor */
  bearing: number;
  /** Optional physical landmark cue */
  note?: string;
  /**
   * Pure JSON array of architectural canvas items (roads, junctions, doors, chairs, lifts, arrows).
   * Rendered directly onto HTML5 <canvas> in both Builder and Visitor modes!
   */
  sceneItems: SceneItem[];
  /** Optional relative 2D coordinates (0-100) for schematic diagram preview */
  x?: number;
  y?: number;
  createdAt?: number;
  updatedAt?: number;
}

export interface WayfindingEdge {
  id: string;
  from: string;
  to: string;
  distanceMeters: number;
  distanceSteps: number;
  instruction: string;
  /** Target compass bearing (0-359) to walk from `from` towards `to` */
  turnBearing: number;
  note?: string;
}

export interface CampusGraph {
  mapName: string;
  nodes: WayfindingNode[];
  edges: WayfindingEdge[];
  updatedAt: number;
}

export interface RouteStep {
  index: number;
  node: WayfindingNode;
  outgoingEdge?: WayfindingEdge;
  nextNode?: WayfindingNode;
  isArrival: boolean;
}

export interface ComputedRoute {
  startId: string;
  destinationId: string;
  steps: RouteStep[];
  totalMeters: number;
  totalSteps: number;
}

export const TURN_INSTRUCTIONS = [
  'Terus',
  'Belok kiri',
  'Belok kanan',
  'Serong kiri',
  'Serong kanan',
  'Naik tangga',
  'Turun tangga',
  'Naik lif',
  'Turun lif',
  'Melintas halaman',
] as const;
