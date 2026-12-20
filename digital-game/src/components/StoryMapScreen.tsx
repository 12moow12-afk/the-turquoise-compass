import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Award,
  Check,
  CheckCircle2,
  Coffee,
  Compass,
  Sparkles,
  Volume2,
  X,
  Zap,
} from 'lucide-react';
import { AVATARS, EVENT_CARDS, REGIONS, RELICS } from '../data/worldData';
import { BrassDivider, PersianCorners } from './PersianFrame';
import { RegionSealSvg, RelicArtworkSvg } from './GameArtSvgs';
import type {
  CompetencyKey,
  EventCard,
  GlossaryTerm,
  RegionId,
  Relic,
  StoryProgress,
} from '../types/game';
import { sound } from '../utils/sound';
import { GlossaryText } from './GlossaryText';

interface StoryMapScreenProps {
  progress: StoryProgress;
  showPersian: boolean;
  onEnterRegion: (regionId: RegionId) => void;
  onEnterFinale: () => void;
  onRestAtCaravansarai: () => void;
  onUseScaleRelic: () => void;
  onApplyEventOutcome: (
    eventId: string,
    wisdomDelta: number,
    energyDelta: number,
    competency: CompetencyKey
  ) => void;
}

const PIN_SHORT_LABELS: Record<RegionId, string> = {
  isfahan: 'Isfahan',
  hamadan: 'Hamadan',
  maragheh: 'Maragheh',
  touran: 'Touran',
  shiraz: 'Shiraz',
  tehran: 'Tehran',
};

const PIN_ATLAS_SUBTITLES: Record<RegionId, string> = {
  maragheh: 'Astronomy',
  hamadan: 'Healing',
  isfahan: 'Sacred Art',
  tehran: 'Cyber Hub',
  touran: 'Wildlife',
  shiraz: 'Hospitality',
};

// Landmark focal points so every painted region photo frames cleanly inside circular medallions
const PIN_PHOTO_FOCUS: Record<RegionId, string> = {
  isfahan: '60% 35%',
  hamadan: '38% 52%',
  maragheh: '34% 38%',
  touran: '72% 45%',
  shiraz: '50% 52%',
  tehran: '36% 45%',
};

interface AtlasCalloutConfig {
  side: 'left' | 'right';
  labelY: number; // percentage Y center of side plaque
  anchorX: number; // percentage X edge where leader line attaches to plaque
  elbowX?: number; // optional X elbow for clean orthogonal routing
  elbowY?: number; // optional Y elbow
}

// Balanced 3-left / 3-right museum atlas callout layout in open parchment margins
const ATLAS_CALLOUTS: Record<RegionId, AtlasCalloutConfig> = {
  maragheh: { side: 'left', labelY: 24, anchorX: 23 },
  hamadan: { side: 'left', labelY: 40, anchorX: 23 },
  isfahan: { side: 'left', labelY: 57, anchorX: 23, elbowX: 39, elbowY: 57 },
  tehran: { side: 'right', labelY: 22, anchorX: 73.5, elbowX: 54, elbowY: 22 },
  touran: { side: 'right', labelY: 40, anchorX: 73.5, elbowX: 61, elbowY: 40 },
  shiraz: { side: 'right', labelY: 66, anchorX: 73.5 },
};

// Gentle curved Silk Road arcs connecting Iran's 6 heritage centers
const SILK_ROAD_CURVES: Array<{
  from: RegionId;
  to: RegionId;
  cx: number;
  cy: number;
}> = [
  { from: 'maragheh', to: 'hamadan', cx: 31, cy: 33 },
  { from: 'maragheh', to: 'tehran', cx: 39, cy: 26 },
  { from: 'hamadan', to: 'tehran', cx: 40, cy: 35 },
  { from: 'hamadan', to: 'isfahan', cx: 39, cy: 46 },
  { from: 'tehran', to: 'touran', cx: 51, cy: 31 },
  { from: 'tehran', to: 'isfahan', cx: 46, cy: 42 },
  { from: 'isfahan', to: 'shiraz', cx: 43, cy: 59 },
  { from: 'touran', to: 'isfahan', cx: 52, cy: 45 },
  { from: 'touran', to: 'shiraz', cx: 58, cy: 54 },
];

export const StoryMapScreen: React.FC<StoryMapScreenProps> = ({
  progress,
  showPersian,
  onEnterRegion,
  onEnterFinale,
  onRestAtCaravansarai,
  onUseScaleRelic,
  onApplyEventOutcome,
}) => {
  const [selectedId, setSelectedId] = useState<RegionId>(
    REGIONS.find((r) => !progress.completedRegions.includes(r.id))?.id || 'isfahan'
  );
  const [activeEvent, setActiveEvent] = useState<EventCard | null>(null);
  const [eventResultText, setEventResultText] = useState<string | null>(null);
  const [vocabPreview, setVocabPreview] = useState<GlossaryTerm | null>(null);
  const [inspectedRelic, setInspectedRelic] = useState<Relic | null>(null);

  useEffect(() => {
    return () => {
      sound.stopSpeech();
    };
  }, []);

  const selectedRegion = REGIONS.find((r) => r.id === selectedId) || REGIONS[0];
  const avatar = AVATARS.find((a) => a.id === progress.avatarId) || AVATARS[0];
  const [hoveredId, setHoveredId] = useState<RegionId | null>(null);
  const displayPlayerName =
    progress.playerName.trim().toLowerCase() === 'navigator'
      ? avatar.name
      : progress.playerName;
  const allSixDone = progress.completedRegions.length >= 6;
  const scaleOwned = progress.unlockedRelics.includes('relic-scale');
  const scaleUsed = progress.usedRelics.includes('relic-scale');
  const hasQanatRelic = progress.unlockedRelics.includes('relic-qanat');
  const hasScrollRelic = progress.unlockedRelics.includes('relic-scroll');

  const resolvedEventIds = progress.resolvedEventIds || [];
  const unresolvedEvents = EVENT_CARDS.filter((e) => !resolvedEventIds.includes(e.id));
  const allEventsResolved = unresolvedEvents.length === 0;

  // Always allow resting when energy hits 0 so zero soft-lock is possible;
  // otherwise limit free Caravansarai rest to once between region completions.
  const canRest =
    progress.energy < progress.maxEnergy &&
    (!progress.restedSinceRegion || progress.energy === 0);

  const isSelectedDone = progress.completedRegions.includes(selectedRegion.id);
  const isZeroEnergy = progress.energy === 0;

  const triggerTravelEvent = () => {
    sound.stopSpeech();
    sound.snap();
    const pool = unresolvedEvents.length > 0 ? unresolvedEvents : EVENT_CARDS;
    const picked = pool[Math.floor(Math.random() * pool.length)];
    setEventResultText(null);
    setActiveEvent(picked);
  };

  const travelButtonLabel = isSelectedDone
    ? 'Replay Region Challenge'
    : hasQanatRelic
    ? 'Travel & Begin Challenge (Qanat Reserve: 0 Energy)'
    : isZeroEnergy
    ? 'Travel Gently & Begin Challenge (0 Energy)'
    : 'Travel & Begin Challenge (-1 Energy)';

  return (
    <div className="min-h-[calc(100vh-58px)] persian-bg-pattern py-5 px-3 sm:px-4">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left/Center: Interactive Illustrated Map Board */}
        <div className="lg:col-span-7 space-y-4">
          <div className="glass-panel gold-border-glow rounded-2xl p-3 sm:p-4 overflow-hidden">
            <PersianCorners color="#E9B949" size={20} />
            <div className="flex flex-wrap items-center justify-between gap-2.5 mb-3 px-1">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="relative shrink-0">
                  <img
                    src={avatar.image}
                    alt={avatar.name}
                    className="w-10 h-10 rounded-xl object-cover border-2 border-[#e9b949]/75 shadow-md"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-[#071c26] border border-[#e9b949]/80 flex items-center justify-center text-[8px] font-extrabold text-[#fbe294]"
                  >
                    {progress.completedRegions.length}
                  </span>
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-1.5 text-sm font-bold text-[#faf3e0] leading-tight">
                    <span className="truncate">{displayPlayerName}</span>
                    <span className="text-[#e9b949]/70">•</span>
                    <span className="text-[#8ce9df] font-semibold">{avatar.role}</span>
                  </div>
                  <div className="text-[11px] text-slate-300/90 mt-0.5">
                    Select any waypoint or atlas plaque to inspect its mission
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={triggerTravelEvent}
                  className="px-3 py-1.5 rounded-lg bg-[#e9b949]/14 border border-[#e9b949]/45 text-[#fbe294] hover:bg-[#e9b949]/25 text-xs font-bold flex items-center gap-1.5 transition cursor-pointer shadow-sm"
                  title={
                    allEventsResolved
                      ? 'All 6 Silk Road Events resolved — click to review'
                      : 'Draw an unresolved Silk Road Event encounter'
                  }
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#e9b949]" />
                  {allEventsResolved
                    ? 'Review Events (6/6)'
                    : `Silk Road Event (${resolvedEventIds.length}/6)`}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    sound.snap();
                    onRestAtCaravansarai();
                  }}
                  disabled={!canRest}
                  className={`px-3 py-1.5 rounded-lg border text-xs font-bold flex items-center gap-1.5 transition ${
                    isZeroEnergy && canRest
                      ? 'bg-emerald-500/25 border-emerald-300 text-emerald-100 ring-2 ring-emerald-400/50 animate-pulse cursor-pointer'
                      : 'bg-[#0b2a36]/80 border-[#52b788]/40 text-emerald-200 hover:bg-[#13424a] disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer'
                  }`}
                  title={
                    progress.energy >= progress.maxEnergy
                      ? 'Compass Energy is already full'
                      : !canRest
                      ? 'Available again after your next region or if energy reaches 0'
                      : 'Rest at a Caravansarai to restore +2 Compass Energy'
                  }
                >
                  <Coffee className="w-3.5 h-3.5" />
                  {progress.energy >= progress.maxEnergy
                    ? 'Energy Full'
                    : !canRest
                    ? 'Rested'
                    : 'Rest (+2 Energy)'}
                </button>
              </div>
            </div>

            {isZeroEnergy && (
              <div className="mb-3 px-3 py-2 rounded-xl bg-amber-500/15 border border-amber-400/45 text-xs text-amber-100 flex flex-wrap items-center justify-between gap-2">
                <span>
                  Compass Energy is at <strong>0</strong>. Rest at the Caravansarai (+2 Energy) or travel gently with no block!
                </span>
              </div>
            )}

            {/* Prominent Finale CTA above map when all 6 Seals are restored */}
            {allSixDone && (
              <button
                type="button"
                onClick={() => {
                  sound.stopSpeech();
                  sound.sealUnlock();
                  onEnterFinale();
                }}
                className="mb-3 w-full py-2.5 px-3 rounded-xl bg-gradient-to-r from-[#071f29] via-[#0e3545] to-[#071f29] text-[#fbe294] font-display font-extrabold text-xs sm:text-sm shadow-[0_0_22px_rgba(233,185,73,0.4)] border-2 border-[#e9b949] hover:brightness-110 transition cursor-pointer"
              >
                ★ All Six Seals Restored — Enter Convergence Finale ★
              </button>
            )}

            {/* Carved Walnut & Brass Tabletop Atlas Frame */}
            <div className="map-table-frame p-2 sm:p-2.5 rounded-2xl relative">
              <span aria-hidden="true" className="brass-rivet absolute top-1.5 left-1.5 z-20" />
              <span aria-hidden="true" className="brass-rivet absolute top-1.5 right-1.5 z-20" />
              <span aria-hidden="true" className="brass-rivet absolute bottom-1.5 right-1.5 z-20" />
              <span aria-hidden="true" className="brass-rivet absolute bottom-1.5 left-1.5 z-20" />

              <div className="relative w-full aspect-video rounded-xl overflow-hidden border border-[#e9b949]/65 bg-[#0b1f2a]">
                <img
                  src="./assets/iran-map-board.jpg"
                  alt="Illustrated map of Iran showing six cultural and scientific regions"
                  className="w-full h-full object-cover select-none"
                />

                {/* Soft antique folio edge vignette */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 shadow-[inset_0_0_32px_rgba(32,18,4,0.34)]"
                />

                {/* Delicate Etched Cartographic Compass Rose in open SW parchment margin */}
                <svg
                  viewBox="0 0 80 80"
                  aria-hidden="true"
                  className="pointer-events-none hidden sm:block absolute left-[13%] bottom-[9%] w-12 h-12 md:w-14 md:h-14 xl:w-16 xl:h-16 opacity-55"
                >
                  <circle cx="40" cy="40" r="34" fill="none" stroke="#6E470B" strokeWidth="0.9" strokeDasharray="2.5 2.5" />
                  <circle cx="40" cy="40" r="24" fill="none" stroke="#7A4E0D" strokeWidth="0.8" />
                  <polygon points="40,5 44.5,35.5 75,40 44.5,44.5 40,75 35.5,44.5 5,40 35.5,35.5" fill="#7A4E0D" fillOpacity="0.32" stroke="#5D3B08" strokeWidth="0.85" />
                  <polygon points="40,17 43,37 63,40 43,43 40,63 37,43 17,40 37,37" fill="#0D5C63" fillOpacity="0.48" />
                  <text x="40" y="13" textAnchor="middle" fill="#3B2506" fontSize="6.5" fontWeight="bold" fontFamily="Cinzel, Georgia, serif">N</text>
                  <circle cx="40" cy="40" r="3" fill="#E9B949" stroke="#3B2506" strokeWidth="0.8" />
                </svg>

                {/* Crisp un-stretched antique water captions */}
                <span
                  aria-hidden="true"
                  style={{ left: '44.8%', top: '14%' }}
                  className="pointer-events-none hidden sm:block absolute -translate-x-1/2 -translate-y-1/2 font-display italic text-[8px] md:text-[9px] xl:text-[10px] tracking-[0.18em] text-[#143d4c]/65 whitespace-nowrap select-none"
                >
                  CASPIAN SEA
                </span>
                <span
                  aria-hidden="true"
                  style={{ left: '41.5%', top: '76.5%', transform: 'translate(-50%, -50%) rotate(42deg)' }}
                  className="pointer-events-none hidden sm:block absolute font-display italic text-[7.5px] md:text-[8.5px] xl:text-[9.5px] tracking-[0.14em] text-[#143d4c]/68 whitespace-nowrap select-none"
                >
                  PERSIAN GULF
                </span>
                <span
                  aria-hidden="true"
                  style={{ left: '68%', top: '91.5%' }}
                  className="pointer-events-none hidden sm:block absolute -translate-x-1/2 -translate-y-1/2 font-display italic text-[7px] md:text-[8px] xl:text-[9px] tracking-[0.14em] text-[#143d4c]/70 whitespace-nowrap select-none"
                >
                  GULF OF OMAN
                </span>

                {/* Curved Silk Road Routes & Brass Atlas Leader Lines */}
                <svg
                  viewBox="0 0 100 100"
                  preserveAspectRatio="none"
                  className="absolute inset-0 w-full h-full pointer-events-none"
                >
                  {/* Curved Silk Road caravan arcs */}
                  {SILK_ROAD_CURVES.map((arc) => {
                    const a = REGIONS.find((r) => r.id === arc.from);
                    const b = REGIONS.find((r) => r.id === arc.to);
                    if (!a || !b) return null;
                    const bothDone =
                      progress.completedRegions.includes(a.id) &&
                      progress.completedRegions.includes(b.id);
                    const touchesActive =
                      selectedId === a.id ||
                      selectedId === b.id ||
                      hoveredId === a.id ||
                      hoveredId === b.id;
                    const d = `M ${a.mapPos.x} ${a.mapPos.y} Q ${arc.cx} ${arc.cy} ${b.mapPos.x} ${b.mapPos.y}`;
                    return (
                      <g key={`${arc.from}-${arc.to}`}>
                        <path
                          d={d}
                          fill="none"
                          stroke={bothDone ? '#073b3a' : '#5e3c09'}
                          strokeWidth={bothDone ? '0.62' : '0.6'}
                          strokeOpacity={bothDone ? '0.52' : touchesActive ? '0.45' : '0.26'}
                          strokeLinecap="round"
                        />
                        <path
                          d={d}
                          fill="none"
                          stroke={bothDone ? '#2EC4B6' : touchesActive ? '#E9B949' : '#B57B1C'}
                          strokeWidth={bothDone ? '0.32' : touchesActive ? '0.38' : '0.3'}
                          strokeDasharray={bothDone ? undefined : '1.15 0.95'}
                          strokeOpacity={bothDone ? '0.92' : touchesActive ? '0.92' : '0.68'}
                          strokeLinecap="round"
                        />
                      </g>
                    );
                  })}

                  {/* Desktop Hairline Brass Leader Lines linking side plaques to true city dots */}
                  {REGIONS.map((region) => {
                    const cfg = ATLAS_CALLOUTS[region.id];
                    const isSelected = selectedId === region.id;
                    const isHovered = hoveredId === region.id;
                    const isDone = progress.completedRegions.includes(region.id);
                    const points =
                      cfg.elbowX !== undefined && cfg.elbowY !== undefined
                        ? `${cfg.anchorX},${cfg.labelY} ${cfg.elbowX},${cfg.elbowY} ${region.mapPos.x},${region.mapPos.y}`
                        : `${cfg.anchorX},${cfg.labelY} ${region.mapPos.x},${region.mapPos.y}`;
                    const strokeColor = isSelected
                      ? '#E9B949'
                      : isDone
                      ? '#107c6f'
                      : isHovered
                      ? '#0d5c63'
                      : '#7d5314';
                    return (
                      <g key={`leader-${region.id}`} className="hidden sm:block">
                        <polyline
                          points={points}
                          fill="none"
                          stroke="#fdf6e3"
                          strokeWidth={isSelected ? '0.75' : '0.5'}
                          strokeOpacity="0.55"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <polyline
                          points={points}
                          fill="none"
                          stroke={strokeColor}
                          strokeWidth={isSelected || isHovered ? '0.42' : '0.26'}
                          strokeOpacity={isSelected || isHovered ? '0.95' : '0.65'}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <circle
                          cx={cfg.anchorX}
                          cy={cfg.labelY}
                          r={isSelected ? '0.65' : '0.45'}
                          fill={strokeColor}
                        />
                      </g>
                    );
                  })}
                </svg>

                {/* Desktop Museum Callout Plaques in empty Left & Right parchment margins */}
                {REGIONS.map((region) => {
                  const cfg = ATLAS_CALLOUTS[region.id];
                  const isDone = progress.completedRegions.includes(region.id);
                  const isSelected = selectedId === region.id;
                  const isHovered = hoveredId === region.id;
                  const stars = progress.regionStars?.[region.id] || (isDone ? 3 : 0);
                  const isLeft = cfg.side === 'left';

                  return (
                    <button
                      key={`plaque-${region.id}`}
                      type="button"
                      onMouseEnter={() => setHoveredId(region.id)}
                      onMouseLeave={() => setHoveredId(null)}
                      onClick={() => {
                        sound.stopSpeech();
                        sound.click();
                        setSelectedId(region.id);
                        setVocabPreview(null);
                      }}
                      style={{
                        top: `${cfg.labelY}%`,
                        left: isLeft ? '2.5%' : '73.5%',
                        width: '20.5%',
                      }}
                      aria-label={`Select ${region.name}${isDone ? ` (${stars} stars)` : ''}`}
                      className={`hidden sm:flex absolute -translate-y-1/2 items-center gap-1.5 px-1.5 md:px-2 py-1 rounded-lg border text-left transition-all duration-150 cursor-pointer focus-visible:ring-2 focus-visible:ring-[#2ec4b6] ${
                        isSelected
                          ? 'bg-[#082530] border-[#e9b949] shadow-[0_6px_16px_rgba(4,20,28,0.45),0_0_0_1px_rgba(251,226,148,0.35)] scale-[1.03] z-20'
                          : isDone
                          ? 'bg-[#0a2c26]/95 border-emerald-400/75 shadow-[0_4px_10px_rgba(4,20,20,0.3)] hover:border-emerald-200 z-10'
                          : isHovered
                          ? 'bg-[#fff7e2] border-[#0d5c63] shadow-[0_5px_14px_rgba(55,34,6,0.28)] scale-[1.02] z-10'
                          : 'bg-[#f8eed6]/95 border-[#9a6b21]/55 shadow-[0_3px_8px_rgba(55,34,6,0.18)] hover:bg-[#fff7e2] z-10'
                      }`}
                    >
                      <span
                        className={`relative w-5 h-5 md:w-6 md:h-6 xl:w-7 xl:h-7 rounded-full shrink-0 overflow-hidden border shadow-sm ${
                          isSelected
                            ? 'border-[#e9b949]'
                            : isDone
                            ? 'border-emerald-300'
                            : 'border-[#9a6b21]/65'
                        }`}
                      >
                        <img
                          src={region.image}
                          alt=""
                          style={{ objectPosition: PIN_PHOTO_FOCUS[region.id] }}
                          className="w-full h-full object-cover"
                        />
                      </span>
                      <span className="min-w-0 flex-1 leading-tight">
                        <span
                          className={`block font-display font-bold text-[8.5px] md:text-[9.5px] xl:text-[11.5px] whitespace-nowrap tracking-normal xl:tracking-wide ${
                            isSelected
                              ? 'text-[#fbe294]'
                              : isDone
                              ? 'text-emerald-100'
                              : 'text-[#1c2b33]'
                          }`}
                        >
                          {PIN_SHORT_LABELS[region.id]}
                        </span>
                        <span
                          className={`block text-[7.5px] md:text-[8.5px] xl:text-[9.5px] font-semibold truncate ${
                            isSelected
                              ? 'text-[#8ce9df]'
                              : isDone
                              ? 'text-emerald-300'
                              : 'text-[#7b5216]'
                          }`}
                        >
                          {isDone ? `${'★'.repeat(stars)} Restored` : PIN_ATLAS_SUBTITLES[region.id]}
                        </span>
                      </span>
                    </button>
                  );
                })}

                {/* Photo Medallion Waypoint Nodes at True Geographic Coordinates */}
                {REGIONS.map((region) => {
                  const isDone = progress.completedRegions.includes(region.id);
                  const isSelected = selectedId === region.id;
                  const isHovered = hoveredId === region.id;
                  const stars = progress.regionStars?.[region.id] || (isDone ? 3 : 0);

                  return (
                    <button
                      key={region.id}
                      type="button"
                      onMouseEnter={() => setHoveredId(region.id)}
                      onMouseLeave={() => setHoveredId(null)}
                      onClick={() => {
                        sound.stopSpeech();
                        sound.click();
                        setSelectedId(region.id);
                        setVocabPreview(null);
                      }}
                      style={{
                        left: `${region.mapPos.x}%`,
                        top: `${region.mapPos.y}%`,
                      }}
                      aria-label={`Select ${region.name}${isDone ? ` (${stars} stars)` : ''}`}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 group cursor-pointer focus-visible:ring-2 focus-visible:ring-[#2ec4b6] rounded-full ${
                        isSelected ? 'z-30' : isHovered ? 'z-20' : 'z-10'
                      }`}
                    >
                      <span className="relative flex items-center justify-center">
                        {/* Subtle single golden focus ring on active waypoint */}
                        {isSelected && (
                          <span
                            aria-hidden="true"
                            className="absolute inset-0 -m-1.5 rounded-full border-2 border-[#e9b949]/90 shadow-[0_0_12px_rgba(233,185,73,0.75)] animate-pulse pointer-events-none"
                          />
                        )}

                        <span
                          className={`block rounded-full overflow-hidden bg-[#071c26] transition-transform duration-150 ${
                            isSelected
                              ? 'w-7 h-7 sm:w-9 sm:h-9 xl:w-11 xl:h-11 border-2 border-[#fff4cc] ring-2 ring-[#071c26]/90 shadow-[0_6px_18px_rgba(0,0,0,0.6)]'
                              : isDone
                              ? `w-5.5 h-5.5 sm:w-7 sm:h-7 xl:w-8 xl:h-8 border-2 border-emerald-300 ring-1 ring-[#071c26]/85 shadow-[0_4px_12px_rgba(0,0,0,0.5)] ${
                                  isHovered ? 'scale-115' : 'group-hover:scale-115'
                                }`
                              : `w-5 h-5 sm:w-6.5 sm:h-6.5 xl:w-7.5 xl:h-7.5 border-2 border-[#fdf3d0] ring-1 ring-[#071c26]/85 shadow-[0_4px_10px_rgba(0,0,0,0.48)] ${
                                  isHovered ? 'scale-115' : 'group-hover:scale-115'
                                }`
                          }`}
                        >
                          <img
                            src={region.image}
                            alt={region.name}
                            style={{ objectPosition: PIN_PHOTO_FOCUS[region.id] }}
                            className="w-full h-full object-cover"
                          />
                        </span>

                        {/* Crisp corner checkmark badge when completed so the photo stays completely visible */}
                        {isDone && (
                          <span
                            aria-hidden="true"
                            className={`absolute -bottom-0.5 -right-0.5 rounded-full bg-emerald-500 border border-[#071c26] shadow flex items-center justify-center text-[#041812] ${
                              isSelected ? 'w-3.5 h-3.5 sm:w-4 sm:h-4' : 'w-2.5 h-2.5 sm:w-3 sm:h-3'
                            }`}
                          >
                            <Check className={isSelected ? 'w-2.5 h-2.5 sm:w-3 sm:h-3 stroke-[3.5]' : 'w-2 h-2 sm:w-2.5 sm:h-2.5 stroke-[3.5]'} />
                          </span>
                        )}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Integrated Brass Atlas Footer Strip: 6 Seal Progress + Compact Legend */}
              <div className="mt-2 px-2 sm:px-3 py-1.5 rounded-xl bg-[#071b24]/92 border border-[#e9b949]/35 flex flex-wrap items-center justify-between gap-2 text-[10px] sm:text-[11px]">
                <div className="flex items-center gap-2">
                  <span className="font-display font-bold uppercase tracking-[0.12em] text-[#fbe294]">
                    Seals {progress.completedRegions.length}/6
                  </span>
                  <div className="flex items-center gap-1">
                    {REGIONS.map((r) => {
                      const done = progress.completedRegions.includes(r.id);
                      const active = selectedId === r.id;
                      return (
                        <button
                          key={`gem-${r.id}`}
                          type="button"
                          onClick={() => {
                            sound.stopSpeech();
                            sound.click();
                            setSelectedId(r.id);
                            setVocabPreview(null);
                          }}
                          title={`${r.name}${done ? ' (Seal Restored)' : ''}`}
                          aria-label={`Jump to ${r.name}`}
                          className={`w-3 h-3 rounded-full border transition cursor-pointer ${
                            done
                              ? 'bg-emerald-400 border-emerald-100 shadow-[0_0_6px_rgba(52,211,153,0.75)]'
                              : active
                              ? 'border-[#fbe294] scale-110'
                              : 'border-white/30 opacity-65 hover:opacity-100'
                          }`}
                          style={
                            !done
                              ? { backgroundColor: active ? r.accentColor : '#0f2d3a' }
                              : undefined
                          }
                        />
                      );
                    })}
                  </div>
                </div>

                <div className="flex items-center gap-3 text-slate-300 font-medium">
                  <span className="flex items-center gap-1">
                    <span className="w-2.5 h-2.5 rounded-full border-2 border-[#fff4cc] bg-[#082530] ring-1 ring-[#e9b949] inline-block" />
                    Selected
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block" />
                    Restored
                  </span>
                  <span className="hidden sm:flex items-center gap-1">
                    <span className="w-3.5 border-t border-dashed border-[#e9b949] inline-block" />
                    Silk Road
                  </span>
                </div>
              </div>

              {/* Mobile-only clean 2x3 Atlas Selector Dock (keeps phone map 100% uncluttered) */}
              <div className="grid grid-cols-3 gap-1.5 mt-2 sm:hidden">
                {REGIONS.map((region) => {
                  const isDone = progress.completedRegions.includes(region.id);
                  const isSelected = selectedId === region.id;
                  return (
                    <button
                      key={`mob-${region.id}`}
                      type="button"
                      onClick={() => {
                        sound.stopSpeech();
                        sound.click();
                        setSelectedId(region.id);
                        setVocabPreview(null);
                      }}
                      className={`px-2 py-1.5 rounded-lg border text-[10.5px] font-bold flex items-center justify-center gap-1 transition cursor-pointer ${
                        isSelected
                          ? 'bg-[#082530] border-[#e9b949] text-[#fbe294]'
                          : isDone
                          ? 'bg-emerald-950/90 border-emerald-400/60 text-emerald-200'
                          : 'bg-[#0b232e]/90 border-white/15 text-[#faf3e0]'
                      }`}
                    >
                      <span
                        className="w-2 h-2 rounded-full shrink-0"
                        style={{
                          backgroundColor: isDone ? '#34d399' : region.accentColor,
                        }}
                      />
                      <span className="truncate">{PIN_SHORT_LABELS[region.id]}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Collector-Grade Heritage Relic Vault */}
          <div className="glass-panel gold-border-glow rounded-2xl p-4 sm:p-5">
            <PersianCorners color="#C8922E" accent="#2EC4B6" size={16} />
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3.5 px-1">
              <h3 className="font-display text-sm font-bold text-[#fbe294] uppercase tracking-[0.14em] flex items-center gap-2">
                <Award className="w-4 h-4 text-[#e9b949]" />
                Heritage Relic Vault ({progress.unlockedRelics.length}/6)
              </h3>
              {scaleOwned && !scaleUsed && (
                <button
                  type="button"
                  disabled={progress.energy >= progress.maxEnergy}
                  onClick={() => {
                    sound.success();
                    onUseScaleRelic();
                  }}
                  className="btn-brass px-3 py-1 rounded-lg text-xs font-extrabold cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed"
                  title={
                    progress.energy >= progress.maxEnergy
                      ? 'Wait until Compass Energy is below max so you do not waste this one-time relic!'
                      : "Activate Avicenna's Brass Scale once to restore +2 Compass Energy"
                  }
                >
                  {progress.energy >= progress.maxEnergy
                    ? 'Brass Scale Ready (Energy Full)'
                    : 'Use Avicenna’s Scale (+2 Energy)'}
                </button>
              )}
              {scaleOwned && scaleUsed && (
                <span className="text-[11px] font-bold text-emerald-300 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Brass Scale Used
                </span>
              )}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
              {RELICS.map((r) => {
                const owned = progress.unlockedRelics.includes(r.id);
                const isInspected = inspectedRelic?.id === r.id;
                return (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => {
                      sound.click();
                      setInspectedRelic(isInspected ? null : r);
                    }}
                    className={`rounded-xl p-2.5 border text-center transition flex flex-col items-center justify-between cursor-pointer ${
                      isInspected
                        ? 'ring-2 ring-[#4fe6d7] -translate-y-0.5'
                        : ''
                    } ${
                      owned
                        ? 'ivory-card border-[#c8922e] shadow-[0_8px_18px_rgba(0,0,0,0.35)] hover:-translate-y-0.5'
                        : 'seal-socket text-slate-400 hover:border-[#2ec4b6]/45'
                    }`}
                    title={r.powerDescription}
                  >
                    <div
                      className={`w-11 h-11 rounded-full flex items-center justify-center border ${
                        owned
                          ? 'bg-gradient-to-b from-[#0b2a36] to-[#05141b] border-[#e9b949] shadow-inner'
                          : 'bg-[#030d12]/80 border-white/10'
                      }`}
                    >
                      <RelicArtworkSvg relicId={r.id} owned={owned} size={32} />
                    </div>
                    <div className="text-[10.5px] font-bold leading-tight mt-1.5">
                      {owned ? r.name : 'Locked Relic'}
                    </div>
                    <div
                      className={`text-[9px] mt-0.5 font-semibold tracking-wide ${
                        owned ? 'text-[#0d5c63]' : 'text-[#8ce9df]/80'
                      }`}
                    >
                      {owned ? r.powerTitle : r.regionId.toUpperCase()}
                    </div>
                  </button>
                );
              })}
            </div>

            {inspectedRelic && (
              <div className="mt-3 p-3 rounded-xl bg-[#071922] border border-[#e9b949]/45 text-xs flex items-start justify-between gap-3">
                <div className="space-y-0.5">
                  <div className="font-bold text-[#fbe294]">
                    {inspectedRelic.name} •{' '}
                    <span className="text-[#8ce9df]">{inspectedRelic.powerTitle}</span>
                  </div>
                  {showPersian && (
                    <div className="font-persian text-[11px] text-[#8ce9df]">
                      {inspectedRelic.persianTitle}
                    </div>
                  )}
                  <div className="text-slate-200">{inspectedRelic.powerDescription}</div>
                </div>
                <button
                  type="button"
                  onClick={() => setInspectedRelic(null)}
                  className="p-1 rounded-lg bg-white/10 text-slate-300 hover:bg-white/20 cursor-pointer shrink-0"
                  aria-label="Close relic detail"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Right: Warm Leather & Gold Mission Dossier Card */}
        <div className="lg:col-span-5 space-y-4">
          <div className="parchment-panel rounded-2xl overflow-hidden flex flex-col">
            <PersianCorners color="#B8821D" accent={selectedRegion.accentColor} size={22} />
            <div
              className="relative h-44 bg-[#091c25] border-b-[3px]"
              style={{ borderBottomColor: selectedRegion.accentColor }}
            >
              <img
                src={selectedRegion.image}
                alt={selectedRegion.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#041016] via-[#041016]/45 to-transparent" />
              <div
                className="absolute inset-x-0 top-0 h-1.5 opacity-90"
                style={{
                  background: `linear-gradient(90deg, ${selectedRegion.accentColor}, #E9B949, ${selectedRegion.accentColor})`,
                }}
              />
              <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between gap-2">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="rounded-full p-0.5 bg-gradient-to-b from-[#fff2c2] to-[#7d510b] shadow-lg shrink-0">
                    <RegionSealSvg
                      regionId={selectedRegion.id}
                      unlocked={isSelectedDone}
                      size={44}
                    />
                  </div>
                  <div className="min-w-0">
                    <span
                      className="text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded bg-[#05141b]/92 border"
                      style={{
                        color: selectedRegion.accentColor,
                        borderColor: `${selectedRegion.accentColor}88`,
                      }}
                    >
                      {selectedRegion.cardCodePrefix} Dossier
                    </span>
                    <h2 className="font-display text-xl sm:text-2xl font-bold text-[#faf3e0] mt-0.5 truncate drop-shadow">
                      {selectedRegion.name}
                    </h2>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => sound.speak(selectedRegion.introNarration)}
                  className="btn-turquoise p-2 rounded-xl transition cursor-pointer shrink-0"
                  title="Listen to Mission Briefing"
                  aria-label="Listen to Mission Briefing"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="p-5 space-y-3.5">
              <div>
                <div className="text-xs font-extrabold uppercase tracking-wider text-[#9a6312]">
                  {selectedRegion.subtitle}
                </div>
                {showPersian && (
                  <div className="font-persian text-xs font-semibold text-[#0d5c63] mt-1">
                    {selectedRegion.persianTheme}
                  </div>
                )}
              </div>

              <BrassDivider className="opacity-70" />

              <p className="text-sm text-[#1a2b33] leading-relaxed font-medium">
                <GlossaryText
                  text={selectedRegion.introNarration}
                  showPersian={showPersian}
                />
              </p>

              <div className="ivory-card rounded-xl p-3 space-y-1">
                <div className="text-[11px] font-extrabold text-[#0d5c63] uppercase">
                  Key English Vocabulary
                </div>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {selectedRegion.keyVocab.map((v) => (
                    <button
                      key={v.word}
                      type="button"
                      onClick={() => {
                        sound.speak(`${v.word}. ${v.definition}`);
                        setVocabPreview(vocabPreview?.word === v.word ? null : v);
                      }}
                      className={`px-2.5 py-1 rounded-lg border text-xs font-bold flex items-center gap-1 cursor-pointer transition ${
                        vocabPreview?.word === v.word
                          ? 'bg-[#0d5c63] text-[#fef3c7] border-[#09212c]'
                          : 'bg-[#f4e5c3] border-[#c8922e]/60 text-[#132229] hover:bg-[#ead4a2]'
                      }`}
                    >
                      <Volume2
                        className={`w-3 h-3 ${
                          vocabPreview?.word === v.word ? 'text-[#8ce9df]' : 'text-[#0d5c63]'
                        }`}
                      />
                      {v.word}
                    </button>
                  ))}
                </div>
                {vocabPreview && (
                  <div className="mt-2 p-2.5 rounded-lg bg-[#09232c] text-[#faf3e0] border border-[#c8922e] text-xs space-y-1">
                    <div className="font-bold text-[#fbe294] capitalize">
                      {vocabPreview.word}
                    </div>
                    <div className="text-slate-100">{vocabPreview.definition}</div>
                    {showPersian && (
                      <div className="font-persian text-[11px] text-[#8ce9df]">
                        {vocabPreview.persian}
                      </div>
                    )}
                  </div>
                )}
              </div>

              <div className="text-[11px] font-semibold text-[#3f555e]">
                Curriculum Link: {selectedRegion.textbookLink}
              </div>

              <button
                type="button"
                onClick={() => {
                  sound.click();
                  onEnterRegion(selectedRegion.id);
                }}
                className="btn-turquoise w-full py-3 rounded-xl font-extrabold text-sm sm:text-base transition flex items-center justify-center gap-2 cursor-pointer"
              >
                <Compass className="w-5 h-5 shrink-0" />
                <span>{travelButtonLabel}</span>
              </button>

              {allSixDone && (
                <button
                  type="button"
                  onClick={() => {
                    sound.stopSpeech();
                    sound.sealUnlock();
                    onEnterFinale();
                  }}
                  className="btn-brass w-full py-3 rounded-xl font-extrabold text-sm transition flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Sparkles className="w-4 h-4" />
                  Launch Grand Convergence Finale
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Silk Road Event Encounter Modal */}
      {activeEvent && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
          onClick={() => {
            sound.stopSpeech();
            setActiveEvent(null);
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            className="glass-panel gold-border-glow max-w-lg w-full rounded-2xl p-6 space-y-4 max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold uppercase px-2.5 py-1 rounded-full bg-[#e9b949]/20 text-[#fbe294]">
                {activeEvent.code} • {activeEvent.category}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => sound.speak(activeEvent.scenario)}
                  className="p-2 rounded-lg bg-[#2ec4b6]/20 text-[#8ce9df] hover:bg-[#2ec4b6]/30 cursor-pointer"
                  aria-label="Listen to Event Scenario"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    sound.stopSpeech();
                    setActiveEvent(null);
                  }}
                  className="p-2 rounded-lg bg-white/10 text-slate-300 hover:bg-white/20 cursor-pointer"
                  aria-label="Close Event Modal"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <h3 className="font-display text-2xl font-bold text-[#faf3e0]">
              {activeEvent.title}
            </h3>

            <p className="text-sm text-slate-200 leading-relaxed">
              <GlossaryText
                text={activeEvent.scenario}
                showPersian={showPersian}
              />
            </p>

            {!eventResultText ? (
              <div className="space-y-2.5 pt-2">
                {activeEvent.choices.map((ch, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      const alreadyResolved = resolvedEventIds.includes(activeEvent.id);
                      if (ch.wisdomDelta >= 15) sound.success();
                      else sound.error();
                      onApplyEventOutcome(
                        activeEvent.id,
                        ch.wisdomDelta,
                        ch.energyDelta,
                        ch.competency
                      );
                      const shieldNote =
                        !alreadyResolved && hasScrollRelic && ch.energyDelta < 0
                          ? ' (Protected by Scroll of Bani Adam — 0 Energy lost!)'
                          : '';
                      const repeatNote = alreadyResolved
                        ? ' (Previously recorded in your expedition log — practice review.)'
                        : '';
                      setEventResultText(`${ch.outcomeText}${shieldNote}${repeatNote}`);
                    }}
                    className="w-full text-left p-3.5 rounded-xl bg-[#081c26] hover:bg-[#113344] border border-[#2ec4b6]/35 text-sm text-[#faf3e0] transition cursor-pointer"
                  >
                    {ch.label}
                  </button>
                ))}
              </div>
            ) : (
              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-[#0e2d38] border border-[#2ec4b6]/50 text-sm text-[#e8fffb] flex items-start gap-2.5">
                  <Zap className="w-5 h-5 text-[#e9b949] shrink-0 mt-0.5" />
                  <span>{eventResultText}</span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    sound.stopSpeech();
                    setActiveEvent(null);
                  }}
                  className="w-full py-3 rounded-xl bg-[#2ec4b6] text-[#05151c] font-bold text-sm cursor-pointer hover:brightness-105"
                >
                  Continue Journey
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
