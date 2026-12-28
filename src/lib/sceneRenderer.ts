import type { Language } from '../i18n';
import type { SceneItem, SceneItemCategory, SceneItemKind } from '../types';

export const SCENE_WIDTH = 1000;
export const SCENE_HEIGHT = 750;

export interface PaletteItemDef {
  kind: SceneItemKind;
  category: SceneItemCategory;
  nameMs: string;
  nameEn: string;
  defaultScale: number;
  defaultLabel?: string;
  hitRadius: number;
}

export const SCENE_PALETTE: PaletteItemDef[] = [
  // Roads & Junctions (Jalan & Simpang)
  {
    kind: 'road-straight',
    category: 'roads',
    nameMs: 'Jalan Lurus',
    nameEn: 'Straight Road',
    defaultScale: 1.0,
    hitRadius: 85,
  },
  {
    kind: 'road-turn-left',
    category: 'roads',
    nameMs: 'Belok Kiri',
    nameEn: 'Left Turn',
    defaultScale: 1.0,
    hitRadius: 85,
  },
  {
    kind: 'road-turn-right',
    category: 'roads',
    nameMs: 'Belok Kanan',
    nameEn: 'Right Turn',
    defaultScale: 1.0,
    hitRadius: 85,
  },
  {
    kind: 'junction-3',
    category: 'roads',
    nameMs: 'Simpang 3',
    nameEn: '3-Way Junction',
    defaultScale: 1.0,
    hitRadius: 95,
  },
  {
    kind: 'junction-4',
    category: 'roads',
    nameMs: 'Simpang 4',
    nameEn: '4-Way Crossroad',
    defaultScale: 1.0,
    hitRadius: 95,
  },
  {
    kind: 'stairs',
    category: 'roads',
    nameMs: 'Tangga',
    nameEn: '3D Stairs',
    defaultScale: 1.0,
    hitRadius: 72,
  },

  // Architectural Objects & 3D Landmarks
  {
    kind: 'door',
    category: 'objects',
    nameMs: 'Pintu',
    nameEn: 'Door',
    defaultScale: 1.0,
    hitRadius: 56,
  },
  {
    kind: 'door-double',
    category: 'objects',
    nameMs: 'Pintu Berkembar',
    nameEn: 'Double Entrance',
    defaultScale: 1.0,
    hitRadius: 72,
  },
  {
    kind: 'lift',
    category: 'objects',
    nameMs: 'Lif',
    nameEn: 'Lift / Elevator',
    defaultScale: 1.0,
    hitRadius: 68,
  },
  {
    kind: 'chair',
    category: 'objects',
    nameMs: 'Kerusi / Bangku',
    nameEn: 'Bench / Seat',
    defaultScale: 1.0,
    hitRadius: 55,
  },
  {
    kind: 'counter',
    category: 'objects',
    nameMs: 'Kaunter / Pondok',
    nameEn: 'Desk / Kiosk',
    defaultScale: 1.0,
    hitRadius: 72,
  },
  {
    kind: 'pillar',
    category: 'objects',
    nameMs: 'Tiang',
    nameEn: '3D Pillar',
    defaultScale: 1.0,
    hitRadius: 42,
  },
  {
    kind: 'tree',
    category: 'objects',
    nameMs: 'Pokok',
    nameEn: '3D Tree',
    defaultScale: 1.0,
    hitRadius: 52,
  },
  {
    kind: 'signboard',
    category: 'objects',
    nameMs: 'Papan Tanda',
    nameEn: 'Signboard',
    defaultScale: 1.0,
    hitRadius: 60,
  },

  // 3D Navigation Arrows & Puck
  {
    kind: 'arrow-up',
    category: 'arrows',
    nameMs: 'Panah Depan',
    nameEn: 'Forward Arrow',
    defaultScale: 1.0,
    hitRadius: 58,
  },
  {
    kind: 'arrow-down',
    category: 'arrows',
    nameMs: 'Panah Bawah',
    nameEn: 'Down Arrow',
    defaultScale: 1.0,
    hitRadius: 58,
  },
  {
    kind: 'arrow-left',
    category: 'arrows',
    nameMs: 'Panah Kiri',
    nameEn: 'Left Arrow',
    defaultScale: 1.0,
    hitRadius: 58,
  },
  {
    kind: 'arrow-right',
    category: 'arrows',
    nameMs: 'Panah Kanan',
    nameEn: 'Right Arrow',
    defaultScale: 1.0,
    hitRadius: 58,
  },
  {
    kind: 'arrow-turn-left',
    category: 'arrows',
    nameMs: 'Panah Belok Kiri',
    nameEn: 'Turn Left',
    defaultScale: 1.0,
    hitRadius: 64,
  },
  {
    kind: 'arrow-turn-right',
    category: 'arrows',
    nameMs: 'Panah Belok Kanan',
    nameEn: 'Turn Right',
    defaultScale: 1.0,
    hitRadius: 64,
  },
  {
    kind: 'marker-here',
    category: 'arrows',
    nameMs: 'Pin Anda Di Sini',
    nameEn: 'You Are Here',
    defaultScale: 1.0,
    hitRadius: 52,
  },

  // 3D Floating Map Callout Label
  {
    kind: 'label',
    category: 'labels',
    nameMs: 'Label Teks',
    nameEn: 'Map Label',
    defaultScale: 1.0,
    defaultLabel: 'Mercu Tanda',
    hitRadius: 72,
  },
];

export function getPaletteItem(kind: SceneItemKind): PaletteItemDef {
  return SCENE_PALETTE.find((p) => p.kind === kind) ?? SCENE_PALETTE[0];
}

export function getPaletteItemLabel(kind: SceneItemKind, lang: Language): string {
  const def = getPaletteItem(kind);
  return lang === 'en' ? def.nameEn : def.nameMs;
}

// ============================================================================
// 3D NAVIGATION CAMERA PROJECTION (Google Maps / Apple Maps / Waze Style)
// ============================================================================
const HORIZON_Y = 92;
const PLAYFIELD_H = 642;
const PERSP_POW = 1.14;

export function projectNav3D(x: number, y: number): { sx: number; sy: number; depthScale: number } {
  const t = Math.max(0, Math.min(1, y / SCENE_HEIGHT));
  const depthScale = 0.6 + 0.48 * t;
  const sx = SCENE_WIDTH / 2 + (x - SCENE_WIDTH / 2) * depthScale;
  const sy = HORIZON_Y + PLAYFIELD_H * Math.pow(t, PERSP_POW);
  return { sx, sy, depthScale };
}

export function unprojectNav3D(sx: number, sy: number): { x: number; y: number } {
  const u = Math.max(0.001, Math.min(1, (sy - HORIZON_Y) / PLAYFIELD_H));
  const t = Math.pow(u, 1 / PERSP_POW);
  const depthScale = 0.6 + 0.48 * t;
  const x = SCENE_WIDTH / 2 + (sx - SCENE_WIDTH / 2) / depthScale;
  const y = t * SCENE_HEIGHT;
  return {
    x: Math.max(20, Math.min(SCENE_WIDTH - 20, Math.round(x))),
    y: Math.max(20, Math.min(SCENE_HEIGHT - 20, Math.round(y))),
  };
}

let cachedRoadOffscreen: HTMLCanvasElement | null = null;
function getRoadOffscreenCanvas(): HTMLCanvasElement | null {
  if (typeof document === 'undefined') return null;
  if (!cachedRoadOffscreen) {
    cachedRoadOffscreen = document.createElement('canvas');
    cachedRoadOffscreen.width = SCENE_WIDTH;
    cachedRoadOffscreen.height = SCENE_HEIGHT;
  }
  return cachedRoadOffscreen;
}

// ============================================================================
// 3D DRAWING HELPERS
// ============================================================================
const ROAD_CURB_SHADOW = 'rgba(15, 23, 42, 0.22)';
const ROAD_CURB_SIDE = '#94A3B8';
const ROAD_CURB_TOP = '#F8FAFC';
const ROAD_ASPHALT_TOP = '#475569';
const ROAD_ASPHALT_BOT = '#334155';
const ROAD_EDGE_LINE = 'rgba(248, 250, 252, 0.72)';
const ROAD_CENTER_DASH = '#FACC15';

function drawRoundRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + w - radius, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
  ctx.lineTo(x + w, y + h - radius);
  ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
  ctx.lineTo(x + radius, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

function drawGroundShadow(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  rx: number,
  ry: number,
  alpha = 0.22
) {
  ctx.save();
  const grad = ctx.createRadialGradient(x, y, 2, x, y, Math.max(rx, ry));
  grad.addColorStop(0, `rgba(15, 23, 42, ${alpha})`);
  grad.addColorStop(0.65, `rgba(15, 23, 42, ${alpha * 0.45})`);
  grad.addColorStop(1, 'rgba(15, 23, 42, 0)');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

/**
 * Draws a raised 3D beveled box (side extrusion + top lit face + subtle rim).
 */
function drawExtrudedBox(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  depth: number,
  radius: number,
  colors: { topA: string; topB: string; front: string; stroke: string }
) {
  // Ground shadow
  ctx.fillStyle = 'rgba(15, 23, 42, 0.18)';
  drawRoundRectPath(ctx, x + 6, y + depth + 6, w, h, radius);
  ctx.fill();

  // Front 3D extruded wall
  ctx.fillStyle = colors.front;
  drawRoundRectPath(ctx, x, y + depth, w, h, radius);
  ctx.fill();
  ctx.strokeStyle = colors.stroke;
  ctx.lineWidth = 2;
  ctx.stroke();

  // Top illuminated face
  const grad = ctx.createLinearGradient(x, y, x, y + h);
  grad.addColorStop(0, colors.topA);
  grad.addColorStop(1, colors.topB);
  ctx.fillStyle = grad;
  drawRoundRectPath(ctx, x, y, w, h, radius);
  ctx.fill();
  ctx.strokeStyle = colors.stroke;
  ctx.lineWidth = 2.2;
  ctx.stroke();

  // Top glossy specular edge
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.55)';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(x + radius, y + 2);
  ctx.lineTo(x + w - radius, y + 2);
  ctx.stroke();
}

function createAsphaltGradient(ctx: CanvasRenderingContext2D) {
  const g = ctx.createLinearGradient(-120, -120, 120, 120);
  g.addColorStop(0, ROAD_ASPHALT_TOP);
  g.addColorStop(1, ROAD_ASPHALT_BOT);
  return g;
}

function drawZebraStripes(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  horizontal: boolean
) {
  ctx.save();
  ctx.fillStyle = 'rgba(248, 250, 252, 0.85)';
  if (horizontal) {
    for (let dx = -34; dx <= 34; dx += 13.5) {
      drawRoundRectPath(ctx, x + dx - 3.5, y - 9, 7, 18, 2);
      ctx.fill();
    }
  } else {
    for (let dy = -34; dy <= 34; dy += 13.5) {
      drawRoundRectPath(ctx, x - 9, y + dy - 3.5, 18, 7, 2);
      ctx.fill();
    }
  }
  ctx.restore();
}

/**
 * Draws a single 3D navigation-app style SceneItem centered at (0, 0).
 */
export function drawSceneItemShape(
  ctx: CanvasRenderingContext2D,
  item: SceneItem,
  lang: Language = 'en',
  options?: { navTilt?: boolean; showQrOriginBadge?: boolean }
) {
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  switch (item.kind) {
    // ========================================================================
    // 3D NAVIGATION ROADS & JUNCTIONS (ASPHALT + RAISED SIDEWALK KERB)
    // ========================================================================
    case 'road-straight': {
      // Soft ground drop shadow
      ctx.fillStyle = ROAD_CURB_SHADOW;
      ctx.fillRect(-66, -104, 140, 224);

      // 3D raised concrete curb side wall
      ctx.fillStyle = ROAD_CURB_SIDE;
      ctx.fillRect(-68, -106, 136, 224);

      // Sidewalk curb top deck
      ctx.fillStyle = ROAD_CURB_TOP;
      ctx.fillRect(-68, -114, 136, 228);

      // Crisp asphalt road surface
      ctx.fillStyle = createAsphaltGradient(ctx);
      ctx.fillRect(-52, -114, 104, 228);

      // Outer white lane stripes
      ctx.strokeStyle = ROAD_EDGE_LINE;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(-44, -112);
      ctx.lineTo(-44, 112);
      ctx.moveTo(44, -112);
      ctx.lineTo(44, 112);
      ctx.stroke();

      // Golden navigation centerline dashes
      ctx.strokeStyle = ROAD_CENTER_DASH;
      ctx.lineWidth = 3.5;
      ctx.setLineDash([16, 14]);
      ctx.beginPath();
      ctx.moveTo(0, -102);
      ctx.lineTo(0, 102);
      ctx.stroke();
      ctx.setLineDash([]);
      break;
    }

    case 'road-turn-left':
    case 'road-turn-right': {
      const flip = item.kind === 'road-turn-right' ? -1 : 1;
      ctx.save();
      ctx.scale(flip, 1);

      const traceCurb = (dx: number, dy: number) => {
        ctx.beginPath();
        ctx.moveTo(-68 + dx, 114 + dy);
        ctx.lineTo(-68 + dx, 68 + dy);
        ctx.lineTo(-114 + dx, 68 + dy);
        ctx.lineTo(-114 + dx, -68 + dy);
        ctx.lineTo(44 + dx, -68 + dy);
        ctx.quadraticCurveTo(68 + dx, -68 + dy, 68 + dx, -44 + dy);
        ctx.lineTo(68 + dx, 114 + dy);
        ctx.closePath();
      };

      // Shadow + 3D Curb Extrusion + Top Sidewalk
      ctx.fillStyle = ROAD_CURB_SHADOW;
      traceCurb(7, 12);
      ctx.fill();

      ctx.fillStyle = ROAD_CURB_SIDE;
      traceCurb(0, 8);
      ctx.fill();

      ctx.fillStyle = ROAD_CURB_TOP;
      traceCurb(0, 0);
      ctx.fill();

      // Asphalt surface
      ctx.fillStyle = createAsphaltGradient(ctx);
      ctx.beginPath();
      ctx.moveTo(-52, 114);
      ctx.lineTo(-52, 52);
      ctx.lineTo(-114, 52);
      ctx.lineTo(-114, -52);
      ctx.lineTo(36, -52);
      ctx.quadraticCurveTo(52, -52, 52, -36);
      ctx.lineTo(52, 114);
      ctx.closePath();
      ctx.fill();

      // White outer road edge markings
      ctx.strokeStyle = ROAD_EDGE_LINE;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(-44, 112);
      ctx.lineTo(-44, 44);
      ctx.lineTo(-112, 44);
      ctx.moveTo(-112, -44);
      ctx.lineTo(32, -44);
      ctx.quadraticCurveTo(44, -44, 44, -32);
      ctx.lineTo(44, 112);
      ctx.stroke();

      // Golden smooth-curved centerline
      ctx.strokeStyle = ROAD_CENTER_DASH;
      ctx.lineWidth = 3.5;
      ctx.setLineDash([14, 13]);
      ctx.beginPath();
      ctx.moveTo(0, 102);
      ctx.lineTo(0, 18);
      ctx.quadraticCurveTo(0, 0, -18, 0);
      ctx.lineTo(-102, 0);
      ctx.stroke();
      ctx.setLineDash([]);

      // Crosswalk near turn entry
      drawZebraStripes(ctx, 0, 74, true);

      ctx.restore();
      break;
    }

    case 'junction-3': {
      const traceCurbT = (dx: number, dy: number) => {
        ctx.beginPath();
        ctx.moveTo(-124 + dx, -66 + dy);
        ctx.lineTo(124 + dx, -66 + dy);
        ctx.lineTo(124 + dx, 66 + dy);
        ctx.lineTo(66 + dx, 66 + dy);
        ctx.lineTo(66 + dx, 124 + dy);
        ctx.lineTo(-66 + dx, 124 + dy);
        ctx.lineTo(-66 + dx, 66 + dy);
        ctx.lineTo(-124 + dx, 66 + dy);
        ctx.closePath();
      };

      ctx.fillStyle = ROAD_CURB_SHADOW;
      traceCurbT(7, 12);
      ctx.fill();

      ctx.fillStyle = ROAD_CURB_SIDE;
      traceCurbT(0, 8);
      ctx.fill();

      ctx.fillStyle = ROAD_CURB_TOP;
      traceCurbT(0, 0);
      ctx.fill();

      // Asphalt T-Junction
      ctx.fillStyle = createAsphaltGradient(ctx);
      ctx.beginPath();
      ctx.moveTo(-124, -50);
      ctx.lineTo(124, -50);
      ctx.lineTo(124, 50);
      ctx.lineTo(50, 50);
      ctx.lineTo(50, 124);
      ctx.lineTo(-50, 124);
      ctx.lineTo(-50, 50);
      ctx.lineTo(-124, 50);
      ctx.closePath();
      ctx.fill();

      // White road border lines
      ctx.strokeStyle = ROAD_EDGE_LINE;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(-122, -43);
      ctx.lineTo(122, -43);
      ctx.moveTo(-122, 43);
      ctx.lineTo(-43, 43);
      ctx.lineTo(-43, 122);
      ctx.moveTo(122, 43);
      ctx.lineTo(43, 43);
      ctx.lineTo(43, 122);
      ctx.stroke();

      // Pedestrian crosswalk zebra stripes on all 3 arms
      drawZebraStripes(ctx, 0, 74, true);
      drawZebraStripes(ctx, -74, 0, false);
      drawZebraStripes(ctx, 74, 0, false);

      // Center golden dashes
      ctx.strokeStyle = ROAD_CENTER_DASH;
      ctx.lineWidth = 3.2;
      ctx.setLineDash([12, 12]);
      ctx.beginPath();
      ctx.moveTo(-115, 0);
      ctx.lineTo(-92, 0);
      ctx.moveTo(92, 0);
      ctx.lineTo(115, 0);
      ctx.moveTo(0, 92);
      ctx.lineTo(0, 115);
      ctx.stroke();
      ctx.setLineDash([]);
      break;
    }

    case 'junction-4': {
      const traceCurbCross = (dx: number, dy: number) => {
        ctx.beginPath();
        ctx.moveTo(-66 + dx, -124 + dy);
        ctx.lineTo(66 + dx, -124 + dy);
        ctx.lineTo(66 + dx, -66 + dy);
        ctx.lineTo(124 + dx, -66 + dy);
        ctx.lineTo(124 + dx, 66 + dy);
        ctx.lineTo(66 + dx, 66 + dy);
        ctx.lineTo(66 + dx, 124 + dy);
        ctx.lineTo(-66 + dx, 124 + dy);
        ctx.lineTo(-66 + dx, 66 + dy);
        ctx.lineTo(-124 + dx, 66 + dy);
        ctx.lineTo(-124 + dx, -66 + dy);
        ctx.lineTo(-66 + dx, -66 + dy);
        ctx.closePath();
      };

      ctx.fillStyle = ROAD_CURB_SHADOW;
      traceCurbCross(7, 12);
      ctx.fill();

      ctx.fillStyle = ROAD_CURB_SIDE;
      traceCurbCross(0, 8);
      ctx.fill();

      ctx.fillStyle = ROAD_CURB_TOP;
      traceCurbCross(0, 0);
      ctx.fill();

      // Asphalt 4-Way Crossroad
      ctx.fillStyle = createAsphaltGradient(ctx);
      ctx.beginPath();
      ctx.moveTo(-50, -124);
      ctx.lineTo(50, -124);
      ctx.lineTo(50, -50);
      ctx.lineTo(124, -50);
      ctx.lineTo(124, 50);
      ctx.lineTo(50, 50);
      ctx.lineTo(50, 124);
      ctx.lineTo(-50, 124);
      ctx.lineTo(-50, 50);
      ctx.lineTo(-124, 50);
      ctx.lineTo(-124, -50);
      ctx.lineTo(-50, -50);
      ctx.closePath();
      ctx.fill();

      // Subtle center intersection box diamond
      ctx.strokeStyle = 'rgba(250, 204, 21, 0.35)';
      ctx.lineWidth = 2;
      ctx.strokeRect(-36, -36, 72, 72);

      // Zebra crosswalks on all 4 arms
      drawZebraStripes(ctx, 0, -74, true);
      drawZebraStripes(ctx, 0, 74, true);
      drawZebraStripes(ctx, -74, 0, false);
      drawZebraStripes(ctx, 74, 0, false);
      break;
    }

    // ========================================================================
    // 3D EXTRUDED ARCHITECTURAL OBJECTS & LANDMARKS
    // ========================================================================
    case 'stairs': {
      // Ground shadow
      drawGroundShadow(ctx, 6, 56, 66, 26, 0.24);

      // 3D side base block
      ctx.fillStyle = '#64748B';
      drawRoundRectPath(ctx, -56, -54, 112, 122, 8);
      ctx.fill();

      // Stacked 3D stair steps (top tread + shaded vertical riser)
      const stepCount = 6;
      const stepH = 18;
      for (let i = 0; i < stepCount; i++) {
        const sy = -54 + i * stepH;
        // Tread (bright stone top)
        ctx.fillStyle = i % 2 === 0 ? '#F8FAFC' : '#F1F5F9';
        ctx.fillRect(-52, sy, 104, 11);
        // Riser (shaded vertical front)
        ctx.fillStyle = '#94A3B8';
        ctx.fillRect(-52, sy + 11, 104, 7);
        // Anti-slip yellow/slate nosing strip
        ctx.fillStyle = '#CBD5E1';
        ctx.fillRect(-52, sy + 9, 104, 2);
      }

      // Outer 3D concrete stringers / handrails
      const railGrad = ctx.createLinearGradient(-58, -60, -48, 60);
      railGrad.addColorStop(0, '#E2E8F0');
      railGrad.addColorStop(1, '#475569');
      ctx.fillStyle = railGrad;
      drawRoundRectPath(ctx, -59, -62, 10, 126, 5);
      ctx.fill();
      drawRoundRectPath(ctx, 49, -62, 10, 126, 5);
      ctx.fill();

      // Cobalt handrail top cap highlights
      ctx.strokeStyle = '#0F4C81';
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.moveTo(-54, -58);
      ctx.lineTo(-54, 58);
      ctx.moveTo(54, -58);
      ctx.lineTo(54, 58);
      ctx.stroke();

      // Floating glossy blue UP chevron
      ctx.fillStyle = '#0284C7';
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(0, -34);
      ctx.lineTo(20, -10);
      ctx.lineTo(8, -10);
      ctx.lineTo(8, 28);
      ctx.lineTo(-8, 28);
      ctx.lineTo(-8, -10);
      ctx.lineTo(-20, -10);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      break;
    }

    case 'door': {
      // Ground shadow
      drawGroundShadow(ctx, 4, 34, 52, 16, 0.24);

      // 3D Portal Wall Frame
      drawExtrudedBox(ctx, -40, -56, 80, 82, 10, 8, {
        topA: '#475569',
        topB: '#1E293B',
        front: '#0F172A',
        stroke: '#0F172A',
      });

      // Warm interior threshold opening
      const innerGrad = ctx.createLinearGradient(0, -44, 0, 26);
      innerGrad.addColorStop(0, '#DBEAFE');
      innerGrad.addColorStop(1, '#93C5FD');
      ctx.fillStyle = innerGrad;
      drawRoundRectPath(ctx, -28, -44, 56, 70, 4);
      ctx.fill();

      // 3D slightly opened wooden door leaf (trapezoid perspective)
      const woodGrad = ctx.createLinearGradient(-28, -44, 14, 26);
      woodGrad.addColorStop(0, '#D97706');
      woodGrad.addColorStop(0.5, '#B45309');
      woodGrad.addColorStop(1, '#78350F');
      ctx.fillStyle = woodGrad;
      ctx.beginPath();
      ctx.moveTo(-28, -44);
      ctx.lineTo(12, -36);
      ctx.lineTo(12, 34);
      ctx.lineTo(-28, 26);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#451A03';
      ctx.lineWidth = 2.2;
      ctx.stroke();

      // Door edge thickness + shiny brass knob
      ctx.fillStyle = '#F59E0B';
      ctx.fillRect(12, -36, 5, 70);
      ctx.fillStyle = '#FDE047';
      ctx.beginPath();
      ctx.arc(4, 2, 4.5, 0, Math.PI * 2);
      ctx.fill();
      break;
    }

    case 'door-double': {
      // Ground shadow
      drawGroundShadow(ctx, 4, 40, 82, 20, 0.25);

      // Architectural 3D entrance building arch / frame
      drawExtrudedBox(ctx, -74, -52, 148, 84, 10, 10, {
        topA: '#334155',
        topB: '#1E293B',
        front: '#0F172A',
        stroke: '#0F172A',
      });

      // Reflective cyan-sky glass double doors
      const glassGrad = ctx.createLinearGradient(-60, -38, 60, 32);
      glassGrad.addColorStop(0, '#7DD3FC');
      glassGrad.addColorStop(0.45, '#38BDF8');
      glassGrad.addColorStop(1, '#0284C7');
      ctx.fillStyle = glassGrad;
      drawRoundRectPath(ctx, -60, -38, 57, 70, 4);
      ctx.fill();
      drawRoundRectPath(ctx, 3, -38, 57, 70, 4);
      ctx.fill();

      // Diagonal glass specular reflection streaks
      ctx.fillStyle = 'rgba(255, 255, 255, 0.38)';
      ctx.beginPath();
      ctx.moveTo(-54, -38);
      ctx.lineTo(-32, -38);
      ctx.lineTo(-56, 22);
      ctx.lineTo(-60, 8);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(14, -38);
      ctx.lineTo(36, -38);
      ctx.lineTo(8, 28);
      ctx.lineTo(3, 14);
      ctx.closePath();
      ctx.fill();

      // Chrome vertical pull handles
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(-10, -14);
      ctx.lineTo(-10, 14);
      ctx.moveTo(10, -14);
      ctx.lineTo(10, 14);
      ctx.stroke();

      // 3D overhanging cobalt canopy awning
      drawExtrudedBox(ctx, -82, -62, 164, 16, 7, 6, {
        topA: '#3B82F6',
        topB: '#1D4ED8',
        front: '#0F4C81',
        stroke: '#0C3760',
      });
      break;
    }

    case 'lift': {
      drawGroundShadow(ctx, 5, 56, 60, 18, 0.25);

      // 3D Brushed Steel Elevator Cabin Housing
      drawExtrudedBox(ctx, -52, -56, 104, 104, 12, 12, {
        topA: '#E2E8F0',
        topB: '#CBD5E1',
        front: '#64748B',
        stroke: '#334155',
      });

      // Top Cobalt Fascia Header Strip
      const headerGrad = ctx.createLinearGradient(-44, -48, 44, -22);
      headerGrad.addColorStop(0, '#0F4C81');
      headerGrad.addColorStop(1, '#1E40AF');
      ctx.fillStyle = headerGrad;
      drawRoundRectPath(ctx, -44, -48, 88, 24, 6);
      ctx.fill();

      // Glowing green/amber elevator indicator arrows
      ctx.fillStyle = '#34D399';
      ctx.font = '800 15px "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(lang === 'en' ? 'LIFT ▲▼' : 'LIF ▲▼', 0, -36);

      // Brushed Metallic Sliding Doors
      const metalGrad = ctx.createLinearGradient(-38, -18, 38, 40);
      metalGrad.addColorStop(0, '#F8FAFC');
      metalGrad.addColorStop(0.5, '#94A3B8');
      metalGrad.addColorStop(1, '#E2E8F0');
      ctx.fillStyle = metalGrad;
      drawRoundRectPath(ctx, -38, -18, 76, 58, 4);
      ctx.fill();
      ctx.strokeStyle = '#475569';
      ctx.lineWidth = 2.2;
      ctx.stroke();

      // Center sliding seam
      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(0, -18);
      ctx.lineTo(0, 40);
      ctx.stroke();

      // Call button panel on right frame
      ctx.fillStyle = '#1E293B';
      drawRoundRectPath(ctx, 41, -4, 7, 18, 2);
      ctx.fill();
      ctx.fillStyle = '#38BDF8';
      ctx.beginPath();
      ctx.arc(44.5, 2, 2, 0, Math.PI * 2);
      ctx.fill();
      break;
    }

    case 'chair': {
      // 3D Wooden & Cast-Iron Bench / Seating
      drawGroundShadow(ctx, 4, 34, 56, 16, 0.24);

      // Dark iron legs
      ctx.fillStyle = '#1E293B';
      ctx.fillRect(-44, 16, 9, 20);
      ctx.fillRect(35, 16, 9, 20);

      // Extruded Warm-Oak Backrest
      drawExtrudedBox(ctx, -48, -32, 96, 18, 6, 5, {
        topA: '#F59E0B',
        topB: '#D97706',
        front: '#92400E',
        stroke: '#78350F',
      });

      // Extruded Seat Cushion / Wood Slats
      drawExtrudedBox(ctx, -50, -6, 100, 26, 9, 6, {
        topA: '#FBBF24',
        topB: '#D97706',
        front: '#92400E',
        stroke: '#78350F',
      });

      // Seat plank grooves
      ctx.strokeStyle = 'rgba(120, 53, 15, 0.45)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-46, 6);
      ctx.lineTo(46, 6);
      ctx.stroke();

      // 3D Dark Armrests
      ctx.fillStyle = '#334155';
      drawRoundRectPath(ctx, -54, -14, 8, 34, 3);
      ctx.fill();
      drawRoundRectPath(ctx, 46, -14, 8, 34, 3);
      ctx.fill();
      break;
    }

    case 'counter': {
      // 3D Reception Desk / Guardhouse Kiosk
      drawGroundShadow(ctx, 6, 40, 74, 22, 0.25);

      // Navy-cobalt extruded counter base
      drawExtrudedBox(ctx, -62, -26, 124, 52, 16, 10, {
        topA: '#1E40AF',
        topB: '#0F4C81',
        front: '#0A2E52',
        stroke: '#082340',
      });

      // Crisp White Quartz Overhang Countertop
      drawExtrudedBox(ctx, -68, -34, 136, 26, 6, 8, {
        topA: '#FFFFFF',
        topB: '#E2E8F0',
        front: '#CBD5E1',
        stroke: '#64748B',
      });

      // Mini desk monitor / info badge on top
      ctx.fillStyle = '#0F172A';
      drawRoundRectPath(ctx, -18, -28, 36, 12, 3);
      ctx.fill();
      ctx.fillStyle = '#38BDF8';
      ctx.fillRect(-14, -25, 28, 6);

      // Crisp front fascia label
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '800 14px "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(lang === 'en' ? 'INFO DESK' : 'KAUNTER', 0, 26);
      break;
    }

    case 'pillar': {
      // Tall 3D Architectural Column with Plinth & Cylindrical Shading
      drawGroundShadow(ctx, 8, 30, 36, 16, 0.26);

      // Square stone plinth base
      drawExtrudedBox(ctx, -28, 8, 56, 24, 8, 5, {
        topA: '#E2E8F0',
        topB: '#CBD5E1',
        front: '#64748B',
        stroke: '#475569',
      });

      // 3D Shaded Cylindrical Shaft
      const cylGrad = ctx.createLinearGradient(-20, 0, 20, 0);
      cylGrad.addColorStop(0, '#CBD5E1');
      cylGrad.addColorStop(0.32, '#FFFFFF');
      cylGrad.addColorStop(0.7, '#94A3B8');
      cylGrad.addColorStop(1, '#64748B');
      ctx.fillStyle = cylGrad;
      ctx.fillRect(-19, -46, 38, 62);
      ctx.strokeStyle = '#475569';
      ctx.lineWidth = 2;
      ctx.strokeRect(-19, -46, 38, 62);

      // Column Capital Top Cap
      drawExtrudedBox(ctx, -26, -58, 52, 16, 6, 4, {
        topA: '#FFFFFF',
        topB: '#E2E8F0',
        front: '#94A3B8',
        stroke: '#475569',
      });
      break;
    }

    case 'tree': {
      // Lush Apple-Maps-Style 3D Layered Foliage Tree
      drawGroundShadow(ctx, 8, 36, 42, 18, 0.24);

      // 3D Wood Trunk
      const trunkGrad = ctx.createLinearGradient(-8, 0, 8, 0);
      trunkGrad.addColorStop(0, '#92400E');
      trunkGrad.addColorStop(0.4, '#B45309');
      trunkGrad.addColorStop(1, '#451A03');
      ctx.fillStyle = trunkGrad;
      drawRoundRectPath(ctx, -8, 2, 16, 34, 4);
      ctx.fill();

      // Layered 3D Leaf Canopy Spheres (deep emerald bottom -> bright sunlit top)
      const spheres = [
        { x: -16, y: -4, r: 24, c0: '#34D399', c1: '#059669' },
        { x: 18, y: -2, r: 23, c0: '#10B981', c1: '#047857' },
        { x: 0, y: -22, r: 28, c0: '#6EE7B7', c1: '#059669' },
      ];
      for (const s of spheres) {
        const g = ctx.createRadialGradient(s.x - s.r * 0.3, s.y - s.r * 0.35, 3, s.x, s.y, s.r);
        g.addColorStop(0, s.c0);
        g.addColorStop(1, s.c1);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = 'rgba(6, 78, 59, 0.35)';
        ctx.lineWidth = 1.6;
        ctx.stroke();
      }
      break;
    }

    case 'signboard': {
      // 3D Wayfinding Totem / Signboard
      drawGroundShadow(ctx, 5, 48, 42, 12, 0.24);

      // Metallic twin support posts
      ctx.fillStyle = '#475569';
      ctx.fillRect(-26, 8, 8, 38);
      ctx.fillRect(18, 8, 8, 38);
      ctx.fillStyle = '#CBD5E1';
      ctx.fillRect(-26, 8, 3, 38);
      ctx.fillRect(18, 8, 3, 38);

      // 3D Extruded Glossy Cobalt Sign Panel
      drawExtrudedBox(ctx, -56, -40, 112, 50, 9, 10, {
        topA: '#1D4ED8',
        topB: '#0F4C81',
        front: '#0A2E52',
        stroke: '#082340',
      });

      // Crisp white wayfinding arrow + text bars inside sign
      ctx.fillStyle = '#FFFFFF';
      drawRoundRectPath(ctx, -40, -25, 52, 7, 3.5);
      ctx.fill();
      ctx.fillStyle = '#93C5FD';
      drawRoundRectPath(ctx, -40, -10, 36, 6, 3);
      ctx.fill();

      // Right mini arrow glyph
      ctx.fillStyle = '#38BDF8';
      ctx.beginPath();
      ctx.moveTo(42, -16);
      ctx.lineTo(24, -27);
      ctx.lineTo(24, -5);
      ctx.closePath();
      ctx.fill();
      break;
    }

    // ========================================================================
    // 3D FLOATING NAVIGATION ARROWS & "YOU ARE HERE" GPS PUCK
    // ========================================================================
    case 'arrow-up':
    case 'arrow-down':
    case 'arrow-left':
    case 'arrow-right': {
      const dirAngle =
        item.kind === 'arrow-up'
          ? 0
          : item.kind === 'arrow-right'
          ? Math.PI / 2
          : item.kind === 'arrow-down'
          ? Math.PI
          : -Math.PI / 2;

      ctx.save();
      if (options?.navTilt) {
        ctx.scale(1, 0.76);
      }

      const traceArrow = () => {
        ctx.beginPath();
        ctx.moveTo(0, -54);
        ctx.lineTo(38, -8);
        ctx.lineTo(16, -8);
        ctx.lineTo(16, 48);
        ctx.lineTo(-16, 48);
        ctx.lineTo(-16, -8);
        ctx.lineTo(-38, -8);
        ctx.closePath();
      };

      // Floating shadow on road below
      ctx.save();
      ctx.translate(0, 16);
      ctx.rotate(dirAngle);
      ctx.fillStyle = 'rgba(15, 23, 42, 0.28)';
      traceArrow();
      ctx.fill();
      ctx.restore();

      // 3D Extruded Deep-Blue Underside Thickness
      ctx.save();
      ctx.translate(0, 9);
      ctx.rotate(dirAngle);
      ctx.fillStyle = '#0369A1';
      traceArrow();
      ctx.fill();
      ctx.restore();

      // Top Glowing Electric Nav-Blue Face
      ctx.save();
      ctx.rotate(dirAngle);
      const arrowGrad = ctx.createLinearGradient(0, -54, 0, 48);
      arrowGrad.addColorStop(0, '#38BDF8');
      arrowGrad.addColorStop(0.55, '#0284C7');
      arrowGrad.addColorStop(1, '#0F4C81');
      ctx.fillStyle = arrowGrad;
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 4;
      traceArrow();
      ctx.fill();
      ctx.stroke();

      // Glossy inner highlight chevron
      ctx.strokeStyle = 'rgba(224, 242, 254, 0.7)';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(-16, -15);
      ctx.lineTo(0, -35);
      ctx.lineTo(16, -15);
      ctx.stroke();
      ctx.restore();

      ctx.restore();
      break;
    }

    case 'arrow-turn-left':
    case 'arrow-turn-right': {
      const flip = item.kind === 'arrow-turn-right' ? -1 : 1;
      ctx.save();
      if (options?.navTilt) {
        ctx.scale(1, 0.78);
      }

      const drawTurnShape = (offsetY: number, fillColor: string, strokeWhite: boolean) => {
        ctx.save();
        ctx.translate(0, offsetY);
        ctx.scale(flip, 1);

        if (strokeWhite) {
          ctx.strokeStyle = '#FFFFFF';
          ctx.lineWidth = 26;
          ctx.beginPath();
          ctx.moveTo(22, 48);
          ctx.lineTo(22, -6);
          ctx.quadraticCurveTo(22, -26, 2, -26);
          ctx.lineTo(-18, -26);
          ctx.stroke();
        }

        ctx.strokeStyle = fillColor;
        ctx.lineWidth = 18;
        ctx.beginPath();
        ctx.moveTo(22, 48);
        ctx.lineTo(22, -6);
        ctx.quadraticCurveTo(22, -26, 2, -26);
        ctx.lineTo(-18, -26);
        ctx.stroke();

        ctx.fillStyle = fillColor;
        ctx.beginPath();
        ctx.moveTo(-56, -26);
        ctx.lineTo(-12, -55);
        ctx.lineTo(-12, 3);
        ctx.closePath();
        ctx.fill();
        if (strokeWhite) {
          ctx.strokeStyle = '#FFFFFF';
          ctx.lineWidth = 3.5;
          ctx.stroke();
        }
        ctx.restore();
      };

      // Floating shadow + 3D extruded underside + bright nav top
      drawTurnShape(16, 'rgba(15, 23, 42, 0.28)', false);
      drawTurnShape(8, '#0369A1', false);
      drawTurnShape(0, '#0EA5E9', true);

      ctx.restore();
      break;
    }

    case 'marker-here': {
      // Iconic 3D GPS Navigation Puck + Floating Glossy QR Scan Point Pin
      const isQrOrigin = Boolean(options?.showQrOriginBadge);

      // Glowing radar ring on ground
      const halo = ctx.createRadialGradient(0, 12, 6, 0, 12, isQrOrigin ? 56 : 48);
      halo.addColorStop(0, isQrOrigin ? 'rgba(2, 132, 199, 0.48)' : 'rgba(16, 185, 129, 0.42)');
      halo.addColorStop(0.6, isQrOrigin ? 'rgba(2, 132, 199, 0.16)' : 'rgba(16, 185, 129, 0.14)');
      halo.addColorStop(1, 'rgba(16, 185, 129, 0)');
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.ellipse(0, 12, isQrOrigin ? 56 : 48, isQrOrigin ? 34 : 30, 0, 0, Math.PI * 2);
      ctx.fill();

      // Forward facing directional cone when indicating QR facing direction
      if (isQrOrigin) {
        const coneGrad = ctx.createLinearGradient(0, 10, 0, -82);
        coneGrad.addColorStop(0, 'rgba(14, 165, 233, 0.48)');
        coneGrad.addColorStop(1, 'rgba(14, 165, 233, 0)');
        ctx.fillStyle = coneGrad;
        ctx.beginPath();
        ctx.moveTo(0, 10);
        ctx.lineTo(-42, -78);
        ctx.lineTo(42, -78);
        ctx.closePath();
        ctx.fill();
      }

      // 3D Puck shadow & base
      ctx.fillStyle = isQrOrigin ? '#0C4A6E' : '#065F46';
      ctx.beginPath();
      ctx.ellipse(0, 15, 24, 15, 0, 0, Math.PI * 2);
      ctx.fill();

      // 3D Puck bright top with white GPS ring
      ctx.fillStyle = isQrOrigin ? '#0284C7' : '#10B981';
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.ellipse(0, 10, 22, 13, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Floating 3D glossy pin hovering above puck
      const pinGrad = ctx.createLinearGradient(-16, -46, 16, 2);
      pinGrad.addColorStop(0, isQrOrigin ? '#38BDF8' : '#34D399');
      pinGrad.addColorStop(1, isQrOrigin ? '#0F4C81' : '#047857');
      ctx.fillStyle = pinGrad;
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(0, -44);
      ctx.bezierCurveTo(23, -44, 25, -14, 0, 4);
      ctx.bezierCurveTo(-25, -14, -23, -44, 0, -44);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      if (isQrOrigin) {
        // Crisp mini QR square glyph inside pin head
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(-9, -33, 7, 7);
        ctx.fillRect(2, -33, 7, 7);
        ctx.fillRect(-9, -22, 7, 7);
        ctx.fillRect(2, -22, 4, 4);
        ctx.fillRect(6, -18, 3, 3);

        // Floating QR Scan Point badge above pin
        const badgeText = lang === 'ms' ? 'LOKASI QR · ANDA DI SINI' : 'QR SCAN POINT · YOU ARE HERE';
        ctx.font = '800 15px "Plus Jakarta Sans", sans-serif';
        const bw = ctx.measureText(badgeText).width + 22;
        ctx.fillStyle = '#0F172A';
        drawRoundRectPath(ctx, -bw / 2, -78, bw, 28, 9);
        ctx.fill();
        ctx.strokeStyle = '#38BDF8';
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.fillStyle = '#FFFFFF';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(badgeText, 0, -64);
      } else {
        // White specular dot inside pin
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(0, -24, 7.5, 0, Math.PI * 2);
        ctx.fill();
      }
      break;
    }

    case 'label': {
      // 3D Floating Map POI Callout Plate (Apple Maps / Google Maps style)
      const text = (item.label || (lang === 'en' ? 'Landmark' : 'Mercu Tanda')).trim();
      ctx.font = '800 24px "Plus Jakarta Sans", sans-serif';
      const metrics = ctx.measureText(text);
      const padX = 24;
      const boxW = Math.max(112, metrics.width + padX * 2 + 14);
      const boxH = 48;

      // Ground drop shadow
      drawGroundShadow(ctx, 0, 34, boxW * 0.44, 10, 0.22);

      // Little callout pointer triangle
      ctx.fillStyle = '#CBD5E1';
      ctx.beginPath();
      ctx.moveTo(-10, boxH / 2 + 2);
      ctx.lineTo(10, boxH / 2 + 2);
      ctx.lineTo(0, boxH / 2 + 16);
      ctx.closePath();
      ctx.fill();

      // Extruded white glossy card
      drawExtrudedBox(ctx, -boxW / 2, -boxH / 2, boxW, boxH, 6, 14, {
        topA: '#FFFFFF',
        topB: '#F8FAFC',
        front: '#CBD5E1',
        stroke: '#0F4C81',
      });

      // Cobalt POI dot + crisp bold label text
      ctx.fillStyle = '#0284C7';
      ctx.beginPath();
      ctx.arc(-boxW / 2 + 20, 0, 5.5, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#0F172A';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(text, 7, 1);
      break;
    }
  }

  // Optional floating 3D pill sub-label below non-label items
  if (item.kind !== 'label' && item.label && item.label.trim()) {
    const caption = item.label.trim();
    ctx.font = '700 18px "Plus Jakarta Sans", sans-serif';
    const w = ctx.measureText(caption).width + 24;
    ctx.fillStyle = 'rgba(15, 23, 42, 0.16)';
    drawRoundRectPath(ctx, -w / 2 + 2, 60, w, 32, 9);
    ctx.fill();

    ctx.fillStyle = 'rgba(255, 255, 255, 0.96)';
    ctx.strokeStyle = '#94A3B8';
    ctx.lineWidth = 1.8;
    drawRoundRectPath(ctx, -w / 2, 56, w, 32, 9);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#0F172A';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(caption, 0, 72);
  }
}

function drawNavMapBackdrop(ctx: CanvasRenderingContext2D, tilt3D: boolean, showGrid: boolean) {
  if (tilt3D) {
    // Sky-to-map horizon atmospheric gradient (Apple Maps / Google Maps 3D navigation feel)
    const sky = ctx.createLinearGradient(0, 0, 0, HORIZON_Y + 46);
    sky.addColorStop(0, '#CBE2F6');
    sky.addColorStop(0.58, '#E4F0FA');
    sky.addColorStop(1, '#E8EFF5');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, SCENE_WIDTH, HORIZON_Y + 46);

    // Light map ground terrain
    const ground = ctx.createLinearGradient(0, HORIZON_Y, 0, SCENE_HEIGHT);
    ground.addColorStop(0, '#E8EFF5');
    ground.addColorStop(0.3, '#EDF2F7');
    ground.addColorStop(1, '#E2E9F0');
    ctx.fillStyle = ground;
    ctx.fillRect(0, HORIZON_Y, SCENE_WIDTH, SCENE_HEIGHT - HORIZON_Y);

    // Subtle soft park/building terrain footprints in background for spatial richness
    ctx.fillStyle = 'rgba(16, 185, 129, 0.08)';
    ctx.beginPath();
    ctx.moveTo(0, HORIZON_Y + 28);
    ctx.lineTo(240, HORIZON_Y + 28);
    ctx.lineTo(150, SCENE_HEIGHT);
    ctx.lineTo(0, SCENE_HEIGHT);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = 'rgba(148, 163, 184, 0.12)';
    ctx.beginPath();
    ctx.moveTo(780, HORIZON_Y + 34);
    ctx.lineTo(SCENE_WIDTH, HORIZON_Y + 34);
    ctx.lineTo(SCENE_WIDTH, SCENE_HEIGHT);
    ctx.lineTo(860, SCENE_HEIGHT);
    ctx.closePath();
    ctx.fill();

    // Subtle 3D perspective navigation grid lines
    if (showGrid) {
      ctx.strokeStyle = 'rgba(15, 76, 129, 0.075)';
      ctx.lineWidth = 1.2;
      for (let gx = 100; gx < SCENE_WIDTH; gx += 100) {
        const p0 = projectNav3D(gx, 0);
        const p1 = projectNav3D(gx, SCENE_HEIGHT);
        ctx.beginPath();
        ctx.moveTo(p0.sx, p0.sy);
        ctx.lineTo(p1.sx, p1.sy);
        ctx.stroke();
      }
      for (let gy = 75; gy < SCENE_HEIGHT; gy += 75) {
        const pL = projectNav3D(0, gy);
        const pR = projectNav3D(SCENE_WIDTH, gy);
        ctx.beginPath();
        ctx.moveTo(pL.sx, pL.sy);
        ctx.lineTo(pR.sx, pR.sy);
        ctx.stroke();
      }
    }
  } else {
    // Crisp bright architectural 3D map canvas for Builder top-down editing
    const bg = ctx.createLinearGradient(0, 0, 0, SCENE_HEIGHT);
    bg.addColorStop(0, '#F1F5F9');
    bg.addColorStop(1, '#E8EFF5');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, SCENE_WIDTH, SCENE_HEIGHT);

    if (showGrid) {
      ctx.strokeStyle = 'rgba(15, 76, 129, 0.08)';
      ctx.lineWidth = 1;
      const step = 50;
      for (let x = step; x < SCENE_WIDTH; x += step) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, SCENE_HEIGHT);
        ctx.stroke();
      }
      for (let y = step; y < SCENE_HEIGHT; y += step) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(SCENE_WIDTH, y);
        ctx.stroke();
      }
    }
  }
}

function isFlatRoadKind(kind: SceneItemKind): boolean {
  return (
    kind === 'road-straight' ||
    kind === 'road-turn-left' ||
    kind === 'road-turn-right' ||
    kind === 'junction-3' ||
    kind === 'junction-4'
  );
}

/**
 * Renders a complete node SceneItem[] JSON array onto an HTML5 <canvas>
 * in crisp 3D Navigation-App style (with optional 3D perspective tilted road plane).
 */
export function renderSceneToCanvas(
  canvas: HTMLCanvasElement,
  items: SceneItem[],
  options?: {
    selectedItemId?: string | null;
    showGrid?: boolean;
    lang?: Language;
    nodeTitle?: string;
    tilt3D?: boolean;
    showQrOriginBadge?: boolean;
  }
) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const lang = options?.lang ?? 'en';
  const tilt3D = options?.tilt3D ?? false;
  const showGrid = options?.showGrid !== false;
  const showQrOriginBadge = options?.showQrOriginBadge ?? false;

  // Ensure a "You Are Here / QR Scan Point" marker always appears when highlighting QR origin
  const effectiveItems =
    showQrOriginBadge && !items.some((i) => i.kind === 'marker-here')
      ? [
          ...items,
          {
            id: '__qr-origin-auto__',
            kind: 'marker-here' as const,
            x: 500,
            y: 610,
            rotation: 0,
            scale: 1.15,
          },
        ]
      : items;

  const dpr = typeof window !== 'undefined' ? Math.min(window.devicePixelRatio || 1, 2) : 1;
  const displayWidth = canvas.clientWidth || 640;
  const displayHeight = Math.round((displayWidth * SCENE_HEIGHT) / SCENE_WIDTH);

  const targetW = Math.max(1, Math.round(displayWidth * dpr));
  const targetH = Math.max(1, Math.round(displayHeight * dpr));

  if (canvas.width !== targetW || canvas.height !== targetH) {
    canvas.width = targetW;
    canvas.height = targetH;
  }

  ctx.save();
  ctx.scale(targetW / SCENE_WIDTH, targetH / SCENE_HEIGHT);

  drawNavMapBackdrop(ctx, tilt3D, showGrid);

  const flatRoads = effectiveItems.filter((i) => isFlatRoadKind(i.kind));
  const uprightItems = effectiveItems.filter((i) => !isFlatRoadKind(i.kind));

  // Layer priority for upright items: stairs/objects first (back-to-front by Y), then arrows, then floating POI labels
  const uprightPriority = (kind: SceneItemKind): number => {
    const cat = getPaletteItem(kind).category;
    if (cat === 'roads' || cat === 'objects') return 0;
    if (cat === 'arrows') return 1;
    return 2;
  };

  const sortedUpright = [...uprightItems].sort((a, b) => {
    const pa = uprightPriority(a.kind);
    const pb = uprightPriority(b.kind);
    if (pa !== pb) return pa - pb;
    return a.y - b.y;
  });

  if (tilt3D) {
    // 1) Render flat 3D asphalt roads & junctions onto offscreen plane, then perspective-warp in horizontal strips
    const roadOff = getRoadOffscreenCanvas();
    if (roadOff && flatRoads.length > 0) {
      const rctx = roadOff.getContext('2d');
      if (rctx) {
        rctx.clearRect(0, 0, SCENE_WIDTH, SCENE_HEIGHT);
        for (const road of flatRoads) {
          rctx.save();
          rctx.translate(road.x, road.y);
          rctx.rotate((road.rotation * Math.PI) / 180);
          rctx.scale(road.scale, road.scale);
          drawSceneItemShape(rctx, road, lang);
          rctx.restore();
        }

        const strips = 150;
        const srcStep = SCENE_HEIGHT / strips;
        for (let i = 0; i < strips; i++) {
          const y0 = i * srcStep;
          const y1 = (i + 1) * srcStep;
          const p0 = projectNav3D(0, y0);
          const p1 = projectNav3D(0, y1);
          const dstW = SCENE_WIDTH * p0.depthScale;
          const dstX = (SCENE_WIDTH - dstW) / 2;
          const dstH = Math.max(1, p1.sy - p0.sy + 0.9);
          ctx.drawImage(roadOff, 0, y0, SCENE_WIDTH, srcStep, dstX, p0.sy, dstW, dstH);
        }
      }
    }

    // Highlight selected road if in 3D tilt mode
    if (options?.selectedItemId) {
      const selRoad = flatRoads.find((r) => r.id === options.selectedItemId);
      if (selRoad) {
        const p = projectNav3D(selRoad.x, selRoad.y);
        const r = (getPaletteItem(selRoad.kind).hitRadius + 10) * selRoad.scale * p.depthScale;
        ctx.save();
        ctx.strokeStyle = '#0284C7';
        ctx.lineWidth = 3.5;
        ctx.setLineDash([10, 8]);
        drawRoundRectPath(ctx, p.sx - r, p.sy - r * 0.72, r * 2, r * 1.44, 16);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.restore();
      }
    }

    // 2) Draw 3D upright landmarks, stairs, floating arrows & POI labels depth-sorted back-to-front
    for (const item of sortedUpright) {
      const p = projectNav3D(item.x, item.y);
      const effScale = item.scale * p.depthScale;

      ctx.save();
      ctx.translate(p.sx, p.sy);
      ctx.rotate((item.rotation * Math.PI) / 180);
      ctx.scale(effScale, effScale);
      drawSceneItemShape(ctx, item, lang, { navTilt: true, showQrOriginBadge });

      if (options?.selectedItemId && item.id === options.selectedItemId) {
        const r = getPaletteItem(item.kind).hitRadius + 10;
        ctx.strokeStyle = '#0284C7';
        ctx.lineWidth = 3 / effScale;
        ctx.setLineDash([10 / effScale, 8 / effScale]);
        drawRoundRectPath(ctx, -r, -r, r * 2, r * 2, 14 / effScale);
        ctx.stroke();
        ctx.setLineDash([]);
      }
      ctx.restore();
    }

    // Soft atmospheric horizon mist blend at very top edge
    const mist = ctx.createLinearGradient(0, HORIZON_Y - 12, 0, HORIZON_Y + 42);
    mist.addColorStop(0, 'rgba(228, 240, 250, 0.85)');
    mist.addColorStop(1, 'rgba(228, 240, 250, 0)');
    ctx.fillStyle = mist;
    ctx.fillRect(0, HORIZON_Y - 12, SCENE_WIDTH, 54);
  } else {
    // 2D / Isometric Plan View (all icons & roads still fully 3D extruded!)
    const drawAll = [...flatRoads, ...sortedUpright];
    for (const item of drawAll) {
      ctx.save();
      ctx.translate(item.x, item.y);
      ctx.rotate((item.rotation * Math.PI) / 180);
      ctx.scale(item.scale, item.scale);
      drawSceneItemShape(ctx, item, lang, { showQrOriginBadge });

      if (options?.selectedItemId && item.id === options.selectedItemId) {
        const r = getPaletteItem(item.kind).hitRadius + 10;
        ctx.strokeStyle = '#0284C7';
        ctx.lineWidth = 3 / item.scale;
        ctx.setLineDash([10 / item.scale, 8 / item.scale]);
        drawRoundRectPath(ctx, -r, -r, r * 2, r * 2, 14 / item.scale);
        ctx.stroke();
        ctx.setLineDash([]);
      }
      ctx.restore();
    }
  }

  // Empty canvas hint
  if (items.length === 0) {
    ctx.fillStyle = '#64748B';
    ctx.font = '600 25px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const emptyText =
      lang === 'ms'
        ? 'Pilih item 3D jalan, simpang, pintu, lif atau panah di bawah'
        : 'Pick 3D roads, junctions, doors, lifts, or arrows below';
    ctx.fillText(emptyText, SCENE_WIDTH / 2, SCENE_HEIGHT / 2);
  }

  ctx.restore();
}

/**
 * Hit-tests a normalized (0..1000, 0..750) pointer coordinate against items from top to bottom.
 */
export function hitTestSceneItem(
  items: SceneItem[],
  px: number,
  py: number
): SceneItem | null {
  // Prioritize non-road objects/arrows/labels over flat roads when overlapping
  const prioritized = [...items].sort((a, b) => {
    const ra = isFlatRoadKind(a.kind) ? 0 : 1;
    const rb = isFlatRoadKind(b.kind) ? 0 : 1;
    return ra - rb;
  });

  for (let i = prioritized.length - 1; i >= 0; i--) {
    const item = prioritized[i];
    const r = getPaletteItem(item.kind).hitRadius * item.scale;
    const dx = px - item.x;
    const dy = py - item.y;
    if (Math.hypot(dx, dy) <= Math.max(38, r)) {
      return item;
    }
  }
  return null;
}
