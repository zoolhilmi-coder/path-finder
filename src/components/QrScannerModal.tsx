import { useCallback, useEffect, useRef, useState } from 'react';
import jsQR from 'jsqr';
import { Camera, Image as ImageIcon, X } from 'lucide-react';
import { useLanguage } from '../i18n';
import type { WayfindingNode } from '../types';

interface QrScannerModalProps {
  nodes: WayfindingNode[];
  onScannedNode: (nodeId: string) => void;
  onClose: () => void;
}

/**
 * Extracts a node ID from a PathFinder QR payload:
 * - Full URL with `?start=<id>` or `?node=<id>` (e.g. `https://.../?start=pintu-utama`)
 * - Hash parameter `#start=<id>`
 * - Raw node ID string (e.g. `pintu-utama`)
 */
export function extractNodeIdFromQrText(rawText: string, nodes: WayfindingNode[]): string | null {
  const trimmed = rawText.trim();
  if (!trimmed) return null;

  const findMatch = (candidate: string | null): string | null => {
    if (!candidate) return null;
    const clean = decodeURIComponent(candidate).trim().toLowerCase();
    const match = nodes.find((n) => n.id.toLowerCase() === clean);
    return match ? match.id : null;
  };

  // Direct ID match
  const direct = findMatch(trimmed);
  if (direct) return direct;

  // URL / query string parsing
  try {
    const parsed = new URL(
      trimmed.startsWith('http://') || trimmed.startsWith('https://')
        ? trimmed
        : `https://pathfinder.local/${trimmed.replace(/^\/+/, '')}`
    );
    const fromStart = findMatch(parsed.searchParams.get('start'));
    if (fromStart) return fromStart;

    const fromNode = findMatch(parsed.searchParams.get('node'));
    if (fromNode) return fromNode;

    if (parsed.hash) {
      const hashParams = new URLSearchParams(parsed.hash.replace(/^#/, ''));
      const fromHash = findMatch(hashParams.get('start') || hashParams.get('node'));
      if (fromHash) return fromHash;
    }
  } catch {
    // Fallback regex below
  }

  const regexMatch = trimmed.match(/[?&#](?:start|node)=([^&#\s]+)/i);
  if (regexMatch?.[1]) {
    const fromRegex = findMatch(regexMatch[1]);
    if (fromRegex) return fromRegex;
  }

  return null;
}

export function QrScannerModal({ nodes, onScannedNode, onClose }: QrScannerModalProps) {
  const { t } = useLanguage();
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const rafRef = useRef<number | null>(null);
  const handledRef = useRef<boolean>(false);

  const [cameraReady, setCameraReady] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const stopCamera = useCallback(() => {
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
  }, []);

  const handleDecodedPayload = useCallback(
    (payload: string) => {
      if (handledRef.current) return;
      const matchedId = extractNodeIdFromQrText(payload, nodes);
      if (matchedId) {
        handledRef.current = true;
        stopCamera();
        onScannedNode(matchedId);
      } else {
        setErrorMsg(t.qrScannerNotFoundError(payload.slice(0, 60)));
      }
    },
    [nodes, onScannedNode, stopCamera, t]
  );

  useEffect(() => {
    let active = true;

    const scanLoop = () => {
      if (!active || handledRef.current) return;
      const video = videoRef.current;
      const canvas = canvasRef.current;

      if (video && canvas && video.readyState === video.HAVE_ENOUGH_DATA) {
        const w = video.videoWidth;
        const h = video.videoHeight;
        if (w > 0 && h > 0) {
          // Downscale slightly for fast 60fps mobile scanning
          const maxDim = 640;
          const scale = Math.min(1, maxDim / Math.max(w, h));
          const cw = Math.round(w * scale);
          const ch = Math.round(h * scale);

          if (canvas.width !== cw || canvas.height !== ch) {
            canvas.width = cw;
            canvas.height = ch;
          }

          const ctx = canvas.getContext('2d', { willReadFrequently: true });
          if (ctx) {
            ctx.drawImage(video, 0, 0, cw, ch);
            const imgData = ctx.getImageData(0, 0, cw, ch);
            const result = jsQR(imgData.data, cw, ch, {
              inversionAttempts: 'dontInvert',
            });
            if (result?.data) {
              handleDecodedPayload(result.data);
              return;
            }
          }
        }
      }

      rafRef.current = window.requestAnimationFrame(scanLoop);
    };

    async function startCamera() {
      if (!navigator.mediaDevices?.getUserMedia) {
        setErrorMsg(t.qrScannerCameraError);
        return;
      }

      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: {
            facingMode: { ideal: 'environment' },
            width: { ideal: 1280 },
            height: { ideal: 720 },
          },
          audio: false,
        });

        if (!active) {
          stream.getTracks().forEach((tr) => tr.stop());
          return;
        }

        streamRef.current = stream;
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          await videoRef.current.play();
          setCameraReady(true);
          rafRef.current = window.requestAnimationFrame(scanLoop);
        }
      } catch {
        if (active) {
          setErrorMsg(t.qrScannerCameraError);
        }
      }
    }

    startCamera();

    return () => {
      active = false;
      stopCamera();
    };
  }, [handleDecodedPayload, stopCamera, t.qrScannerCameraError]);

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setErrorMsg(null);

    try {
      const dataUrl = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () =>
          typeof reader.result === 'string' ? resolve(reader.result) : reject(new Error());
        reader.onerror = () => reject(new Error());
        reader.readAsDataURL(file);
      });

      const img = await new Promise<HTMLImageElement>((resolve, reject) => {
        const el = new Image();
        el.onload = () => resolve(el);
        el.onerror = () => reject(new Error());
        el.src = dataUrl;
      });

      const canvas = document.createElement('canvas');
      const maxDim = 960;
      const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
      canvas.width = Math.round(img.width * scale);
      canvas.height = Math.round(img.height * scale);
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const decoded = jsQR(imgData.data, canvas.width, canvas.height);

      if (decoded?.data) {
        handleDecodedPayload(decoded.data);
      } else {
        setErrorMsg(t.qrScannerPhotoNoQr);
      }
    } catch {
      setErrorMsg(t.qrScannerPhotoNoQr);
    } finally {
      e.target.value = '';
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t.qrScannerTitle}
      className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
    >
      <div className="w-full sm:max-w-md bg-white rounded-t-3xl sm:rounded-3xl overflow-hidden border border-slate-200 shadow-2xl">
        {/* Header */}
        <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <Camera className="w-5 h-5 text-[#0F4C81] shrink-0" />
            <h2 className="font-display text-base font-bold text-slate-900">
              {t.qrScannerTitle}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => {
              stopCamera();
              onClose();
            }}
            aria-label={t.closeBtn}
            className="min-h-[44px] min-w-[44px] -mr-2 rounded-xl text-slate-500 hover:bg-slate-100 hover:text-slate-900 flex items-center justify-center"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Live Camera Viewfinder */}
        <div className="p-5 space-y-4">
          <div className="relative aspect-square w-full rounded-2xl overflow-hidden bg-slate-950 flex items-center justify-center">
            <video
              ref={videoRef}
              playsInline
              muted
              className={`w-full h-full object-cover ${cameraReady ? 'opacity-100' : 'opacity-0'}`}
            />
            <canvas ref={canvasRef} className="hidden" />

            {!cameraReady && !errorMsg && (
              <p className="absolute text-sm text-slate-300 px-4 text-center">
                {t.qrScannerStartingCamera}
              </p>
            )}

            {/* Architectural Viewfinder Reticle Corners */}
            {cameraReady && (
              <div className="pointer-events-none absolute inset-10">
                <span className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-white rounded-tl-xl" />
                <span className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-white rounded-tr-xl" />
                <span className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-white rounded-bl-xl" />
                <span className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-white rounded-br-xl" />
              </div>
            )}
          </div>

          <p className="text-xs text-slate-600 text-center">{t.qrScannerHint}</p>

          {errorMsg && (
            <div className="rounded-xl bg-amber-50 border border-amber-200 px-3.5 py-2.5 text-xs text-amber-900">
              {errorMsg}
            </div>
          )}

          {/* Photo upload fallback for desktop / gallery QR screenshots */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="flex-1 min-h-[48px] px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-800 font-semibold text-sm hover:bg-slate-50 active:scale-[0.98] transition-all flex items-center justify-center gap-2 whitespace-nowrap"
            >
              <ImageIcon className="w-4 h-4 shrink-0" />
              {t.qrScannerUploadPhoto}
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handlePhotoUpload}
              className="hidden"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
