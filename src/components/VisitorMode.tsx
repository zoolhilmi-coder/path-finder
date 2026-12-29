import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ArrowUpLeft,
  ArrowUpRight,
  Box,
  Camera,
  Check,
  CheckCircle2,
  ChevronDown,
  Compass,
  CornerUpLeft,
  CornerUpRight,
  Eye,
  Footprints,
  HelpCircle,
  Layers,
  LocateFixed,
  Map as MapIcon,
  MapPin,
  Minus,
  Navigation,
  Plus,
  QrCode,
  RotateCcw,
  Search,
  Undo2,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { useCompass } from '../hooks/useCompass';
import { useStepCounter } from '../hooks/useStepCounter';
import {
  getNodeTypeLabel,
  localizeEdge,
  localizeNode,
  useLanguage,
  type Language,
} from '../i18n';
import {
  findShortestPath,
  formatBearingCardinal,
  formatDegrees,
} from '../lib/dijkstra';
import { getPaletteItemLabel } from '../lib/sceneRenderer';
import type { CampusGraph, SceneItemKind, WayfindingNode } from '../types';
import { CampusSchematic } from './CampusSchematic';
import { CompassDial } from './CompassDial';
import { QrScannerModal } from './QrScannerModal';
import { SceneCanvasView } from './SceneCanvasView';

const LANDMARK_PRIORITY: SceneItemKind[] = [
  'lift-left',
  'lift-right',
  'lift',
  'escalator',
  'stairs',
  'door-left',
  'door-right',
  'door-double',
  'door',
  'reception',
  'counter',
  'signboard-left',
  'signboard-right',
  'signboard',
  'security-gate',
  'fire-exit',
  'toilet',
  'surau',
  'atm-kiosk',
  'vending',
  'room-box',
  'cafe-table',
  'sofa',
  'chair',
  'pillar',
];

function detectJunctionLandmark(
  node: WayfindingNode | undefined,
  lang: Language
): { label: string; side: 'left' | 'right' | 'ahead' } | null {
  const items = node?.sceneItems;
  if (!items || items.length === 0) return null;

  let bestItem = null as (typeof items)[number] | null;
  let bestRank = Number.POSITIVE_INFINITY;

  for (const item of items) {
    const rank = LANDMARK_PRIORITY.indexOf(item.kind);
    if (rank !== -1 && rank < bestRank) {
      bestRank = rank;
      bestItem = item;
    }
  }

  if (!bestItem) return null;

  let side: 'left' | 'right' | 'ahead';
  if (bestItem.kind.endsWith('-left')) {
    side = 'left';
  } else if (bestItem.kind.endsWith('-right')) {
    side = 'right';
  } else if (bestItem.x < 430) {
    side = 'left';
  } else if (bestItem.x > 570) {
    side = 'right';
  } else {
    side = 'ahead';
  }

  const baseName = getPaletteItemLabel(bestItem.kind, lang)
    .replace(/\s*\((Left|Right|Kiri|Kanan)\)\s*/gi, '')
    .trim();
  const customLabel = bestItem.label?.trim();
  const label =
    customLabel && customLabel.toLowerCase() !== baseName.toLowerCase()
      ? `${baseName} (${customLabel})`
      : customLabel || baseName;

  return { label, side };
}

function detectTurnAction(instruction: string): 'left' | 'right' | 'other' {
  const lower = instruction.toLowerCase();
  if (lower.includes('kiri') || lower.includes('left')) return 'left';
  if (lower.includes('kanan') || lower.includes('right')) return 'right';
  return 'other';
}

interface VisitorModeProps {
  graph: CampusGraph;
  initialStartId: string | null;
  onStartIdChange: (startId: string) => void;
}

function DirectionGlyph({ instruction }: { instruction: string }) {
  const lower = instruction.toLowerCase();
  const cls = 'w-7 h-7 shrink-0';
  if (lower.includes('serong kiri') || lower.includes('bear left')) return <ArrowUpLeft className={cls} />;
  if (lower.includes('serong kanan') || lower.includes('bear right')) return <ArrowUpRight className={cls} />;
  if (lower.includes('kiri') || lower.includes('left')) return <CornerUpLeft className={cls} />;
  if (lower.includes('kanan') || lower.includes('right')) return <CornerUpRight className={cls} />;
  return <ArrowUp className={cls} />;
}

export function VisitorMode({
  graph,
  initialStartId,
  onStartIdChange,
}: VisitorModeProps) {
  const { lang, t } = useLanguage();

  const localizedNodes = useMemo(
    () => graph.nodes.map((n) => localizeNode(n, lang)),
    [graph.nodes, lang]
  );

  const localizedEdges = useMemo(
    () => graph.edges.map((e) => localizeEdge(e, lang)),
    [graph.edges, lang]
  );

  const startCandidates = useMemo(() => {
    const starts = localizedNodes.filter((n) => n.type === 'start');
    const junctions = localizedNodes.filter((n) => n.type === 'junction');
    const list = [...starts, ...junctions];
    return list.length > 0 ? list : localizedNodes;
  }, [localizedNodes]);

  const destinations = useMemo(
    () => localizedNodes.filter((n) => n.type === 'destination'),
    [localizedNodes]
  );

  const resolvedInitialStart = useMemo(() => {
    if (initialStartId && localizedNodes.some((n) => n.id === initialStartId)) {
      return initialStartId;
    }
    return startCandidates[0]?.id ?? '';
  }, [initialStartId, localizedNodes, startCandidates]);

  const [startId, setStartId] = useState<string>(resolvedInitialStart);
  const [destinationId, setDestinationId] = useState<string>('');
  const [destSearch, setDestSearch] = useState<string>('');
  const [activeStepIndex, setActiveStepIndex] = useState<number>(0);
  const [isNavigating, setIsNavigating] = useState<boolean>(false);
  const [qrDirectionLocked, setQrDirectionLocked] = useState<boolean>(false);
  const [voiceEnabled, setVoiceEnabled] = useState<boolean>(true);
  const [autoSwitchNotice, setAutoSwitchNotice] = useState<string | null>(null);
  const [scannerOpen, setScannerOpen] = useState<boolean>(false);
  const [scannedViaCamera, setScannedViaCamera] = useState<boolean>(false);

  // Clean collapsible drawers & canvas camera state (never clutter the canvas!)
  const [routeSheetOpen, setRouteSheetOpen] = useState<boolean>(false);
  const [tilt3D, setTilt3D] = useState<boolean>(true);
  const [zoom, setZoom] = useState<number>(1);
  const [pan, setPan] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [showSchematicOverlay, setShowSchematicOverlay] = useState<boolean>(false);
  const [showCompassOverlay, setShowCompassOverlay] = useState<boolean>(false);
  const [showFacingOverlay, setShowFacingOverlay] = useState<boolean>(false);
  const [facingMode, setFacingMode] = useState<'qr' | 'ahead' | null>(null);
  const [calibrationToast, setCalibrationToast] = useState<string | null>(null);

  // Per-junction interactive landmark & turn confirmation ("Yes / No") state
  const [checkpointStage, setCheckpointStage] = useState<
    'landmark' | 'landmark-no' | 'turn' | 'turn-no'
  >('landmark');
  const [checkpointCollapsed, setCheckpointCollapsed] = useState<boolean>(false);

  const lastAdvanceTsRef = useRef<number>(0);
  const announcedApproachRef = useRef<number>(-1);
  const lastOffCourseCueTsRef = useRef<number>(0);
  const calibrationToastTimerRef = useRef<number | null>(null);

  const speakCue = useCallback(
    (message: string) => {
      if (!voiceEnabled || typeof window === 'undefined' || !('speechSynthesis' in window)) {
        return;
      }
      try {
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(message);
        utter.lang = lang === 'ms' ? 'ms-MY' : 'en-US';
        utter.rate = 1.02;
        window.speechSynthesis.speak(utter);
      } catch {
        // Ignore browser speech restrictions
      }
    },
    [voiceEnabled, lang]
  );

  useEffect(() => {
    if (initialStartId && localizedNodes.some((n) => n.id === initialStartId)) {
      setStartId(initialStartId);
    } else if (!localizedNodes.some((n) => n.id === startId) && startCandidates[0]) {
      setStartId(startCandidates[0].id);
    }
  }, [initialStartId, localizedNodes, startId, startCandidates]);

  useEffect(() => {
    if (!destinationId) return;
    const found = destinations.find((d) => d.id === destinationId);
    if (found) setDestSearch(found.name);
  }, [lang, destinationId, destinations]);

  // Reset pan/zoom & junction asking prompt cleanly when switching junctions
  useEffect(() => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
    setCheckpointStage('landmark');
    setCheckpointCollapsed(false);
  }, [startId, activeStepIndex]);

  const filteredDestinations = useMemo(() => {
    const q = destSearch.trim().toLowerCase();
    if (!q) return destinations;
    return destinations.filter(
      (d) =>
        d.name.toLowerCase().includes(q) ||
        (d.note && d.note.toLowerCase().includes(q))
    );
  }, [destinations, destSearch]);

  const selectedStartNode: WayfindingNode | undefined = useMemo(
    () => localizedNodes.find((n) => n.id === startId),
    [localizedNodes, startId]
  );

  const selectedDestinationNode: WayfindingNode | undefined = useMemo(
    () => destinations.find((d) => d.id === destinationId),
    [destinations, destinationId]
  );

  const computedRoute = useMemo(() => {
    if (!startId || !destinationId) return null;
    return findShortestPath(localizedNodes, localizedEdges, startId, destinationId);
  }, [localizedNodes, localizedEdges, startId, destinationId]);

  const currentStep = computedRoute?.steps[activeStepIndex];
  const upcomingStep = computedRoute?.steps[activeStepIndex + 1];

  // Determine which node is currently rendered FULL-SCREEN on the 3D canvas
  const activeCanvasNode: WayfindingNode | undefined =
    isNavigating && computedRoute && currentStep
      ? !qrDirectionLocked && !currentStep.isArrival
        ? computedRoute.steps[0]?.node ?? currentStep.node
        : currentStep.node
      : selectedStartNode ?? localizedNodes[0];

  // Bearings for "I'm Facing QR" vs "Way in Front of Me" phone direction calibration
  const qrReferenceBearing = activeCanvasNode?.bearing ?? 0;
  const activeWayAheadEdge =
    currentStep?.outgoingEdge ??
    computedRoute?.steps[0]?.outgoingEdge ??
    localizedEdges.find((e) => e.from === activeCanvasNode?.id);
  const wayAheadBearing = activeWayAheadEdge?.turnBearing ?? qrReferenceBearing;
  const wayAheadTargetName =
    currentStep?.nextNode?.name ??
    computedRoute?.steps[0]?.nextNode?.name ??
    localizedNodes.find((n) => n.id === activeWayAheadEdge?.to)?.name;

  const targetBearing =
    currentStep?.outgoingEdge?.turnBearing ??
    computedRoute?.steps[0]?.outgoingEdge?.turnBearing ??
    qrReferenceBearing;

  const compass = useCompass(targetBearing);
  const stepCounter = useStepCounter();

  // Stop sensors when leaving navigation or reaching arrival
  useEffect(() => {
    if (!isNavigating || !qrDirectionLocked || currentStep?.isArrival) {
      stepCounter.stop();
    }
  }, [isNavigating, qrDirectionLocked, currentStep?.isArrival, stepCounter.stop]);

  // HANDS-FREE AUTO-WALK ENGINE
  useEffect(() => {
    if (!isNavigating || !qrDirectionLocked || !computedRoute || !currentStep || currentStep.isArrival) {
      return;
    }

    const edge = currentStep.outgoingEdge;
    if (!edge) return;

    const remainingSteps = edge.distanceSteps - stepCounter.steps;

    if (
      remainingSteps > 0 &&
      remainingSteps <= 5 &&
      announcedApproachRef.current !== activeStepIndex &&
      upcomingStep
    ) {
      announcedApproachRef.current = activeStepIndex;
      if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
        navigator.vibrate(60);
      }
      const remM = Math.max(1, Math.round(remainingSteps * 0.73));
      const previewCue = upcomingStep.isArrival
        ? t.handsFreeApproachingArrival(remM, upcomingStep.node.name)
        : t.handsFreeApproaching(
            remM,
            upcomingStep.outgoingEdge?.instruction ?? '',
            upcomingStep.node.name
          );
      speakCue(previewCue);
    }

    const now = performance.now();
    if (stepCounter.steps >= edge.distanceSteps && now - lastAdvanceTsRef.current > 850) {
      lastAdvanceTsRef.current = now;
      const nextIndex = activeStepIndex + 1;
      const nextStepObj = computedRoute.steps[nextIndex];
      if (!nextStepObj) return;

      stepCounter.reset();
      setActiveStepIndex(nextIndex);

      if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
        navigator.vibrate([90, 50, 120]);
      }

      if (nextStepObj.isArrival) {
        speakCue(t.youHaveArrived(nextStepObj.node.name));
      } else if (nextStepObj.outgoingEdge) {
        const msg = `${nextStepObj.node.name}. ${nextStepObj.outgoingEdge.instruction}, ${nextStepObj.outgoingEdge.distanceMeters} ${t.metersUnit}.`;
        speakCue(msg);
        const notice = t.handsFreeAutoSwitched(nextStepObj.node.name);
        setAutoSwitchNotice(notice);
        window.setTimeout(() => {
          setAutoSwitchNotice((prev) => (prev === notice ? null : prev));
        }, 3200);
      }
    }
  }, [
    isNavigating,
    qrDirectionLocked,
    computedRoute,
    currentStep,
    upcomingStep,
    activeStepIndex,
    stepCounter.steps,
    stepCounter.reset,
    speakCue,
    t,
  ]);

  const handleSelectStart = (nextId: string, viaCamera = false) => {
    setStartId(nextId);
    onStartIdChange(nextId);
    setActiveStepIndex(0);
    setIsNavigating(false);
    setQrDirectionLocked(false);
    setFacingMode(null);
    setShowFacingOverlay(false);
    compass.resetCalibration();
    stepCounter.reset();
    stepCounter.stop();
    setScannedViaCamera(viaCamera);
  };

  const handleQrScanned = (nodeId: string) => {
    setScannerOpen(false);
    handleSelectStart(nodeId, true);
    setRouteSheetOpen(true);
  };

  const handleSelectDestination = (dest: WayfindingNode) => {
    setDestinationId(dest.id);
    setDestSearch(dest.name);
    setActiveStepIndex(0);
    setRouteSheetOpen(false);
  };

  const handleStartNavigation = () => {
    if (!computedRoute) return;
    setActiveStepIndex(0);
    announcedApproachRef.current = -1;
    stepCounter.reset();
    setQrDirectionLocked(false);
    setShowSchematicOverlay(false);
    setShowFacingOverlay(false);
    setShowCompassOverlay(false);
    setRouteSheetOpen(false);
    setIsNavigating(true);
  };

  /**
   * Tells the phone its exact real-world orientation ("I'm Facing QR" OR "Way in Front of Me")
   * and synchronously unlocks iOS compass + gyroscope sensors inside this single user tap.
   */
  const handleCalibrateFacing = async (mode: 'qr' | 'ahead', startWalkingAfter = false) => {
    const firstStep = computedRoute?.steps[0];
    const chosenBearing =
      startWalkingAfter && firstStep
        ? mode === 'qr'
          ? firstStep.node.bearing
          : firstStep.outgoingEdge?.turnBearing ?? firstStep.node.bearing
        : mode === 'qr'
        ? qrReferenceBearing
        : wayAheadBearing;

    // Request BOTH DeviceOrientation & DeviceMotion synchronously inside this single iOS tap gesture!
    const granted = await compass.requestCompassPermission();
    compass.calibrateToBearing(chosenBearing);
    setFacingMode(mode);
    setShowFacingOverlay(false);

    if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
      navigator.vibrate(45);
    }

    const degLabel = `${formatDegrees(chosenBearing)} ${formatBearingCardinal(chosenBearing, lang)}`;
    const toastMsg = t.facingLockedToast(mode, degLabel);
    setCalibrationToast(toastMsg);
    if (calibrationToastTimerRef.current !== null) {
      window.clearTimeout(calibrationToastTimerRef.current);
    }
    calibrationToastTimerRef.current = window.setTimeout(() => {
      setCalibrationToast(null);
    }, 2800);

    if (startWalkingAfter && computedRoute) {
      stepCounter.reset();
      await stepCounter.start(granted);
      announcedApproachRef.current = -1;
      lastAdvanceTsRef.current = performance.now();
      setQrDirectionLocked(true);

      if (firstStep?.outgoingEdge) {
        speakCue(
          `${firstStep.outgoingEdge.instruction}, ${firstStep.outgoingEdge.distanceMeters} ${t.metersUnit} ${
            lang === 'ms' ? 'ke' : 'to'
          } ${firstStep.nextNode?.name ?? ''}`
        );
      }
    }
  };

  const handleJumpToStep = (nextIndex: number) => {
    if (!computedRoute) return;
    if (nextIndex < 0 || nextIndex >= computedRoute.steps.length) return;
    stepCounter.reset();
    announcedApproachRef.current = -1;
    lastAdvanceTsRef.current = performance.now();
    setCheckpointStage('landmark');
    setCheckpointCollapsed(false);
    setActiveStepIndex(nextIndex);
  };

  const handleLandmarkYes = () => {
    if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
      navigator.vibrate(40);
    }
    setCheckpointStage('turn');
    speakCue(t.junctionCheckLandmarkConfirmedVoice);
  };

  const handleLandmarkNo = () => {
    if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
      navigator.vibrate([50, 40, 50]);
    }
    setCheckpointStage('landmark-no');
  };

  const handleTurnYes = () => {
    if (!computedRoute) return;
    const nextIndex = activeStepIndex + 1;
    const nextStepObj = computedRoute.steps[nextIndex];
    if (!nextStepObj) return;

    if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
      navigator.vibrate([80, 40, 100]);
    }
    handleJumpToStep(nextIndex);

    if (nextStepObj.isArrival) {
      speakCue(t.youHaveArrived(nextStepObj.node.name));
    } else if (nextStepObj.outgoingEdge) {
      speakCue(
        `${nextStepObj.node.name}. ${nextStepObj.outgoingEdge.instruction}, ${nextStepObj.outgoingEdge.distanceMeters} ${t.metersUnit}.`
      );
    }
  };

  const handleTurnNo = () => {
    setCheckpointStage('turn-no');
  };

  const handleResetNavigation = () => {
    setIsNavigating(false);
    setQrDirectionLocked(false);
    setFacingMode(null);
    compass.resetCalibration();
    stepCounter.reset();
    stepCounter.stop();
    setActiveStepIndex(0);
    setDestinationId('');
    setDestSearch('');
    setShowCompassOverlay(false);
    setShowFacingOverlay(false);
    setRouteSheetOpen(false);
  };

  const handleZoomIn = () => setZoom((z) => Math.min(2.8, Number((z * 1.22).toFixed(2))));
  const handleZoomOut = () => setZoom((z) => Math.max(0.5, Number((z / 1.22).toFixed(2))));
  const handleResetCamera = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  const totalStepCount = computedRoute?.steps.length ?? 0;
  const isFromQr = Boolean(
    scannedViaCamera || (initialStartId && initialStartId === startId)
  );

  const showQrBadgeOnCanvas = Boolean(
    !isNavigating ||
      (!qrDirectionLocked && !currentStep?.isArrival) ||
      (isNavigating && qrDirectionLocked && activeStepIndex === 0 && !currentStep?.isArrival)
  );

  const isLiveWalking = Boolean(
    isNavigating && qrDirectionLocked && computedRoute && currentStep && !currentStep.isArrival
  );

  const edge = currentStep?.outgoingEdge;
  const segmentStepRatio = edge
    ? Math.min(1, stepCounter.steps / Math.max(1, edge.distanceSteps))
    : 0;
  const remainingMeters = edge ? Math.max(0, edge.distanceMeters - stepCounter.meters) : 0;
  const remainingSteps = edge ? Math.max(0, edge.distanceSteps - stepCounter.steps) : 0;
  const isApproachingJunction = remainingSteps > 0 && remainingSteps <= 8;

  // Signed angular difference (-180..+180)
  const headingDelta = useMemo(() => {
    return ((targetBearing - compass.heading + 540) % 360) - 180;
  }, [targetBearing, compass.heading]);

  // Off-course detection (> 28° away from target bearing while walking)
  const absHeadingDelta = Math.abs(headingDelta);
  const isOffCourse = isLiveWalking && absHeadingDelta > 28;
  const isUTurnOffCourse = isLiveWalking && absHeadingDelta >= 135;
  const roundedOffCourseDeg = Math.round(absHeadingDelta);

  useEffect(() => {
    if (!isOffCourse) {
      lastOffCourseCueTsRef.current = 0;
      return;
    }
    const now = performance.now();
    if (now - lastOffCourseCueTsRef.current < 6500) return;
    lastOffCourseCueTsRef.current = now;

    if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
      navigator.vibrate(isUTurnOffCourse ? [120, 60, 120] : [80, 40, 80]);
    }

    const cue = isUTurnOffCourse
      ? t.offCourseVoiceUTurn
      : headingDelta > 0
      ? t.offCourseVoiceRight(roundedOffCourseDeg)
      : t.offCourseVoiceLeft(roundedOffCourseDeg);
    speakCue(cue);
  }, [isOffCourse, isUTurnOffCourse, headingDelta, roundedOffCourseDeg, speakCue, t]);

  const canvasHeadingDelta =
    isLiveWalking || compass.isLiveSensorActive || compass.isCalibrated
      ? headingDelta
      : null;

  const currentJunctionLandmark = useMemo(
    () => detectJunctionLandmark(currentStep?.node, lang),
    [currentStep?.node, lang]
  );

  const currentLandmarkQuestion = useMemo(() => {
    if (!currentStep) return '';
    if (currentJunctionLandmark) {
      return t.junctionCheckSeeLandmark(
        currentJunctionLandmark.label,
        currentJunctionLandmark.side
      );
    }
    return t.junctionCheckAtNode(currentStep.node.name);
  }, [currentStep, currentJunctionLandmark, t]);

  const currentTurnQuestion = useMemo(() => {
    if (!edge || !currentStep) return '';
    const nextName = currentStep.nextNode?.name ?? '';
    const action = detectTurnAction(edge.instruction);
    return t.junctionCheckTurnPrompt(nextName, action, edge.instruction);
  }, [edge, currentStep, t]);

  const isCameraMoved = Math.abs(zoom - 1) > 0.03 || Math.abs(pan.x) > 4 || Math.abs(pan.y) > 4;

  return (
    <div className="relative w-full h-full overflow-hidden">
      {/* ==================================================================== */}
      {/* FULL-SCREEN 3D NAVIGATION CANVAS (CLEAN, ZOOMABLE, PANNABLE HERO!)   */}
      {/* ==================================================================== */}
      {activeCanvasNode && (
        <SceneCanvasView
          node={activeCanvasNode}
          fullScreen
          tilt3D={tilt3D}
          onTilt3DChange={setTilt3D}
          showQrOriginBadge={showQrBadgeOnCanvas}
          hideCameraToggle
          liveHeadingDelta={canvasHeadingDelta}
          zoom={zoom}
          onZoomChange={setZoom}
          pan={pan}
          onPanChange={setPan}
        />
      )}

      {/* ==================================================================== */}
      {/* PROFESSIONAL RIGHT-SIDE ICON-ONLY FLOATING MAP RAIL                  */}
      {/* ==================================================================== */}
      <div className="fixed right-3 top-16 z-30 flex flex-col items-center gap-2 pointer-events-none">
        {/* Camera QR Scanner Icon Button */}
        {!isNavigating && (
          <button
            type="button"
            onClick={() => setScannerOpen(true)}
            aria-label={t.scanQrBtn}
            title={t.scanQrBtn}
            className="pointer-events-auto w-11 h-11 rounded-2xl bg-gradient-to-br from-[#0F766E] to-[#0D9488] text-white shadow-lg shadow-teal-900/25 hover:brightness-105 active:scale-95 transition-all flex items-center justify-center"
          >
            <Camera className="w-5 h-5" />
          </button>
        )}

        {/* Single-Tap 3D / 2D Perspective Toggle Icon */}
        <button
          type="button"
          onClick={() => setTilt3D((prev) => !prev)}
          aria-label={tilt3D ? 'Switch to 2D view' : 'Switch to 3D view'}
          title={tilt3D ? '3D View (Tap for 2D)' : '2D Plan (Tap for 3D)'}
          className="pointer-events-auto w-11 h-11 rounded-2xl bg-white/92 backdrop-blur-xl border border-stone-200/90 text-[#0F766E] shadow-lg shadow-stone-900/10 hover:bg-white active:scale-95 transition-all flex flex-col items-center justify-center"
        >
          {tilt3D ? <Box className="w-4 h-4" /> : <Layers className="w-4 h-4" />}
          <span className="text-[9px] font-extrabold leading-none mt-0.5">
            {tilt3D ? '3D' : '2D'}
          </span>
        </button>

        {/* Zoom In / Zoom Out / Reset Control Pill */}
        <div className="pointer-events-auto flex flex-col items-center rounded-2xl bg-white/92 backdrop-blur-xl border border-stone-200/90 shadow-lg shadow-stone-900/10 overflow-hidden divide-y divide-stone-100">
          <button
            type="button"
            onClick={handleZoomIn}
            aria-label="Zoom in"
            title={lang === 'en' ? 'Zoom in' : 'Zum masuk'}
            className="w-11 h-10 text-slate-700 hover:bg-teal-50 hover:text-[#0F766E] active:bg-teal-100 transition-colors flex items-center justify-center"
          >
            <Plus className="w-4 h-4" />
          </button>
          {isCameraMoved && (
            <button
              type="button"
              onClick={handleResetCamera}
              aria-label="Reset zoom"
              title={lang === 'en' ? 'Reset view' : 'Set semula zum'}
              className="w-11 h-8 text-[10px] font-mono font-bold text-[#0F766E] bg-teal-50/70 hover:bg-teal-100 transition-colors flex items-center justify-center tabular-nums"
            >
              {Math.round(zoom * 100)}%
            </button>
          )}
          <button
            type="button"
            onClick={handleZoomOut}
            aria-label="Zoom out"
            title={lang === 'en' ? 'Zoom out' : 'Zum keluar'}
            className="w-11 h-10 text-slate-700 hover:bg-teal-50 hover:text-[#0F766E] active:bg-teal-100 transition-colors flex items-center justify-center"
          >
            <Minus className="w-4 h-4" />
          </button>
        </div>

        {/* Route Schematic Overview Icon */}
        <button
          type="button"
          onClick={() => {
            setShowSchematicOverlay((prev) => !prev);
            setShowCompassOverlay(false);
            setShowFacingOverlay(false);
          }}
          aria-pressed={showSchematicOverlay}
          aria-label={lang === 'en' ? 'Campus Map Overview' : 'Peta Laluan'}
          title={lang === 'en' ? 'Campus Map Overview' : 'Peta Laluan'}
          className={`pointer-events-auto w-11 h-11 rounded-2xl border shadow-lg shadow-stone-900/10 backdrop-blur-xl active:scale-95 transition-all flex items-center justify-center ${
            showSchematicOverlay
              ? 'bg-gradient-to-br from-[#0F766E] to-[#0D9488] text-white border-transparent'
              : 'bg-white/92 text-slate-700 border-stone-200/90 hover:bg-white'
          }`}
        >
          <MapIcon className="w-5 h-5" />
        </button>

        {/* Set Phone Direction Icon ("I'm Facing QR" or "Way in Front of Me") */}
        <button
          type="button"
          onClick={() => {
            setShowFacingOverlay((prev) => !prev);
            setShowCompassOverlay(false);
            setShowSchematicOverlay(false);
          }}
          aria-pressed={showFacingOverlay}
          aria-label={t.facingAlignBtnTitle}
          title={t.facingAlignBtnTitle}
          className={`pointer-events-auto relative w-11 h-11 rounded-2xl border shadow-lg backdrop-blur-xl active:scale-95 transition-all flex items-center justify-center ${
            showFacingOverlay
              ? 'bg-gradient-to-br from-[#059669] to-[#0D9488] text-white border-transparent shadow-emerald-600/25'
              : compass.isCalibrated
              ? 'bg-emerald-50/95 text-[#059669] border-emerald-200 hover:bg-emerald-50 shadow-emerald-900/10'
              : 'bg-white/92 text-slate-700 border-stone-200/90 hover:bg-white shadow-stone-900/10'
          }`}
        >
          <LocateFixed className="w-5 h-5" />
          {compass.isCalibrated && !showFacingOverlay && (
            <span
              aria-hidden="true"
              className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-emerald-500 ring-2 ring-white"
            />
          )}
        </button>

        {/* Built-In Compass & Gyro Icon (1-tap unlocks iOS sensors OR opens Compass dial) */}
        <button
          type="button"
          onClick={() => {
            if (compass.needsIosPermissionButton) {
              void compass.requestCompassPermission();
              return;
            }
            setShowCompassOverlay((prev) => !prev);
            setShowSchematicOverlay(false);
            setShowFacingOverlay(false);
          }}
          aria-pressed={showCompassOverlay}
          aria-label={
            compass.needsIosPermissionButton
              ? lang === 'en'
                ? 'Enable Compass & Gyro'
                : 'Aktifkan Kompas & Gyro'
              : t.compassTitle
          }
          title={
            compass.needsIosPermissionButton
              ? lang === 'en'
                ? 'Tap to enable iPhone Compass & Gyro'
                : 'Ketik untuk aktifkan Kompas & Gyro'
              : `${formatDegrees(compass.heading)}`
          }
          className={`pointer-events-auto w-11 h-11 rounded-2xl border shadow-lg backdrop-blur-xl active:scale-95 transition-all flex flex-col items-center justify-center ${
            compass.needsIosPermissionButton
              ? 'bg-gradient-to-br from-[#059669] to-[#0D9488] text-white border-emerald-300 shadow-emerald-600/25'
              : isUTurnOffCourse
              ? 'bg-rose-600 text-white border-rose-400 shadow-rose-600/30'
              : isOffCourse
              ? 'bg-amber-500 text-slate-950 border-amber-300 shadow-amber-500/30'
              : showCompassOverlay
              ? 'bg-gradient-to-br from-[#0F766E] to-[#0D9488] text-white border-transparent'
              : 'bg-white/92 text-[#0F766E] border-stone-200/90 hover:bg-white shadow-stone-900/10'
          }`}
        >
          <Compass className="w-4 h-4" />
          <span className="text-[9px] font-mono font-bold leading-none mt-0.5 tabular-nums">
            {compass.needsIosPermissionButton ? 'ON' : formatDegrees(compass.heading)}
          </span>
        </button>

        {/* Voice Mute / Unmute Icon (During Live Walking) */}
        {isLiveWalking && (
          <button
            type="button"
            onClick={() => setVoiceEnabled((prev) => !prev)}
            aria-pressed={voiceEnabled}
            aria-label={voiceEnabled ? t.handsFreeVoiceOn : t.handsFreeVoiceOff}
            title={voiceEnabled ? t.handsFreeVoiceOn : t.handsFreeVoiceOff}
            className={`pointer-events-auto w-11 h-11 rounded-2xl border shadow-lg shadow-stone-900/10 backdrop-blur-xl active:scale-95 transition-all flex items-center justify-center ${
              voiceEnabled
                ? 'bg-emerald-600 text-white border-emerald-400'
                : 'bg-white/92 text-slate-500 border-stone-200/90 hover:bg-white'
            }`}
          >
            {voiceEnabled ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
          </button>
        )}
      </div>

      {/* BRIEF FLOATING DIRECTION LOCK CONFIRMATION TOAST */}
      {calibrationToast && (
        <div
          role="status"
          className="fixed top-16 left-1/2 -translate-x-1/2 z-40 pointer-events-none px-3 w-full max-w-xs flex justify-center"
        >
          <div className="rounded-full bg-emerald-600/95 backdrop-blur-xl text-white px-4 py-2 text-xs font-bold shadow-xl shadow-emerald-900/20 border border-emerald-300/40 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span className="truncate">{calibrationToast}</span>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* FLOATING PHONE DIRECTION POPUP ("FACING QR" vs "WAY IN FRONT OF ME") */}
      {/* ==================================================================== */}
      {showFacingOverlay && (
        <div className="fixed right-16 top-16 z-30 w-[calc(100vw-80px)] max-w-xs rounded-3xl bg-white/96 backdrop-blur-xl border border-stone-200/90 shadow-2xl shadow-stone-900/18 p-3.5 space-y-2.5">
          <div className="flex items-start justify-between gap-2 px-0.5">
            <div className="min-w-0">
              <p className="text-xs font-extrabold text-slate-900 flex items-center gap-1.5">
                <LocateFixed className="w-4 h-4 text-[#0F766E] shrink-0" />
                <span>{t.facingAlignHeading}</span>
              </p>
              <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">
                {t.facingAlignSub}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowFacingOverlay(false)}
              aria-label="Close direction calibration"
              className="min-h-[30px] min-w-[30px] rounded-xl text-slate-400 hover:bg-stone-100 hover:text-slate-700 flex items-center justify-center shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="space-y-2">
            <button
              type="button"
              onClick={() => void handleCalibrateFacing('qr', false)}
              className={`w-full text-left rounded-2xl p-3 border transition-all active:scale-[0.98] flex items-center gap-3 ${
                facingMode === 'qr' && compass.isCalibrated
                  ? 'bg-gradient-to-r from-[#0F766E] to-[#0D9488] text-white border-transparent shadow-md shadow-teal-900/25'
                  : 'bg-teal-50/75 hover:bg-teal-100/80 text-slate-900 border-teal-200/80'
              }`}
            >
              <span
                className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                  facingMode === 'qr' && compass.isCalibrated
                    ? 'bg-white/20 text-white'
                    : 'bg-[#0F766E] text-white'
                }`}
              >
                <QrCode className="w-5 h-5" />
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-xs sm:text-sm font-extrabold truncate">
                    {t.facingQrBtn}
                  </span>
                  <span
                    className={`font-mono text-[10px] font-bold tabular-nums shrink-0 ${
                      facingMode === 'qr' && compass.isCalibrated ? 'text-teal-100' : 'text-[#0F766E]'
                    }`}
                  >
                    {formatDegrees(qrReferenceBearing)}{' '}
                    {formatBearingCardinal(qrReferenceBearing, lang)}
                  </span>
                </div>
                <p
                  className={`text-[11px] truncate mt-0.5 ${
                    facingMode === 'qr' && compass.isCalibrated ? 'text-teal-100' : 'text-slate-600'
                  }`}
                >
                  {t.facingQrSub}
                </p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => void handleCalibrateFacing('ahead', false)}
              className={`w-full text-left rounded-2xl p-3 border transition-all active:scale-[0.98] flex items-center gap-3 ${
                facingMode === 'ahead' && compass.isCalibrated
                  ? 'bg-gradient-to-r from-[#059669] to-[#0D9488] text-white border-transparent shadow-md shadow-emerald-500/25'
                  : 'bg-emerald-50/75 hover:bg-emerald-100/80 text-slate-900 border-emerald-200/80'
              }`}
            >
              <span
                className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                  facingMode === 'ahead' && compass.isCalibrated
                    ? 'bg-white/20 text-white'
                    : 'bg-[#059669] text-white'
                }`}
              >
                <Navigation className="w-5 h-5" />
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-xs sm:text-sm font-extrabold truncate">
                    {t.facingAheadBtn}
                  </span>
                  <span
                    className={`font-mono text-[10px] font-bold tabular-nums shrink-0 ${
                      facingMode === 'ahead' && compass.isCalibrated
                        ? 'text-emerald-100'
                        : 'text-[#059669]'
                    }`}
                  >
                    {formatDegrees(wayAheadBearing)}{' '}
                    {formatBearingCardinal(wayAheadBearing, lang)}
                  </span>
                </div>
                <p
                  className={`text-[11px] truncate mt-0.5 ${
                    facingMode === 'ahead' && compass.isCalibrated
                      ? 'text-emerald-100'
                      : 'text-slate-600'
                  }`}
                >
                  {t.facingAheadSub(wayAheadTargetName)}
                </p>
              </div>
            </button>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* FLOATING CAMPUS SCHEMATIC POPUP (ONLY WHEN MAP ICON TAPPED)          */}
      {/* ==================================================================== */}
      {showSchematicOverlay && (
        <div className="fixed right-16 top-16 z-30 w-[calc(100vw-80px)] max-w-sm rounded-3xl bg-white/95 backdrop-blur-xl border border-stone-200/90 shadow-2xl shadow-stone-900/15 p-3">
          <div className="flex items-center justify-between gap-2 px-1 pb-2">
            <span className="text-xs font-bold text-slate-800">
              {lang === 'en' ? 'Campus Route Overview' : 'Gambaran Laluan Keseluruhan'}
            </span>
            <button
              type="button"
              onClick={() => setShowSchematicOverlay(false)}
              aria-label="Close map"
              className="min-h-[32px] min-w-[32px] rounded-xl text-slate-500 hover:bg-stone-100 flex items-center justify-center"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <CampusSchematic
            nodes={graph.nodes}
            edges={graph.edges}
            route={computedRoute}
            currentNodeId={activeCanvasNode?.id ?? startId}
          />
        </div>
      )}

      {/* ==================================================================== */}
      {/* FLOATING COMPASS & GYRO POPUP (ONLY WHEN COMPASS ICON TAPPED)        */}
      {/* ==================================================================== */}
      {showCompassOverlay && (
        <div className="fixed right-16 top-16 z-30 w-[calc(100vw-80px)] max-w-sm rounded-3xl bg-white/95 backdrop-blur-xl border border-stone-200/90 shadow-2xl shadow-stone-900/15 p-3 space-y-2.5">
          <div className="flex items-center justify-between gap-2 px-1">
            <span className="text-xs font-bold text-[#0F766E] flex items-center gap-1.5">
              <Compass className="w-4 h-4" />
              {compass.isCalibrated ? t.qrCalibratedNote : t.compassTitle}
            </span>
            <button
              type="button"
              onClick={() => setShowCompassOverlay(false)}
              aria-label="Close compass"
              className="min-h-[32px] min-w-[32px] rounded-xl text-slate-500 hover:bg-stone-100 flex items-center justify-center"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <CompassDial compass={compass} targetBearing={edge?.turnBearing ?? targetBearing} />
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => {
                void handleCalibrateFacing('qr', false);
                setShowCompassOverlay(false);
              }}
              className="min-h-[40px] px-2.5 rounded-xl border border-teal-200 bg-teal-50 text-xs font-bold text-[#0F766E] hover:bg-teal-100 active:scale-[0.98] transition-all flex items-center justify-center gap-1.5"
            >
              <QrCode className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">{t.facingQrBtn}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                void handleCalibrateFacing('ahead', false);
                setShowCompassOverlay(false);
              }}
              className="min-h-[40px] px-2.5 rounded-xl border border-emerald-200 bg-emerald-50 text-xs font-bold text-[#047857] hover:bg-emerald-100 active:scale-[0.98] transition-all flex items-center justify-center gap-1.5"
            >
              <Navigation className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">{t.facingAheadBtn}</span>
            </button>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* OVERLAY 1: ULTRA-CLEAN BOTTOM TRIGGER + EXPANDABLE ROUTE SHEET       */}
      {/* ==================================================================== */}
      {(!isNavigating || !computedRoute || !currentStep) && (
        <>
          {/* Compact Bottom Trigger Bar (when Route Sheet is CLOSED — leaves ~90% canvas clean!) */}
          {!routeSheetOpen && (
            <div className="fixed bottom-4 left-3 right-3 z-20 pointer-events-none flex justify-center">
              {destinationId && computedRoute ? (
                /* Selected Route Ready Bar */
                <div className="pointer-events-auto w-full max-w-md rounded-3xl bg-white/94 backdrop-blur-xl border border-stone-200/90 shadow-2xl shadow-stone-900/15 p-3.5 space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => setRouteSheetOpen(true)}
                      className="min-w-0 flex-1 text-left"
                    >
                      <p className="text-[11px] font-bold text-[#0F766E] truncate">
                        {selectedStartNode?.name} → {selectedDestinationNode?.name}
                      </p>
                      <p className="font-display text-base sm:text-lg font-extrabold text-slate-900 tabular-nums">
                        {computedRoute.totalMeters} {t.metersUnit}
                        <span className="text-slate-400 font-normal"> · </span>~
                        {computedRoute.totalSteps} {t.stepsUnit}
                        <span className="text-slate-400 font-normal"> · </span>
                        {computedRoute.steps.length} {t.stopsUnit}
                      </p>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setDestinationId('');
                        setDestSearch('');
                      }}
                      aria-label="Clear destination"
                      className="w-9 h-9 rounded-xl text-slate-400 hover:bg-stone-100 hover:text-slate-700 flex items-center justify-center shrink-0"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={handleStartNavigation}
                    className="w-full min-h-[48px] px-4 rounded-2xl bg-gradient-to-r from-[#0F766E] via-[#0D9488] to-[#0F766E] text-white font-display font-bold text-sm hover:brightness-105 active:scale-[0.99] shadow-lg shadow-teal-900/25 transition-all flex items-center justify-center gap-2"
                  >
                    <Navigation className="w-4 h-4 shrink-0" />
                    {t.startNavigationBtn}
                  </button>
                </div>
              ) : (
                /* Minimal Floating Search Bar Trigger */
                <div className="pointer-events-auto w-full max-w-sm rounded-full bg-white/94 backdrop-blur-xl border border-stone-200/90 shadow-2xl shadow-stone-900/15 p-1.5 flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setRouteSheetOpen(true)}
                    className="flex-1 min-h-[44px] px-4 rounded-full hover:bg-teal-50/70 transition-colors flex items-center gap-2.5 text-left min-w-0"
                  >
                    <Search className="w-4 h-4 text-[#0F766E] shrink-0" />
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-slate-800 truncate">
                        {t.whereToHeading}
                      </p>
                      {selectedStartNode && (
                        <p className="text-[11px] font-medium text-slate-500 truncate">
                          {isFromQr ? 'QR · ' : ''}
                          {selectedStartNode.name}
                        </p>
                      )}
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setScannerOpen(true)}
                    aria-label={t.scanQrBtn}
                    title={t.scanQrBtn}
                    className="w-11 h-11 rounded-full bg-gradient-to-br from-[#0F766E] to-[#0D9488] text-white shadow-md shadow-teal-900/25 hover:brightness-105 active:scale-95 transition-all flex items-center justify-center shrink-0"
                  >
                    <QrCode className="w-5 h-5" />
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Expandable Bottom Route & Destination Sheet (Opens cleanly ONLY when tapped!) */}
          {routeSheetOpen && (
            <div className="fixed inset-x-3 bottom-3 z-30 pointer-events-none flex justify-center">
              <div className="pointer-events-auto w-full max-w-md rounded-3xl bg-white/96 backdrop-blur-xl border border-stone-200/90 shadow-2xl shadow-stone-900/20 p-4 space-y-3.5 max-h-[72dvh] flex flex-col">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="w-8 h-8 rounded-xl bg-teal-50 text-[#0F766E] flex items-center justify-center shrink-0">
                      <Navigation className="w-4 h-4" />
                    </span>
                    <h2 className="font-display text-sm font-extrabold text-slate-900 truncate">
                      {t.whereToHeading}
                    </h2>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        setRouteSheetOpen(false);
                        setScannerOpen(true);
                      }}
                      aria-label={t.scanQrBtn}
                      title={t.scanQrBtn}
                      className="w-9 h-9 rounded-xl bg-teal-50 text-[#0F766E] hover:bg-teal-100 flex items-center justify-center"
                    >
                      <Camera className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setRouteSheetOpen(false)}
                      aria-label="Close route sheet"
                      className="w-9 h-9 rounded-xl text-slate-500 hover:bg-stone-100 flex items-center justify-center"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Start Point Selector */}
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-bold text-[#0F766E] flex items-center gap-1 shrink-0">
                    <QrCode className="w-3.5 h-3.5" />
                    {lang === 'en' ? 'Start' : 'Mula'}
                  </span>
                  <div className="relative flex-1 min-w-0">
                    <select
                      id="visitor-start-select"
                      value={startId}
                      onChange={(e) => handleSelectStart(e.target.value, false)}
                      className="w-full min-h-[40px] appearance-none rounded-xl border border-stone-200 bg-stone-50/90 pl-3 pr-8 py-1.5 text-xs font-bold text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0D9488]"
                    >
                      {startCandidates.map((node) => (
                        <option key={node.id} value={node.id}>
                          {node.name} ({getNodeTypeLabel(node.type, lang)})
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="w-3.5 h-3.5 text-[#0F766E] pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2" />
                  </div>
                </div>

                {/* Destination Search Input */}
                <div className="relative">
                  <Search className="w-4 h-4 text-[#0F766E] pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    id="visitor-destination-search"
                    type="text"
                    value={destSearch}
                    onChange={(e) => {
                      setDestSearch(e.target.value);
                      if (!e.target.value.trim()) setDestinationId('');
                    }}
                    placeholder={t.searchDestinationPlaceholder}
                    autoComplete="off"
                    className="w-full min-h-[44px] rounded-2xl border border-stone-200 bg-stone-50 pl-10 pr-9 py-2 text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0D9488]"
                  />
                  {destSearch && (
                    <button
                      type="button"
                      onClick={() => {
                        setDestSearch('');
                        setDestinationId('');
                      }}
                      aria-label={t.clearSearchAria}
                      className="w-9 h-9 flex items-center justify-center absolute right-1 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>

                {/* Scrollable Destination List */}
                <div className="flex-1 overflow-y-auto divide-y divide-stone-100 rounded-2xl border border-stone-200/80">
                  {filteredDestinations.length === 0 ? (
                    <div className="px-4 py-4 text-xs text-slate-500">{t.noMatchingDest}</div>
                  ) : (
                    filteredDestinations.map((dest) => {
                      const isSelected = dest.id === destinationId;
                      return (
                        <button
                          key={dest.id}
                          type="button"
                          onClick={() => handleSelectDestination(dest)}
                          className={`w-full text-left px-3.5 py-2.5 min-h-[48px] flex items-center justify-between gap-2 transition-colors ${
                            isSelected
                              ? 'bg-teal-50 text-[#0F766E]'
                              : 'hover:bg-stone-50 text-slate-900'
                          }`}
                        >
                          <div className="min-w-0">
                            <p className="font-bold text-xs sm:text-sm truncate">{dest.name}</p>
                            {dest.note && (
                              <p className="text-[11px] text-slate-500 truncate">{dest.note}</p>
                            )}
                          </div>
                          <MapPin className="w-4 h-4 shrink-0 text-[#0F766E]" />
                        </button>
                      );
                    })
                  )}
                </div>

                {destinationId && !computedRoute && (
                  <div className="rounded-2xl bg-amber-50 border border-amber-200 px-3.5 py-2.5 text-xs text-amber-900">
                    {t.noRouteFoundA} <strong>{selectedStartNode?.name}</strong>{' '}
                    {t.noRouteFoundAnd} <strong>{selectedDestinationNode?.name}</strong>.
                  </div>
                )}
              </div>
            </div>
          )}
        </>
      )}

      {/* ==================================================================== */}
      {/* OVERLAY 1.5: MANDATORY 1ST INIT DIRECTION LOCK (QR OR WAY AHEAD)     */}
      {/* ==================================================================== */}
      {isNavigating && computedRoute && currentStep && !qrDirectionLocked && !currentStep.isArrival && (
        <div className="fixed bottom-3 left-3 right-3 z-20 pointer-events-none flex justify-center">
          <div className="pointer-events-auto w-full max-w-md rounded-3xl bg-white/96 backdrop-blur-xl border border-stone-200/90 shadow-2xl shadow-stone-900/20 p-4 space-y-3">
            <div className="flex items-start justify-between gap-2.5">
              <div className="flex items-start gap-3 min-w-0">
                <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#0F766E] via-[#0D9488] to-[#EA580C] text-white shadow-md shadow-teal-900/25 flex items-center justify-center shrink-0">
                  <LocateFixed className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] font-bold text-[#0F766E]">{t.qrCalibrateBadge}</p>
                  <h2 className="font-display text-sm sm:text-base font-extrabold text-slate-900 leading-snug mt-0.5">
                    {t.facingAlignHeading}
                  </h2>
                  <p className="text-[11px] text-slate-600 mt-0.5 leading-snug">
                    {t.facingAlignSub}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsNavigating(false)}
                aria-label={t.qrCalibrateBackBtn}
                className="w-9 h-9 rounded-xl text-slate-400 hover:bg-stone-100 hover:text-slate-700 flex items-center justify-center shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => void handleCalibrateFacing('qr', true)}
                className="min-h-[60px] px-3 py-2.5 rounded-2xl bg-gradient-to-br from-[#0F766E] to-[#0D9488] text-white shadow-lg shadow-teal-900/25 hover:brightness-105 active:scale-[0.98] transition-all flex flex-col items-start justify-center gap-0.5 text-left"
              >
                <span className="flex items-center gap-1.5 font-display font-extrabold text-xs sm:text-sm">
                  <QrCode className="w-4 h-4 shrink-0" />
                  <span className="truncate">{t.facingQrBtn}</span>
                </span>
                <span className="text-[10px] font-mono text-teal-100 tabular-nums">
                  {formatDegrees((computedRoute.steps[0]?.node ?? currentStep.node).bearing)}{' '}
                  {formatBearingCardinal(
                    (computedRoute.steps[0]?.node ?? currentStep.node).bearing,
                    lang
                  )}
                </span>
              </button>

              <button
                type="button"
                onClick={() => void handleCalibrateFacing('ahead', true)}
                className="min-h-[60px] px-3 py-2.5 rounded-2xl bg-gradient-to-br from-[#EA580C] to-[#F97316] text-white shadow-lg shadow-orange-900/25 hover:brightness-105 active:scale-[0.98] transition-all flex flex-col items-start justify-center gap-0.5 text-left"
              >
                <span className="flex items-center gap-1.5 font-display font-extrabold text-xs sm:text-sm">
                  <Navigation className="w-4 h-4 shrink-0" />
                  <span className="truncate">{t.facingAheadBtn}</span>
                </span>
                <span className="text-[10px] font-mono text-orange-100 tabular-nums truncate max-w-full">
                  {formatDegrees(
                    computedRoute.steps[0]?.outgoingEdge?.turnBearing ??
                      (computedRoute.steps[0]?.node ?? currentStep.node).bearing
                  )}{' '}
                  {formatBearingCardinal(
                    computedRoute.steps[0]?.outgoingEdge?.turnBearing ??
                      (computedRoute.steps[0]?.node ?? currentStep.node).bearing,
                    lang
                  )}
                </span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* OVERLAY 2: ARRIVAL CONFIRMATION CARD OVER FULL-SCREEN CANVAS         */}
      {/* ==================================================================== */}
      {isNavigating && computedRoute && currentStep && currentStep.isArrival && (
        <div className="fixed bottom-3 left-3 right-3 z-20 pointer-events-none flex justify-center">
          <div className="pointer-events-auto w-full max-w-md rounded-3xl bg-white/95 backdrop-blur-xl border border-emerald-200 shadow-2xl shadow-emerald-900/15 p-5 space-y-4">
            <div className="flex items-start gap-3.5">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#10B981] to-[#059669] text-white shadow-md shadow-emerald-500/25 flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold text-[#059669]">
                  {t.destinationReached} · {t.stepOf(totalStepCount, totalStepCount)}
                </p>
                <h2 className="font-display text-xl font-extrabold text-slate-900 mt-0.5">
                  {t.youHaveArrived(currentStep.node.name)}
                </h2>
                {currentStep.node.note && (
                  <p className="text-xs text-slate-600 mt-1">{currentStep.node.note}</p>
                )}
              </div>
            </div>

            <button
              type="button"
              onClick={handleResetNavigation}
              className="w-full min-h-[48px] px-4 rounded-2xl bg-gradient-to-r from-[#0F766E] to-[#0D9488] text-white font-display font-bold text-sm hover:brightness-105 active:scale-[0.99] shadow-lg shadow-teal-900/25 transition-all flex items-center justify-center gap-2"
            >
              <RotateCcw className="w-4 h-4 shrink-0" />
              {t.findAnotherDestBtn}
            </button>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* OVERLAY 3: HANDS-FREE LIVE WALKING HUD OVER FULL-SCREEN CANVAS       */}
      {/* ==================================================================== */}
      {isLiveWalking && edge && (
        <>
          {/* Top Floating Turn Instruction Banner */}
          <div className="fixed top-16 left-3 right-16 sm:right-auto sm:left-1/2 sm:-translate-x-1/2 z-20 sm:w-[460px] pointer-events-none space-y-2">
            {autoSwitchNotice && (
              <div
                role="status"
                className="pointer-events-auto rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 text-white px-4 py-2 text-xs font-bold shadow-lg shadow-emerald-600/25 flex items-center gap-2"
              >
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span className="truncate">{autoSwitchNotice}</span>
              </div>
            )}

            <div className="pointer-events-auto bg-gradient-to-br from-[#134E4A]/95 via-[#0F766E]/95 to-[#0D9488]/95 backdrop-blur-xl text-white rounded-3xl p-3.5 shadow-2xl shadow-teal-950/30 border border-white/15 space-y-2">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-white/18 border border-white/25 text-white flex items-center justify-center shrink-0">
                  <DirectionGlyph instruction={edge.instruction} />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[11px] font-medium text-teal-100 truncate">
                    {t.fromToLabel(currentStep!.node.name, currentStep!.nextNode?.name ?? '')}
                  </p>
                  <h1 className="font-display text-lg sm:text-2xl font-extrabold tracking-tight leading-tight truncate">
                    {edge.instruction}
                  </h1>
                  <div className="flex flex-wrap items-center gap-x-2 text-xs text-teal-50 mt-0.5 tabular-nums">
                    <span className="font-mono font-bold">
                      {remainingMeters} {t.metersUnit}
                    </span>
                    <span aria-hidden="true" className="text-teal-200/80">·</span>
                    <span className="inline-flex items-center gap-1 font-mono">
                      <Footprints className="w-3.5 h-3.5 text-amber-300" />
                      {stepCounter.steps}/{edge.distanceSteps}
                    </span>
                    <span aria-hidden="true" className="text-teal-200/80">·</span>
                    <span className="font-mono">
                      {formatDegrees(edge.turnBearing)}{' '}
                      {formatBearingCardinal(edge.turnBearing, lang)}
                    </span>
                  </div>
                </div>
              </div>

              {/* Segment Walk Progress Bar */}
              <div className="space-y-1">
                <div className="w-full h-1.5 rounded-full bg-white/20 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-[#5EEAD4] via-[#FDE68A] to-[#FB923C] rounded-full transition-transform duration-200 origin-left"
                    style={{ transform: `scaleX(${segmentStepRatio})` }}
                  />
                </div>
                {(!stepCounter.sensorActive || !compass.isLiveSensorActive) && (
                  <div className="flex items-center justify-end gap-1.5 pt-0.5">
                    {!compass.isLiveSensorActive && (
                      <button
                        type="button"
                        onClick={() => {
                          if (isOffCourse) {
                            compass.setSimulatedHeading(edge.turnBearing);
                          } else {
                            compass.setSimulatedHeading((edge.turnBearing + 305) % 360);
                          }
                        }}
                        className="px-2 py-0.5 rounded-lg bg-amber-400/90 hover:bg-amber-300 text-slate-950 font-bold text-[10px] transition-colors whitespace-nowrap"
                      >
                        {isOffCourse ? t.alignBtn : t.offCourseTestHint}
                      </button>
                    )}
                    {!stepCounter.sensorActive && (
                      <button
                        type="button"
                        onClick={() => stepCounter.addManualSteps(5)}
                        className="px-2 py-0.5 rounded-lg bg-white/20 hover:bg-white/30 text-white font-bold text-[10px] transition-colors whitespace-nowrap"
                      >
                        +5 {t.stepsUnit}
                      </button>
                    )}
                  </div>
                )}
              </div>

              {/* Approaching Next Junction Alert */}
              {isApproachingJunction && upcomingStep && (
                <div className="rounded-2xl bg-amber-400 text-slate-950 px-3 py-1.5 text-xs font-extrabold flex items-center gap-2">
                  <Navigation className="w-3.5 h-3.5 shrink-0" />
                  <span className="truncate">
                    {upcomingStep.isArrival
                      ? t.handsFreeApproachingArrival(remainingMeters || 1, upcomingStep.node.name)
                      : t.handsFreeApproaching(
                          remainingMeters || 1,
                          upcomingStep.outgoingEdge?.instruction ?? '',
                          upcomingStep.node.name
                        )}
                  </span>
                </div>
              )}
            </div>

            {/* LIVE OFF-COURSE NAV-APP CORRECTION ALERT BANNER */}
            {isOffCourse && (
              <div
                role="alert"
                className={`pointer-events-auto rounded-3xl px-4 py-2.5 text-white shadow-2xl border flex items-center gap-3 ${
                  isUTurnOffCourse
                    ? 'bg-gradient-to-r from-rose-600 via-red-600 to-rose-500 border-rose-300/60 shadow-rose-600/30'
                    : 'bg-gradient-to-r from-amber-500 via-orange-500 to-amber-500 border-amber-200/70 shadow-amber-600/30'
                }`}
              >
                <div className="w-10 h-10 rounded-2xl bg-white/20 border border-white/30 flex items-center justify-center shrink-0">
                  {isUTurnOffCourse ? (
                    <Undo2 className="w-5 h-5 text-white" />
                  ) : headingDelta > 0 ? (
                    <CornerUpRight className="w-5 h-5 text-white" />
                  ) : (
                    <CornerUpLeft className="w-5 h-5 text-white" />
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[10px] font-extrabold uppercase tracking-wide text-white/90 flex items-center gap-1">
                    <AlertTriangle className="w-3 h-3 shrink-0" />
                    {t.offCourseBadge}
                  </p>
                  <p className="font-display text-sm font-extrabold leading-snug">
                    {isUTurnOffCourse
                      ? t.offCourseUTurn
                      : headingDelta > 0
                      ? t.offCourseTurnRight(roundedOffCourseDeg)
                      : t.offCourseTurnLeft(roundedOffCourseDeg)}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Bottom Stack: Interactive Per-Junction Asking Card (Yes / No) + Compact Nav Pill */}
          <div className="fixed bottom-3 left-3 right-3 z-20 pointer-events-none flex flex-col items-center gap-2">
            {/* PER-JUNCTION INTERACTIVE LANDMARK & TURN CONFIRMATION CARD */}
            {checkpointCollapsed ? (
              <button
                type="button"
                onClick={() => setCheckpointCollapsed(false)}
                className="pointer-events-auto min-h-[38px] px-4 rounded-full bg-white/95 backdrop-blur-xl border border-teal-200 text-[#0F766E] text-xs font-extrabold shadow-lg shadow-stone-900/12 hover:bg-teal-50 active:scale-95 transition-all flex items-center gap-1.5"
              >
                <HelpCircle className="w-4 h-4 shrink-0" />
                <span>{t.junctionCheckCollapsedLabel}</span>
              </button>
            ) : (
              <div className="pointer-events-auto w-full max-w-md rounded-3xl bg-white/96 backdrop-blur-xl border border-stone-200/90 shadow-2xl shadow-stone-900/16 p-3.5 space-y-2.5">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-start gap-2.5 min-w-0">
                    <span
                      className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 mt-0.5 ${
                        checkpointStage === 'landmark-no'
                          ? 'bg-orange-100 text-[#EA580C]'
                          : checkpointStage === 'turn' || checkpointStage === 'turn-no'
                          ? 'bg-teal-100 text-[#0F766E]'
                          : 'bg-teal-50 text-[#0F766E]'
                      }`}
                    >
                      {checkpointStage === 'turn' || checkpointStage === 'turn-no' ? (
                        <Navigation className="w-4 h-4" />
                      ) : (
                        <Eye className="w-4 h-4" />
                      )}
                    </span>
                    <div className="min-w-0">
                      <p className="text-[10px] font-extrabold uppercase tracking-wide text-[#0F766E]">
                        {t.junctionCheckBadge} · {activeStepIndex + 1}/{totalStepCount}
                      </p>
                      <p className="font-display text-xs sm:text-sm font-extrabold text-slate-900 leading-snug mt-0.5">
                        {checkpointStage === 'landmark'
                          ? currentLandmarkQuestion
                          : checkpointStage === 'landmark-no'
                          ? t.junctionCheckLandmarkNoTitle
                          : currentTurnQuestion}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setCheckpointCollapsed(true)}
                    aria-label="Minimize junction check"
                    className="w-7 h-7 rounded-lg text-slate-400 hover:bg-stone-100 hover:text-slate-700 flex items-center justify-center shrink-0"
                  >
                    <ChevronDown className="w-4 h-4" />
                  </button>
                </div>

                {/* STAGE 1: "Do you see Lift Door at Left?" -> YES / NO */}
                {checkpointStage === 'landmark' && (
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={handleLandmarkYes}
                      className="min-h-[42px] px-3 rounded-2xl bg-gradient-to-r from-[#0F766E] to-[#0D9488] text-white font-display font-extrabold text-xs sm:text-sm shadow-md shadow-teal-900/20 hover:brightness-105 active:scale-[0.98] transition-all flex items-center justify-center gap-1.5"
                    >
                      <Check className="w-4 h-4 shrink-0" />
                      {t.junctionCheckYes}
                    </button>
                    <button
                      type="button"
                      onClick={handleLandmarkNo}
                      className="min-h-[42px] px-3 rounded-2xl border border-orange-200 bg-orange-50/90 text-[#C2410C] font-display font-extrabold text-xs sm:text-sm hover:bg-orange-100 active:scale-[0.98] transition-all flex items-center justify-center gap-1.5"
                    >
                      <X className="w-4 h-4 shrink-0" />
                      {t.junctionCheckNo}
                    </button>
                  </div>
                )}

                {/* STAGE 1 RECOVERY: User tapped NO (Doesn't see landmark yet) */}
                {checkpointStage === 'landmark-no' && (
                  <div className="space-y-2">
                    <p className="text-[11px] text-slate-600 leading-snug">
                      {t.junctionCheckLandmarkNoHint}
                    </p>
                    <div className="flex flex-wrap items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          setShowFacingOverlay(true);
                          setShowCompassOverlay(false);
                          setShowSchematicOverlay(false);
                        }}
                        className="flex-1 min-h-[38px] px-2.5 rounded-xl bg-gradient-to-r from-[#0F766E] to-[#0D9488] text-white text-xs font-bold hover:brightness-105 flex items-center justify-center gap-1 whitespace-nowrap"
                      >
                        <LocateFixed className="w-3.5 h-3.5 shrink-0" />
                        {t.junctionCheckRecalibrateBtn}
                      </button>
                      {activeStepIndex > 0 && (
                        <button
                          type="button"
                          onClick={() => handleJumpToStep(activeStepIndex - 1)}
                          className="min-h-[38px] px-2.5 rounded-xl border border-stone-200 bg-stone-50 text-slate-800 text-xs font-bold hover:bg-stone-100 flex items-center justify-center gap-1 whitespace-nowrap"
                        >
                          <ArrowLeft className="w-3.5 h-3.5 shrink-0" />
                          {t.junctionCheckBackStepBtn}
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => setCheckpointStage('landmark')}
                        className="min-h-[38px] px-2.5 rounded-xl border border-teal-200 bg-teal-50 text-[#0F766E] text-xs font-bold hover:bg-teal-100 whitespace-nowrap"
                      >
                        {t.junctionCheckAskAgainBtn}
                      </button>
                    </div>
                  </div>
                )}

                {/* STAGE 2: "Walked further — reached junction & turned left/right?" -> YES / NO */}
                {checkpointStage === 'turn' && (
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={handleTurnYes}
                      className="min-h-[42px] px-3 rounded-2xl bg-gradient-to-r from-[#059669] to-[#0D9488] text-white font-display font-extrabold text-xs sm:text-sm shadow-md shadow-emerald-900/20 hover:brightness-105 active:scale-[0.98] transition-all flex items-center justify-center gap-1.5"
                    >
                      <Check className="w-4 h-4 shrink-0" />
                      {t.junctionCheckYes}
                    </button>
                    <button
                      type="button"
                      onClick={handleTurnNo}
                      className="min-h-[42px] px-3 rounded-2xl border border-stone-200 bg-stone-50 text-slate-800 font-display font-extrabold text-xs sm:text-sm hover:bg-stone-100 active:scale-[0.98] transition-all flex items-center justify-center gap-1.5"
                    >
                      <X className="w-4 h-4 shrink-0" />
                      {t.junctionCheckNo}
                    </button>
                  </div>
                )}

                {/* STAGE 2 CONTINUE: User tapped NO (Still walking toward junction) */}
                {checkpointStage === 'turn-no' && (
                  <div className="space-y-2">
                    <p className="text-[11px] text-slate-600 leading-snug">
                      {t.junctionCheckKeepWalkingHint(remainingMeters || edge.distanceMeters)}
                    </p>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={handleTurnYes}
                        className="flex-1 min-h-[40px] px-3 rounded-xl bg-gradient-to-r from-[#059669] to-[#0D9488] text-white text-xs font-extrabold hover:brightness-105 active:scale-[0.98] flex items-center justify-center gap-1.5"
                      >
                        <Check className="w-4 h-4 shrink-0" />
                        {t.junctionCheckReadyYesBtn}
                      </button>
                      <button
                        type="button"
                        onClick={() => setCheckpointStage('landmark')}
                        className="min-h-[40px] px-2.5 rounded-xl border border-stone-200 bg-stone-50 text-slate-700 text-xs font-bold hover:bg-stone-100 whitespace-nowrap"
                      >
                        {t.junctionCheckAskAgainBtn}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Ultra-Compact Floating Bottom Navigation Pill */}
            <div className="pointer-events-auto w-full max-w-md rounded-full bg-white/94 backdrop-blur-xl border border-stone-200/90 shadow-xl shadow-stone-900/12 px-2.5 py-2 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <button
                  type="button"
                  onClick={() => setIsNavigating(false)}
                  aria-label={t.changeRouteBtn}
                  className="w-9 h-9 rounded-full bg-stone-100 text-slate-700 hover:bg-teal-50 hover:text-[#0F766E] flex items-center justify-center shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
                <div className="min-w-0">
                  <p className="text-xs font-extrabold text-slate-900 truncate">
                    {currentStep!.node.name}
                    <span className="text-[#0F766E] font-mono ml-1.5 tabular-nums">
                      {activeStepIndex + 1}/{totalStepCount}
                    </span>
                  </p>
                  {(edge.note || currentStep!.node.note) && (
                    <p className="text-[11px] text-slate-500 truncate">
                      {edge.note || currentStep!.node.note}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={() => handleJumpToStep(activeStepIndex - 1)}
                  disabled={activeStepIndex === 0}
                  aria-label={t.prevStepBtn}
                  className="w-9 h-9 rounded-full border border-stone-200 bg-white text-slate-700 hover:bg-stone-50 disabled:opacity-35 flex items-center justify-center"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => handleJumpToStep(activeStepIndex + 1)}
                  aria-label={t.nextStepBtn}
                  className="w-9 h-9 rounded-full border border-teal-200 bg-teal-50 text-[#0F766E] hover:bg-teal-100 flex items-center justify-center"
                >
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Camera QR Scanner Modal */}
      {scannerOpen && (
        <QrScannerModal
          nodes={graph.nodes}
          onScannedNode={handleQrScanned}
          onClose={() => setScannerOpen(false)}
        />
      )}
    </div>
  );
}
