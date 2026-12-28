import { useCallback, useEffect, useState } from 'react';
import { BuilderMode } from './components/BuilderMode';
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
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleVisitorStartChange = useCallback((nextStartId: string) => {
    const nextUrl = nextStartId ? `/?start=${encodeURIComponent(nextStartId)}` : '/';
    window.history.replaceState({}, '', nextUrl);
    setLocationState((prev) => ({ ...prev, route: 'visitor', startId: nextStartId || null }));
  }, []);

  return (
    <div className="min-h-screen flex flex-col nav-ambient-bg text-slate-900">
      {/* Compact Modern 3-Zone Top Bar (56px height) */}
      <header className="sticky top-0 z-40 h-14 bg-white/85 backdrop-blur-xl border-b border-sky-100/90 shadow-xs shadow-sky-900/[0.03]">
        <div className="max-w-6xl mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-4 sm:gap-8">
          {/* Zone 1: Vibrant Gradient Brand Wordmark */}
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              navigateTo('visitor', locationState.startId);
            }}
            className="font-display text-xl font-extrabold tracking-tight bg-gradient-to-r from-[#0284C7] via-[#2563EB] to-[#059669] bg-clip-text text-transparent whitespace-nowrap shrink-0"
          >
            PathFinder
          </a>

          {/* Zone 2: Clean Single-Line Navigation Links */}
          <nav
            aria-label={lang === 'en' ? 'Primary navigation' : 'Navigasi utama'}
            className="flex items-center gap-5 sm:gap-7 text-sm font-medium"
          >
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('visitor', locationState.startId);
              }}
              className={`py-1 transition-colors whitespace-nowrap shrink-0 ${
                locationState.route === 'visitor'
                  ? 'text-[#0284C7] font-bold underline underline-offset-8 decoration-2 decoration-[#0284C7]'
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
                  ? 'text-[#0284C7] font-bold underline underline-offset-8 decoration-2 decoration-[#0284C7]'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {t.navBuilder}
            </a>
          </nav>

          {/* Zone 3: Dual-Language BM | EN Switcher */}
          <div
            role="group"
            aria-label={lang === 'en' ? 'Language selector' : 'Pilihan bahasa'}
            className="inline-flex items-center p-0.5 rounded-xl bg-sky-50/90 border border-sky-200/80 shrink-0"
          >
            <button
              type="button"
              onClick={() => setLang('ms')}
              aria-pressed={lang === 'ms'}
              className={`min-h-[34px] px-2.5 rounded-[10px] text-xs font-bold transition-all whitespace-nowrap shrink-0 ${
                lang === 'ms'
                  ? 'bg-gradient-to-r from-[#0284C7] to-[#2563EB] text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              BM
            </button>
            <button
              type="button"
              onClick={() => setLang('en')}
              aria-pressed={lang === 'en'}
              className={`min-h-[34px] px-2.5 rounded-[10px] text-xs font-bold transition-all whitespace-nowrap shrink-0 ${
                lang === 'en'
                  ? 'bg-gradient-to-r from-[#0284C7] to-[#2563EB] text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              EN
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Workspace */}
      <main className="flex-1">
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
