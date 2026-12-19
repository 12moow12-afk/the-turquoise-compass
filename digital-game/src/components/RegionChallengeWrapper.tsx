import React, { useEffect, useState } from 'react';
import { ArrowLeft, Sparkles, Star } from 'lucide-react';
import { REGIONS, RELICS } from '../data/worldData';
import type { RegionCompletionResult, RegionId } from '../types/game';
import { sound } from '../utils/sound';
import { BrassRivets, RegionSealSvg, RelicArtworkSvg } from './GameArtSvgs';
import { PersianCorners } from './PersianFrame';
import { IsfahanArtPuzzle } from './minigames/IsfahanArtPuzzle';
import { HamadanHealingPuzzle } from './minigames/HamadanHealingPuzzle';
import { MaraghehAstrolabePuzzle } from './minigames/MaraghehAstrolabePuzzle';
import { TouranEcoPuzzle } from './minigames/TouranEcoPuzzle';
import { ShirazEnvoyPuzzle } from './minigames/ShirazEnvoyPuzzle';
import { TehranMediaPuzzle } from './minigames/TehranMediaPuzzle';

interface RegionChallengeWrapperProps {
  regionId: RegionId;
  showPersian: boolean;
  unlockedRelics: string[];
  onBackToMap: () => void;
  onFinishRegion: (result: RegionCompletionResult) => void;
}

export const RegionChallengeWrapper: React.FC<RegionChallengeWrapperProps> = ({
  regionId,
  showPersian,
  unlockedRelics,
  onBackToMap,
  onFinishRegion,
}) => {
  const [completion, setCompletion] = useState<
    (RegionCompletionResult & { relicNotes: string[] }) | null
  >(null);

  useEffect(() => {
    return () => {
      sound.stopSpeech();
    };
  }, []);

  const region = REGIONS.find((r) => r.id === regionId) || REGIONS[0];
  const rewardRelic = RELICS.find((r) => r.regionId === regionId);

  const hasTileRelic = unlockedRelics.includes('relic-tile');
  const hasStarRingRelic = unlockedRelics.includes('relic-astrolabe');
  const hasScrollRelic = unlockedRelics.includes('relic-scroll');

  const activeChallengeRelics = [
    hasTileRelic && { id: 'relic-tile', label: 'Artisan Eye (+15 Wisdom on 3★)' },
    hasStarRingRelic && { id: 'relic-astrolabe', label: 'Precision Sight (1 Clue Reveal)' },
    hasScrollRelic && { id: 'relic-scroll', label: 'Envoy Grace (+5 Empathy)' },
  ].filter(Boolean) as { id: string; label: string }[];

  const handleRegionComplete = (rawResult: RegionCompletionResult) => {
    sound.stopSpeech();
    const stars = rawResult.starsEarned ?? (rawResult.perfectRun ? 3 : 2);
    let wisdomEarned = rawResult.wisdomEarned;
    const competencyBonuses = { ...rawResult.competencyBonuses };
    const relicNotes: string[] = [];

    if (hasTileRelic && rawResult.perfectRun && rawResult.regionId !== 'isfahan') {
      wisdomEarned += 15;
      relicNotes.push('Lapis Girih Compass (+15 Wisdom)');
    }
    if (hasScrollRelic && rawResult.regionId !== 'shiraz') {
      competencyBonuses.civicEmpathy = (competencyBonuses.civicEmpathy || 0) + 5;
      relicNotes.push('Scroll of Bani Adam (+5 Empathy)');
    }

    setCompletion({
      ...rawResult,
      starsEarned: stars,
      wisdomEarned,
      competencyBonuses,
      relicNotes,
    });
  };

  return (
    <div className="min-h-[calc(100vh-58px)] persian-bg-pattern py-3.5 sm:py-5 px-3 sm:px-4">
      <div className="max-w-6xl mx-auto space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => {
              sound.stopSpeech();
              sound.click();
              onBackToMap();
            }}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold px-3 py-1.5 rounded-lg bg-[#081f29]/85 border border-[#e9b949]/30 text-[#e8eff2] hover:border-[#2ec4b6] hover:text-[#8ce9df] transition cursor-pointer shadow-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            Return to Map
          </button>
          <span className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-wider px-3.5 py-1.5 rounded-full bg-[linear-gradient(180deg,rgba(13,92,99,0.55),rgba(6,34,42,0.85))] border border-[#e9b949]/45 text-[#fbe294] shadow-[inset_0_1px_0_rgba(254,243,199,0.22)]">
            <span
              aria-hidden="true"
              className="w-2 h-2 rounded-full shadow-[0_0_8px_currentColor]"
              style={{ backgroundColor: region.accentColor, color: region.accentColor }}
            />
            {region.cardCodePrefix} • {region.sealName}
          </span>
        </div>

        {/* Region Banner with Sculpted Brass Molding & Jewel-Cradled Seal */}
        <div className="glass-panel gold-border-glow rounded-2xl overflow-hidden shadow-[0_24px_60px_rgba(0,0,0,0.65)]">
          <PersianCorners color="#E9B949" size={18} />
          <div className="relative min-h-[7.25rem] sm:min-h-[8rem] flex items-center">
            <img
              src={region.image}
              alt={region.name}
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#041219]/96 via-[#051822]/86 to-[#05141b]/42" />
            <div
              aria-hidden="true"
              className="absolute inset-0"
              style={{
                background: `radial-gradient(circle at 12% 50%, ${region.accentColor}26 0%, transparent 45%)`,
              }}
            />
            <div className="relative z-10 w-full px-4 py-3.5 sm:px-6 sm:py-4 flex items-center gap-3.5 sm:gap-4">
              <div
                className="relative p-1.5 rounded-full border border-[#fbe294]/65 bg-[#05151d]/80 shrink-0"
                style={{
                  boxShadow: `0 0 22px ${region.accentColor}44, inset 0 1px 0 rgba(254,243,199,0.3)`,
                }}
              >
                <RegionSealSvg regionId={region.id} unlocked size={50} />
              </div>
              <div className="min-w-0">
                <div className="text-[10.5px] sm:text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#fbe294] drop-shadow">
                  {region.scholarOrSymbol}
                </div>
                <h2 className="font-display text-lg sm:text-2xl font-bold text-[#faf3e0] drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)] leading-tight mt-0.5">
                  {region.name}: {region.subtitle}
                </h2>
                <p className="text-[11px] sm:text-xs font-medium text-[#8ce9df] mt-0.5 drop-shadow">
                  {region.modernHook}
                </p>
              </div>
            </div>
          </div>

          {/* Sculpted Burnished Brass Molding Bar */}
          <div
            aria-hidden="true"
            className="h-1.5 w-full bg-[linear-gradient(90deg,#6b4308_0%,#e9b949_24%,#fef3c7_50%,#e9b949_76%,#6b4308_100%)] shadow-[0_2px_8px_rgba(0,0,0,0.45)]"
          />

          {!completion && activeChallengeRelics.length > 0 && (
            <div className="px-4 sm:px-6 py-2 bg-[linear-gradient(180deg,#08202b_0%,#05141b_100%)] border-b border-[#e9b949]/30 flex flex-wrap items-center gap-2">
              <span className="text-[10.5px] font-extrabold uppercase tracking-[0.14em] text-[#e9b949]">
                Active Relics:
              </span>
              {activeChallengeRelics.map((rel) => (
                <span
                  key={rel.id}
                  className="inline-flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#132f3d]/80 border border-[#e9b949]/40 text-[#fbe294] shadow-[inset_0_1px_0_rgba(254,243,199,0.16)]"
                >
                  <RelicArtworkSvg relicId={rel.id} owned size={16} />
                  {rel.label}
                </span>
              ))}
            </div>
          )}

          <div className="p-3.5 sm:p-5 bg-[radial-gradient(circle_at_50%_0%,rgba(46,196,182,0.06),transparent_60%)]">
            {!completion ? (
              <>
                {regionId === 'isfahan' && (
                  <IsfahanArtPuzzle
                    showPersian={showPersian}
                    hasPrecisionRelic={hasStarRingRelic}
                    onComplete={handleRegionComplete}
                  />
                )}
                {regionId === 'hamadan' && (
                  <HamadanHealingPuzzle
                    showPersian={showPersian}
                    hasPrecisionRelic={hasStarRingRelic}
                    onComplete={handleRegionComplete}
                  />
                )}
                {regionId === 'maragheh' && (
                  <MaraghehAstrolabePuzzle
                    showPersian={showPersian}
                    hasPrecisionRelic={hasStarRingRelic}
                    onComplete={handleRegionComplete}
                  />
                )}
                {regionId === 'touran' && (
                  <TouranEcoPuzzle
                    showPersian={showPersian}
                    hasPrecisionRelic={hasStarRingRelic}
                    onComplete={handleRegionComplete}
                  />
                )}
                {regionId === 'shiraz' && (
                  <ShirazEnvoyPuzzle
                    showPersian={showPersian}
                    hasPrecisionRelic={hasStarRingRelic}
                    onComplete={handleRegionComplete}
                  />
                )}
                {regionId === 'tehran' && (
                  <TehranMediaPuzzle
                    showPersian={showPersian}
                    hasPrecisionRelic={hasStarRingRelic}
                    onComplete={handleRegionComplete}
                  />
                )}
              </>
            ) : (
              <div className="relative text-center py-8 px-4 sm:px-6 space-y-5 rounded-2xl border border-[#e9b949]/35 bg-[radial-gradient(circle_at_50%_20%,rgba(233,185,73,0.16),rgba(6,24,33,0.85)_58%)] overflow-hidden">
                <BrassRivets />
                <div className="relative w-28 h-28 mx-auto flex items-center justify-center">
                  <span className="absolute inset-0 rounded-full border-2 border-[#e9b949] animate-pulse-ring" />
                  <span className="absolute inset-2 rounded-full border border-[#2ec4b6]/50" />
                  <RegionSealSvg regionId={regionId} unlocked size={92} />
                </div>
                <div>
                  <div className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#fbe294] flex items-center justify-center gap-1.5">
                    <Sparkles className="w-4 h-4 text-[#e9b949]" />
                    {region.sealName} Restored!
                  </div>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#faf3e0] mt-1">
                    Mission Accomplished in {region.name}!
                  </h3>
                  <div
                    className="inline-flex items-center justify-center gap-2 mt-3 px-4 py-1.5 rounded-full bg-[#061820]/80 border border-[#e9b949]/35 shadow-inner"
                    aria-label={`${completion.starsEarned || 3} out of 3 stars earned`}
                  >
                    {[1, 2, 3].map((n) => {
                      const earned = n <= (completion.starsEarned || 3);
                      return (
                        <Star
                          key={n}
                          className={`w-6 h-6 ${
                            earned
                              ? 'text-[#fbe294] fill-[#e9b949] drop-shadow-[0_0_8px_rgba(233,185,73,0.75)]'
                              : 'text-slate-600'
                          }`}
                        />
                      );
                    })}
                  </div>
                </div>

                <p className="text-sm text-slate-200 max-w-xl mx-auto leading-relaxed">
                  {completion.summaryHighlight}
                </p>

                <div className="relative max-w-xl mx-auto parchment-panel rounded-xl p-4 pl-5 text-left space-y-1 border-l-4 border-l-[#b47b19]">
                  <BrassRivets />
                  <div className="text-[11px] font-extrabold tracking-wider text-[#9a6312] uppercase">
                    Cultural &amp; Scientific Takeaway
                  </div>
                  <p className="text-xs sm:text-sm text-[#16242b] font-medium leading-relaxed">
                    {region.culturalTakeaway}
                  </p>
                </div>

                <div className="flex flex-wrap justify-center gap-3 text-sm font-bold">
                  <span className="px-4 py-2 rounded-xl bg-[#e9b949]/15 border border-[#e9b949]/50 text-[#fbe294] shadow-[inset_0_1px_0_rgba(254,243,199,0.2)]">
                    +{completion.wisdomEarned} Wisdom
                  </span>
                  {rewardRelic && (
                    <span className="px-4 py-2 rounded-xl bg-[#2ec4b6]/15 border border-[#2ec4b6]/50 text-[#8ce9df] flex items-center gap-2 shadow-[inset_0_1px_0_rgba(140,233,223,0.2)]">
                      <RelicArtworkSvg relicId={rewardRelic.id} owned size={24} />
                      Relic Unlocked: {rewardRelic.name}
                    </span>
                  )}
                  {completion.relicNotes.map((note) => (
                    <span
                      key={note}
                      className="px-3.5 py-2 rounded-xl bg-emerald-500/15 border border-emerald-400/45 text-emerald-200 text-xs flex items-center"
                    >
                      ✦ {note}
                    </span>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => {
                    sound.stopSpeech();
                    sound.click();
                    onFinishRegion(completion);
                  }}
                  className="btn-turquoise px-8 py-3.5 rounded-xl font-extrabold text-sm transition cursor-pointer"
                >
                  Collect Seal &amp; Return to Map
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
