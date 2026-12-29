import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import type { NodeType, WayfindingEdge, WayfindingNode } from './types';

export type Language = 'ms' | 'en';

const LANG_STORAGE_KEY = 'pathfinder_lang_v1';

export const TURN_INSTRUCTION_PAIRS: Array<{ ms: string; en: string }> = [
  { ms: 'Terus', en: 'Go straight' },
  { ms: 'Belok kiri', en: 'Turn left' },
  { ms: 'Belok kanan', en: 'Turn right' },
  { ms: 'Serong kiri', en: 'Bear left' },
  { ms: 'Serong kanan', en: 'Bear right' },
  { ms: 'Naik tangga', en: 'Go up the stairs' },
  { ms: 'Turun tangga', en: 'Go down the stairs' },
  { ms: 'Naik lif', en: 'Take the lift up' },
  { ms: 'Turun lif', en: 'Take the lift down' },
  { ms: 'Melintas halaman', en: 'Cross the courtyard' },
];

/**
 * Translates built-in Bahasa Melayu/English turn instructions cleanly into the active language,
 * while preserving any custom free-text instruction typed by the builder.
 */
export function translateInstruction(instruction: string, lang: Language): string {
  const trimmed = instruction.trim();
  const lower = trimmed.toLowerCase();
  const match = TURN_INSTRUCTION_PAIRS.find(
    (p) => p.ms.toLowerCase() === lower || p.en.toLowerCase() === lower
  );
  if (match) return match[lang];
  return trimmed;
}

const SAMPLE_NODE_EN: Record<string, { msName: string; name: string; note: string }> = {
  'pintu-utama': {
    msName: 'Pintu Utama Kampus',
    name: 'Campus Main Gate',
    note: 'Beside the security guardhouse & main campus directory sign',
  },
  'parkir-selatan': {
    msName: 'Parkir Pelawat Selatan',
    name: 'South Visitor Parking',
    note: 'Near the ticket kiosk & covered pedestrian walkway entrance',
  },
  'lobi-blok-a': {
    msName: 'Lobi Utama Blok A',
    name: 'Block A Main Lobby',
    note: 'Information counter on the left, main building directory straight ahead',
  },
  'simpang-lif-a': {
    msName: 'Simpang Lif A & Tangga',
    name: 'Lift A & Staircase Junction',
    note: 'Two passenger lifts on the right, open staircase on the left',
  },
  'dataran-ilmu': {
    msName: 'Dataran Ilmu Berbumbung',
    name: 'Dataran Ilmu Covered Courtyard',
    note: 'Glass-roofed courtyard pavilion with rows of stone benches in the center',
  },
  'dewan-besar': {
    msName: 'Dewan Besar Tun Razak',
    name: 'Tun Razak Main Auditorium',
    note: 'Wide entrance steps leading to tall double glass doors under the main canopy',
  },
  'perpustakaan-pusat': {
    msName: 'Perpustakaan Pusat',
    name: 'Central Library',
    note: 'Automatic glass sliding doors with the book drop counter on the right',
  },
};

const SAMPLE_EDGE_NOTE_EN: Record<string, string> = {
  'edge-pintu-utama-lobi-blok-a': 'Follow the covered walkway straight into the main lobby',
  'edge-lobi-blok-a-pintu-utama': 'Exit through the front doors heading toward the guardhouse',
  'edge-parkir-selatan-dataran-ilmu': 'Follow the covered walkway straight to the glass-roofed courtyard',
  'edge-dataran-ilmu-parkir-selatan': 'Take the south covered walkway back to visitor parking',
  'edge-parkir-selatan-lobi-blok-a': 'Use the garden-side footpath straight to Block A Lobby',
  'edge-lobi-blok-a-parkir-selatan': 'Exit via the side doors toward South Visitor Parking',
  'edge-lobi-blok-a-simpang-lif-a': 'Walk past the information desk on your left until you reach the lift lobby',
  'edge-simpang-lif-a-lobi-blok-a': 'Head back down the tiled corridor toward the information counter',
  'edge-lobi-blok-a-dataran-ilmu': 'Exit through the left glass doors into Dataran Ilmu Courtyard',
  'edge-dataran-ilmu-lobi-blok-a': 'Enter Block A glass doors facing the information counter',
  'edge-simpang-lif-a-dewan-besar': 'Follow the corridor beside the lift doors straight to the Main Auditorium steps',
  'edge-dewan-besar-simpang-lif-a': 'Go down the steps and enter the corridor toward Lift A',
  'edge-simpang-lif-a-dataran-ilmu': 'Walk down the short steps into the glass-roofed courtyard',
  'edge-dataran-ilmu-simpang-lif-a': 'Head up the corridor beside the columns toward Lift A',
  'edge-dataran-ilmu-perpustakaan-pusat': 'Cross the stone bench courtyard straight to the automatic library doors',
  'edge-perpustakaan-pusat-dataran-ilmu': 'Exit the library doors straight back to Dataran Ilmu Courtyard',
};

export function localizeMapName(mapName: string, lang: Language): string {
  if (lang === 'en') {
    if (mapName === 'Kampus Utama Seri Ilmu') return 'Seri Ilmu Main Campus';
    if (mapName === 'Peta Diimport') return 'Imported Map';
  }
  return mapName;
}

export function localizeNode(node: WayfindingNode, lang: Language): WayfindingNode {
  if (lang === 'ms') return node;
  const en = SAMPLE_NODE_EN[node.id];
  if (!en || node.name !== en.msName) return node;
  return {
    ...node,
    name: en.name,
    note: node.note ? en.note : node.note,
  };
}

export function localizeEdge(edge: WayfindingEdge, lang: Language): WayfindingEdge {
  if (lang === 'ms') {
    return {
      ...edge,
      instruction: translateInstruction(edge.instruction, 'ms'),
    };
  }
  const enNote = SAMPLE_EDGE_NOTE_EN[edge.id];
  return {
    ...edge,
    instruction: translateInstruction(edge.instruction, 'en'),
    note: enNote ?? edge.note,
  };
}

export function getNodeTypeLabel(type: NodeType, lang: Language): string {
  const labels: Record<Language, Record<NodeType, string>> = {
    ms: {
      start: 'Titik Mula',
      junction: 'Simpang / Mercu Tanda',
      destination: 'Destinasi',
    },
    en: {
      start: 'Start Point',
      junction: 'Junction / Landmark',
      destination: 'Destination',
    },
  };
  return labels[lang][type];
}

export const translations = {
  ms: {
    appTitle: 'PathFinder — Pandu Arah Tanpa GPS',
    navVisitor: 'Pelawat',
    navBuilder: 'Pembina',
    // Visitor Mode
    gpsFreeTagline: 'Pandu Arah Berjalan Kaki Tanpa GPS',
    whereToHeading: 'Ke mana anda ingin pergi?',
    loadJsonBtn: 'Muat Peta JSON',
    jsonLoadedToast: (nodes: number, edges: number) =>
      `Peta JSON dimuatkan: ${nodes} nod & ${edges} laluan dipaparkan pada kanvas.`,
    jsonLoadError: 'Fail JSON peta tidak sah. Pastikan ia fail eksport PathFinder.',
    qrDetectedPrefix: 'Lokasi dikesan melalui Kod QR:',
    qrDetectedSub: 'Pilih destinasi di bawah untuk memulakan panduan langkah demi langkah.',
    startPointLabel: 'Titik Mula Anda',
    scanQrBtn: 'Imbas Kod QR',
    qrScannerTitle: 'Imbas Kod QR Lokasi',
    qrScannerHint:
      'Halakan kamera ke poster Kod QR PathFinder untuk menetapkan titik mula anda secara automatik.',
    qrScannerUploadPhoto: 'Atau pilih gambar Kod QR',
    qrScannerStartingCamera: 'Membuka kamera belakang...',
    qrScannerCameraError:
      'Kamera tidak dapat diakses. Sila benarkan izin kamera pada pelayar atau pilih gambar Kod QR.',
    qrScannerNotFoundError: (raw: string) =>
      `Kod QR dikesan ("${raw}"), tetapi lokasi tidak ditemui dalam pelan peta semasa.`,
    qrScannerPhotoNoQr: 'Tiada Kod QR sah dikesan dalam gambar yang dipilih.',
    closeBtn: 'Tutup',
    landmarkPrefix: 'Mercu tanda:',
    selectDestinationLabel: 'Pilih Destinasi',
    searchDestinationPlaceholder: 'Cari destinasi (cth: Dewan Besar, Perpustakaan)...',
    clearSearchAria: 'Kosongkan carian destinasi',
    destinationListAria: 'Senarai destinasi',
    noMatchingDest: 'Tiada destinasi sepadan ditemui.',
    shortestPathComputed: 'Laluan Terpendek Dikira',
    metersUnit: 'meter',
    metersShort: 'm',
    stepsUnit: 'langkah',
    stopsUnit: 'hentian',
    startNavigationBtn: 'Mula Pandu Arah Sekarang',
    noRouteFoundA: 'Tiada sambungan laluan ditemui antara',
    noRouteFoundAnd: 'dan',
    noRouteFoundB: 'Sila semak sambungan graf dalam Mod Pembina.',
    currentStartPreview: 'Pelan Kanvas Titik Mula Semasa',
    // Arrival
    destinationReached: 'Destinasi Dicapai',
    stepOf: (curr: number, total: number) => `Langkah ${curr} daripada ${total}`,
    youHaveArrived: (name: string) => `Anda Telah Tiba di ${name}`,
    arrivalSketchCaption: (name: string) => `Pelan ketibaan — ${name}`,
    locationCueLabel: 'Petunjuk Lokasi',
    totalDistanceLabel: 'Jumlah Jarak',
    estimatedStepsLabel: 'Anggaran Langkah',
    findAnotherDestBtn: 'Cari Destinasi Lain',
    backToPrevStepBtn: 'Kembali ke Langkah Sebelumnya',
    // Active Navigation
    changeRouteBtn: 'Tukar Laluan',
    fromToLabel: (from: string, to: string) => `Dari ${from} ke ${to}`,
    confirmLocationCaption: (name: string) => `Sahkan simpang semasa: ${name}`,
    landmarkHereLabel: 'Mercu Tanda Di Sini',
    nextRouteGuideLabel: 'Panduan Laluan Seterusnya',
    prevStepBtn: 'Sebelumnya',
    prevStepAria: 'Langkah sebelumnya',
    nextStepBtn: 'Seterusnya (Dah sampai sini)',
    routeSequenceTitle: (count: number) => `Turutan Simpang (${count})`,
    // Schematic
    schematicTitle: 'Pelan Skematik Graf Simpang',
    schematicCount: (nodes: number, edges: number) => `${nodes} nod · ${edges} laluan`,
    legendStart: 'Titik Mula',
    legendJunction: 'Simpang',
    legendDestination: 'Destinasi',
    legendCurrent: 'Lokasi Semasa',
    // Compass
    compassTitle: 'Penunjuk Kompas Arah',
    compassTargetPrefix: 'Sasaran',
    compassLive: 'Sensor langsung',
    compassSim: 'Mod simulasi',
    enableCompassBtn: 'Aktifkan Kompas',
    alignBtn: 'Selaras',
    alignTitle: 'Selaraskan simulasi ke arah sasaran',
    headingGuidanceLabel: 'Panduan Haluan',
    yourHeadingLabel: 'Haluan Anda',
    targetBearingLabel: 'Bearing Sasaran',
    compassSimSliderLabel: 'Simulasi Kompas (Ujian Desktop / Manual)',
    compassManualSliderLabel: 'Ubah Suai Manual',
    compassDeniedNote:
      'Akses sensor kompas ditolak. Gunakan gelangsar di atas untuk simulasi arah.',
    // Live Step Counter & Gyro Sensor
    stepSensorTitle: 'Pengira Langkah Sensor (Gyro & Akselerometer)',
    stepSensorActive: 'Sensor gerakan aktif',
    stepSensorStandby: 'Sedia (telefon / +1 manual)',
    stepSensorStartBtn: 'Aktifkan Sensor Langkah',
    stepSensorPauseBtn: 'Jeda Sensor',
    stepSensorResetBtn: 'Set Semula',
    stepSensorManualBtn: '+1 Langkah',
    stepSensorDeniedNote:
      'Izin sensor gerakan ditolak. Anda masih boleh ketik +1 Langkah secara manual.',
    stepSensorRemaining: (m: number) => `~${m}m lagi`,
    stepSensorReached: 'Jarak simpang dicapai — tekan Seterusnya apabila tiba!',
    builderWalkMeasureTitle: 'Ukur Jarak Secara Berjalan (Sensor Telefon)',
    builderWalkMeasureDesc:
      'Tekan Mula Kira dan berjalan dari nod mula ke nod seterusnya — langkah & meter diisi automatik.',
    builderWalkStartBtn: 'Mula Kira Langkah',
    builderWalkStopBtn: 'Berhenti Kira',
    // Mandatory 1st Init QR Direction Calibration
    qrCalibrateBadge: 'Kunci Arah Mula · Wajib Sebelum Berjalan',
    qrCalibrateHeading: 'Hadapkan Telefon ke Poster QR Sekarang',
    qrCalibrateDesc: (nodeName: string) =>
      `Berdiri di lokasi QR "${nodeName}" seperti bertanda pada peta 3D di bawah. Hadapkan badan dan telefon tegak terus ke arah poster QR yang baru diimbas untuk menetapkan arah kompas & gyro pertama anda.`,
    qrCalibrateChecklist1: 'Berdiri tepat di hadapan poster Kod QR yang diimbas.',
    qrCalibrateChecklist2: 'Pegang telefon tegak menghadap poster QR tersebut.',
    qrCalibrateChecklist3: 'Tekan butang di bawah — gyro, kompas & pengira langkah akan dikunci serta-merta.',
    qrCalibrateFacingLabel: 'Arah Kunci Poster QR',
    qrCalibrateConfirmBtn: 'Sahkan — Saya Sedang Mengadap Poster QR',
    qrCalibrateBackBtn: 'Kembali',
    qrCalibratedNote: 'Arah gyro dikunci mengikut poster QR',
    qrRecalibrateBtn: 'Selaras QR',
    facingAlignBtnTitle: 'Tetapkan Arah Telefon (Mengadap QR / Laluan Depan)',
    facingAlignHeading: 'Ke arah mana telefon anda menghadap?',
    facingAlignSub: 'Pilih satu untuk melaras arah kompas & gyro telefon anda dengan tepat.',
    facingQrBtn: 'Saya Mengadap QR',
    facingQrSub: 'Telefon menghala tepat ke poster QR',
    facingAheadBtn: 'Laluan Di Depan Saya',
    facingAheadSub: (dest?: string) =>
      dest ? `Mengadap laluan terus ke ${dest}` : 'Mengadap laluan lurus di hadapan',
    facingLockedToast: (mode: 'qr' | 'ahead', deg: string) =>
      mode === 'qr'
        ? `Arah dikunci: Mengadap QR (${deg})`
        : `Arah dikunci: Laluan Depan (${deg})`,
    // Hands-Free Auto-Advance & Voice Guidance
    handsFreeActive: 'Mod Jalan Automatik Aktif',
    handsFreeSub: 'Terus berjalan — arahan simpang bertukar automatik',
    handsFreeVoiceOn: 'Suara Aktif',
    handsFreeVoiceOff: 'Senyap',
    handsFreeApproaching: (meters: number, nextInstr: string, nextName: string) =>
      `Dalam ~${meters}m di ${nextName}: ${nextInstr}`,
    handsFreeApproachingArrival: (meters: number, destName: string) =>
      `Dalam ~${meters}m anda akan tiba di ${destName}`,
    handsFreeAutoSwitched: (name: string) =>
      `Simpang "${name}" dicapai — arahan seterusnya dikemas kini automatik`,
    handsFreeTestWalkBtn: 'Simulasi +5 Langkah',
    handsFreeManualFallback: 'Lompat manual',
    // Off-Course Nav-App Direction Correction
    offCourseBadge: 'Tersasar Arah',
    offCourseTurnRight: (deg: number) => `Pusing Kanan ${deg}° untuk kembali ke laluan`,
    offCourseTurnLeft: (deg: number) => `Pusing Kiri ${deg}° untuk kembali ke laluan`,
    offCourseUTurn: 'Arah bertentangan — Pusing Balik 180° sekarang',
    offCourseVoiceRight: (deg: number) => `Tersasar arah. Sila pusing kanan ${deg} darjah.`,
    offCourseVoiceLeft: (deg: number) => `Tersasar arah. Sila pusing kiri ${deg} darjah.`,
    offCourseVoiceUTurn: 'Tersasar arah. Sila pusing balik ke arah bertentangan.',
    onCourseBadge: 'Arah Tepat · Teruskan Berjalan',
    offCourseTestHint: 'Uji Tersasar',
    // Per-Junction Interactive Landmark & Turn Asking Prompt (Yes / No)
    junctionCheckBadge: 'Semak Simpang',
    junctionCheckYes: 'Ya',
    junctionCheckNo: 'Tidak',
    junctionCheckSeeLandmark: (landmark: string, side: 'left' | 'right' | 'ahead') =>
      side === 'left'
        ? `Adakah anda nampak ${landmark} di sebelah kiri?`
        : side === 'right'
        ? `Adakah anda nampak ${landmark} di sebelah kanan?`
        : `Adakah anda nampak ${landmark} di hadapan?`,
    junctionCheckAtNode: (nodeName: string) => `Adakah anda kini berada di ${nodeName}?`,
    junctionCheckLandmarkConfirmedVoice: 'Disahkan. Teruskan berjalan mengikut laluan.',
    junctionCheckLandmarkNoTitle: 'Belum nampak mercu tanda ini?',
    junctionCheckLandmarkNoHint:
      'Cuba pusing sekeliling perlahan-lahan, laraskan arah telefon, atau undur ke simpang sebelumnya.',
    junctionCheckRecalibrateBtn: 'Laras Arah',
    junctionCheckBackStepBtn: 'Simpang Sebelum',
    junctionCheckAskAgainBtn: 'Semak Semula',
    junctionCheckTurnPrompt: (nextName: string, action: 'left' | 'right' | 'other', instr: string) =>
      action === 'left'
        ? `Sudah jalan lagi — anda sudah sampai ke ${nextName} dan telah belok kiri?`
        : action === 'right'
        ? `Sudah jalan lagi — anda sudah sampai ke ${nextName} dan telah belok kanan?`
        : `Sudah jalan lagi — anda sudah sampai ke ${nextName} (${instr})?`,
    junctionCheckKeepWalkingHint: (meters: number) =>
      `Teruskan berjalan ~${meters}m lagi. Tekan Ya sebaik sahaja anda sampai & belok.`,
    junctionCheckReadyYesBtn: 'Ya, Sudah Sampai & Belok',
    junctionCheckCollapsedLabel: 'Soalan Simpang (Ya / Tidak)',
    // Canvas Scene Editor
    canvasEditorTitle: 'Kanvas Pelan Simpang (Pilih & Seret Item)',
    canvasItemsUnit: 'item',
    canvasDragHint: 'Ketik item di bawah, kemudian seret pada kanvas',
    canvasClearBtn: 'Kosongkan',
    canvasDuplicateBtn: 'Salin',
    canvasDeleteItemBtn: 'Padam',
    canvasRotateLabel: 'Pusing',
    canvasScaleLabel: 'Saiz',
    canvasLabelPlaceholder: 'Taip label teks pada item ini (cth: Lif A, Pintu Utama)...',
    paletteRoads: 'Koridor & Lantai',
    paletteObjects: 'Item Bangunan',
    paletteArrows: 'Anak Panah Arah',
    paletteLabels: 'Label Teks',
    // Builder Header & Tabs
    builderModeLabel: 'Mod Pembina Kanvas & JSON',
    storageJsonLocal: 'Simpanan Tempatan JSON (Tanpa Pangkalan Data)',
    builderPageTitle: 'Pembina Pelan Simpang Kanvas',
    saveLocalJsonBtn: 'Simpan JSON',
    tabNodes: 'Nod & Kanvas',
    tabEdges: 'Sambung Laluan',
    tabQr: 'Kod QR',
    tabData: 'Eksport & JSON',
    // Builder Node Form
    editNodeHeading: (id: string) => `Sunting Nod: ${id}`,
    addNodeHeading: 'Tambah Nod Simpang Baharu',
    cancelEditBtn: 'Batal Suntingan',
    nodeNameLabel: 'Nama Lokasi / Simpang',
    nodeNamePlaceholder: 'cth: Simpang Lif B, Dewan Kuliah 2',
    nodeTypeLabel: 'Jenis Nod',
    nodeTypeStartOpt: 'Titik Mula (Pintu Masuk / Kod QR)',
    nodeTypeJunctionOpt: 'Simpang / Mercu Tanda',
    nodeTypeDestOpt: 'Destinasi Akhir',
    bearingHeadingLabel: 'Arah Kompas Hadapan (Bearing)',
    captureHeadingBtn: (deg: string) => `Tangkap Arah Semasa (${deg})`,
    nodeNoteLabel: 'Nota Mercu Tanda (Pilihan)',
    nodeNotePlaceholder: 'cth: Sebelah pondok pengawal keselamatan & papan direktori',
    saveNodeChangesBtn: 'Simpan Perubahan Nod',
    saveNodeNewBtn: 'Simpan Nod ke Peta',
    nodeListTitle: (count: number) => `Senarai Nod (${count})`,
    clickEditHint: 'Klik sunting untuk ubah kanvas',
    editAria: (name: string) => `Sunting ${name}`,
    deleteAria: (name: string) => `Padam ${name}`,
    // Builder Edge Form
    connectNodesHeading: 'Sambungkan Dua Nod Bersebelahan',
    connectNodesSub:
      'Laluan disimpan dalam fail JSON graf. Algoritma Dijkstra akan mengira laluan terpendek secara automatik.',
    fromNodeLabel: 'Dari Nod',
    toNodeLabel: 'Ke Nod',
    distanceMetersLabel: 'Anggaran Jarak (Meter)',
    distanceStepsLabel: 'Anggaran Langkah',
    turnInstructionLabel: 'Arahan Pusingan',
    customInstructionPlaceholder: 'Atau taip arahan khas...',
    turnBearingLabel: 'Arah Laluan (turnBearing)',
    useCompassBtn: (deg: string) => `Guna Kompas (${deg})`,
    edgeNoteLabel: 'Nota Panduan Tambahan (Pilihan)',
    edgeNotePlaceholder: 'cth: Ikut koridor berbumbung di sebelah kiri kafe',
    bidirectionalTitle: 'Laluan Dua Hala (Automatik ±180°)',
    bidirectionalDesc: (revDeg: string, revInstr: string) =>
      `Cipta laluan balik secara automatik: arah ${revDeg} · arahan "${revInstr}"`,
    saveEdgeBtn: 'Simpan Sambungan Laluan',
    edgeListTitle: (count: number) => `Senarai Sambungan Laluan (${count})`,
    deleteEdgeAria: 'Padam sambungan laluan',
    // Builder Toasts
    toastCompassCaptured: (deg: string, cardinal: string) =>
      `Arah kompas direkod: ${deg} ${cardinal}`,
    toastNodeUpdated: (name: string) => `Nod "${name}" & kanvas dikemas kini.`,
    toastNodeAdded: (name: string) => `Nod "${name}" ditambah ke peta.`,
    toastNodeDeleted: (name: string) => `Nod "${name}" dan laluan berkait dipadam.`,
    toastEdgeSameError: 'Sila pilih dua nod yang berbeza untuk disambungkan.',
    toastEdgeBidiSaved: 'Laluan dua hala berjaya disambung (±180° automatik).',
    toastEdgeOneWaySaved: 'Laluan sehala berjaya ditambah.',
    toastEdgeDeleted: 'Sambungan laluan dipadam.',
    toastMapNameUpdated: 'Nama peta dikemas kini.',
    toastJsonExported: 'Fail peta JSON berjaya disimpan ke peranti anda.',
    toastJsonCopied: 'Teks JSON disalin ke papan keratan.',
    toastJsonImported: (nodes: number, edges: number) =>
      `Import berjaya: ${nodes} nod & ${edges} laluan.`,
    toastJsonInvalid: 'Fail JSON tidak sah.',
    toastSampleRestored: 'Peta sampel Kampus Utama Seri Ilmu dipulihkan.',
    // QR Generator
    qrEmpty: 'Tambah sekurang-kurangnya satu Titik Mula atau Simpang untuk menjana kod QR.',
    qrHeading: 'Penjana Kod QR Titik Mula & Simpang',
    qrSub:
      'Cetak dan tampal poster kod QR di lokasi fizikal. Pelawat yang mengimbas kod akan terus memulakan pandu arah dari nod ini.',
    qrSelectLabel: 'Pilih Lokasi Kod QR',
    qrPosterHeader: 'PathFinder · Imbas Untuk Arah',
    qrGenerating: 'Menjana QR...',
    qrAutoUrlLabel: 'Pautan Automatik QR',
    qrCopyTitle: 'Salin pautan',
    qrDownloadPngBtn: 'Muat Turun Poster PNG',
    qrPrintBtn: 'Cetak Kod QR',
    qrTestVisitorBtn: 'Uji Pautan Ini dalam Mod Pelawat',
    qrPosterSubtitle: 'Pandu Arah Berjalan Kaki Tanpa GPS',
    qrPosterInstruction: 'Imbas kod QR ini untuk mula pandu arah dari sini',
    // Data & JSON Tab
    mapNameLabel: 'Nama Peta / Bangunan',
    mapNamePlaceholder: 'cth: Blok A Hospital, Kampus Utama',
    saveMapNameBtn: 'Simpan Nama',
    backupHeading: 'Simpan & Muat Fail Peta JSON',
    backupSub:
      'Semua simpang, susun atur item kanvas (jalan, pintu, lif, kerusi, anak panah), dan sambungan laluan disimpan sebagai satu fail JSON yang ringan — tiada pangkalan data diperlukan.',
    exportJsonBtn: 'Muat Turun JSON',
    importJsonBtn: 'Muat Naik JSON',
    copyJsonBtn: 'Salin JSON',
    restoreSampleBtn: 'Pulihkan Peta Sampel',
    jsonWorkflowHeading: 'Cara Aliran Kerja JSON ke Kanvas',
    jsonWorkflowStep1:
      'Dalam tab Nod & Kanvas, pilih item (jalan lurus, belok kiri/kanan, simpang 3/4, pintu, kerusi, lif, anak panah) dan seret susun pada kanvas.',
    jsonWorkflowStep2:
      'Sambungkan nod dalam tab Sambung Laluan, kemudian tekan Muat Turun JSON untuk simpan fail peta secara tempatan.',
    jsonWorkflowStep3:
      'Pelawat boleh tekan Muat Peta JSON dalam Mod Pelawat (atau imbas Kod QR) dan semua ilustrasi simpang akan dilukis terus ke atas kanvas HTML5.',
    jsonLivePreviewHeading: 'Pratonton Data JSON Semasa',
  },
  en: {
    appTitle: 'PathFinder — GPS-Free Walking Wayfinder',
    navVisitor: 'Visitor',
    navBuilder: 'Builder',
    // Visitor Mode
    gpsFreeTagline: 'GPS-Free Indoor & Campus Walking Guide',
    whereToHeading: 'Where would you like to go?',
    loadJsonBtn: 'Load Map JSON',
    jsonLoadedToast: (nodes: number, edges: number) =>
      `Map JSON loaded: ${nodes} nodes & ${edges} paths rendered on canvas.`,
    jsonLoadError: 'Invalid map JSON file. Please pick a PathFinder JSON export.',
    qrDetectedPrefix: 'Starting point detected via QR Code:',
    qrDetectedSub: 'Choose your destination below to begin step-by-step guidance.',
    startPointLabel: 'Your Starting Point',
    scanQrBtn: 'Scan QR Code',
    qrScannerTitle: 'Scan Location QR Code',
    qrScannerHint:
      'Point your camera at a PathFinder QR poster to auto-load your starting point.',
    qrScannerUploadPhoto: 'Or pick a QR photo',
    qrScannerStartingCamera: 'Opening rear camera...',
    qrScannerCameraError:
      'Unable to access the camera. Please grant camera permission or upload a QR photo.',
    qrScannerNotFoundError: (raw: string) =>
      `QR detected ("${raw}"), but that location was not found in the current map.`,
    qrScannerPhotoNoQr: 'No valid QR code detected in the selected photo.',
    closeBtn: 'Close',
    landmarkPrefix: 'Landmark:',
    selectDestinationLabel: 'Select Destination',
    searchDestinationPlaceholder: 'Search destination (e.g. Main Auditorium, Library)...',
    clearSearchAria: 'Clear destination search',
    destinationListAria: 'Destination list',
    noMatchingDest: 'No matching destinations found.',
    shortestPathComputed: 'Shortest Path Calculated',
    metersUnit: 'meters',
    metersShort: 'm',
    stepsUnit: 'steps',
    stopsUnit: 'stops',
    startNavigationBtn: 'Start Wayfinding Now',
    noRouteFoundA: 'No connected walking path found between',
    noRouteFoundAnd: 'and',
    noRouteFoundB: 'Please check graph edges in Builder Mode.',
    currentStartPreview: 'Current Starting Point Canvas',
    // Arrival
    destinationReached: 'Destination Reached',
    stepOf: (curr: number, total: number) => `Step ${curr} of ${total}`,
    youHaveArrived: (name: string) => `You Have Arrived at ${name}`,
    arrivalSketchCaption: (name: string) => `Arrival canvas — ${name}`,
    locationCueLabel: 'Landmark Cue',
    totalDistanceLabel: 'Total Distance',
    estimatedStepsLabel: 'Estimated Steps',
    findAnotherDestBtn: 'Find Another Destination',
    backToPrevStepBtn: 'Back to Previous Step',
    // Active Navigation
    changeRouteBtn: 'Change Route',
    fromToLabel: (from: string, to: string) => `From ${from} to ${to}`,
    confirmLocationCaption: (name: string) => `Confirm your junction: ${name}`,
    landmarkHereLabel: 'Landmark Here',
    nextRouteGuideLabel: 'Next Segment Guide',
    prevStepBtn: 'Previous',
    prevStepAria: 'Previous step',
    nextStepBtn: "Next (I'm here)",
    routeSequenceTitle: (count: number) => `Junction Sequence (${count})`,
    // Schematic
    schematicTitle: 'Junction Graph Schematic',
    schematicCount: (nodes: number, edges: number) => `${nodes} nodes · ${edges} paths`,
    legendStart: 'Start Point',
    legendJunction: 'Junction',
    legendDestination: 'Destination',
    legendCurrent: 'Current Location',
    // Compass
    compassTitle: 'Live Direction Compass',
    compassTargetPrefix: 'Target',
    compassLive: 'Live sensor',
    compassSim: 'Simulation mode',
    enableCompassBtn: 'Enable Compass',
    alignBtn: 'Align',
    alignTitle: 'Align simulation to target bearing',
    headingGuidanceLabel: 'Heading Guidance',
    yourHeadingLabel: 'Your Heading',
    targetBearingLabel: 'Target Bearing',
    compassSimSliderLabel: 'Compass Simulation (Desktop / Manual Testing)',
    compassManualSliderLabel: 'Manual Override',
    compassDeniedNote:
      'Compass sensor permission denied. Use the slider above to simulate heading.',
    // Live Step Counter & Gyro Sensor
    stepSensorTitle: 'Live Step Counter (Gyro & Accelerometer)',
    stepSensorActive: 'Motion sensor live',
    stepSensorStandby: 'Ready (walk or +1 manual)',
    stepSensorStartBtn: 'Enable Step Sensor',
    stepSensorPauseBtn: 'Pause Sensor',
    stepSensorResetBtn: 'Reset',
    stepSensorManualBtn: '+1 Step',
    stepSensorDeniedNote:
      'Motion sensor permission denied. You can still tap +1 Step manually.',
    stepSensorRemaining: (m: number) => `~${m}m left`,
    stepSensorReached: 'Target distance walked — tap Next when you see the landmark!',
    builderWalkMeasureTitle: 'Walk-to-Measure Distance (Device Sensor)',
    builderWalkMeasureDesc:
      'Tap Start Counting and walk from start node to target node — steps & meters auto-fill.',
    builderWalkStartBtn: 'Start Counting Steps',
    builderWalkStopBtn: 'Stop Counting',
    // Mandatory 1st Init QR Direction Calibration
    qrCalibrateBadge: 'Initial Direction Lock · Required First Step',
    qrCalibrateHeading: 'Face the QR Poster to Lock Your Direction',
    qrCalibrateDesc: (nodeName: string) =>
      `Stand at the "${nodeName}" QR scan point shown on the 3D map below. Face the QR poster straight on and point your phone directly at it to lock your initial gyroscope & compass heading.`,
    qrCalibrateChecklist1: 'Stand directly in front of the QR poster you scanned.',
    qrCalibrateChecklist2: 'Hold your phone upright pointing straight at the QR code.',
    qrCalibrateChecklist3: 'Tap confirm below — your gyro heading & step counter will lock and start immediately.',
    qrCalibrateFacingLabel: 'QR Poster Reference Bearing',
    qrCalibrateConfirmBtn: "Confirm — I'm Facing the QR Poster Now",
    qrCalibrateBackBtn: 'Back',
    qrCalibratedNote: 'Gyro locked to QR poster direction',
    qrRecalibrateBtn: 'Re-align QR',
    facingAlignBtnTitle: 'Set Phone Direction (Facing QR / Way Ahead)',
    facingAlignHeading: 'Which way is your phone facing?',
    facingAlignSub: 'Choose one so your phone knows its exact direction relative to the QR.',
    facingQrBtn: "I'm Facing QR",
    facingQrSub: 'Phone pointing directly at the QR poster',
    facingAheadBtn: 'Way in Front of Me',
    facingAheadSub: (dest?: string) =>
      dest ? `Facing path ahead toward ${dest}` : 'Facing straight down the path ahead',
    facingLockedToast: (mode: 'qr' | 'ahead', deg: string) =>
      mode === 'qr'
        ? `Direction locked: Facing QR (${deg})`
        : `Direction locked: Way Ahead (${deg})`,
    // Hands-Free Auto-Advance & Voice Guidance
    handsFreeActive: 'Hands-Free Auto-Walk Active',
    handsFreeSub: 'Just walk — directions update automatically at each junction',
    handsFreeVoiceOn: 'Voice On',
    handsFreeVoiceOff: 'Muted',
    handsFreeApproaching: (meters: number, nextInstr: string, nextName: string) =>
      `In ~${meters}m at ${nextName}: ${nextInstr}`,
    handsFreeApproachingArrival: (meters: number, destName: string) =>
      `In ~${meters}m you will arrive at ${destName}`,
    handsFreeAutoSwitched: (name: string) =>
      `Reached "${name}" — next junction direction updated automatically`,
    handsFreeTestWalkBtn: 'Simulate +5 Steps',
    handsFreeManualFallback: 'Manual jump',
    // Off-Course Nav-App Direction Correction
    offCourseBadge: 'Off-Course Alert',
    offCourseTurnRight: (deg: number) => `Turn Right ${deg}° to get back on path`,
    offCourseTurnLeft: (deg: number) => `Turn Left ${deg}° to get back on path`,
    offCourseUTurn: 'Wrong way — Make a 180° U-turn now',
    offCourseVoiceRight: (deg: number) => `Off course. Please turn right ${deg} degrees.`,
    offCourseVoiceLeft: (deg: number) => `Off course. Please turn left ${deg} degrees.`,
    offCourseVoiceUTurn: 'Off course. Please make a U-turn.',
    onCourseBadge: 'On Track · Keep Walking',
    offCourseTestHint: 'Test Drift',
    // Per-Junction Interactive Landmark & Turn Asking Prompt (Yes / No)
    junctionCheckBadge: 'Junction Check',
    junctionCheckYes: 'Yes',
    junctionCheckNo: 'No',
    junctionCheckSeeLandmark: (landmark: string, side: 'left' | 'right' | 'ahead') =>
      side === 'left'
        ? `Do you see the ${landmark} on your left?`
        : side === 'right'
        ? `Do you see the ${landmark} on your right?`
        : `Do you see the ${landmark} ahead of you?`,
    junctionCheckAtNode: (nodeName: string) => `Are you currently at ${nodeName}?`,
    junctionCheckLandmarkConfirmedVoice: 'Confirmed. Keep walking along the path.',
    junctionCheckLandmarkNoTitle: "Can't see this landmark yet?",
    junctionCheckLandmarkNoHint:
      'Look around slowly, recalibrate your phone direction, or go back to the previous junction.',
    junctionCheckRecalibrateBtn: 'Align Phone',
    junctionCheckBackStepBtn: 'Prev Junction',
    junctionCheckAskAgainBtn: 'Check Again',
    junctionCheckTurnPrompt: (nextName: string, action: 'left' | 'right' | 'other', instr: string) =>
      action === 'left'
        ? `Walked further — have you reached ${nextName} and turned left?`
        : action === 'right'
        ? `Walked further — have you reached ${nextName} and turned right?`
        : `Walked further — have you reached ${nextName} (${instr})?`,
    junctionCheckKeepWalkingHint: (meters: number) =>
      `Keep walking ~${meters}m ahead. Tap Yes once you reach the junction & turn.`,
    junctionCheckReadyYesBtn: "Yes, I've Reached & Turned",
    junctionCheckCollapsedLabel: 'Junction Check (Yes / No)',
    // Canvas Scene Editor
    canvasEditorTitle: 'Junction Canvas Scene (Pick & Drag Items)',
    canvasItemsUnit: 'items',
    canvasDragHint: 'Tap an item below, then drag on canvas',
    canvasClearBtn: 'Clear',
    canvasDuplicateBtn: 'Duplicate',
    canvasDeleteItemBtn: 'Delete',
    canvasRotateLabel: 'Rotate',
    canvasScaleLabel: 'Size',
    canvasLabelPlaceholder: 'Type label text for this item (e.g. Lift A, Main Door)...',
    paletteRoads: 'Corridors & Floors',
    paletteObjects: 'Indoor Items',
    paletteArrows: 'Direction Arrows',
    paletteLabels: 'Text Labels',
    // Builder Header & Tabs
    builderModeLabel: 'Canvas & JSON Map Builder',
    storageJsonLocal: 'Local JSON Storage (No Database Needed)',
    builderPageTitle: 'Junction Canvas Map Builder',
    saveLocalJsonBtn: 'Save JSON',
    tabNodes: 'Nodes & Canvas',
    tabEdges: 'Connect Paths',
    tabQr: 'QR Codes',
    tabData: 'Export & JSON',
    // Builder Node Form
    editNodeHeading: (id: string) => `Edit Node: ${id}`,
    addNodeHeading: 'Add New Junction Node',
    cancelEditBtn: 'Cancel Edit',
    nodeNameLabel: 'Location / Junction Name',
    nodeNamePlaceholder: 'e.g. Lift B Junction, Lecture Hall 2',
    nodeTypeLabel: 'Node Type',
    nodeTypeStartOpt: 'Start Point (Entrance / QR Anchor)',
    nodeTypeJunctionOpt: 'Junction / Landmark',
    nodeTypeDestOpt: 'Final Destination',
    bearingHeadingLabel: 'Forward Compass Bearing',
    captureHeadingBtn: (deg: string) => `Capture Heading (${deg})`,
    nodeNoteLabel: 'Landmark Note (Optional)',
    nodeNotePlaceholder: 'e.g. Next to the security guardhouse & directory board',
    saveNodeChangesBtn: 'Save Node Changes',
    saveNodeNewBtn: 'Save Node to Map',
    nodeListTitle: (count: number) => `Nodes (${count})`,
    clickEditHint: 'Click edit to update canvas',
    editAria: (name: string) => `Edit ${name}`,
    deleteAria: (name: string) => `Delete ${name}`,
    // Builder Edge Form
    connectNodesHeading: 'Connect Two Adjacent Nodes',
    connectNodesSub:
      'Paths are stored in the JSON graph. Dijkstra’s algorithm computes the shortest route automatically.',
    fromNodeLabel: 'From Node',
    toNodeLabel: 'To Node',
    distanceMetersLabel: 'Approx. Distance (Meters)',
    distanceStepsLabel: 'Approx. Steps',
    turnInstructionLabel: 'Turn Instruction',
    customInstructionPlaceholder: 'Or type a custom instruction...',
    turnBearingLabel: 'Walking Bearing (turnBearing)',
    useCompassBtn: (deg: string) => `Use Compass (${deg})`,
    edgeNoteLabel: 'Extra Guidance Note (Optional)',
    edgeNotePlaceholder: 'e.g. Follow the covered corridor left of the cafe',
    bidirectionalTitle: 'Two-Way / Bidirectional (Auto ±180°)',
    bidirectionalDesc: (revDeg: string, revInstr: string) =>
      `Automatically creates the reverse path: bearing ${revDeg} · instruction "${revInstr}"`,
    saveEdgeBtn: 'Save Connected Path',
    edgeListTitle: (count: number) => `Connected Paths (${count})`,
    deleteEdgeAria: 'Delete connected path',
    // Builder Toasts
    toastCompassCaptured: (deg: string, cardinal: string) =>
      `Compass bearing recorded: ${deg} ${cardinal}`,
    toastNodeUpdated: (name: string) => `Node "${name}" & canvas updated.`,
    toastNodeAdded: (name: string) => `Node "${name}" added to map.`,
    toastNodeDeleted: (name: string) => `Node "${name}" and connected paths removed.`,
    toastEdgeSameError: 'Please select two different nodes to connect.',
    toastEdgeBidiSaved: 'Bidirectional path saved (±180° reverse created).',
    toastEdgeOneWaySaved: 'One-way path added.',
    toastEdgeDeleted: 'Connected path removed.',
    toastMapNameUpdated: 'Map name updated.',
    toastJsonExported: 'Map JSON file saved to your device.',
    toastJsonCopied: 'JSON copied to clipboard.',
    toastJsonImported: (nodes: number, edges: number) =>
      `Import successful: ${nodes} nodes & ${edges} paths.`,
    toastJsonInvalid: 'Invalid JSON map file.',
    toastSampleRestored: 'Sample campus map (Seri Ilmu Main Campus) restored.',
    // QR Generator
    qrEmpty: 'Add at least one Start Point or Junction to generate a QR code.',
    qrHeading: 'Start Point & Junction QR Generator',
    qrSub:
      'Print and mount QR posters at physical entrances or junctions. Visitors scanning the code automatically start wayfinding from that node.',
    qrSelectLabel: 'Select QR Location',
    qrPosterHeader: 'PathFinder · Scan For Directions',
    qrGenerating: 'Generating QR...',
    qrAutoUrlLabel: 'Auto-Start QR URL',
    qrCopyTitle: 'Copy link',
    qrDownloadPngBtn: 'Download PNG Poster',
    qrPrintBtn: 'Print QR Code',
    qrTestVisitorBtn: 'Test Link in Visitor Mode',
    qrPosterSubtitle: 'GPS-Free Indoor & Campus Wayfinding',
    qrPosterInstruction: 'Scan this QR code to start wayfinding from here',
    // Data & JSON Tab
    mapNameLabel: 'Map / Building Name',
    mapNamePlaceholder: 'e.g. Block A Hospital, Main Campus',
    saveMapNameBtn: 'Save Name',
    backupHeading: 'Save & Load Local JSON Map',
    backupSub:
      'Every junction, canvas item layout (roads, doors, lifts, chairs, arrows), and path connection is saved into a single lightweight JSON file — no database required.',
    exportJsonBtn: 'Download JSON',
    importJsonBtn: 'Load JSON File',
    copyJsonBtn: 'Copy JSON',
    restoreSampleBtn: 'Restore Sample Map',
    jsonWorkflowHeading: 'How JSON-to-Canvas Works',
    jsonWorkflowStep1:
      'In Nodes & Canvas, pick architectural items (straight road, turns, 3/4-way junctions, doors, benches, lift, direction arrows) and drag them into place on the canvas.',
    jsonWorkflowStep2:
      'Link junctions in Connect Paths, then tap Download JSON to save the complete map file locally.',
    jsonWorkflowStep3:
      'Visitors can load the JSON file right inside Visitor Mode (or scan a QR Code) and every junction scene renders crisply on HTML5 Canvas.',
    jsonLivePreviewHeading: 'Live JSON Map Payload',
  },
} as const;

export type TranslationDict = (typeof translations)[Language];

interface LanguageContextValue {
  lang: Language;
  setLang: (next: Language) => void;
  t: TranslationDict;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

function detectInitialLanguage(): Language {
  if (typeof window === 'undefined') return 'en';
  const param = new URLSearchParams(window.location.search).get('lang');
  if (param === 'en' || param === 'ms') return param;
  try {
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === 'en' || saved === 'ms') return saved;
  } catch {
    // ignore storage errors
  }
  return 'en';
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Language>(detectInitialLanguage);

  const setLang = useCallback((next: Language) => {
    setLangState(next);
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, next);
    } catch {
      // ignore storage errors
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = translations[lang].appTitle;
  }, [lang]);

  return (
    <LanguageContext.Provider value={{ lang, setLang, t: translations[lang] }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return ctx;
}
