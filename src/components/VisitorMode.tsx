import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ArrowUpLeft,
  ArrowUpRight,
  Camera,
  CheckCircle2,
  ChevronDown,
  Compass,
  CornerUpLeft,
  CornerUpRight,
  Footprints,
  MapPin,
  Navigation,
  QrCode,
  RotateCcw,
  Search,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { useCompass } from '../hooks/useCompass';
import { useStepCounter } from '../hooks/useStepCounter';
import {
  getNodeTypeLabel,
  localizeEdge,
  localizeMapName,
  localizeNode,
  useLanguage,
} from '../i18n';
import {
  findShortestPath,
  formatBearingCardinal,
  formatDegrees,
} from '../lib/dijkstra';
import type { CampusGraph, WayfindingNode } from '../types';
import { CampusSchematic } from './CampusSchematic';
import { CompassDial } from './CompassDial';
import { QrScannerModal } from './QrScannerModal';
import { SceneCanvasView } from './SceneCanvasView';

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
  const [destDropdownOpen, setDestDropdownOpen] = useState<boolean>(false);
  const [activeStepIndex, setActiveStepIndex] = useState<number>(0);
  const [isNavigating, setIsNavigating] = useState<boolean>(false);
  const [qrDirectionLocked, setQrDirectionLocked] = useState<boolean>(false);
  const [voiceEnabled, setVoiceEnabled] = useState<boolean>(true);
  const [autoSwitchNotice, setAutoSwitchNotice] = useState<string | null>(null);
  const [scannerOpen, setScannerOpen] = useState<boolean>(false);
  const [scannedViaCamera, setScannedViaCamera] = useState<boolean>(false);

  const dropdownRef = useRef<HTMLDivElement>(null);
  const lastAdvanceTsRef = useRef<number>(0);
  const announcedApproachRef = useRef<number>(-1);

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

  // Keep destination input synced when toggling language while a destination is selected
  useEffect(() => {
    if (!destinationId) return;
    const found = destinations.find((d) => d.id === destinationId);
    if (found) setDestSearch(found.name);
  }, [lang, destinationId, destinations]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDestDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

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
  const targetBearing =
    currentStep?.outgoingEdge?.turnBearing ?? currentStep?.node.bearing ?? 0;

  const compass = useCompass(targetBearing);
  const stepCounter = useStepCounter();

  // Stop sensors when leaving navigation or reaching arrival
  useEffect(() => {
    if (!isNavigating || !qrDirectionLocked || currentStep?.isArrival) {
      stepCounter.stop();
    }
  }, [isNavigating, qrDirectionLocked, currentStep?.isArrival, stepCounter.stop]);

  // HANDS-FREE AUTO-WALK ENGINE:
  // 1) Announces upcoming junction when within ~5 steps of arriving
  // 2) Automatically advances to the next junction the moment target steps are walked (zero taps!)
  useEffect(() => {
    if (!isNavigating || !qrDirectionLocked || !computedRoute || !currentStep || currentStep.isArrival) {
      return;
    }

    const edge = currentStep.outgoingEdge;
    if (!edge) return;

    const remainingSteps = edge.distanceSteps - stepCounter.steps;

    // Early heads-up voice cue when ~5 steps (~3.5m) away from the next junction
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

    // Auto-advance immediately when walked steps reach the junction distance!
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

      window.scrollTo({ top: 0, behavior: 'smooth' });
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
    compass.resetCalibration();
    stepCounter.reset();
    stepCounter.stop();
    setScannedViaCamera(viaCamera);
  };

  const handleQrScanned = (nodeId: string) => {
    setScannerOpen(false);
    handleSelectStart(nodeId, true);
  };

  const handleSelectDestination = (dest: WayfindingNode) => {
    setDestinationId(dest.id);
    setDestSearch(dest.name);
    setDestDropdownOpen(false);
    setActiveStepIndex(0);
  };

  const handleStartNavigation = () => {
    if (!computedRoute) return;
    setActiveStepIndex(0);
    announcedApproachRef.current = -1;
    stepCounter.reset();
    setQrDirectionLocked(false);
    setIsNavigating(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleConfirmFacingQr = async () => {
    if (!computedRoute) return;
    const firstStep = computedRoute.steps[0];
    const startNodeBearing = firstStep?.node.bearing ?? 0;

    await compass.requestCompassPermission();
    compass.calibrateToBearing(startNodeBearing);
    stepCounter.reset();
    await stepCounter.start();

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

    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleJumpToStep = (nextIndex: number) => {
    if (!computedRoute) return;
    if (nextIndex < 0 || nextIndex >= computedRoute.steps.length) return;
    stepCounter.reset();
    announcedApproachRef.current = -1;
    lastAdvanceTsRef.current = performance.now();
    setActiveStepIndex(nextIndex);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleResetNavigation = () => {
    setIsNavigating(false);
    setQrDirectionLocked(false);
    compass.resetCalibration();
    stepCounter.reset();
    stepCounter.stop();
    setActiveStepIndex(0);
    setDestinationId('');
    setDestSearch('');
  };

  const totalStepCount = computedRoute?.steps.length ?? 0;
  const isFromQr = Boolean(
    scannedViaCamera || (initialStartId && initialStartId === startId)
  );

  // ============================================================================
  // VIEW 1: MODERN COLORFUL ROUTE SETUP (QR AUTO-START + CAMERA SCANNER)
  // ============================================================================
  if (!isNavigating || !computedRoute || !currentStep) {
    return (
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-9">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <section className="lg:col-span-7 space-y-5">
            <div>
              <p className="text-xs font-semibold text-[#0284C7]">
                {localizeMapName(graph.mapName, lang)}
                <span aria-hidden="true" className="text-slate-400"> · </span>
                <span className="text-slate-500 font-medium">{t.gpsFreeTagline}</span>
              </p>
              <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 mt-1.5">
                {t.whereToHeading}
              </h1>
            </div>

            {isFromQr && selectedStartNode && (
              <div className="rounded-2xl bg-gradient-to-r from-sky-50 via-blue-50/80 to-emerald-50/70 border border-sky-200/80 px-4 py-3.5 flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#0284C7] to-[#2563EB] text-white flex items-center justify-center shrink-0">
                  <QrCode className="w-5 h-5" />
                </div>
                <div className="text-sm">
                  <p className="font-bold text-slate-900">
                    {t.qrDetectedPrefix} {selectedStartNode.name}
                  </p>
                  <p className="text-xs text-slate-600 mt-0.5">{t.qrDetectedSub}</p>
                </div>
              </div>
            )}

            <div className="bg-white/95 backdrop-blur-sm border border-sky-100 rounded-3xl p-5 sm:p-6 shadow-lg shadow-sky-900/[0.05] space-y-5">
              {/* Start Point Selector + Vibrant Camera QR Scanner CTA */}
              <div>
                <label
                  htmlFor="visitor-start-select"
                  className="block text-sm font-bold text-slate-900 mb-1.5"
                >
                  {t.startPointLabel}
                </label>
                <div className="flex items-stretch gap-2.5">
                  <div className="relative flex-1 min-w-0">
                    <select
                      id="visitor-start-select"
                      value={startId}
                      onChange={(e) => handleSelectStart(e.target.value, false)}
                      className="w-full min-h-[50px] appearance-none rounded-2xl border border-slate-200 bg-slate-50/70 pl-4 pr-10 py-2.5 text-sm font-semibold text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0284C7] focus:border-[#0284C7] transition-colors"
                    >
                      {startCandidates.map((node) => (
                        <option key={node.id} value={node.id}>
                          {node.name} ({getNodeTypeLabel(node.type, lang)})
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="w-4 h-4 text-[#0284C7] pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2" />
                  </div>
                  <button
                    type="button"
                    onClick={() => setScannerOpen(true)}
                    className="min-h-[50px] px-4 rounded-2xl bg-gradient-to-r from-[#0284C7] to-[#2563EB] text-white text-xs sm:text-sm font-bold hover:brightness-105 active:scale-[0.98] shadow-md shadow-sky-500/20 transition-all flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0"
                  >
                    <Camera className="w-4 h-4 shrink-0" />
                    <span>{t.scanQrBtn}</span>
                  </button>
                </div>
                {selectedStartNode?.note && (
                  <p className="text-xs text-slate-500 mt-2">
                    {t.landmarkPrefix} {selectedStartNode.note}
                  </p>
                )}
              </div>

              {/* Searchable Destination Dropdown */}
              <div ref={dropdownRef} className="relative">
                <label
                  htmlFor="visitor-destination-search"
                  className="block text-sm font-bold text-slate-900 mb-1.5"
                >
                  {t.selectDestinationLabel}
                </label>
                <div className="relative">
                  <Search className="w-4 h-4 text-[#0284C7] pointer-events-none absolute left-4 top-1/2 -translate-y-1/2" />
                  <input
                    id="visitor-destination-search"
                    type="text"
                    value={destSearch}
                    onFocus={() => setDestDropdownOpen(true)}
                    onChange={(e) => {
                      setDestSearch(e.target.value);
                      setDestDropdownOpen(true);
                      if (!e.target.value.trim()) setDestinationId('');
                    }}
                    placeholder={t.searchDestinationPlaceholder}
                    autoComplete="off"
                    className="w-full min-h-[50px] rounded-2xl border border-slate-200 bg-slate-50/70 pl-11 pr-10 py-2.5 text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0284C7] focus:border-[#0284C7] transition-colors"
                  />
                  {destSearch && (
                    <button
                      type="button"
                      onClick={() => {
                        setDestSearch('');
                        setDestinationId('');
                        setDestDropdownOpen(true);
                      }}
                      aria-label={t.clearSearchAria}
                      className="min-h-[44px] min-w-[44px] flex items-center justify-center absolute right-1 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>

                {destDropdownOpen && (
                  <div
                    role="listbox"
                    aria-label={t.destinationListAria}
                    className="absolute z-30 mt-2 w-full rounded-2xl border border-sky-100 bg-white shadow-xl shadow-sky-900/10 max-h-64 overflow-y-auto divide-y divide-slate-100"
                  >
                    {filteredDestinations.length === 0 ? (
                      <div className="px-4 py-4 text-sm text-slate-500">{t.noMatchingDest}</div>
                    ) : (
                      filteredDestinations.map((dest) => {
                        const isSelected = dest.id === destinationId;
                        return (
                          <button
                            key={dest.id}
                            type="button"
                            role="option"
                            aria-selected={isSelected}
                            onClick={() => handleSelectDestination(dest)}
                            className={`w-full text-left px-4 py-3 min-h-[52px] flex items-start justify-between gap-3 transition-colors ${
                              isSelected
                                ? 'bg-sky-50 text-[#0284C7]'
                                : 'hover:bg-slate-50 text-slate-900'
                            }`}
                          >
                            <div className="min-w-0">
                              <p className="font-semibold text-sm truncate">{dest.name}</p>
                              {dest.note && (
                                <p className="text-xs text-slate-500 line-clamp-1 mt-0.5">
                                  {dest.note}
                                </p>
                              )}
                            </div>
                            <MapPin className="w-4 h-4 shrink-0 mt-0.5 text-[#0284C7]" />
                          </button>
                        );
                      })
                    )}
                  </div>
                )}

                {destinations.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-3">
                    {destinations.map((dest, idx) => {
                      const active = destinationId === dest.id;
                      const inactiveTints = [
                        'bg-sky-50/80 text-sky-900 border-sky-200/80 hover:bg-sky-100/80',
                        'bg-emerald-50/80 text-emerald-900 border-emerald-200/80 hover:bg-emerald-100/80',
                        'bg-amber-50/80 text-amber-900 border-amber-200/80 hover:bg-amber-100/80',
                        'bg-indigo-50/80 text-indigo-900 border-indigo-200/80 hover:bg-indigo-100/80',
                      ];
                      return (
                        <button
                          key={dest.id}
                          type="button"
                          onClick={() => handleSelectDestination(dest)}
                          className={`min-h-[42px] px-4 py-2 rounded-xl text-xs font-bold border transition-all whitespace-nowrap shrink-0 flex items-center gap-1.5 ${
                            active
                              ? 'bg-gradient-to-r from-[#0284C7] to-[#2563EB] text-white border-transparent shadow-sm shadow-sky-500/25'
                              : inactiveTints[idx % inactiveTints.length]
                          }`}
                        >
                          <MapPin className="w-3.5 h-3.5 shrink-0" />
                          {dest.name}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Shortest Path Preview Summary */}
              {destinationId && (
                <div className="pt-5 border-t border-slate-100">
                  {computedRoute ? (
                    <div className="space-y-4">
                      <div className="rounded-2xl bg-gradient-to-r from-sky-50 via-blue-50/70 to-emerald-50/80 border border-sky-100 p-4">
                        <p className="text-xs font-semibold text-[#0284C7]">
                          {t.shortestPathComputed}
                        </p>
                        <p className="font-display text-xl font-extrabold text-slate-900 tabular-nums mt-0.5">
                          {computedRoute.totalMeters} {t.metersUnit}
                          <span className="text-slate-400 font-normal"> · </span>~
                          {computedRoute.totalSteps} {t.stepsUnit}
                          <span className="text-slate-400 font-normal"> · </span>
                          {computedRoute.steps.length} {t.stopsUnit}
                        </p>
                      </div>

                      <ol className="space-y-2.5 text-sm text-slate-700">
                        {computedRoute.steps.map((s, idx) => {
                          const isStart = idx === 0;
                          const isEnd = idx === computedRoute.steps.length - 1;
                          return (
                            <li key={s.node.id} className="flex items-center gap-2.5">
                              <span
                                className={`w-6 h-6 rounded-full font-mono text-xs font-bold flex items-center justify-center shrink-0 tabular-nums ${
                                  isStart
                                    ? 'bg-[#0284C7] text-white'
                                    : isEnd
                                    ? 'bg-[#059669] text-white'
                                    : 'bg-sky-100 text-[#0369A1]'
                                }`}
                              >
                                {idx + 1}
                              </span>
                              <span className="font-semibold text-slate-900">{s.node.name}</span>
                              {s.outgoingEdge && (
                                <span className="text-xs text-slate-500 tabular-nums">
                                  — {s.outgoingEdge.instruction} ({s.outgoingEdge.distanceMeters}
                                  {t.metersShort})
                                </span>
                              )}
                            </li>
                          );
                        })}
                      </ol>

                      <button
                        type="button"
                        onClick={handleStartNavigation}
                        className="w-full min-h-[54px] px-5 py-3 rounded-2xl bg-gradient-to-r from-[#0284C7] via-[#2563EB] to-[#0EA5E9] text-white font-display font-bold text-base hover:brightness-105 active:scale-[0.99] shadow-lg shadow-sky-500/25 transition-all flex items-center justify-center gap-2 whitespace-nowrap"
                      >
                        <Navigation className="w-5 h-5 shrink-0" />
                        {t.startNavigationBtn}
                      </button>
                    </div>
                  ) : (
                    <div className="rounded-2xl bg-amber-50 border border-amber-200 px-4 py-3 text-sm text-amber-900">
                      {t.noRouteFoundA} <strong>{selectedStartNode?.name}</strong>{' '}
                      {t.noRouteFoundAnd} <strong>{selectedDestinationNode?.name}</strong>.{' '}
                      {t.noRouteFoundB}
                    </div>
                  )}
                </div>
              )}
            </div>
          </section>

          <aside className="lg:col-span-5 space-y-5">
            {selectedStartNode && (
              <div className="space-y-2">
                <p className="text-xs font-bold text-slate-600">{t.currentStartPreview}</p>
                <SceneCanvasView
                  node={selectedStartNode}
                  caption={selectedStartNode.name}
                  showQrOriginBadge
                />
              </div>
            )}

            <CampusSchematic
              nodes={graph.nodes}
              edges={graph.edges}
              route={computedRoute}
              currentNodeId={startId}
            />
          </aside>
        </div>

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

  // ============================================================================
  // VIEW 1.5: MANDATORY 1ST INIT DIRECTION — FACE THE QR POSTER TO LOCK GYRO
  // ============================================================================
  if (!qrDirectionLocked && !currentStep.isArrival) {
    const startNode = computedRoute.steps[0]?.node ?? currentStep.node;
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-9">
        <div className="bg-white/95 backdrop-blur-sm border border-sky-100 rounded-3xl p-5 sm:p-8 shadow-xl shadow-sky-900/[0.06] space-y-6">
          <div className="flex items-start gap-4">
            <div className="w-13 h-13 rounded-2xl bg-gradient-to-br from-[#0284C7] via-[#2563EB] to-[#0EA5E9] text-white shadow-md shadow-sky-500/25 flex items-center justify-center shrink-0">
              <QrCode className="w-7 h-7" />
            </div>
            <div>
              <p className="text-xs font-bold text-[#0284C7]">{t.qrCalibrateBadge}</p>
              <h1 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 mt-0.5">
                {t.qrCalibrateHeading}
              </h1>
              <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                {t.qrCalibrateDesc(startNode.name)}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
            <div className="md:col-span-7">
              <SceneCanvasView
                node={startNode}
                caption={startNode.name}
                showQrOriginBadge
              />
            </div>

            <div className="md:col-span-5 space-y-4">
              <div className="rounded-2xl bg-gradient-to-b from-sky-50/90 to-emerald-50/50 border border-sky-100 p-4 space-y-3.5">
                <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-sky-200/60">
                  <span className="text-xs font-semibold text-slate-600">
                    {t.qrCalibrateFacingLabel}
                  </span>
                  <span className="font-mono text-sm font-bold text-[#0284C7] tabular-nums">
                    {formatDegrees(startNode.bearing)}{' '}
                    {formatBearingCardinal(startNode.bearing, lang)}
                  </span>
                </div>

                <ol className="space-y-2.5 text-sm text-slate-700">
                  <li className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-[#0284C7] text-white font-mono text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                      1
                    </span>
                    <span>{t.qrCalibrateChecklist1}</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-[#2563EB] text-white font-mono text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                      2
                    </span>
                    <span>{t.qrCalibrateChecklist2}</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-[#059669] text-white font-mono text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                      3
                    </span>
                    <span>{t.qrCalibrateChecklist3}</span>
                  </li>
                </ol>
              </div>

              <div className="space-y-2.5">
                <button
                  type="button"
                  onClick={() => void handleConfirmFacingQr()}
                  className="w-full min-h-[54px] px-4 py-3 rounded-2xl bg-gradient-to-r from-[#059669] to-[#0D9488] text-white font-display font-bold text-sm hover:brightness-105 active:scale-[0.99] shadow-lg shadow-emerald-500/25 transition-all flex items-center justify-center gap-2"
                >
                  <Compass className="w-5 h-5 shrink-0" />
                  <span>{t.qrCalibrateConfirmBtn}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setIsNavigating(false)}
                  className="w-full min-h-[46px] px-4 py-2.5 rounded-2xl border border-slate-200 bg-white text-slate-700 font-semibold text-sm hover:bg-slate-50 flex items-center justify-center gap-1.5"
                >
                  <ArrowLeft className="w-4 h-4 shrink-0" />
                  {t.qrCalibrateBackBtn}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ============================================================================
  // VIEW 2: VIBRANT ARRIVAL CONFIRMATION SCREEN
  // ============================================================================
  if (currentStep.isArrival) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-9 pb-12">
        <div className="bg-white/95 backdrop-blur-sm border border-emerald-200/80 rounded-3xl p-6 sm:p-8 shadow-xl shadow-emerald-900/[0.06] space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-emerald-100 pb-5">
            <div className="flex items-start gap-4">
              <div className="w-13 h-13 rounded-2xl bg-gradient-to-br from-[#10B981] to-[#059669] text-white shadow-md shadow-emerald-500/25 flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <div>
                <p className="text-xs font-bold text-[#059669]">
                  {t.destinationReached} · {t.stepOf(totalStepCount, totalStepCount)}
                </p>
                <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 mt-0.5">
                  {t.youHaveArrived(currentStep.node.name)}
                </h1>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
            <div className="md:col-span-7">
              <SceneCanvasView
                node={currentStep.node}
                caption={t.arrivalSketchCaption(currentStep.node.name)}
              />
            </div>

            <div className="md:col-span-5 space-y-4">
              {currentStep.node.note && (
                <div className="rounded-2xl bg-emerald-50/70 border border-emerald-100 p-4">
                  <p className="text-xs font-semibold text-emerald-800">{t.locationCueLabel}</p>
                  <p className="text-sm font-medium text-slate-900 mt-1">
                    {currentStep.node.note}
                  </p>
                </div>
              )}

              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-2xl bg-sky-50/80 border border-sky-100 p-4">
                  <p className="text-xs font-medium text-sky-800">{t.totalDistanceLabel}</p>
                  <p className="font-mono text-2xl font-bold text-slate-900 tabular-nums mt-0.5">
                    {computedRoute.totalMeters} {t.metersShort}
                  </p>
                </div>
                <div className="rounded-2xl bg-emerald-50/80 border border-emerald-100 p-4">
                  <p className="text-xs font-medium text-emerald-800">{t.estimatedStepsLabel}</p>
                  <p className="font-mono text-2xl font-bold text-slate-900 tabular-nums mt-0.5">
                    {computedRoute.totalSteps}
                  </p>
                </div>
              </div>

              <div className="space-y-2.5 pt-2">
                <button
                  type="button"
                  onClick={handleResetNavigation}
                  className="w-full min-h-[52px] px-4 py-3 rounded-2xl bg-gradient-to-r from-[#0284C7] to-[#2563EB] text-white font-display font-bold text-sm hover:brightness-105 active:scale-[0.99] shadow-md shadow-sky-500/20 transition-all flex items-center justify-center gap-2 whitespace-nowrap"
                >
                  <RotateCcw className="w-4 h-4 shrink-0" />
                  {t.findAnotherDestBtn}
                </button>
                <button
                  type="button"
                  onClick={() => handleJumpToStep(activeStepIndex - 1)}
                  className="w-full min-h-[48px] px-4 py-2.5 rounded-2xl border border-slate-200 bg-white text-slate-800 font-semibold text-sm hover:bg-slate-50 active:scale-[0.99] transition-all flex items-center justify-center gap-2 whitespace-nowrap"
                >
                  <ArrowLeft className="w-4 h-4 shrink-0" />
                  {t.backToPrevStepBtn}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ============================================================================
  // VIEW 3: HANDS-FREE LIVE WALKING HUD (AUTO-UPDATES AT EVERY JUNCTION!)
  // ============================================================================
  const progressPercent = Math.round(((activeStepIndex + 1) / totalStepCount) * 100);
  const edge = currentStep.outgoingEdge!;
  const segmentStepRatio = Math.min(1, stepCounter.steps / Math.max(1, edge.distanceSteps));
  const remainingMeters = Math.max(0, edge.distanceMeters - stepCounter.meters);
  const remainingSteps = Math.max(0, edge.distanceSteps - stepCounter.steps);
  const isApproachingJunction = remainingSteps > 0 && remainingSteps <= 8;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-5 pb-12">
      {/* Compact Top Progress & Voice Toggle Strip */}
      <div className="mb-5">
        <div className="flex items-center justify-between gap-2 mb-2">
          <button
            type="button"
            onClick={() => setIsNavigating(false)}
            className="min-h-[42px] px-3 -ml-3 rounded-xl text-sm font-semibold text-slate-700 hover:bg-sky-100/70 flex items-center gap-1.5 whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" />
            {t.changeRouteBtn}
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setVoiceEnabled((prev) => !prev)}
              className={`min-h-[38px] px-3 rounded-xl text-xs font-bold border transition-all flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
                voiceEnabled
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                  : 'bg-white border-slate-200 text-slate-600'
              }`}
            >
              {voiceEnabled ? (
                <Volume2 className="w-3.5 h-3.5 shrink-0" />
              ) : (
                <VolumeX className="w-3.5 h-3.5 shrink-0" />
              )}
              {voiceEnabled ? t.handsFreeVoiceOn : t.handsFreeVoiceOff}
            </button>

            <span className="text-xs sm:text-sm font-bold text-[#0284C7] tabular-nums whitespace-nowrap">
              {t.stepOf(activeStepIndex + 1, totalStepCount)}
            </span>
          </div>
        </div>

        <div className="w-full h-2.5 rounded-full bg-sky-100 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-[#0EA5E9] via-[#2563EB] to-[#10B981] rounded-full transition-transform duration-300 origin-left"
            style={{ transform: `scaleX(${progressPercent / 100})` }}
          />
        </div>
      </div>

      {/* Auto-Switched Junction Feedback Toast */}
      {autoSwitchNotice && (
        <div
          role="status"
          className="mb-4 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 text-white px-4 py-3 text-sm font-bold shadow-md shadow-emerald-600/20 flex items-center gap-2"
        >
          <CheckCircle2 className="w-5 h-5 shrink-0" />
          <span>{autoSwitchNotice}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <section className="lg:col-span-7 space-y-4">
          {/* Primary Live Turn Banner (Hands-Free Auto-Updating) */}
          <div className="bg-gradient-to-br from-[#0C4A6E] via-[#0369A1] to-[#0284C7] text-white rounded-3xl p-5 shadow-lg shadow-sky-900/15 space-y-3.5">
            <div className="flex items-start gap-4">
              <div className="w-15 h-15 rounded-2xl bg-white/18 backdrop-blur-md border border-white/25 text-white flex items-center justify-center shrink-0">
                <DirectionGlyph instruction={edge.instruction} />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-medium text-sky-100">
                  {t.fromToLabel(currentStep.node.name, currentStep.nextNode?.name ?? '')}
                </p>
                <h1 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight mt-0.5">
                  {edge.instruction}
                </h1>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-sky-50 mt-2 tabular-nums">
                  <span className="font-mono font-bold">
                    {remainingMeters} {t.metersUnit}
                  </span>
                  <span aria-hidden="true" className="text-sky-300/80">·</span>
                  <span className="inline-flex items-center gap-1">
                    <Footprints className="w-3.5 h-3.5 text-amber-300" />
                    {stepCounter.steps} / {edge.distanceSteps} {t.stepsUnit}
                  </span>
                  <span aria-hidden="true" className="text-sky-300/80">·</span>
                  <span className="font-mono">
                    {formatDegrees(edge.turnBearing)} {formatBearingCardinal(edge.turnBearing, lang)}
                  </span>
                </div>
              </div>
            </div>

            {/* Live Segment Walk Progress Bar Inside Banner */}
            <div className="space-y-1.5 pt-1">
              <div className="w-full h-2.5 rounded-full bg-white/20 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-[#38BDF8] via-[#34D399] to-[#FACC15] rounded-full transition-transform duration-200 origin-left"
                  style={{ transform: `scaleX(${segmentStepRatio})` }}
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-sky-100">
                <span className="font-semibold">
                  {t.handsFreeActive} · {t.handsFreeSub}
                </span>
                {!stepCounter.sensorActive && (
                  <button
                    type="button"
                    onClick={() => stepCounter.addManualSteps(5)}
                    className="px-2.5 py-1 rounded-lg bg-white/18 hover:bg-white/28 text-white font-bold text-[11px] transition-colors whitespace-nowrap"
                  >
                    {t.handsFreeTestWalkBtn}
                  </button>
                )}
              </div>
            </div>

            {/* Early Heads-Up Next Junction Banner */}
            {isApproachingJunction && upcomingStep && (
              <div className="rounded-2xl bg-amber-400 text-slate-950 px-4 py-2.5 text-xs sm:text-sm font-extrabold flex items-center gap-2">
                <Navigation className="w-4 h-4 shrink-0" />
                <span>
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

          <SceneCanvasView
            node={currentStep.node}
            caption={t.confirmLocationCaption(currentStep.node.name)}
            showQrOriginBadge={activeStepIndex === 0}
          />

          {(currentStep.node.note || edge.note) && (
            <div className="bg-white/95 backdrop-blur-sm border border-sky-100 rounded-3xl p-4 sm:p-5 shadow-sm shadow-sky-900/[0.03] space-y-3">
              {currentStep.node.note && (
                <div>
                  <p className="text-xs font-semibold text-[#0284C7]">{t.landmarkHereLabel}</p>
                  <p className="text-sm sm:text-base font-medium text-slate-900 mt-0.5">
                    {currentStep.node.note}
                  </p>
                </div>
              )}
              {edge.note && (
                <div className={currentStep.node.note ? 'pt-3 border-t border-slate-100' : ''}>
                  <p className="text-xs font-semibold text-[#059669]">{t.nextRouteGuideLabel}</p>
                  <p className="text-sm sm:text-base font-medium text-slate-900 mt-0.5">
                    {edge.note}
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Quiet Optional Fallback Jump Controls (never required while walking) */}
          <div className="flex items-center justify-between gap-2 pt-1 text-xs text-slate-500">
            <span>{t.handsFreeManualFallback}</span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => handleJumpToStep(activeStepIndex - 1)}
                disabled={activeStepIndex === 0}
                className="min-h-[38px] px-3 rounded-xl border border-slate-200 bg-white text-slate-700 font-semibold hover:bg-slate-50 disabled:opacity-35 flex items-center gap-1 whitespace-nowrap"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                {t.prevStepBtn}
              </button>
              <button
                type="button"
                onClick={() => handleJumpToStep(activeStepIndex + 1)}
                className="min-h-[38px] px-3 rounded-xl border border-sky-200 bg-sky-50 text-[#0369A1] font-semibold hover:bg-sky-100 flex items-center gap-1 whitespace-nowrap"
              >
                {t.nextStepBtn}
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </section>

        <aside className="lg:col-span-5 space-y-4">
          {compass.isCalibrated && (
            <div className="rounded-2xl bg-gradient-to-r from-sky-50 to-emerald-50 border border-sky-200/80 px-4 py-3 flex items-center justify-between gap-2 text-xs">
              <span className="font-bold text-[#0369A1] flex items-center gap-1.5">
                <QrCode className="w-4 h-4 shrink-0 text-[#0284C7]" />
                {t.qrCalibratedNote}
              </span>
              <button
                type="button"
                onClick={() => setQrDirectionLocked(false)}
                className="font-bold text-[#059669] hover:text-emerald-900 underline underline-offset-2 whitespace-nowrap"
              >
                {t.qrRecalibrateBtn}
              </button>
            </div>
          )}

          <CompassDial compass={compass} targetBearing={edge.turnBearing} />

          <CampusSchematic
            nodes={graph.nodes}
            edges={graph.edges}
            route={computedRoute}
            currentNodeId={currentStep.node.id}
          />

          <div className="bg-white/95 backdrop-blur-sm border border-sky-100 rounded-3xl p-4 sm:p-5 shadow-sm shadow-sky-900/[0.03]">
            <h3 className="font-display text-sm font-bold text-slate-900 mb-3">
              {t.routeSequenceTitle(totalStepCount)}
            </h3>
            <ol className="space-y-2">
              {computedRoute.steps.map((step, idx) => {
                const isDone = idx < activeStepIndex;
                const isCurrent = idx === activeStepIndex;
                return (
                  <li key={step.node.id}>
                    <button
                      type="button"
                      onClick={() => handleJumpToStep(idx)}
                      className={`w-full text-left px-3 py-2 rounded-2xl min-h-[44px] flex items-center justify-between gap-2 transition-colors ${
                        isCurrent
                          ? 'bg-sky-50 text-[#0284C7] font-bold'
                          : isDone
                          ? 'text-slate-500 hover:bg-slate-50'
                          : 'text-slate-800 hover:bg-slate-50'
                      }`}
                    >
                      <span className="flex items-center gap-2.5 min-w-0">
                        <span
                          className={`w-6 h-6 rounded-full text-xs font-mono font-bold flex items-center justify-center shrink-0 tabular-nums ${
                            isCurrent
                              ? 'bg-gradient-to-br from-[#0284C7] to-[#2563EB] text-white'
                              : isDone
                              ? 'bg-emerald-100 text-emerald-800'
                              : 'bg-slate-100 text-slate-600'
                          }`}
                        >
                          {idx + 1}
                        </span>
                        <span className="text-sm truncate">{step.node.name}</span>
                      </span>
                      {step.outgoingEdge && (
                        <span className="text-xs font-mono text-slate-500 tabular-nums shrink-0">
                          {step.outgoingEdge.distanceMeters}
                          {t.metersShort}
                        </span>
                      )}
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>
        </aside>
      </div>
    </div>
  );
}
