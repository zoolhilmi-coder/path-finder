import { useEffect, useRef, useState } from 'react';
import { RefreshCw } from 'lucide-react';
import { useLanguage } from '../i18n';

const PULL_THRESHOLD = 68;
const MAX_PULL_VISUAL = 104;
const TOP_PULL_ZONE_PX = 128;

/**
 * Custom Pull-to-Refresh gesture handler engineered specifically for
 * Home-Screen / Standalone Web Apps (iOS Safari "Add to Home Screen" & Android PWA)
 * where the OS disables native browser pull-to-refresh and hides the reload bar.
 *
 * Works when pulling down from the top header / top edge of the screen
 * (or from any non-canvas element at scrollTop === 0) without interfering with
 * 3D canvas dragging, panning, or pinch-to-zoom.
 */
export function PullToRefresh() {
  const { lang } = useLanguage();
  const [pullDistance, setPullDistance] = useState(0);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const startRef = useRef<{ x: number; y: number; active: boolean; ticked: boolean } | null>(
    null
  );
  const pullRef = useRef(0);
  const refreshingRef = useRef(false);

  useEffect(() => {
    const isInsideScrollableWithOffset = (target: EventTarget | null): boolean => {
      let el = target instanceof HTMLElement ? target : null;
      while (el && el !== document.body) {
        const style = window.getComputedStyle(el);
        const canScrollY =
          (style.overflowY === 'auto' || style.overflowY === 'scroll') &&
          el.scrollHeight > el.clientHeight + 2;
        if (canScrollY && el.scrollTop > 2) {
          return true;
        }
        el = el.parentElement;
      }
      return false;
    };

    const handleTouchStart = (e: TouchEvent) => {
      if (refreshingRef.current || e.touches.length !== 1) {
        startRef.current = null;
        return;
      }

      const touch = e.touches[0];
      const target = e.target;
      const isCanvas = target instanceof HTMLCanvasElement;
      const isInTopZone = touch.clientY <= TOP_PULL_ZONE_PX;

      // Allow pull-to-refresh from the top edge/header (even over canvas) OR any non-canvas area at scrollTop 0
      if (isCanvas && !isInTopZone) {
        startRef.current = null;
        return;
      }

      if (!isInTopZone && isInsideScrollableWithOffset(target)) {
        startRef.current = null;
        return;
      }

      startRef.current = {
        x: touch.clientX,
        y: touch.clientY,
        active: false,
        ticked: false,
      };
    };

    const handleTouchMove = (e: TouchEvent) => {
      const start = startRef.current;
      if (!start || refreshingRef.current || e.touches.length !== 1) return;

      const touch = e.touches[0];
      const dx = touch.clientX - start.x;
      const dy = touch.clientY - start.y;

      if (!start.active) {
        if (dy < 10) return;
        // Require clearly downward gesture so horizontal swipes/sliders aren't hijacked
        if (Math.abs(dx) > dy * 0.85) {
          startRef.current = null;
          return;
        }
        start.active = true;
      }

      if (dy <= 0) {
        pullRef.current = 0;
        setPullDistance(0);
        return;
      }

      // Rubber-band resistance curve
      const damped = Math.min(MAX_PULL_VISUAL, Math.round(dy * 0.56));
      pullRef.current = damped;
      setPullDistance(damped);

      if (damped >= PULL_THRESHOLD && !start.ticked) {
        start.ticked = true;
        if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
          navigator.vibrate(25);
        }
      } else if (damped < PULL_THRESHOLD && start.ticked) {
        start.ticked = false;
      }

      if (e.cancelable) {
        e.preventDefault();
      }
    };

    const handleTouchEnd = () => {
      const start = startRef.current;
      startRef.current = null;
      if (!start || !start.active || refreshingRef.current) {
        if (pullRef.current > 0) {
          pullRef.current = 0;
          setPullDistance(0);
        }
        return;
      }

      if (pullRef.current >= PULL_THRESHOLD) {
        refreshingRef.current = true;
        setIsRefreshing(true);
        setPullDistance(PULL_THRESHOLD);
        window.setTimeout(() => {
          window.location.reload();
        }, 280);
      } else {
        pullRef.current = 0;
        setPullDistance(0);
      }
    };

    window.addEventListener('touchstart', handleTouchStart, { passive: true, capture: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: false, capture: true });
    window.addEventListener('touchend', handleTouchEnd, { passive: true, capture: true });
    window.addEventListener('touchcancel', handleTouchEnd, { passive: true, capture: true });

    return () => {
      window.removeEventListener('touchstart', handleTouchStart, { capture: true });
      window.removeEventListener('touchmove', handleTouchMove, { capture: true });
      window.removeEventListener('touchend', handleTouchEnd, { capture: true });
      window.removeEventListener('touchcancel', handleTouchEnd, { capture: true });
    };
  }, []);

  if (pullDistance <= 0 && !isRefreshing) return null;

  const ready = pullDistance >= PULL_THRESHOLD;
  const progress = Math.min(1, pullDistance / PULL_THRESHOLD);

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed left-1/2 top-0 z-50 pointer-events-none"
      style={{
        transform: `translate(-50%, ${Math.max(12, pullDistance - 6)}px)`,
        transition: isRefreshing || pullDistance === 0 ? 'transform 200ms ease-out' : 'none',
      }}
    >
      <div
        className={`px-3.5 py-2 rounded-full border shadow-xl backdrop-blur-xl flex items-center gap-2 text-xs font-extrabold transition-colors ${
          isRefreshing || ready
            ? 'bg-gradient-to-r from-[#0F766E] to-[#0D9488] text-white border-teal-300/50 shadow-teal-900/25'
            : 'bg-white/95 text-[#0F766E] border-stone-200 shadow-stone-900/15'
        }`}
      >
        <RefreshCw
          className={`w-4 h-4 shrink-0 ${isRefreshing ? 'animate-spin' : ''}`}
          style={
            isRefreshing
              ? undefined
              : { transform: `rotate(${Math.round(progress * 270)}deg)` }
          }
        />
        <span className="whitespace-nowrap">
          {isRefreshing
            ? lang === 'ms'
              ? 'Menyegar semula...'
              : 'Refreshing...'
            : ready
            ? lang === 'ms'
              ? 'Lepas untuk segar semula'
              : 'Release to refresh'
            : lang === 'ms'
            ? 'Tarik ke bawah untuk segar semula'
            : 'Pull down to refresh'}
        </span>
      </div>
    </div>
  );
}
