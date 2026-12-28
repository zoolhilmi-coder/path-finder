import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeftRight,
  Check,
  Compass,
  Copy,
  Download,
  Edit3,
  FileJson,
  Footprints,
  GitBranch,
  MapPin,
  Pause,
  Play,
  Plus,
  QrCode,
  RefreshCw,
  RotateCcw,
  Trash2,
  Upload,
} from 'lucide-react';
import { useCompass } from '../hooks/useCompass';
import { useStepCounter } from '../hooks/useStepCounter';
import type { UseGraphStoreReturn } from '../hooks/useGraphStore';
import {
  getNodeTypeLabel,
  localizeNode,
  translateInstruction,
  TURN_INSTRUCTION_PAIRS,
  useLanguage,
} from '../i18n';
import {
  formatBearingCardinal,
  formatDegrees,
  metersToSteps,
  normalizeBearing,
  reverseBearing,
  reverseInstruction,
  slugifyNodeId,
} from '../lib/dijkstra';
import type { NodeType, SceneItem, WayfindingEdge, WayfindingNode } from '../types';
import { CampusSchematic } from './CampusSchematic';
import { QrGeneratorPanel } from './QrGeneratorPanel';
import { SceneCanvasEditor } from './SceneCanvasEditor';
import { SceneCanvasThumb } from './SceneCanvasView';

interface BuilderModeProps {
  store: UseGraphStoreReturn;
  onTestVisitorStart: (nodeId: string) => void;
}

type BuilderTab = 'nodes' | 'edges' | 'qr' | 'data';

export function BuilderMode({ store, onTestVisitorStart }: BuilderModeProps) {
  const { lang, t } = useLanguage();
  const {
    graph,
    updateMapName,
    saveNode,
    deleteNode,
    addEdge,
    deleteEdge,
    importGraphJson,
    exportGraphJson,
    resetToSampleCampus,
  } = store;

  const [activeTab, setActiveTab] = useState<BuilderTab>('nodes');
  const [toast, setToast] = useState<string | null>(null);
  const [mapNameInput, setMapNameInput] = useState<string>(graph.mapName);

  const compass = useCompass(0);

  // Node Form State
  const [editingNodeId, setEditingNodeId] = useState<string | null>(null);
  const [nodeName, setNodeName] = useState('');
  const [nodeType, setNodeType] = useState<NodeType>('junction');
  const [nodeBearing, setNodeBearing] = useState<number>(0);
  const [nodeNote, setNodeNote] = useState('');
  const [sceneItems, setSceneItems] = useState<SceneItem[]>([]);

  const jsonImportRef = useRef<HTMLInputElement>(null);

  // Edge Form State
  const [edgeFrom, setEdgeFrom] = useState<string>(graph.nodes[0]?.id ?? '');
  const [edgeTo, setEdgeTo] = useState<string>(graph.nodes[1]?.id ?? '');
  const [edgeMeters, setEdgeMeters] = useState<number>(30);
  const [edgeSteps, setEdgeSteps] = useState<number>(metersToSteps(30));
  const [edgeInstruction, setEdgeInstruction] = useState<string>('Terus');
  const [edgeBearing, setEdgeBearing] = useState<number>(0);
  const [edgeNote, setEdgeNote] = useState<string>('');
  const [bidirectional, setBidirectional] = useState<boolean>(true);

  const walkCounter = useStepCounter((nextSteps, nextMeters) => {
    if (nextSteps > 0) {
      setEdgeSteps(nextSteps);
      setEdgeMeters(Math.max(1, nextMeters));
    }
  });

  useEffect(() => {
    setMapNameInput(graph.mapName);
  }, [graph.mapName]);

  useEffect(() => {
    if (!graph.nodes.some((n) => n.id === edgeFrom) && graph.nodes[0]) {
      setEdgeFrom(graph.nodes[0].id);
    }
    if (!graph.nodes.some((n) => n.id === edgeTo) && graph.nodes[1]) {
      setEdgeTo(graph.nodes[1].id);
    }
  }, [graph.nodes, edgeFrom, edgeTo]);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 3200);
  };

  // ============================================================================
  // NODE FORM HANDLERS
  // ============================================================================
  const resetNodeForm = () => {
    setEditingNodeId(null);
    setNodeName('');
    setNodeType('junction');
    setNodeBearing(compass.heading);
    setNodeNote('');
    setSceneItems([]);
  };

  const handleEditExistingNode = (node: WayfindingNode) => {
    setEditingNodeId(node.id);
    setNodeName(node.name);
    setNodeType(node.type);
    setNodeBearing(node.bearing);
    setNodeNote(node.note ?? '');
    setSceneItems(Array.isArray(node.sceneItems) ? node.sceneItems : []);
    setActiveTab('nodes');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCaptureCompassForNode = async () => {
    if (compass.needsIosPermissionButton) {
      await compass.requestCompassPermission();
    }
    setNodeBearing(compass.heading);
    showToast(
      t.toastCompassCaptured(
        formatDegrees(compass.heading),
        formatBearingCardinal(compass.heading, lang)
      )
    );
  };

  const handleSaveNode = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = nodeName.trim();
    if (!cleanName) return;

    const id = editingNodeId || slugifyNodeId(cleanName);
    const existing = graph.nodes.find((n) => n.id === id);

    const payload: WayfindingNode = {
      id,
      name: cleanName,
      type: nodeType,
      bearing: normalizeBearing(nodeBearing),
      note: nodeNote.trim() || undefined,
      sceneItems,
      x: existing?.x,
      y: existing?.y,
      createdAt: existing?.createdAt ?? Date.now(),
      updatedAt: Date.now(),
    };

    saveNode(payload);
    showToast(editingNodeId ? t.toastNodeUpdated(cleanName) : t.toastNodeAdded(cleanName));
    resetNodeForm();
  };

  const handleDeleteNode = (node: WayfindingNode) => {
    deleteNode(node.id);
    if (editingNodeId === node.id) resetNodeForm();
    showToast(t.toastNodeDeleted(localizeNode(node, lang).name));
  };

  // ============================================================================
  // EDGE FORM HANDLERS
  // ============================================================================
  const handleMetersChange = (val: number) => {
    const safeMeters = Math.max(1, Math.round(val) || 1);
    setEdgeMeters(safeMeters);
    setEdgeSteps(metersToSteps(safeMeters));
  };

  const handleSaveEdge = (e: React.FormEvent) => {
    e.preventDefault();
    if (!edgeFrom || !edgeTo || edgeFrom === edgeTo) {
      showToast(t.toastEdgeSameError);
      return;
    }

    const newEdge: WayfindingEdge = {
      id: `edge-${edgeFrom}-${edgeTo}`,
      from: edgeFrom,
      to: edgeTo,
      distanceMeters: Math.max(1, edgeMeters),
      distanceSteps: Math.max(1, edgeSteps),
      instruction: edgeInstruction.trim() || 'Terus',
      turnBearing: normalizeBearing(edgeBearing),
      note: edgeNote.trim() || undefined,
    };

    addEdge(newEdge, bidirectional);
    showToast(bidirectional ? t.toastEdgeBidiSaved : t.toastEdgeOneWaySaved);
    setEdgeNote('');
  };

  // ============================================================================
  // DATA EXPORT / IMPORT HANDLERS (PURE LOCAL JSON)
  // ============================================================================
  const fullJsonText = useMemo(() => exportGraphJson(), [exportGraphJson]);
  const fullJsonKb = useMemo(
    () => (new Blob([fullJsonText]).size / 1024).toFixed(1),
    [fullJsonText]
  );

  const handleExportJson = () => {
    const blob = new Blob([fullJsonText], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const slug = slugifyNodeId(graph.mapName || 'pathfinder-map');
    const a = document.createElement('a');
    a.href = url;
    a.download = `pathfinder-${slug}-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast(t.toastJsonExported);
  };

  const handleCopyJson = async () => {
    try {
      await navigator.clipboard.writeText(fullJsonText);
      showToast(t.toastJsonCopied);
    } catch {
      handleExportJson();
    }
  };

  const handleImportJsonFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const summary = importGraphJson(text);
      resetNodeForm();
      showToast(t.toastJsonImported(summary.nodeCount, summary.edgeCount));
    } catch (err) {
      showToast(err instanceof Error ? err.message : t.toastJsonInvalid);
    } finally {
      e.target.value = '';
    }
  };

  const handleResetSample = () => {
    resetToSampleCampus();
    resetNodeForm();
    showToast(t.toastSampleRestored);
  };

  const handleSaveMapName = (e: React.FormEvent) => {
    e.preventDefault();
    updateMapName(mapNameInput);
    showToast(t.toastMapNameUpdated);
  };

  const nodeNameById = (id: string) => {
    const found = graph.nodes.find((n) => n.id === id);
    return found ? localizeNode(found, lang).name : id;
  };

  const displayedReverseInstruction = translateInstruction(
    reverseInstruction(edgeInstruction),
    lang
  );

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
      {/* Builder Title, Instant Save JSON CTA & Workspace Tabs */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-xs font-medium text-slate-500">
              {t.builderModeLabel}
              <span aria-hidden="true"> · </span>
              {t.storageJsonLocal}
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 mt-1">
              {t.builderPageTitle}
            </h1>
          </div>

          <button
            type="button"
            onClick={handleExportJson}
            className="min-h-[42px] px-4 py-2 rounded-xl bg-[#0F4C81] text-white text-xs sm:text-sm font-semibold hover:bg-[#0B3B66] active:scale-[0.98] transition-all flex items-center gap-1.5 whitespace-nowrap shrink-0"
          >
            <Download className="w-4 h-4 shrink-0" />
            {t.saveLocalJsonBtn} ({fullJsonKb} KB)
          </button>
        </div>

        <div
          role="tablist"
          aria-label={t.builderPageTitle}
          className="inline-flex items-center gap-1 p-1 bg-slate-200/70 rounded-xl max-w-full overflow-x-auto"
        >
          {(
            [
              { id: 'nodes', label: t.tabNodes, icon: MapPin },
              { id: 'edges', label: t.tabEdges, icon: GitBranch },
              { id: 'qr', label: t.tabQr, icon: QrCode },
              { id: 'data', label: t.tabData, icon: FileJson },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`min-h-[42px] px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Inline Toast Feedback */}
      {toast && (
        <div
          role="status"
          className="rounded-xl bg-slate-900 text-white px-4 py-3 text-sm font-medium flex items-center gap-2"
        >
          <Check className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toast}</span>
        </div>
      )}

      {/* ==================================================================== */}
      {/* TAB 1: ADD / EDIT NODES + INTERACTIVE PICK-AND-PLACE CANVAS EDITOR   */}
      {/* ==================================================================== */}
      {activeTab === 'nodes' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <form
            onSubmit={handleSaveNode}
            className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-5"
          >
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display text-lg font-bold text-slate-900">
                {editingNodeId ? t.editNodeHeading(editingNodeId) : t.addNodeHeading}
              </h2>
              {editingNodeId && (
                <button
                  type="button"
                  onClick={resetNodeForm}
                  className="text-xs font-semibold text-slate-600 hover:text-slate-900 whitespace-nowrap"
                >
                  {t.cancelEditBtn}
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="node-name" className="block text-sm font-semibold text-slate-900 mb-1.5">
                  {t.nodeNameLabel}
                </label>
                <input
                  id="node-name"
                  type="text"
                  required
                  value={nodeName}
                  onChange={(e) => setNodeName(e.target.value)}
                  placeholder={t.nodeNamePlaceholder}
                  className="w-full min-h-[48px] rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0F4C81]"
                />
              </div>

              <div>
                <label htmlFor="node-type" className="block text-sm font-semibold text-slate-900 mb-1.5">
                  {t.nodeTypeLabel}
                </label>
                <select
                  id="node-type"
                  value={nodeType}
                  onChange={(e) => setNodeType(e.target.value as NodeType)}
                  className="w-full min-h-[48px] rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0F4C81]"
                >
                  <option value="start">{t.nodeTypeStartOpt}</option>
                  <option value="junction">{t.nodeTypeJunctionOpt}</option>
                  <option value="destination">{t.nodeTypeDestOpt}</option>
                </select>
              </div>
            </div>

            {/* Interactive Pick-and-Place Canvas Scene Builder */}
            <div className="pt-1">
              <SceneCanvasEditor items={sceneItems} onChange={setSceneItems} />
            </div>

            {/* Compass Bearing Capture + Manual Degree Slider */}
            <div className="space-y-2.5 pt-2 border-t border-slate-100">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label htmlFor="node-bearing-slider" className="text-sm font-semibold text-slate-900">
                  {t.bearingHeadingLabel}
                </label>
                <button
                  type="button"
                  onClick={handleCaptureCompassForNode}
                  className="min-h-[40px] px-3 py-1.5 rounded-xl bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 active:scale-[0.98] transition-all flex items-center gap-1.5 whitespace-nowrap"
                >
                  <Compass className="w-3.5 h-3.5 shrink-0" />
                  {t.captureHeadingBtn(formatDegrees(compass.heading))}
                </button>
              </div>

              <div className="flex items-center gap-3">
                <input
                  id="node-bearing-slider"
                  type="range"
                  min={0}
                  max={359}
                  value={nodeBearing}
                  onChange={(e) => setNodeBearing(Number(e.target.value))}
                  className="compass-slider flex-1"
                />
                <span className="font-mono text-sm font-bold text-[#0F4C81] tabular-nums w-32 text-right">
                  {formatDegrees(nodeBearing)} {formatBearingCardinal(nodeBearing, lang)}
                </span>
              </div>
            </div>

            {/* Optional Landmark Note */}
            <div>
              <label htmlFor="node-note" className="block text-sm font-semibold text-slate-900 mb-1.5">
                {t.nodeNoteLabel}
              </label>
              <input
                id="node-note"
                type="text"
                value={nodeNote}
                onChange={(e) => setNodeNote(e.target.value)}
                placeholder={t.nodeNotePlaceholder}
                className="w-full min-h-[48px] rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0F4C81]"
              />
            </div>

            <button
              type="submit"
              className="w-full min-h-[52px] rounded-xl bg-[#0F4C81] text-white font-display font-bold text-sm hover:bg-[#0B3B66] active:scale-[0.99] transition-all flex items-center justify-center gap-2 whitespace-nowrap"
            >
              <Plus className="w-4 h-4 shrink-0" />
              {editingNodeId ? t.saveNodeChangesBtn : t.saveNodeNewBtn}
            </button>
          </form>

          {/* Right: Node Inventory List (with Live Canvas Thumbnails) + Schematic */}
          <aside className="lg:col-span-5 space-y-5">
            <CampusSchematic
              nodes={graph.nodes}
              edges={graph.edges}
              currentNodeId={editingNodeId ?? undefined}
              onSelectNode={(id) => {
                const found = graph.nodes.find((n) => n.id === id);
                if (found) handleEditExistingNode(found);
              }}
            />

            <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-display text-sm font-bold text-slate-900">
                  {t.nodeListTitle(graph.nodes.length)}
                </h3>
                <span className="text-xs text-slate-500">{t.clickEditHint}</span>
              </div>

              <div className="divide-y divide-slate-100">
                {graph.nodes.map((rawNode) => {
                  const displayNode = localizeNode(rawNode, lang);
                  const isEditing = editingNodeId === rawNode.id;
                  return (
                    <div
                      key={rawNode.id}
                      className={`py-3 flex items-center justify-between gap-3 ${
                        isEditing ? 'bg-[#0F4C81]/[0.04] -mx-2 px-2 rounded-xl' : ''
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-14 h-10 rounded-lg border border-slate-200 overflow-hidden bg-white shrink-0">
                          <SceneCanvasThumb items={rawNode.sceneItems ?? []} />
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-slate-900 truncate">
                            {displayNode.name}
                          </p>
                          <p className="text-xs text-slate-500 tabular-nums truncate">
                            {getNodeTypeLabel(rawNode.type, lang)} · {rawNode.sceneItems?.length ?? 0}{' '}
                            {t.canvasItemsUnit} · {formatDegrees(rawNode.bearing)}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          onClick={() => handleEditExistingNode(rawNode)}
                          aria-label={t.editAria(displayNode.name)}
                          className="min-h-[40px] min-w-[40px] rounded-lg text-slate-600 hover:bg-slate-100 hover:text-slate-900 flex items-center justify-center"
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteNode(rawNode)}
                          aria-label={t.deleteAria(displayNode.name)}
                          className="min-h-[40px] min-w-[40px] rounded-lg text-slate-500 hover:bg-red-50 hover:text-red-700 flex items-center justify-center"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </aside>
        </div>
      )}

      {/* ==================================================================== */}
      {/* TAB 2: CONNECT NODES (GRAPH EDGES WITH BIDIRECTIONAL ±180° TOGGLE)   */}
      {/* ==================================================================== */}
      {activeTab === 'edges' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <form
            onSubmit={handleSaveEdge}
            className="lg:col-span-6 bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-5"
          >
            <div>
              <h2 className="font-display text-lg font-bold text-slate-900">
                {t.connectNodesHeading}
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">{t.connectNodesSub}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="edge-from" className="block text-sm font-semibold text-slate-900 mb-1.5">
                  {t.fromNodeLabel}
                </label>
                <select
                  id="edge-from"
                  value={edgeFrom}
                  onChange={(e) => setEdgeFrom(e.target.value)}
                  className="w-full min-h-[48px] rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0F4C81]"
                >
                  {graph.nodes.map((n) => (
                    <option key={n.id} value={n.id}>
                      {localizeNode(n, lang).name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="edge-to" className="block text-sm font-semibold text-slate-900 mb-1.5">
                  {t.toNodeLabel}
                </label>
                <select
                  id="edge-to"
                  value={edgeTo}
                  onChange={(e) => setEdgeTo(e.target.value)}
                  className="w-full min-h-[48px] rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0F4C81]"
                >
                  {graph.nodes.map((n) => (
                    <option key={n.id} value={n.id}>
                      {localizeNode(n, lang).name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Walk-to-Measure Device Sensor Step Counter (Accelerometer + Gyro) */}
            <div className="rounded-xl border border-[#0F4C81]/25 bg-[#0F4C81]/[0.04] p-4 space-y-3">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <p className="text-xs font-bold text-[#0F4C81] flex items-center gap-1.5">
                    <Footprints className="w-4 h-4 shrink-0" />
                    {t.builderWalkMeasureTitle}
                  </p>
                  <p className="text-xs text-slate-600 mt-0.5">{t.builderWalkMeasureDesc}</p>
                </div>
                <span className="font-mono text-sm font-bold text-slate-900 tabular-nums whitespace-nowrap">
                  {walkCounter.steps} {t.stepsUnit} · {walkCounter.meters}
                  {t.metersShort}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    walkCounter.isTracking ? walkCounter.stop() : void walkCounter.start()
                  }
                  className={`min-h-[42px] px-3.5 py-2 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5 whitespace-nowrap ${
                    walkCounter.isTracking
                      ? 'bg-slate-900 text-white hover:bg-slate-800'
                      : 'bg-[#0F4C81] text-white hover:bg-[#0B3B66]'
                  }`}
                >
                  {walkCounter.isTracking ? (
                    <>
                      <Pause className="w-3.5 h-3.5 shrink-0" />
                      {t.builderWalkStopBtn}
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5 shrink-0" />
                      {t.builderWalkStartBtn}
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => walkCounter.addManualSteps(1)}
                  className="min-h-[42px] px-3 py-2 rounded-xl border border-slate-300 bg-white text-slate-800 text-xs font-semibold hover:bg-slate-50 active:scale-[0.98] whitespace-nowrap"
                >
                  {t.stepSensorManualBtn}
                </button>
                <button
                  type="button"
                  onClick={walkCounter.reset}
                  className="min-h-[42px] px-3 py-2 rounded-xl border border-slate-200 bg-white text-slate-600 text-xs font-semibold hover:bg-slate-50 flex items-center gap-1 whitespace-nowrap"
                >
                  <RotateCcw className="w-3.5 h-3.5 shrink-0" />
                  {t.stepSensorResetBtn}
                </button>
              </div>

              {walkCounter.permissionState === 'denied' && (
                <p className="text-xs text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2">
                  {t.stepSensorDeniedNote}
                </p>
              )}
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="edge-meters" className="block text-sm font-semibold text-slate-900 mb-1.5">
                  {t.distanceMetersLabel}
                </label>
                <input
                  id="edge-meters"
                  type="number"
                  min={1}
                  max={2000}
                  value={edgeMeters}
                  onChange={(e) => handleMetersChange(Number(e.target.value))}
                  className="w-full min-h-[48px] rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm font-mono tabular-nums text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0F4C81]"
                />
              </div>

              <div>
                <label htmlFor="edge-steps" className="block text-sm font-semibold text-slate-900 mb-1.5">
                  {t.distanceStepsLabel}
                </label>
                <input
                  id="edge-steps"
                  type="number"
                  min={1}
                  max={3000}
                  value={edgeSteps}
                  onChange={(e) => setEdgeSteps(Math.max(1, Number(e.target.value) || 1))}
                  className="w-full min-h-[48px] rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm font-mono tabular-nums text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0F4C81]"
                />
              </div>
            </div>

            <div>
              <label htmlFor="edge-instruction" className="block text-sm font-semibold text-slate-900 mb-1.5">
                {t.turnInstructionLabel}
              </label>
              <div className="flex flex-wrap gap-1.5 mb-2.5">
                {TURN_INSTRUCTION_PAIRS.map((pair) => {
                  const isActive =
                    edgeInstruction.toLowerCase() === pair.ms.toLowerCase() ||
                    edgeInstruction.toLowerCase() === pair.en.toLowerCase();
                  return (
                    <button
                      key={pair.ms}
                      type="button"
                      onClick={() => setEdgeInstruction(pair.ms)}
                      className={`min-h-[36px] px-3 py-1 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap ${
                        isActive
                          ? 'bg-[#0F4C81] text-white border-[#0F4C81]'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      {pair[lang]}
                    </button>
                  );
                })}
              </div>
              <input
                id="edge-instruction"
                type="text"
                required
                value={translateInstruction(edgeInstruction, lang)}
                onChange={(e) => setEdgeInstruction(e.target.value)}
                placeholder={t.customInstructionPlaceholder}
                className="w-full min-h-[46px] rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0F4C81]"
              />
            </div>

            <div className="space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label htmlFor="edge-bearing-slider" className="text-sm font-semibold text-slate-900">
                  {t.turnBearingLabel}
                </label>
                <button
                  type="button"
                  onClick={() => setEdgeBearing(compass.heading)}
                  className="min-h-[38px] px-3 py-1.5 rounded-lg bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 flex items-center gap-1.5 whitespace-nowrap"
                >
                  <Compass className="w-3.5 h-3.5 shrink-0" />
                  {t.useCompassBtn(formatDegrees(compass.heading))}
                </button>
              </div>
              <div className="flex items-center gap-3">
                <input
                  id="edge-bearing-slider"
                  type="range"
                  min={0}
                  max={359}
                  value={edgeBearing}
                  onChange={(e) => setEdgeBearing(Number(e.target.value))}
                  className="compass-slider flex-1"
                />
                <span className="font-mono text-sm font-bold text-[#0F4C81] tabular-nums w-32 text-right">
                  {formatDegrees(edgeBearing)} {formatBearingCardinal(edgeBearing, lang)}
                </span>
              </div>
            </div>

            <div>
              <label htmlFor="edge-note" className="block text-sm font-semibold text-slate-900 mb-1.5">
                {t.edgeNoteLabel}
              </label>
              <input
                id="edge-note"
                type="text"
                value={edgeNote}
                onChange={(e) => setEdgeNote(e.target.value)}
                placeholder={t.edgeNotePlaceholder}
                className="w-full min-h-[46px] rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0F4C81]"
              />
            </div>

            <label className="flex items-start gap-3 p-4 rounded-xl border border-slate-200 bg-slate-50 cursor-pointer">
              <input
                type="checkbox"
                checked={bidirectional}
                onChange={(e) => setBidirectional(e.target.checked)}
                className="mt-1 w-5 h-5 accent-[#0F4C81] rounded"
              />
              <div className="text-sm">
                <span className="font-semibold text-slate-900 flex items-center gap-1.5">
                  <ArrowLeftRight className="w-4 h-4 text-[#0F4C81]" />
                  {t.bidirectionalTitle}
                </span>
                <p className="text-xs text-slate-600 mt-0.5 tabular-nums">
                  {t.bidirectionalDesc(
                    formatDegrees(reverseBearing(edgeBearing)),
                    displayedReverseInstruction
                  )}
                </p>
              </div>
            </label>

            <button
              type="submit"
              className="w-full min-h-[52px] rounded-xl bg-[#0F4C81] text-white font-display font-bold text-sm hover:bg-[#0B3B66] active:scale-[0.99] transition-all flex items-center justify-center gap-2 whitespace-nowrap"
            >
              <GitBranch className="w-4 h-4 shrink-0" />
              {t.saveEdgeBtn}
            </button>
          </form>

          <aside className="lg:col-span-6 space-y-5">
            <CampusSchematic nodes={graph.nodes} edges={graph.edges} />

            <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5">
              <h3 className="font-display text-sm font-bold text-slate-900 mb-3">
                {t.edgeListTitle(graph.edges.length)}
              </h3>
              <div className="divide-y divide-slate-100 max-h-[420px] overflow-y-auto">
                {graph.edges.map((edge) => (
                  <div
                    key={edge.id}
                    className="py-3 flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-slate-900 truncate">
                        {nodeNameById(edge.from)} → {nodeNameById(edge.to)}
                      </p>
                      <p className="text-xs text-slate-500 tabular-nums mt-0.5">
                        {translateInstruction(edge.instruction, lang)} · {edge.distanceMeters}
                        {t.metersShort} ({edge.distanceSteps} {t.stepsUnit}) ·{' '}
                        {formatDegrees(edge.turnBearing)}{' '}
                        {formatBearingCardinal(edge.turnBearing, lang)}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        deleteEdge(edge.id);
                        showToast(t.toastEdgeDeleted);
                      }}
                      aria-label={t.deleteEdgeAria}
                      className="min-h-[40px] min-w-[40px] rounded-lg text-slate-500 hover:bg-red-50 hover:text-red-700 flex items-center justify-center shrink-0"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </div>
      )}

      {/* ==================================================================== */}
      {/* TAB 3: QR CODE GENERATOR                                             */}
      {/* ==================================================================== */}
      {activeTab === 'qr' && (
        <QrGeneratorPanel nodes={graph.nodes} onTestVisitorStart={onTestVisitorStart} />
      )}

      {/* ==================================================================== */}
      {/* TAB 4: PURE LOCAL JSON EXPORT / IMPORT & LIVE JSON PREVIEW           */}
      {/* ==================================================================== */}
      {activeTab === 'data' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <section className="lg:col-span-6 bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-5">
            {/* Map Name Editor */}
            <form onSubmit={handleSaveMapName} className="space-y-2 pb-5 border-b border-slate-100">
              <label htmlFor="map-name-input" className="block text-sm font-semibold text-slate-900">
                {t.mapNameLabel}
              </label>
              <div className="flex items-stretch gap-2">
                <input
                  id="map-name-input"
                  type="text"
                  value={mapNameInput}
                  onChange={(e) => setMapNameInput(e.target.value)}
                  placeholder={t.mapNamePlaceholder}
                  className="flex-1 min-h-[46px] rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0F4C81]"
                />
                <button
                  type="submit"
                  className="min-h-[46px] px-4 rounded-xl bg-slate-900 text-white text-xs sm:text-sm font-semibold hover:bg-slate-800 whitespace-nowrap shrink-0"
                >
                  {t.saveMapNameBtn}
                </button>
              </div>
            </form>

            <div>
              <h2 className="font-display text-lg font-bold text-slate-900">{t.backupHeading}</h2>
              <p className="text-sm text-slate-600 mt-1">{t.backupSub}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              <button
                type="button"
                onClick={handleExportJson}
                className="min-h-[48px] px-4 py-2.5 rounded-xl bg-[#0F4C81] text-white font-semibold text-sm hover:bg-[#0B3B66] active:scale-[0.98] transition-all flex items-center justify-center gap-2 whitespace-nowrap"
              >
                <Download className="w-4 h-4 shrink-0" />
                {t.exportJsonBtn}
              </button>

              <button
                type="button"
                onClick={() => jsonImportRef.current?.click()}
                className="min-h-[48px] px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-800 font-semibold text-sm hover:bg-slate-50 active:scale-[0.98] transition-all flex items-center justify-center gap-2 whitespace-nowrap"
              >
                <Upload className="w-4 h-4 shrink-0" />
                {t.importJsonBtn}
              </button>

              <button
                type="button"
                onClick={handleCopyJson}
                className="min-h-[48px] px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-800 font-semibold text-sm hover:bg-slate-50 active:scale-[0.98] transition-all flex items-center justify-center gap-2 whitespace-nowrap"
              >
                <Copy className="w-4 h-4 shrink-0" />
                {t.copyJsonBtn}
              </button>

              <input
                ref={jsonImportRef}
                type="file"
                accept=".json,application/json"
                onChange={handleImportJsonFile}
                className="hidden"
              />
            </div>

            <div className="pt-4 border-t border-slate-100">
              <button
                type="button"
                onClick={handleResetSample}
                className="min-h-[44px] px-4 py-2 rounded-xl border border-slate-200 bg-slate-50 text-slate-700 text-xs font-semibold hover:bg-slate-100 flex items-center gap-2 whitespace-nowrap"
              >
                <RefreshCw className="w-3.5 h-3.5 shrink-0" />
                {t.restoreSampleBtn}
              </button>
            </div>
          </section>

          <section className="lg:col-span-6 bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-5">
            <div>
              <h2 className="font-display text-lg font-bold text-slate-900">
                {t.jsonWorkflowHeading}
              </h2>
              <ol className="list-decimal list-inside space-y-2 text-sm text-slate-700 leading-relaxed mt-3">
                <li>{t.jsonWorkflowStep1}</li>
                <li>{t.jsonWorkflowStep2}</li>
                <li>{t.jsonWorkflowStep3}</li>
              </ol>
            </div>

            <div className="pt-4 border-t border-slate-100 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-800">{t.jsonLivePreviewHeading}</span>
                <span className="font-mono text-slate-500 tabular-nums">
                  {graph.nodes.length} nodes · {graph.edges.length} edges · {fullJsonKb} KB
                </span>
              </div>
              <pre className="max-h-64 overflow-auto rounded-xl bg-slate-900 text-slate-100 p-3.5 font-mono text-[11px] leading-relaxed">
                {fullJsonText}
              </pre>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
