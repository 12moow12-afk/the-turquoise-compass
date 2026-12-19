import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Award,
  CheckCircle2,
  Coffee,
  Compass,
  MapPin,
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
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3 px-1">
              <div className="flex items-center gap-2.5">
                <img
                  src={avatar.image}
                  alt={avatar.name}
                  className="w-9 h-9 rounded-lg object-cover border border-[#e9b949]/60"
                />
                <div>
                  <div className="text-sm font-bold text-[#faf3e0]">
                    {progress.playerName} •{' '}
                    <span className="text-[#8ce9df]">{avatar.role}</span>
                  </div>
                  <div className="text-[11px] text-slate-300">
                    Click any landmark pin on Iran’s map to inspect and launch its mission
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={triggerTravelEvent}
                  className="px-3 py-1.5 rounded-lg bg-[#e9b949]/15 border border-[#e9b949]/40 text-[#fbe294] hover:bg-[#e9b949]/25 text-xs font-bold flex items-center gap-1.5 transition cursor-pointer"
                  title={
                    allEventsResolved
                      ? 'All 6 Silk Road Events resolved — click to review'
                      : 'Draw an unresolved Silk Road Event encounter'
                  }
                >
                  <Sparkles className="w-3.5 h-3.5" />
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
                      : 'bg-[#52b788]/15 border-[#52b788]/40 text-emerald-200 hover:bg-[#52b788]/25 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer'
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

            {/* Prominent Finale CTA above map below xl so it never collides with top-row pins */}
            {allSixDone && (
              <button
                type="button"
                onClick={() => {
                  sound.stopSpeech();
                  sound.sealUnlock();
                  onEnterFinale();
                }}
                className="xl:hidden mb-3 w-full py-2 px-3 rounded-xl bg-[#07161e]/95 text-[#fbe294] font-display font-extrabold text-xs sm:text-sm shadow-[0_0_20px_rgba(233,185,73,0.45)] animate-pulse border-2 border-[#e9b949] hover:bg-[#0e2d3b] cursor-pointer"
              >
                ★ Enter Convergence Finale ★
              </button>
            )}

            {/* Carved Walnut & Brass Tabletop Map Board with Corner Rivets */}
            <div className="map-table-frame p-2 sm:p-2.5 rounded-2xl relative">
              <span aria-hidden="true" className="brass-rivet absolute top-1.5 left-1.5 z-20" />
              <span aria-hidden="true" className="brass-rivet absolute top-1.5 right-1.5 z-20" />
              <span aria-hidden="true" className="brass-rivet absolute bottom-1.5 right-1.5 z-20" />
              <span aria-hidden="true" className="brass-rivet absolute bottom-1.5 left-1.5 z-20" />

              <div className="relative w-full aspect-video rounded-xl overflow-hidden border border-[#e9b949]/60 shadow-[inset_0_0_24px_rgba(0,0,0,0.45)] bg-[#0b1f2a]">
                <img
                  src="./assets/iran-map-board.jpg"
                  alt="Illustrated map of Iran showing six cultural and scientific regions"
                  className="w-full h-full object-cover select-none"
                />

                {/* Delicate Etched Cartographic Compass Rose Watermark (southwest sea margin) */}
                <svg
                  viewBox="0 0 80 80"
                  aria-hidden="true"
                  className="pointer-events-none absolute left-[4%] bottom-[5%] w-12 h-12 sm:w-16 sm:h-16 lg:w-20 lg:h-20 opacity-30 drop-shadow"
                >
                  <circle cx="40" cy="40" r="34" fill="none" stroke="#5D3B08" strokeWidth="1" strokeDasharray="3 3" />
                  <circle cx="40" cy="40" r="24" fill="none" stroke="#7A4E0D" strokeWidth="0.8" />
                  <polygon points="40,4 45,35 76,40 45,45 40,76 35,45 4,40 35,35" fill="#7A4E0D" fillOpacity="0.4" stroke="#5D3B08" strokeWidth="0.9" />
                  <polygon points="40,16 43,37 64,40 43,43 40,64 37,43 16,40 37,37" fill="#0D5C63" fillOpacity="0.45" />
                  <text x="40" y="13" textAnchor="middle" fill="#3B2506" fontSize="6" fontWeight="bold">N</text>
                  <circle cx="40" cy="40" r="3" fill="#E9B949" stroke="#3B2506" strokeWidth="0.8" />
                </svg>

                {/* Subtle connecting Silk Road SVG lines */}
                <svg
                  viewBox="0 0 100 100"
                  preserveAspectRatio="none"
                  className="absolute inset-0 w-full h-full pointer-events-none"
                >
                  {REGIONS.map((r) =>
                    r.neighbors.map((nId) => {
                      if (r.id > nId) return null;
                      const nb = REGIONS.find((x) => x.id === nId);
                      if (!nb) return null;
                      const bothDone =
                        progress.completedRegions.includes(r.id) &&
                        progress.completedRegions.includes(nb.id);
                      return (
                        <line
                          key={`${r.id}-${nb.id}`}
                          x1={r.mapPos.x}
                          y1={r.mapPos.y}
                          x2={nb.mapPos.x}
                          y2={nb.mapPos.y}
                          stroke={bothDone ? '#2EC4B6' : '#E9B949'}
                          strokeWidth={bothDone ? '0.65' : '0.45'}
                          strokeDasharray={bothDone ? undefined : '1.4 1.2'}
                          strokeOpacity={bothDone ? '0.9' : '0.65'}
                        />
                      );
                    })
                  )}
                </svg>

                {/* Six Region Interactive Medallion Pins */}
                {REGIONS.map((region) => {
                  const isDone = progress.completedRegions.includes(region.id);
                  const isSelected = selectedId === region.id;
                  const stars = progress.regionStars?.[region.id] || (isDone ? 3 : 0);
                  // Place Isfahan's label above its pin so it never collides horizontally with Hamadan (45%, 32%) on 390px viewports
                  const labelAbove = region.id === 'isfahan';

                  return (
                    <button
                      key={region.id}
                      type="button"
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
                        isSelected ? 'z-20' : 'z-10'
                      }`}
                    >
                      <div
                        className={`relative flex items-center transition-transform duration-200 ${
                          isSelected ? 'scale-105' : ''
                        } ${labelAbove ? 'flex-col-reverse' : 'flex-col'}`}
                      >
                        {isSelected && (
                          <>
                            <span className="hidden sm:block absolute -top-1.5 w-12 h-12 rounded-full border-2 border-[#e9b949]/75 animate-ping opacity-55 pointer-events-none" />
                            <img
                              src={avatar.image}
                              alt={avatar.name}
                              className="absolute -top-2 -right-2 sm:-top-3 sm:-right-4 w-4 h-4 sm:w-6 sm:h-6 rounded-full border-2 border-white shadow-md object-cover z-20"
                            />
                          </>
                        )}
                        <div
                          className={`w-6 h-6 sm:w-8 sm:h-8 lg:w-8 lg:h-8 xl:w-10 xl:h-10 rounded-full flex items-center justify-center border-2 shadow-xl transition overflow-hidden ${
                            isDone
                              ? 'bg-emerald-950/90 border-emerald-300 ring-2 ring-emerald-400/60'
                              : isSelected
                              ? 'bg-[#e9b949] text-[#141005] border-white ring-2 xl:ring-4 ring-[#e9b949]/45'
                              : 'bg-[#081f29]/95 text-[#8ce9df] border-[#2ec4b6] group-hover:scale-110'
                          }`}
                        >
                          {isDone ? (
                            <RegionSealSvg regionId={region.id} unlocked size={26} />
                          ) : isSelected ? (
                            <img
                              src={region.image}
                              alt={region.name}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <MapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4 xl:w-5 xl:h-5" />
                          )}
                        </div>
                        <span
                          className={`${
                            labelAbove ? 'mb-0.5 xl:mb-1' : 'mt-0.5 xl:mt-1'
                          } px-1 sm:px-2 xl:px-2.5 py-0 xl:py-0.5 rounded-md text-[8.5px] sm:text-[10px] lg:text-[9.5px] xl:text-xs font-bold whitespace-nowrap shadow-lg border leading-tight ${
                            isSelected
                              ? 'bg-[#e9b949] text-[#141005] border-white'
                              : isDone
                              ? 'bg-emerald-950/90 text-emerald-200 border-emerald-400/50'
                              : 'bg-[#07161e]/92 text-[#faf3e0] border-[#2ec4b6]/45'
                          }`}
                        >
                          {PIN_SHORT_LABELS[region.id]}
                          {isDone && (
                            <>
                              <span className="hidden sm:inline xl:hidden"> ★{stars}</span>
                              <span className="hidden xl:inline"> {'★'.repeat(stars)}</span>
                            </>
                          )}
                        </span>
                      </div>
                    </button>
                  );
                })}

                {/* Central Finale Portal on wide desktop when all 6 Seals are restored */}
                {allSixDone && (
                  <button
                    type="button"
                    onClick={() => {
                      sound.stopSpeech();
                      sound.sealUnlock();
                      onEnterFinale();
                    }}
                    style={{ left: '50%', top: '9%' }}
                    className="hidden xl:block absolute -translate-x-1/2 -translate-y-1/2 px-3.5 py-1.5 rounded-2xl bg-[#07161e]/95 text-[#fbe294] font-display font-extrabold text-sm shadow-[0_0_24px_rgba(233,185,73,0.85)] animate-pulse border-2 border-[#e9b949] hover:bg-[#0e2d3b] cursor-pointer whitespace-nowrap z-30"
                  >
                    ★ Enter Convergence Finale ★
                  </button>
                )}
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
