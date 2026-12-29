import { useEffect, useMemo, useState } from 'react';
import QRCode from 'qrcode';
import { Check, Copy, Download, ExternalLink, Printer } from 'lucide-react';
import { getNodeTypeLabel, localizeNode, useLanguage } from '../i18n';
import type { WayfindingNode } from '../types';

interface QrGeneratorPanelProps {
  nodes: WayfindingNode[];
  onTestVisitorStart: (nodeId: string) => void;
}

export function QrGeneratorPanel({ nodes, onTestVisitorStart }: QrGeneratorPanelProps) {
  const { lang, t } = useLanguage();

  const qrEligibleNodes = useMemo(
    () =>
      nodes
        .filter((n) => n.type === 'start' || n.type === 'junction')
        .map((n) => localizeNode(n, lang)),
    [nodes, lang]
  );

  const [selectedNodeId, setSelectedNodeId] = useState<string>(qrEligibleNodes[0]?.id ?? '');
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!qrEligibleNodes.some((n) => n.id === selectedNodeId) && qrEligibleNodes[0]) {
      setSelectedNodeId(qrEligibleNodes[0].id);
    }
  }, [qrEligibleNodes, selectedNodeId]);

  const selectedNode = qrEligibleNodes.find((n) => n.id === selectedNodeId);

  const targetUrl = useMemo(() => {
    if (!selectedNode) return '';
    const origin =
      typeof window !== 'undefined' ? window.location.origin : 'https://pathfinder.web.app';
    return `${origin}/?start=${encodeURIComponent(selectedNode.id)}`;
  }, [selectedNode]);

  useEffect(() => {
    if (!targetUrl) {
      setQrDataUrl('');
      return;
    }
    let cancelled = false;
    QRCode.toDataURL(targetUrl, {
      width: 480,
      margin: 2,
      color: { dark: '#0F172A', light: '#FFFFFF' },
      errorCorrectionLevel: 'M',
    })
      .then((url) => {
        if (!cancelled) setQrDataUrl(url);
      })
      .catch(() => {
        if (!cancelled) setQrDataUrl('');
      });

    return () => {
      cancelled = true;
    };
  }, [targetUrl]);

  const handleCopyUrl = async () => {
    if (!targetUrl) return;
    try {
      await navigator.clipboard.writeText(targetUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API fallback ignored cleanly
    }
  };

  const handleDownloadPoster = () => {
    if (!selectedNode || !qrDataUrl) return;
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = 720;
      canvas.height = 960;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.strokeStyle = '#0F766E';
      ctx.lineWidth = 10;
      ctx.strokeRect(28, 28, canvas.width - 56, canvas.height - 56);

      ctx.fillStyle = '#0F766E';
      ctx.fillRect(28, 28, canvas.width - 56, 132);

      ctx.fillStyle = '#FFFFFF';
      ctx.font = '700 38px "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('PathFinder', canvas.width / 2, 92);

      ctx.fillStyle = '#CCFBF1';
      ctx.font = '500 20px "DM Sans", sans-serif';
      ctx.fillText(t.qrPosterSubtitle, canvas.width / 2, 130);

      ctx.drawImage(img, 140, 200, 440, 440);

      ctx.fillStyle = '#0F172A';
      ctx.font = '700 32px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(selectedNode.name, canvas.width / 2, 706);

      ctx.fillStyle = '#475569';
      ctx.font = '500 22px "DM Sans", sans-serif';
      ctx.fillText(t.qrPosterInstruction, canvas.width / 2, 756);

      ctx.fillStyle = '#64748B';
      ctx.font = '500 16px "JetBrains Mono", monospace';
      ctx.fillText(`?start=${selectedNode.id}`, canvas.width / 2, 822);

      const link = document.createElement('a');
      link.download = `qr-pathfinder-${selectedNode.id}-${lang}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
    };
    img.src = qrDataUrl;
  };

  if (qrEligibleNodes.length === 0) {
    return (
      <div className="bg-white border border-slate-200 rounded-2xl p-6 text-center text-sm text-slate-500">
        {t.qrEmpty}
      </div>
    );
  }

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-5">
      <div>
        <h2 className="font-display text-lg font-bold text-slate-900">{t.qrHeading}</h2>
        <p className="text-sm text-slate-600 mt-1">{t.qrSub}</p>
      </div>

      <div>
        <label htmlFor="qr-node-select" className="block text-sm font-semibold text-slate-900 mb-1.5">
          {t.qrSelectLabel}
        </label>
        <select
          id="qr-node-select"
          value={selectedNodeId}
          onChange={(e) => setSelectedNodeId(e.target.value)}
          className="w-full min-h-[48px] rounded-xl border border-stone-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0D9488]"
        >
          {qrEligibleNodes.map((n) => (
            <option key={n.id} value={n.id}>
              {n.name} — {getNodeTypeLabel(n.type, lang)} ({n.id})
            </option>
          ))}
        </select>
      </div>

      {selectedNode && (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center pt-2">
          <div className="md:col-span-5 flex flex-col items-center p-5 rounded-2xl border-2 border-stone-900 bg-white text-center">
            <p className="font-display text-xs font-bold tracking-wide text-[#0F766E]">
              {t.qrPosterHeader}
            </p>
            {qrDataUrl ? (
              <img
                src={qrDataUrl}
                alt={`QR ${selectedNode.name}`}
                className="w-48 h-48 my-3"
              />
            ) : (
              <div className="w-48 h-48 my-3 rounded-xl bg-slate-100 flex items-center justify-center text-xs text-slate-500">
                {t.qrGenerating}
              </div>
            )}
            <p className="font-display text-base font-bold text-slate-900">{selectedNode.name}</p>
            <p className="font-mono text-xs text-slate-500 mt-0.5">?start={selectedNode.id}</p>
          </div>

          <div className="md:col-span-7 space-y-4">
            <div>
              <p className="text-xs font-medium text-slate-500 mb-1">{t.qrAutoUrlLabel}</p>
              <div className="flex items-center gap-2">
                <code className="flex-1 text-xs font-mono bg-slate-50 border border-slate-200 rounded-xl px-3 py-3 text-slate-800 break-all">
                  {targetUrl}
                </code>
                <button
                  type="button"
                  onClick={handleCopyUrl}
                  className="min-h-[44px] min-w-[44px] px-3 rounded-xl border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 flex items-center justify-center shrink-0"
                  title={t.qrCopyTitle}
                >
                  {copied ? (
                    <Check className="w-4 h-4 text-emerald-700" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={handleDownloadPoster}
                className="min-h-[48px] px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#0F766E] to-[#0D9488] text-white font-semibold text-sm hover:brightness-105 active:scale-[0.98] transition-all flex items-center justify-center gap-2 whitespace-nowrap"
              >
                <Download className="w-4 h-4 shrink-0" />
                {t.qrDownloadPngBtn}
              </button>

              <button
                type="button"
                onClick={() => window.print()}
                className="min-h-[48px] px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-800 font-semibold text-sm hover:bg-slate-50 active:scale-[0.98] transition-all flex items-center justify-center gap-2 whitespace-nowrap"
              >
                <Printer className="w-4 h-4 shrink-0" />
                {t.qrPrintBtn}
              </button>
            </div>

            <button
              type="button"
              onClick={() => onTestVisitorStart(selectedNode.id)}
              className="w-full min-h-[46px] px-4 py-2.5 rounded-xl bg-slate-100 text-slate-900 font-semibold text-sm hover:bg-slate-200/80 active:scale-[0.99] transition-all flex items-center justify-center gap-2 whitespace-nowrap"
            >
              <ExternalLink className="w-4 h-4 shrink-0" />
              {t.qrTestVisitorBtn}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
