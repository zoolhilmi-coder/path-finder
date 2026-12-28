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
    nameMs: 'Pintu Depan',
    nameEn: 'Front Door',
    defaultScale: 1.0,
    hitRadius: 56,
  },
  {
    kind: 'door-left',
    category: 'objects',
    nameMs: 'Pintu Kiri',
    nameEn: 'Left Door',
    defaultScale: 1.0,
    hitRadius: 56,
  },
  {
    kind: 'door-right',
    category: 'objects',
    nameMs: 'Pintu Kanan',
    nameEn: 'Right Door',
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
    nameMs: 'Lif Depan',
    nameEn: 'Front Lift',
    defaultScale: 1.0,
    hitRadius: 68,
  },
  {
    kind: 'lift-left',
    category: 'objects',
    nameMs: 'Lif Kiri',
    nameEn: 'Left Lift',
    defaultScale: 1.0,
    hitRadius: 68,
  },
  {
    kind: 'lift-right',
    category: 'objects',
    nameMs: 'Lif Kanan',
    nameEn: 'Right Lift',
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
  {
    kind: 'signboard-left',
    category: 'objects',
    nameMs: 'Papan Tanda Kiri',
    nameEn: 'Left Signboard',
    defaultScale: 1.0,
    hitRadius: 64,
  },
  {
    kind: 'signboard-right',
    category: 'objects',
    nameMs: 'Papan Tanda Kanan',
    nameEn: 'Right Signboard',
    defaultScale: 1.0,
    hitRadius: 64,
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

    case 'door-left':
    case 'door-right': {
      // 3D Angled Side-Wall Door (Left Wall faces right into corridor; Right Wall faces left into corridor)
      const isLeftWall = item.kind === 'door-left';
      const dir = isLeftWall ? 1 : -1;

      drawGroundShadow(ctx, dir * 10, 42, 48, 16, 0.25);

      ctx.save();
      ctx.scale(dir, 1);

      // 3D Side Wall Backing Slab (extruded thickness)
      ctx.fillStyle = '#334155';
      ctx.beginPath();
      ctx.moveTo(-42, -56);
      ctx.lineTo(-28, -62);
      ctx.lineTo(26, -34);
      ctx.lineTo(26, 48);
      ctx.lineTo(12, 54);
      ctx.lineTo(-42, 26);
      ctx.closePath();
      ctx.fill();

      // Main Angled Wall Face
      const wallGrad = ctx.createLinearGradient(-42, -56, 12, 54);
      wallGrad.addColorStop(0, '#64748B');
      wallGrad.addColorStop(1, '#1E293B');
      ctx.fillStyle = wallGrad;
      ctx.beginPath();
      ctx.moveTo(-42, -56);
      ctx.lineTo(12, -28);
      ctx.lineTo(12, 54);
      ctx.lineTo(-42, 26);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#0F172A';
      ctx.lineWidth = 2.2;
      ctx.stroke();

      // Bright Cyan Interior Doorway Opening
      const openGrad = ctx.createLinearGradient(-32, -40, 2, 42);
      openGrad.addColorStop(0, '#BAE6FD');
      openGrad.addColorStop(1, '#38BDF8');
      ctx.fillStyle = openGrad;
      ctx.beginPath();
      ctx.moveTo(-32, -40);
      ctx.lineTo(2, -22);
      ctx.lineTo(2, 46);
      ctx.lineTo(-32, 28);
      ctx.closePath();
      ctx.fill();

      // Warm Wood Door Leaf Swinging Out Into Corridor
      const leafGrad = ctx.createLinearGradient(-32, -40, 24, 34);
      leafGrad.addColorStop(0, '#F59E0B');
      leafGrad.addColorStop(0.55, '#D97706');
      leafGrad.addColorStop(1, '#92400E');
      ctx.fillStyle = leafGrad;
      ctx.beginPath();
      ctx.moveTo(-32, -40);
      ctx.lineTo(22, -28);
      ctx.lineTo(22, 42);
      ctx.lineTo(-32, 28);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#451A03';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Shiny Brass Door Knob
      ctx.fillStyle = '#FEF08A';
      ctx.beginPath();
      ctx.arc(10, 6, 4.2, 0, Math.PI * 2);
      ctx.fill();

      // Directional doorway entry arrow on threshold
      ctx.fillStyle = '#0284C7';
      ctx.beginPath();
      ctx.moveTo(42, 20);
      ctx.lineTo(28, 12);
      ctx.lineTo(28, 28);
      ctx.closePath();
      ctx.fill();

      ctx.restore();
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

    case 'lift-left':
    case 'lift-right': {
      // 3D Angled Side-Wall Brushed-Steel Elevator Bay (Left or Right Corridor Wall)
      const isLeftWall = item.kind === 'lift-left';
      const dir = isLeftWall ? 1 : -1;

      drawGroundShadow(ctx, dir * 10, 52, 58, 18, 0.26);

      ctx.save();
      ctx.scale(dir, 1);

      // 3D Extruded Steel Shaft Housing Side + Roof
      ctx.fillStyle = '#64748B';
      ctx.beginPath();
      ctx.moveTo(-48, -62);
      ctx.lineTo(-28, -72);
      ctx.lineTo(42, -36);
      ctx.lineTo(42, 52);
      ctx.lineTo(22, 62);
      ctx.lineTo(-48, 26);
      ctx.closePath();
      ctx.fill();

      // Main Skewed Front Brushed-Steel Frame
      const housingGrad = ctx.createLinearGradient(-48, -62, 22, 62);
      housingGrad.addColorStop(0, '#F1F5F9');
      housingGrad.addColorStop(0.5, '#CBD5E1');
      housingGrad.addColorStop(1, '#94A3B8');
      ctx.fillStyle = housingGrad;
      ctx.beginPath();
      ctx.moveTo(-48, -62);
      ctx.lineTo(22, -26);
      ctx.lineTo(22, 62);
      ctx.lineTo(-48, 26);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 2.4;
      ctx.stroke();

      // Skewed Cobalt Elevator Header Bar
      ctx.fillStyle = '#0F4C81';
      ctx.beginPath();
      ctx.moveTo(-42, -52);
      ctx.lineTo(16, -22);
      ctx.lineTo(16, -4);
      ctx.lineTo(-42, -34);
      ctx.closePath();
      ctx.fill();

      // Twin Brushed-Metal Sliding Doors
      const doorGrad = ctx.createLinearGradient(-38, -26, 12, 52);
      doorGrad.addColorStop(0, '#FFFFFF');
      doorGrad.addColorStop(0.5, '#94A3B8');
      doorGrad.addColorStop(1, '#E2E8F0');
      ctx.fillStyle = doorGrad;
      ctx.beginPath();
      ctx.moveTo(-38, -26);
      ctx.lineTo(12, 0);
      ctx.lineTo(12, 54);
      ctx.lineTo(-38, 28);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#475569';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Sliding Center Seam
      ctx.strokeStyle = '#1E293B';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(-13, -13);
      ctx.lineTo(-13, 41);
      ctx.stroke();

      // Glowing Call Button Panel
      ctx.fillStyle = '#0F172A';
      ctx.beginPath();
      ctx.moveTo(15, 10);
      ctx.lineTo(20, 12.5);
      ctx.lineTo(20, 29);
      ctx.lineTo(15, 26.5);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#34D399';
      ctx.beginPath();
      ctx.arc(17.5, 18, 2.2, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();

      // Un-mirrored crisp LIFT badge floating cleanly over the header
      ctx.fillStyle = '#34D399';
      ctx.font = '800 13px "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(
        lang === 'en'
          ? isLeftWall
            ? 'LIFT ◀'
            : '▶ LIFT'
          : isLeftWall
          ? 'LIF ◀'
          : '▶ LIF',
        dir * -12,
        -28
      );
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

    case 'signboard-left':
    case 'signboard-right': {
      // 3D Directional Arrow Wayfinding Signpost (Pointing Left or Right)
      const isLeft = item.kind === 'signboard-left';
      const dir = isLeft ? -1 : 1;

      drawGroundShadow(ctx, 4, 52, 42, 13, 0.25);

      // Sturdy Metallic Cylindrical Center Post
      const postGrad = ctx.createLinearGradient(-7, 0, 7, 0);
      postGrad.addColorStop(0, '#94A3B8');
      postGrad.addColorStop(0.4, '#F1F5F9');
      postGrad.addColorStop(1, '#334155');
      ctx.fillStyle = postGrad;
      drawRoundRectPath(ctx, -6, -50, 12, 100, 4);
      ctx.fill();

      ctx.save();
      ctx.scale(dir, 1);

      // 3D Extruded Depth Shadow of Arrow Sign Blade
      ctx.fillStyle = '#082F49';
      ctx.beginPath();
      ctx.moveTo(-48, -36);
      ctx.lineTo(36, -36);
      ctx.lineTo(66, -10);
      ctx.lineTo(36, 16);
      ctx.lineTo(-48, 16);
      ctx.closePath();
      ctx.fill();

      // Main Glossy Cobalt-Sky Arrow Sign Blade
      const bladeGrad = ctx.createLinearGradient(-48, -42, 64, 10);
      bladeGrad.addColorStop(0, '#0284C7');
      bladeGrad.addColorStop(0.55, '#2563EB');
      bladeGrad.addColorStop(1, '#1D4ED8');
      ctx.fillStyle = bladeGrad;
      ctx.beginPath();
      ctx.moveTo(-48, -42);
      ctx.lineTo(36, -42);
      ctx.lineTo(66, -16);
      ctx.lineTo(36, 10);
      ctx.lineTo(-48, 10);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 2.8;
      ctx.stroke();

      // Crisp White Wayfinding Chevron Inside Arrow Blade
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.moveTo(46, -16);
      ctx.lineTo(26, -29);
      ctx.lineTo(26, -21);
      ctx.lineTo(-28, -21);
      ctx.lineTo(-28, -11);
      ctx.lineTo(26, -11);
      ctx.lineTo(26, -3);
      ctx.closePath();
      ctx.fill();

      ctx.restore();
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

export interface CanvasSceneTransform {
  fitScale: number;
  offsetX: number;
  offsetY: number;
  displayWidth: number;
  displayHeight: number;
}

export interface CanvasCameraView {
  zoom?: number;
  panX?: number;
  panY?: number;
}

/**
 * Computes the uniform scale + centered offset mapping logical (0..1000, 0..750)
 * onto any viewport canvas size without stretching or clipping the 3D scene.
 */
export function getCanvasSceneTransform(
  displayWidth: number,
  displayHeight: number,
  fillContainer = true,
  camera?: CanvasCameraView
): CanvasSceneTransform {
  const safeW = Math.max(1, displayWidth);
  const safeH = Math.max(1, displayHeight);
  const zoom = Math.max(0.45, Math.min(3.0, camera?.zoom ?? 1));
  const panX = camera?.panX ?? 0;
  const panY = camera?.panY ?? 0;

  if (!fillContainer) {
    const baseFit = safeW / SCENE_WIDTH;
    const fitScale = baseFit * zoom;
    const targetH = Math.round((safeW * SCENE_HEIGHT) / SCENE_WIDTH);
    return {
      fitScale,
      offsetX: (safeW - SCENE_WIDTH * fitScale) / 2 + panX,
      offsetY: (targetH - SCENE_HEIGHT * fitScale) / 2 + panY,
      displayWidth: safeW,
      displayHeight: targetH,
    };
  }

  // Uniform fit with gentle zoom boost on narrow portrait screens so 3D roads feel big & bold
  const scaleX = safeW / SCENE_WIDTH;
  const scaleY = safeH / SCENE_HEIGHT;
  const baseFit = Math.min(scaleX, scaleY);
  const aspect = safeW / safeH;
  const baseScale = aspect < 0.85 ? baseFit * 1.18 : baseFit * 1.02;
  const fitScale = baseScale * zoom;

  const offsetX = (safeW - SCENE_WIDTH * fitScale) / 2 + panX;
  const offsetY = (safeH - SCENE_HEIGHT * fitScale) / 2 + panY;

  return {
    fitScale,
    offsetX,
    offsetY,
    displayWidth: safeW,
    displayHeight: safeH,
  };
}

/**
 * Maps a DOM PointerEvent's (clientX, clientY) back to logical scene coordinates (0..1000, 0..750).
 */
export function clientToSceneCoords(
  canvas: HTMLCanvasElement,
  clientX: number,
  clientY: number,
  tilt3D: boolean,
  fillContainer = true,
  camera?: CanvasCameraView
): { x: number; y: number } {
  const rect = canvas.getBoundingClientRect();
  const tf = getCanvasSceneTransform(rect.width, rect.height, fillContainer, camera);
  const sx = (clientX - rect.left - tf.offsetX) / tf.fitScale;
  const sy = (clientY - rect.top - tf.offsetY) / tf.fitScale;

  if (tilt3D) {
    return unprojectNav3D(sx, sy);
  }

  return {
    x: Math.max(20, Math.min(SCENE_WIDTH - 20, Math.round(sx))),
    y: Math.max(20, Math.min(SCENE_HEIGHT - 20, Math.round(sy))),
  };
}

function drawNavMapBackdrop(
  ctx: CanvasRenderingContext2D,
  tilt3D: boolean,
  showGrid: boolean,
  bounds: { minX: number; minY: number; maxX: number; maxY: number }
) {
  const fullW = bounds.maxX - bounds.minX;
  const fullH = bounds.maxY - bounds.minY;

  if (tilt3D) {
    // Full-bleed sky-to-map horizon atmospheric gradient extending past all viewport edges
    const skyTop = Math.min(0, bounds.minY);
    const skyBot = HORIZON_Y + 56;
    const sky = ctx.createLinearGradient(0, skyTop, 0, skyBot);
    sky.addColorStop(0, '#BAE0FA');
    sky.addColorStop(0.55, '#DCF0FD');
    sky.addColorStop(1, '#E8EFF5');
    ctx.fillStyle = sky;
    ctx.fillRect(bounds.minX, skyTop, fullW, skyBot - skyTop);

    // Full-bleed sunlit map ground terrain
    const groundBot = Math.max(SCENE_HEIGHT, bounds.maxY);
    const ground = ctx.createLinearGradient(0, HORIZON_Y, 0, groundBot);
    ground.addColorStop(0, '#E8EFF5');
    ground.addColorStop(0.32, '#EDF3F8');
    ground.addColorStop(1, '#DFEAEE');
    ctx.fillStyle = ground;
    ctx.fillRect(bounds.minX, HORIZON_Y, fullW, groundBot - HORIZON_Y);

    // Soft park & campus architectural terrain blocks flanking the main road corridor
    ctx.fillStyle = 'rgba(16, 185, 129, 0.09)';
    ctx.beginPath();
    ctx.moveTo(bounds.minX, HORIZON_Y + 26);
    ctx.lineTo(255, HORIZON_Y + 26);
    ctx.lineTo(145, groundBot);
    ctx.lineTo(bounds.minX, groundBot);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = 'rgba(14, 165, 233, 0.065)';
    ctx.beginPath();
    ctx.moveTo(765, HORIZON_Y + 30);
    ctx.lineTo(bounds.maxX, HORIZON_Y + 30);
    ctx.lineTo(bounds.maxX, groundBot);
    ctx.lineTo(865, groundBot);
    ctx.closePath();
    ctx.fill();

    // Extended 3D perspective navigation grid lines
    if (showGrid) {
      ctx.strokeStyle = 'rgba(2, 132, 199, 0.08)';
      ctx.lineWidth = 1.2;
      for (let gx = -800; gx <= SCENE_WIDTH + 800; gx += 100) {
        const p0 = projectNav3D(gx, 0);
        const p1 = projectNav3D(gx, SCENE_HEIGHT * 1.45);
        ctx.beginPath();
        ctx.moveTo(p0.sx, p0.sy);
        ctx.lineTo(p1.sx, p1.sy);
        ctx.stroke();
      }
      for (let gy = 75; gy <= SCENE_HEIGHT * 1.4; gy += 75) {
        const pL = projectNav3D(-800, gy);
        const pR = projectNav3D(SCENE_WIDTH + 800, gy);
        ctx.beginPath();
        ctx.moveTo(pL.sx, pL.sy);
        ctx.lineTo(pR.sx, pR.sy);
        ctx.stroke();
      }
    }
  } else {
    // Crisp bright full-bleed architectural 2D/isometric map plane
    const bg = ctx.createLinearGradient(0, bounds.minY, 0, bounds.maxY);
    bg.addColorStop(0, '#F0F6FB');
    bg.addColorStop(1, '#E4EEF6');
    ctx.fillStyle = bg;
    ctx.fillRect(bounds.minX, bounds.minY, fullW, fullH);

    if (showGrid) {
      ctx.strokeStyle = 'rgba(2, 132, 199, 0.08)';
      ctx.lineWidth = 1;
      const step = 50;
      const startX = Math.floor(bounds.minX / step) * step;
      const startY = Math.floor(bounds.minY / step) * step;
      for (let x = startX; x <= bounds.maxX; x += step) {
        ctx.beginPath();
        ctx.moveTo(x, bounds.minY);
        ctx.lineTo(x, bounds.maxY);
        ctx.stroke();
      }
      for (let y = startY; y <= bounds.maxY; y += step) {
        ctx.beginPath();
        ctx.moveTo(bounds.minX, y);
        ctx.lineTo(bounds.maxX, y);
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

function drawLiveNavHeadingOverlay(
  ctx: CanvasRenderingContext2D,
  deltaDeg: number,
  lang: Language
) {
  const absDelta = Math.abs(deltaDeg);
  const isUTurn = absDelta >= 135;
  const isOffCourse = absDelta > 28;
  // Positive deltaDeg means target is clockwise (to user's right), so user is facing LEFT (-deltaDeg) relative to forward road!
  const userFacingRad = (-deltaDeg * Math.PI) / 180;

  const cx = SCENE_WIDTH / 2;
  const cy = SCENE_HEIGHT - 135;

  ctx.save();
  ctx.translate(cx, cy);

  // Subtle target straight-ahead corridor guide chevron when off-course
  if (isOffCourse) {
    ctx.save();
    ctx.strokeStyle = 'rgba(16, 185, 129, 0.72)';
    ctx.lineWidth = 4;
    ctx.setLineDash([8, 7]);
    ctx.beginPath();
    ctx.moveTo(0, -48);
    ctx.lineTo(0, -138);
    ctx.stroke();
    ctx.setLineDash([]);

    // Forward target arrow tip (green "Correct Route")
    ctx.fillStyle = '#10B981';
    ctx.beginPath();
    ctx.moveTo(0, -152);
    ctx.lineTo(-14, -130);
    ctx.lineTo(14, -130);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  // Live rotated user directional radar beam (points where phone is currently aimed!)
  ctx.save();
  ctx.rotate(userFacingRad);
  const coneGrad = ctx.createRadialGradient(0, 0, 12, 0, -90, 125);
  if (isUTurn) {
    coneGrad.addColorStop(0, 'rgba(225, 29, 72, 0.62)');
    coneGrad.addColorStop(1, 'rgba(225, 29, 72, 0)');
  } else if (isOffCourse) {
    coneGrad.addColorStop(0, 'rgba(245, 158, 11, 0.62)');
    coneGrad.addColorStop(1, 'rgba(245, 158, 11, 0)');
  } else {
    coneGrad.addColorStop(0, 'rgba(14, 165, 233, 0.56)');
    coneGrad.addColorStop(1, 'rgba(14, 165, 233, 0)');
  }
  ctx.fillStyle = coneGrad;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.arc(0, 0, 125, -Math.PI / 2 - 0.44, -Math.PI / 2 + 0.44);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // Curved Nav-App Correction Arc showing exact turn direction back to center road!
  if (isOffCourse) {
    const turnRight = deltaDeg > 0;
    const arcR = 64;
    const arcColor = isUTurn ? '#E11D48' : '#F59E0B';

    ctx.save();
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 11;
    ctx.lineCap = 'round';
    ctx.beginPath();
    if (turnRight) {
      ctx.arc(0, 0, arcR, -Math.PI * 0.85, -Math.PI * 0.25, false);
    } else {
      ctx.arc(0, 0, arcR, -Math.PI * 0.15, -Math.PI * 0.75, true);
    }
    ctx.stroke();

    ctx.strokeStyle = arcColor;
    ctx.lineWidth = 6.5;
    ctx.beginPath();
    if (turnRight) {
      ctx.arc(0, 0, arcR, -Math.PI * 0.85, -Math.PI * 0.25, false);
    } else {
      ctx.arc(0, 0, arcR, -Math.PI * 0.15, -Math.PI * 0.75, true);
    }
    ctx.stroke();

    // Bold arrowhead at the end of the correction arc
    const tipAngle = turnRight ? -Math.PI * 0.22 : -Math.PI * 0.78;
    const tx = Math.cos(tipAngle) * arcR;
    const ty = Math.sin(tipAngle) * arcR;
    ctx.translate(tx, ty);
    ctx.rotate(tipAngle + (turnRight ? Math.PI / 2 : -Math.PI / 2));
    ctx.fillStyle = arcColor;
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(0, -14);
    ctx.lineTo(13, 10);
    ctx.lineTo(-13, 10);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  // 3D Live Navigation Arrow Puck (Google Maps / Waze style)
  drawGroundShadow(ctx, 0, 12, 34, 14, 0.28);

  // Outer glowing pulse halo
  ctx.fillStyle = isUTurn
    ? 'rgba(225, 29, 72, 0.24)'
    : isOffCourse
    ? 'rgba(245, 158, 11, 0.26)'
    : 'rgba(2, 132, 199, 0.22)';
  ctx.beginPath();
  ctx.arc(0, 0, 34, 0, Math.PI * 2);
  ctx.fill();

  // White 3D puck disc
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.arc(0, 0, 23, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = isUTurn ? '#E11D48' : isOffCourse ? '#D97706' : '#0284C7';
  ctx.lineWidth = 3.5;
  ctx.stroke();

  // Rotated crisp navigation chevron inside the puck showing user's real-time phone aim
  ctx.save();
  ctx.rotate(userFacingRad);
  ctx.fillStyle = isUTurn ? '#E11D48' : isOffCourse ? '#F59E0B' : '#0284C7';
  ctx.beginPath();
  ctx.moveTo(0, -15);
  ctx.lineTo(11, 11);
  ctx.lineTo(0, 5);
  ctx.lineTo(-11, 11);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // Compact on-canvas floating status callout pill below puck when off-course
  if (isOffCourse) {
    const label = isUTurn
      ? lang === 'ms'
        ? '↺ PUSING BALIK 180°'
        : '↺ U-TURN 180°'
      : deltaDeg > 0
      ? lang === 'ms'
        ? `↪ PUSING KANAN ${Math.round(absDelta)}°`
        : `↪ TURN RIGHT ${Math.round(absDelta)}°`
      : lang === 'ms'
      ? `↩ PUSING KIRI ${Math.round(absDelta)}°`
      : `↩ TURN LEFT ${Math.round(absDelta)}°`;

    ctx.font = '800 15px "Plus Jakarta Sans", sans-serif';
    const tw = ctx.measureText(label).width;
    const bw = tw + 26;
    ctx.fillStyle = isUTurn ? '#E11D48' : '#D97706';
    drawRoundRectPath(ctx, -bw / 2, 34, bw, 30, 15);
    ctx.fill();
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 2.5;
    ctx.stroke();

    ctx.fillStyle = '#FFFFFF';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, 0, 49);
  }

  ctx.restore();
}

/**
 * Renders a complete node SceneItem[] JSON array onto an HTML5 <canvas>
 * in crisp 3D Navigation-App style (with full-bleed edge-to-edge viewport fill).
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
    fillContainer?: boolean;
    liveHeadingDelta?: number | null;
    zoom?: number;
    panX?: number;
    panY?: number;
  }
) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const lang = options?.lang ?? 'en';
  const tilt3D = options?.tilt3D ?? false;
  const showGrid = options?.showGrid !== false;
  const showQrOriginBadge = options?.showQrOriginBadge ?? false;
  const fillContainer = options?.fillContainer ?? false;
  const liveHeadingDelta = options?.liveHeadingDelta;
  const camera: CanvasCameraView = {
    zoom: options?.zoom ?? 1,
    panX: options?.panX ?? 0,
    panY: options?.panY ?? 0,
  };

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
  const rawW = canvas.clientWidth || 640;
  const rawH = fillContainer
    ? canvas.clientHeight || 480
    : Math.round((rawW * SCENE_HEIGHT) / SCENE_WIDTH);

  const tf = getCanvasSceneTransform(rawW, rawH, fillContainer, camera);

  const targetW = Math.max(1, Math.round(tf.displayWidth * dpr));
  const targetH = Math.max(1, Math.round(tf.displayHeight * dpr));

  if (canvas.width !== targetW || canvas.height !== targetH) {
    canvas.width = targetW;
    canvas.height = targetH;
  }

  ctx.save();
  ctx.scale(dpr, dpr);
  ctx.translate(tf.offsetX, tf.offsetY);
  ctx.scale(tf.fitScale, tf.fitScale);

  const visibleBounds = {
    minX: -tf.offsetX / tf.fitScale - 20,
    minY: -tf.offsetY / tf.fitScale - 20,
    maxX: (tf.displayWidth - tf.offsetX) / tf.fitScale + 20,
    maxY: (tf.displayHeight - tf.offsetY) / tf.fitScale + 20,
  };

  drawNavMapBackdrop(ctx, tilt3D, showGrid, visibleBounds);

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

    // Soft atmospheric horizon mist blend across the full visible width
    const mist = ctx.createLinearGradient(0, HORIZON_Y - 12, 0, HORIZON_Y + 42);
    mist.addColorStop(0, 'rgba(220, 240, 253, 0.85)');
    mist.addColorStop(1, 'rgba(220, 240, 253, 0)');
    ctx.fillStyle = mist;
    ctx.fillRect(
      visibleBounds.minX,
      HORIZON_Y - 12,
      visibleBounds.maxX - visibleBounds.minX,
      54
    );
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

  // Live 3D Nav-App Heading Puck + Off-Course Correction Arc during active walking
  if (typeof liveHeadingDelta === 'number') {
    drawLiveNavHeadingOverlay(ctx, liveHeadingDelta, lang);
  }

  // Empty canvas hint
  if (items.length === 0) {
    ctx.fillStyle = '#475569';
    ctx.font = '600 24px "Plus Jakarta Sans", sans-serif';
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
