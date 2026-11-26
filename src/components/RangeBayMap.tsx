import React, { useState, useMemo } from 'react';
import { Check, Compass, Info, Layers, MapPin, Zap } from 'lucide-react';

export const UPPER_FLOOR_BAYS: readonly number[] = [
  204, 205, 206, 207, 208, 209, 210, 211, 212, 213, 214,
  215, 216, 217, 218, 219, 220, 221, 222, 223, 224, 225,
];

export const LOWER_FLOOR_BAYS: readonly number[] = [
  106, 107, 108, 109, 110, 111, 112, 113, 114, 115, 116,
  117, 118, 119, 120, 121, 122, 123,
];

export type DeckTier = 'lower' | 'upper';
type WingFilter = 'all' | 'left' | 'centre' | 'right';

export function getBayFloor(bayNumber: number): DeckTier {
  return bayNumber >= 200 ? 'upper' : 'lower';
}

export function getBayWing(bayNumber: number): 'left' | 'centre' | 'right' {
  const list = bayNumber >= 200 ? UPPER_FLOOR_BAYS : LOWER_FLOOR_BAYS;
  const idx = list.indexOf(bayNumber);
  if (idx === -1) return 'centre';
  const ratio = idx / (list.length - 1);
  if (ratio <= 0.28) return 'left';
  if (ratio >= 0.72) return 'right';
  return 'centre';
}

export function getBayZoneLabel(bayNumber: number): string {
  const wing = getBayWing(bayNumber);
  if (wing === 'left') return 'Left Wing · Closest to Bar & Entrance';
  if (wing === 'right') return 'Right Wing · Quiet Practice Zone';
  return 'Centre Line · Direct Target Green Sightline';
}

/**
 * Deterministic realistic occupancy per date + time slot so the map shows
 * natural availability while always leaving plenty of bays open to select.
 */
export function getReservedBaysForSlot(
  date: string,
  timeSlot: string,
  floor: DeckTier,
  sessionBookedBays: number[] = []
): Set<number> {
  const bays = floor === 'upper' ? UPPER_FLOOR_BAYS : LOWER_FLOOR_BAYS;
  const seedStr = `${date || 'default'}|${timeSlot || '18:00'}|${floor}`;
  let hash = 2166136261;
  for (let i = 0; i < seedStr.length; i++) {
    hash ^= seedStr.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }

  const reserved = new Set<number>();
  const hour = parseInt((timeSlot || '18:00').split(':')[0], 10);
  const targetCount = hour >= 17 ? 5 : 3;

  let cursor = Math.abs(hash);
  for (let i = 0; i < targetCount; i++) {
    const pickIdx = cursor % bays.length;
    reserved.add(bays[pickIdx]);
    cursor = Math.abs(Math.imul(cursor + 7, 1103515245) + 12345);
  }

  for (const b of sessionBookedBays) {
    if ((floor === 'upper' && b >= 200) || (floor === 'lower' && b < 200)) {
      reserved.add(b);
    }
  }

  return reserved;
}

interface RangeBayMapProps {
  selectedTier: DeckTier;
  selectedBay: number | null;
  onSelectTier: (tier: DeckTier) => void;
  onSelectBay: (bayNumber: number, tier: DeckTier) => void;
  selectedDate?: string;
  timeSlot?: string;
  lowerPriceLabel?: string;
  upperPriceLabel?: string;
  sessionBookedBays?: number[];
  compact?: boolean;
}

export default function RangeBayMap({
  selectedTier,
  selectedBay,
  onSelectTier,
  onSelectBay,
  selectedDate = 'today',
  timeSlot = '18:00',
  lowerPriceLabel,
  upperPriceLabel,
  sessionBookedBays = [],
  compact = false,
}: RangeBayMapProps) {
  const [hoveredBay, setHoveredBay] = useState<number | null>(null);
  const [mobileWing, setMobileWing] = useState<WingFilter>('all');

  const activeBays = selectedTier === 'upper' ? UPPER_FLOOR_BAYS : LOWER_FLOOR_BAYS;

  const reservedLower = useMemo(
    () => getReservedBaysForSlot(selectedDate, timeSlot, 'lower', sessionBookedBays),
    [selectedDate, timeSlot, sessionBookedBays]
  );

  const reservedUpper = useMemo(
    () => getReservedBaysForSlot(selectedDate, timeSlot, 'upper', sessionBookedBays),
    [selectedDate, timeSlot, sessionBookedBays]
  );

  const activeReserved = selectedTier === 'upper' ? reservedUpper : reservedLower;
  const availableLowerCount = LOWER_FLOOR_BAYS.length - reservedLower.size;
  const availableUpperCount = UPPER_FLOOR_BAYS.length - reservedUpper.size;

  const mobileVisibleBays = useMemo(() => {
    if (mobileWing === 'all') return activeBays;
    return activeBays.filter((bay) => getBayWing(bay) === mobileWing);
  }, [activeBays, mobileWing]);

  // Determine which bay drives the outfield sightline preview
  const activePreviewBay = useMemo(() => {
    if (hoveredBay !== null && activeBays.includes(hoveredBay)) return hoveredBay;
    if (selectedBay !== null && activeBays.includes(selectedBay)) return selectedBay;
    return null;
  }, [hoveredBay, selectedBay, activeBays]);

  const previewX = useMemo(() => {
    if (activePreviewBay === null) return null;
    const idx = activeBays.indexOf(activePreviewBay);
    if (idx === -1) return null;
    return ((idx + 0.5) / activeBays.length) * 1000;
  }, [activePreviewBay, activeBays]);

  const handleQuickPickCentre = () => {
    const midIndex = Math.floor(activeBays.length / 2);
    for (let offset = 0; offset < activeBays.length; offset++) {
      const candidates = [midIndex + offset, midIndex - offset];
      for (const c of candidates) {
        if (c >= 0 && c < activeBays.length) {
          const bay = activeBays[c];
          if (!activeReserved.has(bay)) {
            onSelectBay(bay, selectedTier);
            return;
          }
        }
      }
    }
  };

  const renderOutfieldSvg = (heightClass: string, showMiniDeckBar: boolean) => (
    <svg
      viewBox={showMiniDeckBar ? '0 0 1000 220' : '0 0 1000 205'}
      className={`w-full block ${heightClass}`}
      preserveAspectRatio="none"
      role="img"
      aria-label={`Playgolf Northwick Park driving range outfield map for ${
        selectedTier === 'upper' ? 'First Floor Bays 204 to 225' : 'Ground Floor Bays 106 to 123'
      }`}
    >
      <defs>
        <linearGradient id={`rangeTurfGrad-${showMiniDeckBar ? 'm' : 'd'}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#022c22" />
          <stop offset="45%" stopColor="#064e3b" />
          <stop offset="100%" stopColor="#047857" />
        </linearGradient>
        <linearGradient id={`sightConeGrad-${showMiniDeckBar ? 'm' : 'd'}`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#facc15" stopOpacity="0.46" />
          <stop offset="70%" stopColor="#facc15" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#facc15" stopOpacity="0.02" />
        </linearGradient>
        <radialGradient id={`floodGlow-${showMiniDeckBar ? 'm' : 'd'}`} cx="50%" cy="100%" r="75%">
          <stop offset="0%" stopColor="#34d399" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#022c22" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Base Turf */}
      <rect x="0" y="0" width="1000" height="205" fill={`url(#rangeTurfGrad-${showMiniDeckBar ? 'm' : 'd'})`} />

      {/* Alternating Mowed Fairway Stripes */}
      {Array.from({ length: 20 }).map((_, i) => (
        <rect key={i} x={i * 50} y="0" width="25" height="205" fill="#10b981" opacity="0.045" />
      ))}

      {/* Floodlight Ambient Wash */}
      <rect x="0" y="0" width="1000" height="205" fill={`url(#floodGlow-${showMiniDeckBar ? 'm' : 'd'})`} />

      {/* Perimeter Side Netting Lines */}
      <line x1="18" y1="14" x2="8" y2="205" stroke="#34d399" strokeOpacity="0.28" strokeWidth="1.5" strokeDasharray="4 4" />
      <line x1="982" y1="14" x2="992" y2="205" stroke="#34d399" strokeOpacity="0.28" strokeWidth="1.5" strokeDasharray="4 4" />
      <line x1="18" y1="14" x2="982" y2="14" stroke="#6ee7b7" strokeOpacity="0.35" strokeWidth="1.5" />

      {/* Curved Yardage Distance Arcs */}
      <path d="M 35 162 Q 500 132 965 162" fill="none" stroke="#a7f3d0" strokeOpacity="0.22" strokeWidth="1.2" strokeDasharray="5 5" />
      <path d="M 30 120 Q 500 84 970 120" fill="none" stroke="#a7f3d0" strokeOpacity="0.22" strokeWidth="1.2" strokeDasharray="5 5" />
      <path d="M 24 78 Q 500 40 976 78" fill="none" stroke="#a7f3d0" strokeOpacity="0.2" strokeWidth="1.2" strokeDasharray="5 5" />
      <path d="M 20 38 Q 500 10 980 38" fill="none" stroke="#a7f3d0" strokeOpacity="0.18" strokeWidth="1.2" strokeDasharray="4 6" />

      {/* Yardage Markers */}
      <g
        fontFamily="JetBrains Mono, monospace"
        fontSize={showMiniDeckBar ? '15' : '10'}
        fontWeight="700"
        fill="#a7f3d0"
        opacity="0.78"
        textAnchor="middle"
      >
        <text x="500" y="144">50 YDS</text>
        <text x="500" y="99">100 YDS</text>
        <text x="500" y="57">150 YDS</text>
        <text x="500" y="27">250+ YDS</text>
      </g>

      {/* Target Greens & Flagsticks */}
      {[
        { cx: 195, cy: 130, rx: 32, ry: 11, yd: '75' },
        { cx: 365, cy: 84, rx: 38, ry: 13, yd: '125' },
        { cx: 545, cy: 116, rx: 34, ry: 12, yd: '100' },
        { cx: 685, cy: 60, rx: 42, ry: 14, yd: '175' },
        { cx: 830, cy: 128, rx: 30, ry: 11, yd: '85' },
      ].map((green, idx) => (
        <g key={idx}>
          <ellipse cx={green.cx} cy={green.cy} rx={green.rx + 5} ry={green.ry + 3} fill="#059669" opacity="0.45" />
          <ellipse cx={green.cx} cy={green.cy} rx={green.rx} ry={green.ry} fill="#10b981" stroke="#6ee7b7" strokeWidth="1" strokeOpacity="0.6" />
          <line x1={green.cx} y1={green.cy} x2={green.cx} y2={green.cy - 18} stroke="#ffffff" strokeWidth="1.5" />
          <polygon points={`${green.cx},${green.cy - 18} ${green.cx + 12},${green.cy - 14} ${green.cx},${green.cy - 10}`} fill="#facc15" />
          {!showMiniDeckBar && (
            <text
              x={green.cx}
              y={green.cy + green.ry + 11}
              fontFamily="JetBrains Mono, monospace"
              fontSize="9"
              fontWeight="700"
              fill="#d1fae5"
              opacity="0.75"
              textAnchor="middle"
            >
              {green.yd}y
            </text>
          )}
        </g>
      ))}

      {/* Active / Hovered Bay Sightline Cone */}
      {previewX !== null && (
        <g>
          <polygon
            points={`${previewX},205 ${Math.max(25, previewX - 85)},22 ${Math.min(975, previewX + 85)},22`}
            fill={`url(#sightConeGrad-${showMiniDeckBar ? 'm' : 'd'})`}
          />
          <line
            x1={previewX}
            y1="205"
            x2={previewX}
            y2="34"
            stroke="#facc15"
            strokeWidth={showMiniDeckBar ? '3' : '2'}
            strokeDasharray="6 4"
            strokeOpacity="0.95"
          />
          <circle cx={previewX} cy="34" r={showMiniDeckBar ? '7' : '5'} fill="#facc15" stroke="#020617" strokeWidth="1.5" />
          <circle cx={previewX} cy="201" r={showMiniDeckBar ? '6' : '4'} fill="#facc15" />
        </g>
      )}

      {/* Mobile-only Mini Bay Position Strip along the bottom of the outfield */}
      {showMiniDeckBar && (
        <g>
          <rect x="0" y="205" width="1000" height="15" fill="#0f172a" />
          {activeBays.map((bayNum, idx) => {
            const slotW = 1000 / activeBays.length;
            const x = idx * slotW + 2;
            const w = Math.max(4, slotW - 4);
            const isBooked = activeReserved.has(bayNum);
            const isSel = selectedBay === bayNum;
            return (
              <rect
                key={bayNum}
                x={x}
                y="208"
                width={w}
                height="9"
                rx="2"
                fill={isSel ? '#facc15' : isBooked ? '#334155' : '#10b981'}
                opacity={isSel ? 1 : isBooked ? 0.5 : 0.75}
              />
            );
          })}
        </g>
      )}
    </svg>
  );

  return (
    <div className="space-y-3 sm:space-y-4">
      {/* Side-by-Side Floor Switcher (Compact 2-Col even on narrow mobile screens) */}
      <div className="grid grid-cols-2 gap-2 sm:gap-2.5">
        <button
          type="button"
          onClick={() => onSelectTier('lower')}
          className={`p-2.5 sm:p-3 rounded-2xl border-2 text-left transition-all duration-150 min-h-[64px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow-400 focus-visible:ring-offset-2 ${
            selectedTier === 'lower'
              ? 'bg-emerald-800 text-white border-slate-950 shadow-[3px_3px_0px_0px_rgba(2,6,23,1)]'
              : 'bg-white hover:bg-slate-50 text-slate-800 border-slate-300 hover:border-slate-950'
          }`}
        >
          <div className="flex items-start sm:items-center justify-between gap-1">
            <span className="font-display font-black text-xs sm:text-sm uppercase tracking-tight flex items-center gap-1 leading-tight">
              <Zap className={`w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0 ${selectedTier === 'lower' ? 'text-yellow-400' : 'text-emerald-700'}`} />
              <span>
                <span className="sm:hidden">Lower</span>
                <span className="hidden sm:inline">Ground Floor · Lower</span>
              </span>
            </span>
            {lowerPriceLabel && (
              <span
                className={`font-mono font-black text-xs sm:text-sm tabular-nums whitespace-nowrap ${
                  selectedTier === 'lower' ? 'text-yellow-300' : 'text-emerald-800'
                }`}
              >
                {lowerPriceLabel}
              </span>
            )}
          </div>
          <div
            className={`mt-1 text-[10px] sm:text-[11px] font-mono tabular-nums flex flex-wrap items-center justify-between gap-x-2 gap-y-0.5 ${
              selectedTier === 'lower' ? 'text-emerald-100' : 'text-slate-500'
            }`}
          >
            <span>Bays 106–123</span>
            <span className="font-bold">{availableLowerCount}/{LOWER_FLOOR_BAYS.length} open</span>
          </div>
        </button>

        <button
          type="button"
          onClick={() => onSelectTier('upper')}
          className={`p-2.5 sm:p-3 rounded-2xl border-2 text-left transition-all duration-150 min-h-[64px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow-400 focus-visible:ring-offset-2 ${
            selectedTier === 'upper'
              ? 'bg-emerald-800 text-white border-slate-950 shadow-[3px_3px_0px_0px_rgba(2,6,23,1)]'
              : 'bg-white hover:bg-slate-50 text-slate-800 border-slate-300 hover:border-slate-950'
          }`}
        >
          <div className="flex items-start sm:items-center justify-between gap-1">
            <span className="font-display font-black text-xs sm:text-sm uppercase tracking-tight flex items-center gap-1 leading-tight">
              <Layers className={`w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0 ${selectedTier === 'upper' ? 'text-yellow-400' : 'text-emerald-700'}`} />
              <span>
                <span className="sm:hidden">Upstairs</span>
                <span className="hidden sm:inline">First Floor · Upstairs</span>
              </span>
            </span>
            {upperPriceLabel && (
              <span
                className={`font-mono font-black text-xs sm:text-sm tabular-nums whitespace-nowrap ${
                  selectedTier === 'upper' ? 'text-yellow-300' : 'text-emerald-800'
                }`}
              >
                {upperPriceLabel}
              </span>
            )}
          </div>
          <div
            className={`mt-1 text-[10px] sm:text-[11px] font-mono tabular-nums flex flex-wrap items-center justify-between gap-x-2 gap-y-0.5 ${
              selectedTier === 'upper' ? 'text-emerald-100' : 'text-slate-500'
            }`}
          >
            <span>Bays 204–225</span>
            <span className="font-bold">{availableUpperCount}/{UPPER_FLOOR_BAYS.length} open</span>
          </div>
        </button>
      </div>

      {/* Interactive Architectural Bay Map Frame */}
      <div className="bg-slate-950 border-3 border-slate-950 rounded-2xl overflow-hidden shadow-[4px_4px_0px_0px_rgba(2,6,23,1)] sm:shadow-[5px_5px_0px_0px_rgba(2,6,23,1)]">
        {/* Map Top Bar: Legend & Quick Pick */}
        <div className="bg-slate-900 px-3 sm:px-4 py-2 border-b border-slate-800 flex items-center justify-between gap-2">
          <div className="flex items-center gap-3 text-[10px] sm:text-[11px] font-mono text-slate-300">
            <span className="inline-flex items-center gap-1">
              <span className="w-3 h-3 rounded bg-white border border-slate-400 inline-block shrink-0" aria-hidden="true" />
              Open
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="w-3 h-3 rounded bg-yellow-400 border border-slate-950 inline-flex items-center justify-center text-[8px] text-slate-950 font-black shrink-0" aria-hidden="true">
                ✓
              </span>
              Picked
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="w-3 h-3 rounded bg-slate-700 border border-slate-600 inline-flex items-center justify-center text-[8px] text-slate-400 font-bold shrink-0" aria-hidden="true">
                ×
              </span>
              Booked
            </span>
          </div>

          <button
            type="button"
            onClick={handleQuickPickCentre}
            className="text-[10px] sm:text-[11px] font-mono font-bold text-yellow-400 hover:text-yellow-300 transition-colors inline-flex items-center gap-1 whitespace-nowrap py-1"
          >
            <Compass className="w-3.5 h-3.5 shrink-0" />
            <span>Auto-pick</span>
          </button>
        </div>

        {/* ============================================================
            MOBILE-OPTIMIZED VIEW (< md): Zero Horizontal Scroll,
            Live Outfield Mini-Map + Wing Filter + Large Thumb Tiles
           ============================================================ */}
        <div className="md:hidden">
          {/* Compact Full-Width Outfield Radar */}
          <div className="relative select-none bg-[#052e23]">
            {renderOutfieldSvg('h-[118px]', true)}
            <div className="pointer-events-none absolute top-2 left-2.5 right-2.5 flex items-center justify-between text-[9px] font-mono font-bold uppercase tracking-wider text-emerald-200/85">
              <span>← {selectedTier === 'upper' ? '204' : '106'} Bar End</span>
              <span className="text-yellow-300">
                {activePreviewBay !== null ? `Bay ${activePreviewBay} Aim` : 'Range Outfield'}
              </span>
              <span>{selectedTier === 'upper' ? '225' : '123'} Quiet →</span>
            </div>
          </div>

          {/* Mobile Bay Deck Controls & Grid */}
          <div className="bg-slate-900 border-t-3 border-yellow-400 p-3 space-y-2.5">
            {/* Wing Quick-Filter Segmented Control */}
            <div className="grid grid-cols-4 gap-1 p-1 bg-slate-950 rounded-xl border border-slate-800">
              {(
                [
                  { id: 'all', label: 'All' },
                  { id: 'left', label: 'Left' },
                  { id: 'centre', label: 'Centre' },
                  { id: 'right', label: 'Right' },
                ] as const
              ).map((w) => (
                <button
                  key={w.id}
                  type="button"
                  onClick={() => setMobileWing(w.id)}
                  className={`py-1.5 rounded-lg text-[11px] font-mono font-bold transition-colors min-h-[34px] ${
                    mobileWing === w.id
                      ? 'bg-yellow-400 text-slate-950'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {w.label}
                </button>
              ))}
            </div>

            {/* Direction Indicator */}
            <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 px-0.5">
              <span>
                {selectedTier === 'upper' ? 'First Floor (204 → 225)' : 'Ground Floor (106 → 123)'}
              </span>
              <span className="text-emerald-400">Left to right</span>
            </div>

            {/* Large Thumb-Friendly Clickable Bay Grid */}
            <div
              className="grid grid-cols-4 sm:grid-cols-6 gap-2"
              role="radiogroup"
              aria-label={
                selectedTier === 'upper'
                  ? 'First Floor Upstairs Driving Range Bays 204 to 225'
                  : 'Ground Floor Lower Driving Range Bays 106 to 123'
              }
            >
              {mobileVisibleBays.map((bayNum) => {
                const isBooked = activeReserved.has(bayNum);
                const isSelected = selectedBay === bayNum;

                return (
                  <button
                    key={bayNum}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    disabled={isBooked}
                    onClick={() => onSelectBay(bayNum, selectedTier)}
                    className={`relative flex flex-col items-center justify-between rounded-xl border-2 py-2 px-1 min-h-[58px] transition-all duration-150 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow-400 ${
                      isBooked
                        ? 'bg-slate-800/80 border-slate-700 text-slate-500 cursor-not-allowed'
                        : isSelected
                        ? 'bg-yellow-400 border-white text-slate-950 shadow-[0_3px_0_0_rgba(250,204,21,0.45)]'
                        : 'bg-white active:bg-emerald-50 border-slate-700 text-slate-950'
                    }`}
                  >
                    {/* Hitting Mat Indicator */}
                    <div
                      className={`w-3/4 h-2 rounded-sm border flex items-center justify-center ${
                        isBooked
                          ? 'bg-slate-700 border-slate-600'
                          : isSelected
                          ? 'bg-emerald-800 border-slate-950'
                          : 'bg-emerald-600 border-emerald-900'
                      }`}
                      aria-hidden="true"
                    >
                      {!isBooked && (
                        <span className={`w-1 h-1 rounded-full ${isSelected ? 'bg-yellow-300' : 'bg-white'}`} />
                      )}
                    </div>

                    {/* Bay Number */}
                    <span
                      className={`font-mono font-black text-sm tabular-nums leading-none ${
                        isBooked ? 'line-through opacity-75' : ''
                      }`}
                    >
                      {bayNum}
                    </span>

                    {/* Status Label */}
                    <span className="h-3 flex items-center justify-center text-[9px] font-mono font-black leading-none">
                      {isBooked ? (
                        <span className="text-slate-500" aria-hidden="true">Booked</span>
                      ) : isSelected ? (
                        <span className="inline-flex items-center gap-0.5 text-slate-950">
                          <Check className="w-2.5 h-2.5 stroke-[3]" aria-hidden="true" />
                          <span>Yours</span>
                        </span>
                      ) : (
                        <span className="text-emerald-700 font-bold">Open</span>
                      )}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="pt-1.5 border-t border-dashed border-slate-700 flex items-center justify-between text-[10px] font-mono text-slate-400">
              <span>{selectedTier === 'upper' ? 'Stairs & Lift on Left (204)' : 'Reception on Left (106)'}</span>
              <span>Covered Bay Tables</span>
            </div>
          </div>
        </div>

        {/* ============================================================
            DESKTOP / TABLET PANORAMIC VIEW (md+):
            Unified 1:1 Outfield + Single Left-to-Right Stadium Deck Row
           ============================================================ */}
        <div className="hidden md:block overflow-x-auto custom-category-scrollbar bg-[#052e23]">
          <div className={selectedTier === 'upper' ? 'min-w-[880px]' : 'min-w-[760px]'}>
            {/* Outfield Range Visualization */}
            <div className="relative select-none">
              {renderOutfieldSvg(compact ? 'h-[160px]' : 'h-[190px]', false)}

              {/* Directional Outfield Overlay Labels */}
              <div className="pointer-events-none absolute top-2.5 left-3 right-3 flex items-center justify-between text-[10px] font-mono font-bold uppercase tracking-wider text-emerald-200/80">
                <span>← Left Wing · Bar & Entrance</span>
                <span className="text-yellow-300/90">
                  {selectedTier === 'upper' ? 'First Floor (Upstairs) Outfield' : 'Ground Floor (Lower) Outfield'}
                </span>
                <span>Right Wing · Quiet End →</span>
              </div>
            </div>

            {/* Covered Bay Deck Edge & Tee Line */}
            <div className="bg-slate-900 border-t-4 border-yellow-400 px-3 pt-2.5 pb-3">
              <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-wider text-slate-400 mb-2 px-1">
                <span>
                  {selectedTier === 'upper'
                    ? 'First Floor Bays · Left to Right (204 → 225)'
                    : 'Ground Floor Bays · Left to Right (106 → 123)'}
                </span>
                <span className="text-emerald-400 font-bold">Click any open bay to select</span>
              </div>

              {/* Clickable Bay Stalls Row */}
              <div
                className="grid gap-1.5"
                style={{
                  gridTemplateColumns: `repeat(${activeBays.length}, minmax(0, 1fr))`,
                }}
                role="radiogroup"
                aria-label={
                  selectedTier === 'upper'
                    ? 'First Floor Upstairs Driving Range Bays 204 to 225'
                    : 'Ground Floor Lower Driving Range Bays 106 to 123'
                }
              >
                {activeBays.map((bayNum) => {
                  const isBooked = activeReserved.has(bayNum);
                  const isSelected = selectedBay === bayNum;

                  return (
                    <button
                      key={bayNum}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      disabled={isBooked}
                      onClick={() => onSelectBay(bayNum, selectedTier)}
                      onMouseEnter={() => !isBooked && setHoveredBay(bayNum)}
                      onMouseLeave={() => setHoveredBay(null)}
                      onFocus={() => !isBooked && setHoveredBay(bayNum)}
                      onBlur={() => setHoveredBay(null)}
                      title={
                        isBooked
                          ? `Bay ${bayNum} — Already reserved for ${timeSlot}`
                          : `Select Bay ${bayNum} (${selectedTier === 'upper' ? 'First Floor' : 'Ground Floor'})`
                      }
                      className={`group relative flex flex-col items-center justify-between rounded-xl border-2 py-2 px-0.5 min-h-[68px] transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow-400 focus-visible:ring-offset-1 focus-visible:ring-offset-slate-900 ${
                        isBooked
                          ? 'bg-slate-800/80 border-slate-700 text-slate-500 cursor-not-allowed'
                          : isSelected
                          ? 'bg-yellow-400 border-white text-slate-950 -translate-y-1 shadow-[0_4px_0_0_rgba(250,204,21,0.45)] z-10'
                          : 'bg-white hover:bg-emerald-50 border-slate-700 hover:border-yellow-400 text-slate-950 hover:-translate-y-0.5 cursor-pointer'
                      }`}
                    >
                      {/* Miniature Hitting Mat Graphic */}
                      <div
                        className={`w-4/5 h-2.5 rounded-sm border flex items-center justify-center ${
                          isBooked
                            ? 'bg-slate-700 border-slate-600'
                            : isSelected
                            ? 'bg-emerald-800 border-slate-950'
                            : 'bg-emerald-600 border-emerald-900 group-hover:bg-emerald-500'
                        }`}
                        aria-hidden="true"
                      >
                        {!isBooked && (
                          <span className={`w-1 h-1 rounded-full ${isSelected ? 'bg-yellow-300' : 'bg-white'}`} />
                        )}
                      </div>

                      {/* Bay Number */}
                      <span
                        className={`font-mono font-black text-xs tabular-nums leading-none tracking-tight ${
                          isBooked ? 'line-through opacity-75' : ''
                        }`}
                      >
                        {bayNum}
                      </span>

                      {/* Non-Color Status Marker */}
                      <span className="h-3 flex items-center justify-center text-[9px] font-mono font-black leading-none">
                        {isBooked ? (
                          <span className="text-slate-500" aria-hidden="true">×</span>
                        ) : isSelected ? (
                          <Check className="w-3 h-3 stroke-[3] text-slate-950" aria-hidden="true" />
                        ) : (
                          <span className="text-emerald-700/70 group-hover:text-emerald-800 text-[8px] font-bold">
                            OK
                          </span>
                        )}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Rear Walkway / Seating Strip */}
              <div className="mt-2.5 pt-2 border-t border-dashed border-slate-700 flex items-center justify-between text-[10px] font-mono text-slate-400 px-1">
                <span>Walkway · Food & Drinks Bay Tables</span>
                <span>{selectedTier === 'upper' ? 'Stairs & Lift Access (Left)' : 'Reception & Ball Dispenser (Left)'}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Selected Bay Live Readout Strip */}
      <div
        className={`rounded-2xl border-2 px-3.5 py-2.5 sm:px-4 sm:py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 transition-colors ${
          selectedBay !== null
            ? 'bg-amber-50 border-slate-950 shadow-[3px_3px_0px_0px_rgba(2,6,23,1)]'
            : 'bg-slate-50 border-slate-300'
        }`}
      >
        {selectedBay !== null ? (
          <>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-yellow-400 border-2 border-slate-950 flex flex-col items-center justify-center shrink-0 shadow-[2px_2px_0px_0px_rgba(2,6,23,1)]">
                <span className="text-[8px] font-mono font-black uppercase leading-none text-slate-800">Bay</span>
                <span className="font-mono font-black text-sm tabular-nums leading-tight text-slate-950">
                  {selectedBay}
                </span>
              </div>
              <div className="min-w-0">
                <div className="font-display font-black text-xs sm:text-sm text-slate-950 uppercase tracking-tight">
                  Bay {selectedBay} · {getBayFloor(selectedBay) === 'upper' ? 'First Floor (Upstairs)' : 'Ground Floor (Lower)'}
                </div>
                <div className="text-[11px] sm:text-xs text-slate-600 font-mono flex flex-wrap items-center gap-x-2 gap-y-0.5 mt-0.5">
                  <span>{getBayZoneLabel(selectedBay)}</span>
                </div>
              </div>
            </div>
            <div className="text-[11px] sm:text-xs font-mono font-bold text-emerald-800 flex items-center gap-1 shrink-0">
              <MapPin className="w-3.5 h-3.5" />
              <span>Slot {timeSlot}</span>
            </div>
          </>
        ) : (
          <div className="flex items-center gap-2 text-xs text-slate-600">
            <Info className="w-4 h-4 text-emerald-700 shrink-0" />
            <span>
              Tap any open bay ({selectedTier === 'upper' ? '204–225 Upstairs' : '106–123 Downstairs'}) to lock in your position.
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
