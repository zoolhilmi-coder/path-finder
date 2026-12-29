import { Compass, RotateCw } from 'lucide-react';
import { useLanguage } from '../i18n';
import {
  describeTurnAlignment,
  formatBearingCardinal,
  formatDegrees,
  shortestAngleDelta,
} from '../lib/dijkstra';
import type { UseCompassReturn } from '../hooks/useCompass';

interface CompassDialProps {
  compass: UseCompassReturn;
  targetBearing: number;
  compact?: boolean;
}

export function CompassDial({ compass, targetBearing, compact = false }: CompassDialProps) {
  const { lang, t } = useLanguage();
  const {
    heading,
    isLiveSensorActive,
    isSimulated,
    permissionState,
    needsIosPermissionButton,
    requestCompassPermission,
    setSimulatedHeading,
  } = compass;

  const delta = shortestAngleDelta(heading, targetBearing);
  const alignment = describeTurnAlignment(delta, lang);
  const cardinals = lang === 'en' ? ['N', 'E', 'S', 'W'] : ['U', 'T', 'S', 'B'];

  return (
    <div className="bg-white/95 backdrop-blur-sm border border-stone-200/90 rounded-3xl p-4 sm:p-5 shadow-md shadow-stone-900/[0.04]">
      <div className="flex items-center justify-between gap-3 mb-4">
        <div>
          <h3 className="font-display text-sm font-bold text-slate-900">
            {t.compassTitle}
          </h3>
          <p className="text-xs text-slate-500 mt-0.5 tabular-nums">
            {t.compassTargetPrefix} {formatDegrees(targetBearing)}{' '}
            {formatBearingCardinal(targetBearing, lang)}
            <span aria-hidden="true"> · </span>
            {isLiveSensorActive ? t.compassLive : t.compassSim}
          </p>
        </div>

        {needsIosPermissionButton ? (
          <button
            type="button"
            onClick={requestCompassPermission}
            className="min-h-[44px] px-3.5 py-2 rounded-xl bg-gradient-to-r from-[#0F766E] to-[#0D9488] text-white text-xs font-bold hover:brightness-105 active:scale-[0.98] shadow-sm shadow-teal-900/20 transition-all whitespace-nowrap shrink-0 flex items-center gap-1.5"
          >
            <Compass className="w-4 h-4 shrink-0" />
            {t.enableCompassBtn}
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setSimulatedHeading(targetBearing)}
            className="min-h-[44px] px-3 py-2 rounded-xl border border-teal-200 bg-teal-50/70 text-[#0F766E] text-xs font-bold hover:bg-teal-100/80 active:scale-[0.98] transition-all whitespace-nowrap shrink-0 flex items-center gap-1.5"
            title={t.alignTitle}
          >
            <RotateCw className="w-3.5 h-3.5 shrink-0" />
            {t.alignBtn}
          </button>
        )}
      </div>

      {/* Main Architectural Dial */}
      <div className="flex flex-col sm:flex-row items-center gap-5">
        <div
          className={`relative shrink-0 flex items-center justify-center ${
            compact ? 'w-40 h-40' : 'w-48 h-48'
          }`}
          aria-label={`${t.compassTitle}: ${formatDegrees(targetBearing)}`}
        >
          <svg viewBox="0 0 200 200" className="w-full h-full">
            <circle
              cx="100"
              cy="100"
              r="94"
              fill="#F8FAFC"
              stroke={alignment.aligned ? '#047857' : '#CBD5E1'}
              strokeWidth={alignment.aligned ? '3' : '1.5'}
            />

            <g
              style={{
                transform: `rotate(${-heading}deg)`,
                transformOrigin: '100px 100px',
                transition: 'transform 140ms cubic-bezier(0.16, 1, 0.3, 1)',
              }}
            >
              {Array.from({ length: 24 }).map((_, i) => {
                const angle = i * 15;
                const isMajor = angle % 90 === 0;
                return (
                  <line
                    key={angle}
                    x1="100"
                    y1={isMajor ? 10 : 13}
                    x2="100"
                    y2={isMajor ? 22 : 18}
                    stroke={isMajor ? '#334155' : '#94A3B8'}
                    strokeWidth={isMajor ? '2' : '1.2'}
                    transform={`rotate(${angle} 100 100)`}
                  />
                );
              })}

              <text
                x="100"
                y="37"
                textAnchor="middle"
                className="fill-[#B91C1C] font-bold"
                style={{ fontSize: '13px', fontFamily: 'var(--font-display)' }}
              >
                {cardinals[0]}
              </text>
              <text
                x="166"
                y="104"
                textAnchor="middle"
                className="fill-slate-600 font-semibold"
                style={{ fontSize: '12px', fontFamily: 'var(--font-display)' }}
              >
                {cardinals[1]}
              </text>
              <text
                x="100"
                y="174"
                textAnchor="middle"
                className="fill-slate-600 font-semibold"
                style={{ fontSize: '12px', fontFamily: 'var(--font-display)' }}
              >
                {cardinals[2]}
              </text>
              <text
                x="34"
                y="104"
                textAnchor="middle"
                className="fill-slate-600 font-semibold"
                style={{ fontSize: '12px', fontFamily: 'var(--font-display)' }}
              >
                {cardinals[3]}
              </text>
            </g>

            <polygon points="100,2 95,11 105,11" fill="#0F172A" />

            <g
              style={{
                transform: `rotate(${delta}deg)`,
                transformOrigin: '100px 100px',
                transition: 'transform 140ms cubic-bezier(0.16, 1, 0.3, 1)',
              }}
            >
              <line
                x1="100"
                y1="100"
                x2="100"
                y2="46"
                stroke={alignment.aligned ? '#047857' : '#0F766E'}
                strokeWidth="4.5"
                strokeLinecap="round"
              />
              <polygon
                points="100,34 89,55 100,49 111,55"
                fill={alignment.aligned ? '#047857' : '#0F766E'}
              />
              <line
                x1="100"
                y1="100"
                x2="100"
                y2="134"
                stroke="#CBD5E1"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </g>

            <circle cx="100" cy="100" r="8" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.5" />
          </svg>
        </div>

        {/* Readable Outdoor Guidance Readout */}
        <div className="flex-1 w-full space-y-3">
          <div
            className={`rounded-xl px-4 py-3 border ${
              alignment.aligned
                ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                : 'bg-slate-50 border-slate-200 text-slate-900'
            }`}
          >
            <p className="text-xs font-medium text-slate-500 mb-0.5">{t.headingGuidanceLabel}</p>
            <p className="font-display text-base font-bold leading-snug">{alignment.label}</p>
          </div>

          <div className="grid grid-cols-2 gap-3 text-left">
            <div className="rounded-xl bg-slate-50 border border-slate-200/80 px-3 py-2.5">
              <p className="text-[11px] text-slate-500">{t.yourHeadingLabel}</p>
              <p className="font-mono text-base font-bold text-slate-900 tabular-nums mt-0.5">
                {formatDegrees(heading)}
              </p>
            </div>
            <div className="rounded-xl bg-slate-50 border border-slate-200/80 px-3 py-2.5">
              <p className="text-[11px] text-slate-500">{t.targetBearingLabel}</p>
              <p className="font-mono text-base font-bold text-[#0F766E] tabular-nums mt-0.5">
                {formatDegrees(targetBearing)}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Desktop / Manual Testing Simulation Slider */}
      <div className="mt-4 pt-3.5 border-t border-slate-100">
        <div className="flex items-center justify-between text-xs text-slate-600 mb-2">
          <label htmlFor="compass-sim-slider" className="font-medium">
            {isSimulated ? t.compassSimSliderLabel : t.compassManualSliderLabel}
          </label>
          <span className="font-mono font-semibold text-slate-800 tabular-nums">
            {formatDegrees(heading)} {formatBearingCardinal(heading, lang)}
          </span>
        </div>
        <input
          id="compass-sim-slider"
          type="range"
          min={0}
          max={359}
          value={heading}
          onChange={(e) => setSimulatedHeading(Number(e.target.value))}
          className="compass-slider w-full"
        />
        {permissionState === 'denied' && (
          <p className="text-xs text-amber-700 mt-2">{t.compassDeniedNote}</p>
        )}
      </div>
    </div>
  );
}
