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
  // Indoor Corridors, Floors & Vertical Access (Koridor & Lantai Dalaman)
  {
    kind: 'road-straight',
    category: 'roads',
    nameMs: 'Koridor Lurus',
    nameEn: 'Indoor Corridor',
    defaultScale: 1.0,
    hitRadius: 85,
  },
  {
    kind: 'road-turn-left',
    category: 'roads',
    nameMs: 'Koridor Kiri',
    nameEn: 'Corridor Left',
    defaultScale: 1.0,
    hitRadius: 85,
  },
  {
    kind: 'road-turn-right',
    category: 'roads',
    nameMs: 'Koridor Kanan',
    nameEn: 'Corridor Right',
    defaultScale: 1.0,
    hitRadius: 85,
  },
  {
    kind: 'junction-3',
    category: 'roads',
    nameMs: 'Simpang 3 Koridor',
    nameEn: '3-Way Hallway',
    defaultScale: 1.0,
    hitRadius: 95,
  },
  {
    kind: 'junction-4',
    category: 'roads',
    nameMs: 'Simpang 4 Koridor',
    nameEn: '4-Way Hallway',
    defaultScale: 1.0,
    hitRadius: 95,
  },
  {
    kind: 'hall-floor',
    category: 'roads',
    nameMs: 'Ruang Lobi / Dewan',
    nameEn: 'Lobby / Hall Floor',
    defaultScale: 1.0,
    hitRadius: 110,
  },
  {
    kind: 'corridor-carpet',
    category: 'roads',
    nameMs: 'Koridor Karpet',
    nameEn: 'Carpet Walkway',
    defaultScale: 1.0,
    hitRadius: 85,
  },
  {
    kind: 'stairs',
    category: 'roads',
    nameMs: 'Tangga',
    nameEn: '3D Stairs',
    defaultScale: 1.0,
    hitRadius: 72,
  },
  {
    kind: 'escalator',
    category: 'roads',
    nameMs: 'Eskalator',
    nameEn: '3D Escalator',
    defaultScale: 1.0,
    hitRadius: 74,
  },

  // Indoor Building Structure, Doors, Lifts & Facilities
  {
    kind: 'wall-straight',
    category: 'objects',
    nameMs: 'Dinding Dalaman',
    nameEn: 'Indoor Wall',
    defaultScale: 1.0,
    hitRadius: 84,
  },
  {
    kind: 'wall-glass',
    category: 'objects',
    nameMs: 'Dinding Kaca',
    nameEn: 'Glass Partition',
    defaultScale: 1.0,
    hitRadius: 84,
  },
  {
    kind: 'room-box',
    category: 'objects',
    nameMs: 'Bilik / Pejabat',
    nameEn: 'Room / Office',
    defaultScale: 1.0,
    defaultLabel: 'Bilik',
    hitRadius: 76,
  },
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
    nameEn: 'Double Door',
    defaultScale: 1.0,
    hitRadius: 72,
  },
  {
    kind: 'fire-exit',
    category: 'objects',
    nameMs: 'Pintu Kecemasan',
    nameEn: 'Emergency Exit',
    defaultScale: 1.0,
    hitRadius: 62,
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
    kind: 'security-gate',
    category: 'objects',
    nameMs: 'Pintu Akses',
    nameEn: 'Turnstile Gate',
    defaultScale: 1.0,
    hitRadius: 68,
  },
  {
    kind: 'toilet',
    category: 'objects',
    nameMs: 'Tandas (WC)',
    nameEn: 'Restroom / WC',
    defaultScale: 1.0,
    hitRadius: 66,
  },
  {
    kind: 'surau',
    category: 'objects',
    nameMs: 'Surau',
    nameEn: 'Prayer Room',
    defaultScale: 1.0,
    hitRadius: 66,
  },
  {
    kind: 'reception',
    category: 'objects',
    nameMs: 'Kaunter Resepsi',
    nameEn: 'Reception Desk',
    defaultScale: 1.0,
    hitRadius: 76,
  },
  {
    kind: 'counter',
    category: 'objects',
    nameMs: 'Kaunter Info',
    nameEn: 'Info Desk',
    defaultScale: 1.0,
    hitRadius: 72,
  },
  {
    kind: 'atm-kiosk',
    category: 'objects',
    nameMs: 'ATM / Kiosk',
    nameEn: 'ATM / Kiosk',
    defaultScale: 1.0,
    hitRadius: 56,
  },
  {
    kind: 'vending',
    category: 'objects',
    nameMs: 'Mesin Layan Diri',
    nameEn: 'Vending Machine',
    defaultScale: 1.0,
    hitRadius: 56,
  },
  {
    kind: 'sofa',
    category: 'objects',
    nameMs: 'Sofa Lobi',
    nameEn: 'Lobby Sofa',
    defaultScale: 1.0,
    hitRadius: 64,
  },
  {
    kind: 'cafe-table',
    category: 'objects',
    nameMs: 'Meja Menunggu',
    nameEn: 'Lounge Table',
    defaultScale: 1.0,
    hitRadius: 62,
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
    kind: 'plant-pot',
    category: 'objects',
    nameMs: 'Pokok Pasu',
    nameEn: 'Indoor Plant',
    defaultScale: 1.0,
    hitRadius: 48,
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
  {
    kind: 'tree',
    category: 'objects',
    nameMs: 'Pokok Luar',
    nameEn: 'Outdoor Tree',
    defaultScale: 1.0,
    hitRadius: 52,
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
// FULL-SCREEN TRUE 3D PERSPECTIVE FLOOR PROJECTION (Exact Invertible Homography)
// ============================================================================
const PERSP_CX = SCENE_WIDTH / 2;   // 500
const PERSP_CY = SCENE_HEIGHT / 2;  // 375
const PERSP_K = 0.00056;            // True 3D perspective convergence (unmistakable 3D tilt!)
const TILT_Y_RATIO = 0.72;          // Vertical foreshortening of the tilted indoor floor
const PERSP_MIN_DENOM = 0.3;

export function projectNav3D(x: number, y: number): { sx: number; sy: number; depthScale: number } {
  const dx = x - PERSP_CX;
  const dy = y - PERSP_CY;
  const denom = Math.max(PERSP_MIN_DENOM, 1 - dy * PERSP_K);
  const depthScale = 1 / denom;
  return {
    sx: PERSP_CX + dx * depthScale,
    sy: PERSP_CY + dy * TILT_Y_RATIO * depthScale,
    depthScale,
  };
}

export function unprojectNav3D(sx: number, sy: number): { x: number; y: number } {
  const sdy = sy - PERSP_CY;
  const invDenom = Math.max(0.16, TILT_Y_RATIO + sdy * PERSP_K);
  const dy = sdy / invDenom;
  const denom = Math.max(PERSP_MIN_DENOM, 1 - dy * PERSP_K);
  const dx = (sx - PERSP_CX) * denom;
  return {
    x: Math.max(-2400, Math.min(3400, Math.round(PERSP_CX + dx))),
    y: Math.max(-2000, Math.min(2800, Math.round(PERSP_CY + dy))),
  };
}

// Reusable 2x Retina scratch canvas for unbounded per-item 3D perspective floor warping
const FLAT_ITEM_HALF = 148;
const FLAT_ITEM_DPR = 2;
let cachedFlatScratch: HTMLCanvasElement | null = null;
function getFlatItemScratchCanvas(): HTMLCanvasElement | null {
  if (typeof document === 'undefined') return null;
  if (!cachedFlatScratch) {
    cachedFlatScratch = document.createElement('canvas');
    cachedFlatScratch.width = FLAT_ITEM_HALF * 2 * FLAT_ITEM_DPR;
    cachedFlatScratch.height = FLAT_ITEM_HALF * 2 * FLAT_ITEM_DPR;
  }
  return cachedFlatScratch;
}

function drawFlatItemPerspective3D(
  ctx: CanvasRenderingContext2D,
  item: SceneItem,
  lang: Language
) {
  const scratch = getFlatItemScratchCanvas();
  if (!scratch) return;
  const sctx = scratch.getContext('2d');
  if (!sctx) return;

  const sizePx = FLAT_ITEM_HALF * 2 * FLAT_ITEM_DPR;
  sctx.clearRect(0, 0, sizePx, sizePx);
  sctx.save();
  sctx.scale(FLAT_ITEM_DPR, FLAT_ITEM_DPR);
  sctx.translate(FLAT_ITEM_HALF, FLAT_ITEM_HALF);
  sctx.rotate((item.rotation * Math.PI) / 180);
  drawSceneItemShape(sctx, item, lang);
  sctx.restore();

  const worldHalf = FLAT_ITEM_HALF * item.scale;
  const strips = 36;
  const srcStripH = sizePx / strips;
  const worldStripH = (worldHalf * 2) / strips;

  for (let i = 0; i < strips; i++) {
    const wy0 = item.y - worldHalf + i * worldStripH;
    const wy1 = wy0 + worldStripH;
    if (wy0 < -1800) continue;
    const pL = projectNav3D(item.x - worldHalf, wy0);
    const pR = projectNav3D(item.x + worldHalf, wy0);
    const pNext = projectNav3D(item.x, wy1);
    const dstW = pR.sx - pL.sx;
    const dstH = Math.max(0.8, pNext.sy - pL.sy + 0.9);
    if (dstW <= 0.5) continue;
    ctx.drawImage(
      scratch,
      0,
      i * srcStripH,
      sizePx,
      srcStripH,
      pL.sx,
      pL.sy,
      dstW,
      dstH
    );
  }
}

// ============================================================================
// 3D INDOOR ARCHITECTURAL DRAWING HELPERS
// ============================================================================
const CORRIDOR_SHADOW = 'rgba(28, 25, 23, 0.12)';
const CORRIDOR_WALL_SIDE = '#A8A29E';
const CORRIDOR_WALL_TOP = '#D6D3CD';
const CORRIDOR_TILE_TOP = '#FFFFFF';
const CORRIDOR_TILE_BOT = '#FAF8F4';
const CORRIDOR_TILE_GROUT = 'rgba(168, 162, 158, 0.34)';
const CORRIDOR_RUNNER_FILL = 'rgba(13, 148, 136, 0.13)';
const CORRIDOR_GUIDE_LINE = '#0D9488';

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

function createIndoorTileGradient(ctx: CanvasRenderingContext2D) {
  const g = ctx.createLinearGradient(-120, -120, 120, 120);
  g.addColorStop(0, CORRIDOR_TILE_TOP);
  g.addColorStop(1, CORRIDOR_TILE_BOT);
  return g;
}

function drawIndoorTileGrid(
  ctx: CanvasRenderingContext2D,
  minX: number,
  minY: number,
  maxX: number,
  maxY: number,
  tileSize = 26
) {
  ctx.save();
  ctx.strokeStyle = CORRIDOR_TILE_GROUT;
  ctx.lineWidth = 1.1;
  for (let x = Math.ceil(minX / tileSize) * tileSize; x <= maxX; x += tileSize) {
    ctx.beginPath();
    ctx.moveTo(x, minY);
    ctx.lineTo(x, maxY);
    ctx.stroke();
  }
  for (let y = Math.ceil(minY / tileSize) * tileSize; y <= maxY; y += tileSize) {
    ctx.beginPath();
    ctx.moveTo(minX, y);
    ctx.lineTo(maxX, y);
    ctx.stroke();
  }
  ctx.restore();
}

function drawIndoorThresholdStrip(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  horizontal: boolean
) {
  ctx.save();
  ctx.fillStyle = 'rgba(13, 148, 136, 0.16)';
  ctx.strokeStyle = 'rgba(15, 118, 110, 0.42)';
  ctx.lineWidth = 1.2;
  if (horizontal) {
    drawRoundRectPath(ctx, x - 38, y - 4.5, 76, 9, 3);
    ctx.fill();
    ctx.stroke();
  } else {
    drawRoundRectPath(ctx, x - 4.5, y - 38, 9, 76, 3);
    ctx.fill();
    ctx.stroke();
  }
  ctx.restore();
}

/**
 * Draws a single 3D indoor architectural SceneItem centered at (0, 0).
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
    // 3D INDOOR BUILDING CORRIDORS & TILED WALKWAYS (NOT OUTDOOR TAR ROADS!)
    // ========================================================================
    case 'road-straight': {
      // Soft floor drop shadow
      ctx.fillStyle = CORRIDOR_SHADOW;
      ctx.fillRect(-66, -106, 138, 224);

      // 3D indoor corridor skirting / baseboard edge
      ctx.fillStyle = CORRIDOR_WALL_SIDE;
      ctx.fillRect(-68, -108, 136, 224);

      // Architectural trim lip
      ctx.fillStyle = CORRIDOR_WALL_TOP;
      ctx.fillRect(-68, -114, 136, 228);

      // Bright porcelain/limestone indoor floor surface
      ctx.save();
      ctx.beginPath();
      ctx.rect(-56, -114, 112, 228);
      ctx.clip();
      ctx.fillStyle = createIndoorTileGradient(ctx);
      ctx.fillRect(-56, -114, 112, 228);
      drawIndoorTileGrid(ctx, -56, -114, 56, 114, 28);

      // Subtle sky-blue indoor wayfinding floor runner
      ctx.fillStyle = CORRIDOR_RUNNER_FILL;
      ctx.fillRect(-18, -114, 36, 228);
      ctx.restore();

      // Crisp corridor inner edge trim lines
      ctx.strokeStyle = 'rgba(100, 116, 139, 0.35)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-55, -114);
      ctx.lineTo(-55, 114);
      ctx.moveTo(55, -114);
      ctx.lineTo(55, 114);
      ctx.stroke();

      // Clean blue indoor floor guidance dashes
      ctx.strokeStyle = CORRIDOR_GUIDE_LINE;
      ctx.lineWidth = 3;
      ctx.setLineDash([12, 12]);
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

      const traceFloor = () => {
        ctx.beginPath();
        ctx.moveTo(-56, 114);
        ctx.lineTo(-56, 56);
        ctx.lineTo(-114, 56);
        ctx.lineTo(-114, -56);
        ctx.lineTo(38, -56);
        ctx.quadraticCurveTo(56, -56, 56, -38);
        ctx.lineTo(56, 114);
        ctx.closePath();
      };

      ctx.fillStyle = CORRIDOR_SHADOW;
      traceCurb(6, 10);
      ctx.fill();

      ctx.fillStyle = CORRIDOR_WALL_SIDE;
      traceCurb(0, 7);
      ctx.fill();

      ctx.fillStyle = CORRIDOR_WALL_TOP;
      traceCurb(0, 0);
      ctx.fill();

      // Clipped indoor porcelain tiled floor
      ctx.save();
      traceFloor();
      ctx.clip();
      ctx.fillStyle = createIndoorTileGradient(ctx);
      ctx.fillRect(-120, -120, 240, 240);
      drawIndoorTileGrid(ctx, -114, -60, 60, 114, 28);
      ctx.restore();

      // Subtle inner baseboard border
      ctx.strokeStyle = 'rgba(100, 116, 139, 0.35)';
      ctx.lineWidth = 2;
      traceFloor();
      ctx.stroke();

      // Smooth blue indoor wayfinding floor curve
      ctx.strokeStyle = CORRIDOR_RUNNER_FILL;
      ctx.lineWidth = 34;
      ctx.beginPath();
      ctx.moveTo(0, 110);
      ctx.lineTo(0, 18);
      ctx.quadraticCurveTo(0, 0, -18, 0);
      ctx.lineTo(-110, 0);
      ctx.stroke();

      ctx.strokeStyle = CORRIDOR_GUIDE_LINE;
      ctx.lineWidth = 3;
      ctx.setLineDash([12, 11]);
      ctx.beginPath();
      ctx.moveTo(0, 102);
      ctx.lineTo(0, 18);
      ctx.quadraticCurveTo(0, 0, -18, 0);
      ctx.lineTo(-102, 0);
      ctx.stroke();
      ctx.setLineDash([]);

      drawIndoorThresholdStrip(ctx, 0, 76, true);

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

      const traceFloorT = () => {
        ctx.beginPath();
        ctx.moveTo(-124, -55);
        ctx.lineTo(124, -55);
        ctx.lineTo(124, 55);
        ctx.lineTo(55, 55);
        ctx.lineTo(55, 124);
        ctx.lineTo(-55, 124);
        ctx.lineTo(-55, 55);
        ctx.lineTo(-124, 55);
        ctx.closePath();
      };

      ctx.fillStyle = CORRIDOR_SHADOW;
      traceCurbT(6, 10);
      ctx.fill();

      ctx.fillStyle = CORRIDOR_WALL_SIDE;
      traceCurbT(0, 7);
      ctx.fill();

      ctx.fillStyle = CORRIDOR_WALL_TOP;
      traceCurbT(0, 0);
      ctx.fill();

      // Clipped indoor porcelain tiled T-hallway
      ctx.save();
      traceFloorT();
      ctx.clip();
      ctx.fillStyle = createIndoorTileGradient(ctx);
      ctx.fillRect(-130, -130, 260, 260);
      drawIndoorTileGrid(ctx, -124, -56, 124, 124, 28);

      // Central indoor foyer compass inlay tile
      ctx.fillStyle = 'rgba(13, 148, 136, 0.11)';
      ctx.beginPath();
      ctx.arc(0, 0, 34, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(15, 118, 110, 0.3)';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.restore();

      ctx.strokeStyle = 'rgba(100, 116, 139, 0.35)';
      ctx.lineWidth = 2;
      traceFloorT();
      ctx.stroke();

      // Subtle architectural junction threshold strips
      drawIndoorThresholdStrip(ctx, 0, 78, true);
      drawIndoorThresholdStrip(ctx, -78, 0, false);
      drawIndoorThresholdStrip(ctx, 78, 0, false);

      // Clean blue guide dashes on the 3 indoor corridor arms
      ctx.strokeStyle = CORRIDOR_GUIDE_LINE;
      ctx.lineWidth = 2.8;
      ctx.setLineDash([10, 10]);
      ctx.beginPath();
      ctx.moveTo(-116, 0);
      ctx.lineTo(-42, 0);
      ctx.moveTo(42, 0);
      ctx.lineTo(116, 0);
      ctx.moveTo(0, 42);
      ctx.lineTo(0, 116);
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

      const traceFloorCross = () => {
        ctx.beginPath();
        ctx.moveTo(-55, -124);
        ctx.lineTo(55, -124);
        ctx.lineTo(55, -55);
        ctx.lineTo(124, -55);
        ctx.lineTo(124, 55);
        ctx.lineTo(55, 55);
        ctx.lineTo(55, 124);
        ctx.lineTo(-55, 124);
        ctx.lineTo(-55, 55);
        ctx.lineTo(-124, 55);
        ctx.lineTo(-124, -55);
        ctx.lineTo(-55, -55);
        ctx.closePath();
      };

      ctx.fillStyle = CORRIDOR_SHADOW;
      traceCurbCross(6, 10);
      ctx.fill();

      ctx.fillStyle = CORRIDOR_WALL_SIDE;
      traceCurbCross(0, 7);
      ctx.fill();

      ctx.fillStyle = CORRIDOR_WALL_TOP;
      traceCurbCross(0, 0);
      ctx.fill();

      ctx.save();
      traceFloorCross();
      ctx.clip();
      ctx.fillStyle = createIndoorTileGradient(ctx);
      ctx.fillRect(-130, -130, 260, 260);
      drawIndoorTileGrid(ctx, -124, -124, 124, 124, 28);

      // Central indoor atrium marble medallion
      ctx.fillStyle = 'rgba(13, 148, 136, 0.12)';
      ctx.beginPath();
      ctx.arc(0, 0, 38, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(15, 118, 110, 0.34)';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.restore();

      ctx.strokeStyle = 'rgba(100, 116, 139, 0.35)';
      ctx.lineWidth = 2;
      traceFloorCross();
      ctx.stroke();

      drawIndoorThresholdStrip(ctx, 0, -78, true);
      drawIndoorThresholdStrip(ctx, 0, 78, true);
      drawIndoorThresholdStrip(ctx, -78, 0, false);
      drawIndoorThresholdStrip(ctx, 78, 0, false);
      break;
    }

    case 'hall-floor': {
      // Wide polished marble / porcelain indoor lobby / foyer / hall floor deck
      ctx.fillStyle = CORRIDOR_SHADOW;
      drawRoundRectPath(ctx, -124, -92, 256, 200, 14);
      ctx.fill();

      ctx.fillStyle = CORRIDOR_WALL_SIDE;
      drawRoundRectPath(ctx, -128, -96, 256, 200, 14);
      ctx.fill();

      ctx.fillStyle = CORRIDOR_WALL_TOP;
      drawRoundRectPath(ctx, -128, -102, 256, 200, 14);
      ctx.fill();

      ctx.save();
      drawRoundRectPath(ctx, -118, -92, 236, 180, 10);
      ctx.clip();
      const hallGrad = ctx.createLinearGradient(-118, -92, 118, 88);
      hallGrad.addColorStop(0, '#FFFFFF');
      hallGrad.addColorStop(0.5, '#FAF8F4');
      hallGrad.addColorStop(1, '#F2EFE9');
      ctx.fillStyle = hallGrad;
      ctx.fillRect(-118, -92, 236, 180);
      drawIndoorTileGrid(ctx, -118, -92, 118, 88, 34);

      // Decorative recessed lobby border frame
      ctx.strokeStyle = 'rgba(15, 118, 110, 0.24)';
      ctx.lineWidth = 3;
      drawRoundRectPath(ctx, -98, -72, 196, 140, 8);
      ctx.stroke();

      // Center architectural floor compass diamond
      ctx.fillStyle = 'rgba(13, 148, 136, 0.09)';
      ctx.beginPath();
      ctx.moveTo(0, -34);
      ctx.lineTo(44, -2);
      ctx.lineTo(0, 30);
      ctx.lineTo(-44, -2);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = 'rgba(15, 118, 110, 0.24)';
      ctx.lineWidth = 1.6;
      ctx.stroke();
      ctx.restore();
      break;
    }

    case 'corridor-carpet': {
      // Plush indoor office / hotel / hospital carpeted corridor
      ctx.fillStyle = CORRIDOR_SHADOW;
      ctx.fillRect(-66, -106, 138, 224);

      ctx.fillStyle = CORRIDOR_WALL_SIDE;
      ctx.fillRect(-68, -108, 136, 224);

      ctx.fillStyle = '#E2E8F0';
      ctx.fillRect(-68, -114, 136, 228);

      // Rich teal-slate woven carpet runner
      const carpGrad = ctx.createLinearGradient(-56, -114, 56, 114);
      carpGrad.addColorStop(0, '#0F766E');
      carpGrad.addColorStop(0.5, '#115E59');
      carpGrad.addColorStop(1, '#134E4A');
      ctx.fillStyle = carpGrad;
      ctx.fillRect(-54, -114, 108, 228);

      // Subtle warm champagne trim borders
      ctx.strokeStyle = 'rgba(253, 230, 138, 0.65)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(-45, -112);
      ctx.lineTo(-45, 112);
      ctx.moveTo(45, -112);
      ctx.lineTo(45, 112);
      ctx.stroke();

      // Subtle woven carpet texture lines
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
      ctx.lineWidth = 1.4;
      for (let y = -98; y <= 98; y += 18) {
        ctx.beginPath();
        ctx.moveTo(-40, y);
        ctx.lineTo(40, y);
        ctx.stroke();
      }
      break;
    }

    case 'escalator': {
      // 3D Stainless-Steel & Glass-Balustrade Indoor Escalator
      drawGroundShadow(ctx, 6, 56, 68, 24, 0.22);

      // Outer metallic casing base
      ctx.fillStyle = '#475569';
      drawRoundRectPath(ctx, -54, -56, 108, 124, 10);
      ctx.fill();

      // Top & bottom stainless-steel comb landing plates
      const plateGrad = ctx.createLinearGradient(-46, -54, 46, -34);
      plateGrad.addColorStop(0, '#E2E8F0');
      plateGrad.addColorStop(1, '#94A3B8');
      ctx.fillStyle = plateGrad;
      ctx.fillRect(-42, -54, 84, 18);
      ctx.fillRect(-42, 42, 84, 18);

      // Ribbed dark metallic moving steps with safety yellow demarcation lines
      for (let i = 0; i < 6; i++) {
        const sy = -34 + i * 12.5;
        ctx.fillStyle = i % 2 === 0 ? '#64748B' : '#475569';
        ctx.fillRect(-40, sy, 80, 9);
        ctx.fillStyle = '#334155';
        ctx.fillRect(-40, sy + 9, 80, 3.5);
        // Yellow step safety border
        ctx.fillStyle = '#FACC15';
        ctx.fillRect(-40, sy, 4, 9);
        ctx.fillRect(36, sy, 4, 9);
      }

      // Translucent blue glass balustrades on left & right
      ctx.fillStyle = 'rgba(56, 189, 248, 0.35)';
      ctx.strokeStyle = '#0284C7';
      ctx.lineWidth = 2;
      drawRoundRectPath(ctx, -54, -62, 12, 128, 6);
      ctx.fill();
      ctx.stroke();
      drawRoundRectPath(ctx, 42, -62, 12, 128, 6);
      ctx.fill();
      ctx.stroke();

      // Sleek black rubber moving handrails on top
      ctx.strokeStyle = '#0F172A';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(-48, -56);
      ctx.lineTo(-48, 60);
      ctx.moveTo(48, -56);
      ctx.lineTo(48, 60);
      ctx.stroke();

      // Glowing cyan direction chevron
      ctx.fillStyle = '#38BDF8';
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, -24);
      ctx.lineTo(18, -2);
      ctx.lineTo(7, -2);
      ctx.lineTo(7, 26);
      ctx.lineTo(-7, 26);
      ctx.lineTo(-7, -2);
      ctx.lineTo(-18, -2);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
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

    // ========================================================================
    // NEW 3D INDOOR BUILDING ITEMS (WALLS, ROOMS, FACILITIES & FURNITURE)
    // ========================================================================
    case 'wall-straight': {
      // 3D Architectural Drywall Partition Wall with baseboard & top cap
      drawGroundShadow(ctx, 4, 18, 92, 14, 0.2);

      // Vertical front drywall face
      ctx.fillStyle = '#CBD5E1';
      drawRoundRectPath(ctx, -90, -14, 180, 32, 5);
      ctx.fill();
      ctx.strokeStyle = '#64748B';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Dark slate baseboard skirt along bottom
      ctx.fillStyle = '#64748B';
      ctx.fillRect(-88, 10, 176, 7);

      // Top architectural wall cap (bright white lit surface)
      const capGrad = ctx.createLinearGradient(-90, -28, -90, -8);
      capGrad.addColorStop(0, '#FFFFFF');
      capGrad.addColorStop(1, '#E2E8F0');
      ctx.fillStyle = capGrad;
      drawRoundRectPath(ctx, -90, -26, 180, 16, 4);
      ctx.fill();
      ctx.strokeStyle = '#475569';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Subtle vertical drywall seam joints
      ctx.strokeStyle = 'rgba(100, 116, 139, 0.28)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(-30, -10);
      ctx.lineTo(-30, 10);
      ctx.moveTo(30, -10);
      ctx.lineTo(30, 10);
      ctx.stroke();
      break;
    }

    case 'wall-glass': {
      // 3D Translucent Office / Mall Glass Partition Wall with Aluminum Mullions
      drawGroundShadow(ctx, 4, 18, 90, 12, 0.16);

      // Bottom aluminum track
      ctx.fillStyle = '#475569';
      drawRoundRectPath(ctx, -90, 8, 180, 10, 3);
      ctx.fill();

      // Translucent cyan glass panels
      const glassGrad = ctx.createLinearGradient(-90, -34, 90, 12);
      glassGrad.addColorStop(0, 'rgba(186, 230, 253, 0.84)');
      glassGrad.addColorStop(0.5, 'rgba(125, 211, 252, 0.62)');
      glassGrad.addColorStop(1, 'rgba(56, 189, 248, 0.78)');
      ctx.fillStyle = glassGrad;
      drawRoundRectPath(ctx, -88, -32, 176, 42, 4);
      ctx.fill();
      ctx.strokeStyle = '#0284C7';
      ctx.lineWidth = 2.2;
      ctx.stroke();

      // Diagonal glass glare streaks
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.65)';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(-64, -26);
      ctx.lineTo(-42, 4);
      ctx.moveTo(12, -26);
      ctx.lineTo(34, 4);
      ctx.stroke();

      // Vertical brushed-aluminum mullions + frosted safety stripe
      ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
      ctx.fillRect(-86, -13, 172, 6);
      ctx.fillStyle = '#64748B';
      for (const mx of [-88, -30, 30, 84]) {
        ctx.fillRect(mx, -32, 4, 42);
      }

      // Top slim aluminum rail
      ctx.fillStyle = '#94A3B8';
      drawRoundRectPath(ctx, -90, -36, 180, 7, 3);
      ctx.fill();
      break;
    }

    case 'room-box': {
      // 3D Extruded Indoor Room / Office / Clinic / Classroom Block
      drawGroundShadow(ctx, 6, 48, 76, 26, 0.22);

      // Front wall + roof deck
      drawExtrudedBox(ctx, -68, -48, 136, 84, 24, 10, {
        topA: '#F8FAFC',
        topB: '#E2E8F0',
        front: '#94A3B8',
        stroke: '#334155',
      });

      // Frosted blue architectural ribbon window across front wall
      ctx.fillStyle = '#38BDF8';
      drawRoundRectPath(ctx, -52, 41, 104, 11, 3);
      ctx.fill();
      ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
      ctx.fillRect(-48, 43, 38, 4);

      // Recessed roof skylight panel
      const skyGrad = ctx.createLinearGradient(-48, -34, 48, 22);
      skyGrad.addColorStop(0, '#DBEAFE');
      skyGrad.addColorStop(1, '#BFDBFE');
      ctx.fillStyle = skyGrad;
      drawRoundRectPath(ctx, -50, -32, 100, 52, 6);
      ctx.fill();
      ctx.strokeStyle = '#60A5FA';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Subtle architectural room cross lines
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.7)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, -32);
      ctx.lineTo(0, 20);
      ctx.moveTo(-50, -6);
      ctx.lineTo(50, -6);
      ctx.stroke();
      break;
    }

    case 'fire-exit': {
      // 3D Emergency Fire Exit Door with Glowing Green Overhead EXIT Sign
      drawGroundShadow(ctx, 4, 38, 52, 16, 0.24);

      // Heavy metal fire-door frame
      drawExtrudedBox(ctx, -40, -52, 80, 82, 10, 7, {
        topA: '#334155',
        topB: '#1E293B',
        front: '#0F172A',
        stroke: '#0F172A',
      });

      // Fire-rated emerald/slate steel door leaf
      const exitDoorGrad = ctx.createLinearGradient(-28, -40, 28, 30);
      exitDoorGrad.addColorStop(0, '#10B981');
      exitDoorGrad.addColorStop(1, '#047857');
      ctx.fillStyle = exitDoorGrad;
      drawRoundRectPath(ctx, -28, -40, 56, 70, 4);
      ctx.fill();
      ctx.strokeStyle = '#064E3B';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Small glass vision panel near top of door
      ctx.fillStyle = '#BAE6FD';
      drawRoundRectPath(ctx, -12, -32, 24, 20, 3);
      ctx.fill();
      ctx.strokeStyle = '#064E3B';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Horizontal silver panic push-bar
      ctx.fillStyle = '#F8FAFC';
      drawRoundRectPath(ctx, -22, 0, 44, 8, 3);
      ctx.fill();
      ctx.strokeStyle = '#475569';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Glowing green overhead "EXIT" lightbox sign
      ctx.fillStyle = '#059669';
      drawRoundRectPath(ctx, -34, -78, 68, 22, 6);
      ctx.fill();
      ctx.strokeStyle = '#A7F3D0';
      ctx.lineWidth = 2.2;
      ctx.stroke();

      ctx.fillStyle = '#FFFFFF';
      ctx.font = '800 13px "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(lang === 'ms' ? 'KELUAR' : 'EXIT', 0, -67);
      break;
    }

    case 'security-gate': {
      // 3D Stainless-Steel Indoor Access / Flap Barrier Turnstile Gate
      drawGroundShadow(ctx, 2, 34, 68, 18, 0.22);

      // Left & Right brushed-steel RFID pedestals
      for (const px of [-54, 26]) {
        drawExtrudedBox(ctx, px, -36, 28, 64, 14, 7, {
          topA: '#F1F5F9',
          topB: '#CBD5E1',
          front: '#64748B',
          stroke: '#334155',
        });
        // Glowing green/cyan RFID card reader pad on top
        ctx.fillStyle = '#0F172A';
        drawRoundRectPath(ctx, px + 5, -24, 18, 16, 4);
        ctx.fill();
        ctx.fillStyle = '#22C55E';
        ctx.beginPath();
        ctx.arc(px + 14, -16, 4, 0, Math.PI * 2);
        ctx.fill();
      }

      // Red/glass retractable barrier flaps in the center lane
      ctx.fillStyle = 'rgba(239, 68, 68, 0.72)';
      ctx.strokeStyle = '#B91C1C';
      ctx.lineWidth = 2;
      drawRoundRectPath(ctx, -26, -8, 23, 18, 4);
      ctx.fill();
      ctx.stroke();
      drawRoundRectPath(ctx, 3, -8, 23, 18, 4);
      ctx.fill();
      ctx.stroke();

      // Forward lane green LED arrow on floor
      ctx.fillStyle = '#10B981';
      ctx.beginPath();
      ctx.moveTo(0, -34);
      ctx.lineTo(10, -20);
      ctx.lineTo(-10, -20);
      ctx.closePath();
      ctx.fill();
      break;
    }

    case 'toilet': {
      // 3D Indoor Restroom / Toilet (WC) Module with Twin Doors & Iconic Header
      drawGroundShadow(ctx, 4, 42, 66, 20, 0.24);

      drawExtrudedBox(ctx, -56, -46, 112, 76, 16, 10, {
        topA: '#FFFFFF',
        topB: '#E0F2FE',
        front: '#7DD3FC',
        stroke: '#0369A1',
      });

      // Twin restroom cubicle doors (Blue + Rose accents)
      ctx.fillStyle = '#0284C7';
      drawRoundRectPath(ctx, -44, -22, 38, 46, 5);
      ctx.fill();
      ctx.fillStyle = '#EC4899';
      drawRoundRectPath(ctx, 6, -22, 38, 46, 5);
      ctx.fill();

      // Crisp white gender / WC silhouettes
      ctx.fillStyle = '#FFFFFF';
      // Male figure
      ctx.beginPath();
      ctx.arc(-25, -10, 4.5, 0, Math.PI * 2);
      ctx.fill();
      drawRoundRectPath(ctx, -31, -3, 12, 16, 3);
      ctx.fill();
      // Female figure
      ctx.beginPath();
      ctx.arc(25, -10, 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(25, -4);
      ctx.lineTo(34, 13);
      ctx.lineTo(16, 13);
      ctx.closePath();
      ctx.fill();

      // Overhead WC Signboard
      ctx.fillStyle = '#0369A1';
      drawRoundRectPath(ctx, -32, -68, 64, 20, 6);
      ctx.fill();
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.fillStyle = '#FFFFFF';
      ctx.font = '800 12px "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(lang === 'ms' ? 'TANDAS' : 'WC', 0, -58);
      break;
    }

    case 'surau': {
      // 3D Indoor Prayer Room / Surau Entrance with Warm Emerald Archway & Crescent
      drawGroundShadow(ctx, 4, 42, 66, 20, 0.24);

      drawExtrudedBox(ctx, -56, -46, 112, 76, 16, 10, {
        topA: '#ECFDF5',
        topB: '#D1FAE5',
        front: '#34D399',
        stroke: '#047857',
      });

      // Architectural pointed arch doorway
      const archGrad = ctx.createLinearGradient(0, -34, 0, 26);
      archGrad.addColorStop(0, '#047857');
      archGrad.addColorStop(1, '#065F46');
      ctx.fillStyle = archGrad;
      ctx.beginPath();
      ctx.moveTo(-26, 26);
      ctx.lineTo(-26, -8);
      ctx.quadraticCurveTo(-26, -32, 0, -38);
      ctx.quadraticCurveTo(26, -32, 26, -8);
      ctx.lineTo(26, 26);
      ctx.closePath();
      ctx.fill();

      // Warm gold crescent moon emblem inside arch
      ctx.fillStyle = '#FACC15';
      ctx.beginPath();
      ctx.arc(-2, -10, 11, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#047857';
      ctx.beginPath();
      ctx.arc(3, -12, 9.5, 0, Math.PI * 2);
      ctx.fill();

      // Overhead Surau / Prayer Room header
      ctx.fillStyle = '#047857';
      drawRoundRectPath(ctx, -38, -68, 76, 20, 6);
      ctx.fill();
      ctx.strokeStyle = '#FDE68A';
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.fillStyle = '#FFFFFF';
      ctx.font = '800 12px "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(lang === 'ms' ? 'SURAU' : 'PRAYER', 0, -58);
      break;
    }

    case 'reception': {
      // 3D Modern Curved Indoor Reception Desk with Monitor & Glowing Accent Strip
      drawGroundShadow(ctx, 4, 34, 78, 22, 0.24);

      // Curved front reception counter shell
      drawExtrudedBox(ctx, -70, -24, 140, 44, 22, 18, {
        topA: '#FFFFFF',
        topB: '#F1F5F9',
        front: '#0F4C81',
        stroke: '#0C4A6E',
      });

      // Warm oak wood inlay desktop strip
      ctx.fillStyle = '#D97706';
      drawRoundRectPath(ctx, -56, -16, 112, 16, 7);
      ctx.fill();

      // Subtle glowing cyan LED under-counter stripe on front wall
      ctx.fillStyle = '#38BDF8';
      drawRoundRectPath(ctx, -54, 26, 108, 5, 2.5);
      ctx.fill();

      // Dual sleek desktop monitors
      for (const mx of [-24, 16]) {
        ctx.fillStyle = '#1E293B';
        drawRoundRectPath(ctx, mx - 12, -26, 24, 14, 3);
        ctx.fill();
        ctx.fillStyle = '#38BDF8';
        ctx.fillRect(mx - 9, -23, 18, 8);
      }

      // Concierge "i" / Reception badge on front facade
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(0, 14, 9, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#0F4C81';
      ctx.font = '800 12px "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('i', 0, 14.5);
      break;
    }

    case 'atm-kiosk': {
      // 3D Standing Indoor ATM / Self-Service Touchscreen Kiosk
      drawGroundShadow(ctx, 4, 36, 38, 14, 0.24);

      drawExtrudedBox(ctx, -30, -48, 60, 74, 14, 9, {
        topA: '#1E293B',
        topB: '#0F172A',
        front: '#334155',
        stroke: '#0F172A',
      });

      // Glowing interactive sky-blue screen
      const scrGrad = ctx.createLinearGradient(-20, -34, 20, -4);
      scrGrad.addColorStop(0, '#38BDF8');
      scrGrad.addColorStop(1, '#0284C7');
      ctx.fillStyle = scrGrad;
      drawRoundRectPath(ctx, -20, -34, 40, 30, 5);
      ctx.fill();
      ctx.strokeStyle = '#BAE6FD';
      ctx.lineWidth = 1.6;
      ctx.stroke();

      // Keypad + cash/receipt slot
      ctx.fillStyle = '#94A3B8';
      drawRoundRectPath(ctx, -18, 4, 22, 12, 2);
      ctx.fill();
      ctx.fillStyle = '#22C55E';
      drawRoundRectPath(ctx, 9, 5, 10, 4, 2);
      ctx.fill();

      // Illuminated ATM / KIOSK header bar
      ctx.fillStyle = '#0284C7';
      drawRoundRectPath(ctx, -24, -64, 48, 16, 5);
      ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '800 10px "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('ATM', 0, -56);
      break;
    }

    case 'vending': {
      // 3D Illuminated Indoor Vending / Coffee Machine
      drawGroundShadow(ctx, 4, 38, 40, 15, 0.24);

      drawExtrudedBox(ctx, -32, -52, 64, 80, 14, 8, {
        topA: '#EF4444',
        topB: '#B91C1C',
        front: '#7F1D1D',
        stroke: '#7F1D1D',
      });

      // Illuminated glass snack/drink display window
      ctx.fillStyle = '#F8FAFC';
      drawRoundRectPath(ctx, -24, -42, 34, 48, 4);
      ctx.fill();

      // Colorful drink cans / snacks rows inside glass
      const rowColors = ['#0EA5E9', '#F59E0B', '#10B981', '#EC4899'];
      for (let r = 0; r < 4; r++) {
        ctx.fillStyle = rowColors[r];
        for (let c = 0; c < 3; c++) {
          drawRoundRectPath(ctx, -21 + c * 10, -38 + r * 11, 7, 8, 2);
          ctx.fill();
        }
      }

      // Coin/QR payment panel on right
      ctx.fillStyle = '#1E293B';
      drawRoundRectPath(ctx, 14, -36, 12, 30, 3);
      ctx.fill();
      ctx.fillStyle = '#38BDF8';
      ctx.fillRect(16, -32, 8, 8);

      // Bottom dispenser flap
      ctx.fillStyle = '#1E293B';
      drawRoundRectPath(ctx, -22, 12, 44, 10, 3);
      ctx.fill();
      break;
    }

    case 'sofa': {
      // 3D Plush Modern Indoor Waiting Lounge 2-Seater Sofa
      drawGroundShadow(ctx, 4, 28, 66, 20, 0.22);

      // Backrest cushion
      drawExtrudedBox(ctx, -56, -36, 112, 24, 10, 10, {
        topA: '#6366F1',
        topB: '#4F46E5',
        front: '#3730A3',
        stroke: '#312E81',
      });

      // Two plush seat cushions
      drawExtrudedBox(ctx, -50, -14, 48, 36, 12, 9, {
        topA: '#818CF8',
        topB: '#6366F1',
        front: '#4338CA',
        stroke: '#312E81',
      });
      drawExtrudedBox(ctx, 2, -14, 48, 36, 12, 9, {
        topA: '#818CF8',
        topB: '#6366F1',
        front: '#4338CA',
        stroke: '#312E81',
      });

      // Left & Right padded armrests
      for (const ax of [-64, 48]) {
        drawExtrudedBox(ctx, ax, -24, 16, 46, 12, 7, {
          topA: '#A5B4FC',
          topB: '#6366F1',
          front: '#3730A3',
          stroke: '#312E81',
        });
      }
      break;
    }

    case 'cafe-table': {
      // 3D Indoor Lounge / Cafe Round Table with Two Chairs
      drawGroundShadow(ctx, 2, 22, 58, 22, 0.2);

      // Left & Right chairs tucked beside table
      for (const cx of [-44, 44]) {
        ctx.fillStyle = '#0369A1';
        ctx.beginPath();
        ctx.arc(cx, 6, 16, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#38BDF8';
        ctx.beginPath();
        ctx.arc(cx, 0, 15, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#0C4A6E';
        ctx.lineWidth = 2;
        ctx.stroke();
      }

      // Table pedestal shadow & 3D wooden tabletop
      ctx.fillStyle = '#92400E';
      ctx.beginPath();
      ctx.ellipse(0, 7, 32, 28, 0, 0, Math.PI * 2);
      ctx.fill();

      const tblGrad = ctx.createRadialGradient(-8, -8, 4, 0, 0, 34);
      tblGrad.addColorStop(0, '#FDE68A');
      tblGrad.addColorStop(0.65, '#F59E0B');
      tblGrad.addColorStop(1, '#B45309');
      ctx.fillStyle = tblGrad;
      ctx.beginPath();
      ctx.ellipse(0, 0, 32, 28, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#78350F';
      ctx.lineWidth = 2.2;
      ctx.stroke();

      // Tiny coffee cup accent on table
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(10, -4, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#78350F';
      ctx.beginPath();
      ctx.arc(10, -4, 3.5, 0, Math.PI * 2);
      ctx.fill();
      break;
    }

    case 'plant-pot': {
      // 3D Modern Ceramic Planter Pot with Lush Indoor Foliage
      drawGroundShadow(ctx, 3, 28, 34, 14, 0.22);

      // Ceramic planter pot (3D tapered cylinder)
      const potGrad = ctx.createLinearGradient(-22, 0, 22, 28);
      potGrad.addColorStop(0, '#F8FAFC');
      potGrad.addColorStop(1, '#CBD5E1');
      ctx.fillStyle = potGrad;
      ctx.beginPath();
      ctx.moveTo(-20, -2);
      ctx.lineTo(20, -2);
      ctx.lineTo(15, 28);
      ctx.lineTo(-15, 28);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#64748B';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Pot rim + dark soil
      ctx.fillStyle = '#78350F';
      ctx.beginPath();
      ctx.ellipse(0, -2, 20, 7, 0, 0, Math.PI * 2);
      ctx.fill();

      // Layered lush indoor green leaves
      const leaves: Array<{ x: number; y: number; rx: number; ry: number; rot: number; color: string }> = [
        { x: -16, y: -16, rx: 14, ry: 8, rot: -0.6, color: '#059669' },
        { x: 16, y: -16, rx: 14, ry: 8, rot: 0.6, color: '#059669' },
        { x: -10, y: -28, rx: 13, ry: 8, rot: -0.3, color: '#10B981' },
        { x: 11, y: -26, rx: 13, ry: 8, rot: 0.35, color: '#10B981' },
        { x: 0, y: -32, rx: 11, ry: 15, rot: 0, color: '#34D399' },
      ];
      for (const lf of leaves) {
        ctx.save();
        ctx.translate(lf.x, lf.y);
        ctx.rotate(lf.rot);
        ctx.fillStyle = lf.color;
        ctx.beginPath();
        ctx.ellipse(0, 0, lf.rx, lf.ry, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#065F46';
        ctx.lineWidth = 1.4;
        ctx.stroke();
        ctx.restore();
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
    x: Math.max(-2400, Math.min(3400, Math.round(sx))),
    y: Math.max(-2000, Math.min(2800, Math.round(sy))),
  };
}

/**
 * Draws a 100% full-bleed infinite architectural indoor floor background & grid
 * covering every pixel of the canvas viewport at any zoom level or pan offset.
 */
function drawNavMapBackdrop(
  ctx: CanvasRenderingContext2D,
  tilt3D: boolean,
  showGrid: boolean,
  bounds: { minX: number; minY: number; maxX: number; maxY: number }
) {
  const fullW = bounds.maxX - bounds.minX;
  const fullH = bounds.maxY - bounds.minY;

  // Warm Architectural Limestone full-bleed indoor building floor-plan surface across the ENTIRE canvas
  const bg = ctx.createLinearGradient(0, bounds.minY, 0, bounds.maxY);
  if (tilt3D) {
    bg.addColorStop(0, '#E6E2D8');
    bg.addColorStop(0.28, '#F2EFE9');
    bg.addColorStop(0.72, '#F7F5F0');
    bg.addColorStop(1, '#E8E4DB');
  } else {
    bg.addColorStop(0, '#F4F1EA');
    bg.addColorStop(1, '#EAE6DC');
  }
  ctx.fillStyle = bg;
  ctx.fillRect(bounds.minX, bounds.minY, fullW, fullH);

  if (!showGrid) return;

  if (tilt3D) {
    // True 3D Converging Perspective Architectural Grid filling 100% of the screen edge-to-edge!
    const safeMinY = Math.max(bounds.minY, PERSP_CY - TILT_Y_RATIO / PERSP_K + 220);
    const tl = unprojectNav3D(bounds.minX, safeMinY);
    const tr = unprojectNav3D(bounds.maxX, safeMinY);
    const bl = unprojectNav3D(bounds.minX, bounds.maxY);
    const br = unprojectNav3D(bounds.maxX, bounds.maxY);

    const worldMinX = Math.max(-3600, Math.min(tl.x, bl.x) - 240);
    const worldMaxX = Math.min(4600, Math.max(tr.x, br.x) + 240);
    const worldMinY = Math.max(-1500, Math.min(tl.y, tr.y) - 180);
    const worldMaxY = Math.min(2400, Math.max(bl.y, br.y) + 180);

    const minorStep = 60;
    const majorStep = 240;

    const startX = Math.floor(worldMinX / minorStep) * minorStep;
    const startY = Math.floor(worldMinY / minorStep) * minorStep;

    // 1) Minor converging 3D perspective floor tile grid
    ctx.strokeStyle = 'rgba(120, 113, 108, 0.14)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let gx = startX; gx <= worldMaxX; gx += minorStep) {
      const p0 = projectNav3D(gx, worldMinY);
      const p1 = projectNav3D(gx, worldMaxY);
      ctx.moveTo(p0.sx, p0.sy);
      ctx.lineTo(p1.sx, p1.sy);
    }
    for (let gy = startY; gy <= worldMaxY; gy += minorStep) {
      const pL = projectNav3D(worldMinX, gy);
      const pR = projectNav3D(worldMaxX, gy);
      ctx.moveTo(pL.sx, pL.sy);
      ctx.lineTo(pR.sx, pR.sy);
    }
    ctx.stroke();

    // 2) Major structural module 3D perspective lines (every 4 tiles)
    const majorStartX = Math.floor(worldMinX / majorStep) * majorStep;
    const majorStartY = Math.floor(worldMinY / majorStep) * majorStep;

    ctx.strokeStyle = 'rgba(15, 118, 110, 0.22)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    for (let gx = majorStartX; gx <= worldMaxX; gx += majorStep) {
      const p0 = projectNav3D(gx, worldMinY);
      const p1 = projectNav3D(gx, worldMaxY);
      ctx.moveTo(p0.sx, p0.sy);
      ctx.lineTo(p1.sx, p1.sy);
    }
    for (let gy = majorStartY; gy <= worldMaxY; gy += majorStep) {
      const pL = projectNav3D(worldMinX, gy);
      const pR = projectNav3D(worldMaxX, gy);
      ctx.moveTo(pL.sx, pL.sy);
      ctx.lineTo(pR.sx, pR.sy);
    }
    ctx.stroke();

    // 3) Subtle 3D architectural depth fade only at the far top distance
    const depthFade = ctx.createLinearGradient(0, bounds.minY, 0, bounds.minY + fullH * 0.18);
    depthFade.addColorStop(0, 'rgba(230, 226, 216, 0.55)');
    depthFade.addColorStop(1, 'rgba(230, 226, 216, 0)');
    ctx.fillStyle = depthFade;
    ctx.fillRect(bounds.minX, bounds.minY, fullW, fullH * 0.18);
    return;
  }

  // Crisp 2D Top-Down Architectural Floor Grid across 100% of visible bounds
  const minorStep = 50;
  const majorStep = 200;
  const startX = Math.floor(bounds.minX / minorStep) * minorStep;
  const startY = Math.floor(bounds.minY / minorStep) * minorStep;

  ctx.strokeStyle = 'rgba(120, 113, 108, 0.13)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  for (let x = startX; x <= bounds.maxX; x += minorStep) {
    ctx.moveTo(x, bounds.minY);
    ctx.lineTo(x, bounds.maxY);
  }
  for (let y = startY; y <= bounds.maxY; y += minorStep) {
    ctx.moveTo(bounds.minX, y);
    ctx.lineTo(bounds.maxX, y);
  }
  ctx.stroke();

  const majorStartX = Math.floor(bounds.minX / majorStep) * majorStep;
  const majorStartY = Math.floor(bounds.minY / majorStep) * majorStep;
  ctx.strokeStyle = 'rgba(15, 118, 110, 0.18)';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  for (let x = majorStartX; x <= bounds.maxX; x += majorStep) {
    ctx.moveTo(x, bounds.minY);
    ctx.lineTo(x, bounds.maxY);
  }
  for (let y = majorStartY; y <= bounds.maxY; y += majorStep) {
    ctx.moveTo(bounds.minX, y);
    ctx.lineTo(bounds.maxX, y);
  }
  ctx.stroke();
}

function isFlatRoadKind(kind: SceneItemKind): boolean {
  return (
    kind === 'road-straight' ||
    kind === 'road-turn-left' ||
    kind === 'road-turn-right' ||
    kind === 'junction-3' ||
    kind === 'junction-4' ||
    kind === 'hall-floor' ||
    kind === 'corridor-carpet'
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
    coneGrad.addColorStop(0, 'rgba(13, 148, 136, 0.56)');
    coneGrad.addColorStop(1, 'rgba(13, 148, 136, 0)');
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
    : 'rgba(13, 148, 136, 0.22)';
  ctx.beginPath();
  ctx.arc(0, 0, 34, 0, Math.PI * 2);
  ctx.fill();

  // White 3D puck disc
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.arc(0, 0, 23, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = isUTurn ? '#E11D48' : isOffCourse ? '#D97706' : '#0F766E';
  ctx.lineWidth = 3.5;
  ctx.stroke();

  // Rotated crisp navigation chevron inside the puck showing user's real-time phone aim
  ctx.save();
  ctx.rotate(userFacingRad);
  ctx.fillStyle = isUTurn ? '#E11D48' : isOffCourse ? '#F59E0B' : '#0F766E';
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
  const tilt3D = options?.tilt3D ?? true;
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
    // 1) Render flat indoor corridors, hallways & lobby floors in TRUE 3D perspective
    //    using per-item 2x Retina perspective warping (unbounded across the entire full screen!)
    const sortedFlats = [...flatRoads].sort((a, b) => a.y - b.y);
    for (const road of sortedFlats) {
      drawFlatItemPerspective3D(ctx, road, lang);
    }

    // Highlight selected corridor/floor in 3D perspective
    if (options?.selectedItemId) {
      const selRoad = flatRoads.find((r) => r.id === options.selectedItemId);
      if (selRoad) {
        const p = projectNav3D(selRoad.x, selRoad.y);
        const r = (getPaletteItem(selRoad.kind).hitRadius + 10) * selRoad.scale * p.depthScale;
        ctx.save();
        ctx.strokeStyle = '#0D9488';
        ctx.lineWidth = 3.5;
        ctx.setLineDash([10, 8]);
        drawRoundRectPath(
          ctx,
          p.sx - r,
          p.sy - r * TILT_Y_RATIO,
          r * 2,
          r * 2 * TILT_Y_RATIO,
          16
        );
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.restore();
      }
    }

    // 2) Draw 3D upright indoor walls, rooms, doors, lifts, escalators, furniture, arrows & POI labels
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
        ctx.strokeStyle = '#0D9488';
        ctx.lineWidth = 3 / effScale;
        ctx.setLineDash([10 / effScale, 8 / effScale]);
        drawRoundRectPath(ctx, -r, -r, r * 2, r * 2, 14 / effScale);
        ctx.stroke();
        ctx.setLineDash([]);
      }
      ctx.restore();
    }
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
        ctx.strokeStyle = '#0D9488';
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
