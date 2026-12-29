import { useCallback, useEffect, useState } from 'react';
import { RefreshCw } from 'lucide-react';
import { BuilderMode } from './components/BuilderMode';
import { PullToRefresh } from './components/PullToRefresh';
import { VisitorMode } from './components/VisitorMode';
import { useGraphStore } from './hooks/useGraphStore';
import { useLanguage } from './i18n';

type AppRoute = 'visitor' | 'builder';

function readRouteFromLocation(): { route: AppRoute; startId: string | null; mapUrl: string | null } {
  if (typeof window === 'undefined') return { route: 'visitor', startId: null, mapUrl: null };
  const path = window.location.pathname.toLowerCase();
  const params = new URLSearchParams(window.location.search);
  const hashParams = new URLSearchParams(window.location.hash.replace(/^#/, ''));
  const startId =
    params.get('start') ||
    params.get('node') ||
    hashParams.get('start') ||
    hashParams.get('node');
  const mapUrl = params.get('map');
  if (path.startsWith('/builder')) {
    return { route: 'builder', startId: null, mapUrl };
  }
  return { route: 'visitor', startId, mapUrl };
}

export default function App() {
  const { lang, setLang, t } = useLanguage();
  const store = useGraphStore();
  const [locationState, setLocationState] = useState(readRouteFromLocation);

  useEffect(() => {
    const onPopState = () => {
      setLocationState(readRouteFromLocation());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Optional: auto-load a hosted JSON map when ?map=<url> is supplied in a QR link
  useEffect(() => {
    const mapUrl = locationState.mapUrl;
    if (!mapUrl) return;
    let cancelled = false;
    fetch(mapUrl)
      .then((res) => (res.ok ? res.text() : Promise.reject(new Error('Failed to load map'))))
      .then((text) => {
        if (!cancelled) store.importGraphJson(text);
      })
      .catch(() => {
        // Fallback silently to local/sample JSON map
      });
    return () => {
      cancelled = true;
    };
  }, [locationState.mapUrl, store.importGraphJson]);

  const navigateTo = useCallback((route: AppRoute, startId?: string | null) => {
    const nextUrl =
      route === 'builder'
        ? '/builder'
        : startId
        ? `/?start=${encodeURIComponent(startId)}`
        : '/';
    window.history.pushState({}, '', nextUrl);
    setLocationState({ route, startId: route === 'visitor' ? startId ?? null : null, mapUrl: null });
  }, []);

  const handleVisitorStartChange = useCallback((nextStartId: string) => {
    const nextUrl = nextStartId ? `/?start=${encodeURIComponent(nextStartId)}` : '/';
    window.history.replaceState({}, '', nextUrl);
    setLocationState((prev) => ({ ...prev, route: 'visitor', startId: nextStartId || null }));
  }, []);

  return (
    <div className="relative w-screen h-[100dvh] overflow-hidden bg-[#EAE7DF] text-slate-900">
      {/* Native-Feeling Pull-to-Refresh for Home Screen / Standalone Web Apps */}
      <PullToRefresh />

      {/* Sleek Floating Top HUD Bar Overlaying the Full-Screen 3D Canvas */}
      <header className="fixed top-[max(0.625rem,env(safe-area-inset-top))] left-3 right-3 z-40 pointer-events-none flex items-center justify-between gap-2">
        {/* Left Floating Island: Brand Wordmark + Visitor / Builder Switch */}
        <div className="pointer-events-auto h-11 px-3 sm:px-4 rounded-2xl bg-white/92 backdrop-blur-xl border border-stone-200/90 shadow-lg shadow-stone-900/10 flex items-center gap-4 sm:gap-6">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              navigateTo('visitor', locationState.startId);
            }}
            className="font-display text-base sm:text-lg font-extrabold tracking-tight bg-gradient-to-r from-[#0F766E] via-[#0D9488] to-[#EA580C] bg-clip-text text-transparent whitespace-nowrap shrink-0"
          >
            PathFinder
          </a>

          <nav
            aria-label={lang === 'en' ? 'Primary navigation' : 'Navigasi utama'}
            className="flex items-center gap-3.5 sm:gap-5 text-xs sm:text-sm font-medium"
          >
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('visitor', locationState.startId);
              }}
              className={`py-1 transition-colors whitespace-nowrap shrink-0 ${
                locationState.route === 'visitor'
                  ? 'text-[#0F766E] font-bold underline underline-offset-4 decoration-2 decoration-[#0D9488]'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {t.navVisitor}
            </a>
            <a
              href="/builder"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('builder');
              }}
              className={`py-1 transition-colors whitespace-nowrap shrink-0 ${
                locationState.route === 'builder'
                  ? 'text-[#0F766E] font-bold underline underline-offset-4 decoration-2 decoration-[#0D9488]'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {t.navBuilder}
            </a>
          </nav>
        </div>

        {/* Right Floating Island: Quick Refresh + Dual-Language BM | EN Switcher */}
        <div className="pointer-events-auto flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => window.location.reload()}
            aria-label={lang === 'ms' ? 'Segar semula aplikasi' : 'Refresh app'}
            title={lang === 'ms' ? 'Segar semula' : 'Refresh'}
            className="w-11 h-11 rounded-2xl bg-white/92 backdrop-blur-xl border border-stone-200/90 text-[#0F766E] shadow-lg shadow-stone-900/10 hover:bg-white active:scale-95 transition-all flex items-center justify-center shrink-0"
          >
            <RefreshCw className="w-4 h-4" />
          </button>

          <div
            role="group"
            aria-label={lang === 'en' ? 'Language selector' : 'Pilihan bahasa'}
            className="inline-flex items-center p-1 rounded-2xl bg-white/92 backdrop-blur-xl border border-stone-200/90 shadow-lg shadow-stone-900/10 shrink-0"
          >
            <button
              type="button"
              onClick={() => setLang('ms')}
              aria-pressed={lang === 'ms'}
              className={`min-h-[34px] px-2.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap shrink-0 ${
                lang === 'ms'
                  ? 'bg-gradient-to-r from-[#0F766E] to-[#0D9488] text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              BM
            </button>
            <button
              type="button"
              onClick={() => setLang('en')}
              aria-pressed={lang === 'en'}
              className={`min-h-[34px] px-2.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap shrink-0 ${
                lang === 'en'
                  ? 'bg-gradient-to-r from-[#0F766E] to-[#0D9488] text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              EN
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Canvas Workspace */}
      <main className="relative w-full h-full">
        {locationState.route === 'builder' ? (
          <BuilderMode
            store={store}
            onTestVisitorStart={(nodeId) => navigateTo('visitor', nodeId)}
          />
        ) : (
          <VisitorMode
            graph={store.graph}
            initialStartId={locationState.startId}
            onStartIdChange={handleVisitorStartChange}
          />
        )}
      </main>
    </div>
  );
}
