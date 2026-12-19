import React, { useEffect, useState } from 'react';
import { ArrowLeft, BookOpen, Droplets, Lock, Volume2 } from 'lucide-react';
import { GLOBAL_GLOSSARY, REGIONS, RELICS } from '../data/worldData';
import type { RegionId } from '../types/game';
import { sound } from '../utils/sound';
import { RegionSealSvg, RelicArtworkSvg } from './GameArtSvgs';
import { BrassDivider, PersianCorners } from './PersianFrame';

interface CodexModalProps {
  unlockedRelics: string[];
  completedRegions: RegionId[];
  showPersian: boolean;
  onBack: () => void;
}

const BONUS_ECO_FACTS = [
  {
    title: 'UNESCO Persian Qanats',
    detail:
      'Eleven Iranian Qanat systems—including Gonabad’s 2,700-year-old Kariz—use pure gravity without pumps to transport mountain water across arid basins.',
  },
  {
    title: 'Touran Biosphere Reserve',
    detail:
      'Covering over 1.4 million hectares in Semnan Province, Touran is the primary sanctuary for the critically endangered Asiatic Iranian Cheetah.',
  },
  {
    title: 'Zero-Evaporation Microclimate',
    detail:
      'Because Qanats run underground, they reduce desert evaporation dramatically while keeping drinking water cool for both villages and wildlife.',
  },
];

export const CodexModal: React.FC<CodexModalProps> = ({
  unlockedRelics,
  completedRegions,
  showPersian,
  onBack,
}) => {
  const [tab, setTab] = useState<'vocab' | 'relics' | 'regions'>('vocab');
  const hasQanatSeal = unlockedRelics.includes('relic-qanat');

  useEffect(() => {
    return () => {
      sound.stopSpeech();
    };
  }, []);

  return (
    <div className="min-h-[calc(100vh-58px)] persian-bg-pattern py-6 sm:py-8 px-3 sm:px-4">
      <div className="max-w-5xl mx-auto">
        <button
          type="button"
          onClick={() => {
            sound.stopSpeech();
            onBack();
          }}
          className="mb-5 inline-flex items-center gap-2 text-sm text-slate-300 hover:text-[#8ce9df] transition cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Return
        </button>

        <div className="glass-panel gold-border-glow rounded-2xl p-4 sm:p-8 overflow-hidden">
          <PersianCorners color="#C8922E" accent="#2EC4B6" size={22} />
          <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#faf3e0] flex items-center gap-2.5">
                <BookOpen className="w-6 h-6 sm:w-7 sm:h-7 text-[#4fe6d7] shrink-0" />
                The Living Heritage Codex
              </h2>
              <p className="text-sm text-slate-300 mt-1">
                Audio English glossary, collected Heritage Relics, and Cultural Insights unlocked during your expedition.
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5 p-1 rounded-xl bg-[#041016]/90 border border-[#e9b949]/40 shadow-inner">
              {[
                { id: 'vocab', label: 'Audio Vocabulary' },
                { id: 'relics', label: `Relics (${unlockedRelics.length}/6)` },
                { id: 'regions', label: `Regions (${completedRegions.length}/6)` },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => {
                    sound.click();
                    setTab(t.id as typeof tab);
                  }}
                  className={`px-3 sm:px-3.5 py-2 rounded-lg text-xs sm:text-sm font-bold transition cursor-pointer ${
                    tab === t.id
                      ? 'btn-brass'
                      : 'text-slate-300 hover:text-[#fbe294] hover:bg-white/5'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>
          <BrassDivider className="mb-6 opacity-75" />

          {tab === 'vocab' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {Object.values(GLOBAL_GLOSSARY).map((item) => (
                <div
                  key={item.word}
                  className="ivory-card rounded-xl p-4 transition"
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="font-display text-lg font-bold capitalize text-[#0d5c63]">
                      {item.word}
                    </span>
                    <button
                      type="button"
                      onClick={() => sound.speak(`${item.word}. ${item.example}`)}
                      className="p-1.5 rounded-lg bg-[#0d5c63] text-[#fef3c7] hover:brightness-110 transition cursor-pointer"
                      title="Listen to English pronunciation"
                      aria-label={`Listen to ${item.word} pronunciation`}
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  </div>
                  <p className="text-sm text-[#1a2b33] leading-relaxed mb-2 font-medium">
                    {item.definition}
                  </p>
                  <p className="text-xs italic text-[#475569] mb-2">
                    “{item.example}”
                  </p>
                  {showPersian && (
                    <div className="font-persian text-xs font-bold text-[#784b0a] bg-[#e9b949]/25 rounded-md px-2.5 py-1 inline-block">
                      {item.persian}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {tab === 'relics' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {RELICS.map((r) => {
                  const owned = unlockedRelics.includes(r.id);
                  return (
                    <div
                      key={r.id}
                      className={`rounded-xl p-5 border transition ${
                        owned
                          ? 'bg-[#0e2a36] border-[#e9b949]/60 shadow-md'
                          : 'bg-[#081820]/60 border-white/10 opacity-75'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-3">
                        <RelicArtworkSvg relicId={r.id} owned={owned} size={46} />
                        <span className="text-[11px] font-bold uppercase px-2 py-0.5 rounded-full bg-white/10 text-slate-200">
                          {owned ? 'Unlocked' : 'Locked'}
                        </span>
                      </div>
                      <h3 className="font-display font-bold text-base text-[#faf3e0]">
                        {r.name}
                      </h3>
                      {showPersian && (
                        <div className="font-persian text-xs text-[#8ce9df] mt-0.5">
                          {r.persianTitle}
                        </div>
                      )}
                      <div className="mt-2 text-xs font-semibold text-[#fbe294]">
                        Power: {r.powerTitle}
                      </div>
                      <p className="mt-1 text-xs text-slate-300 leading-relaxed">
                        {r.powerDescription}
                      </p>
                    </div>
                  );
                })}
              </div>

              {/* Bonus Eco-Facts Unlocked by Emerald Qanat Seal */}
              <div
                className={`rounded-2xl p-5 border ${
                  hasQanatSeal
                    ? 'bg-[#0b2a29]/90 border-[#52b788]/55'
                    : 'bg-[#07161e]/80 border-white/10'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2 font-display font-bold text-base text-[#8ce9df]">
                    {hasQanatSeal ? (
                      <Droplets className="w-5 h-5 text-emerald-300" />
                    ) : (
                      <Lock className="w-4 h-4 text-slate-400" />
                    )}
                    Bonus Eco-Facts Archive (Emerald Qanat Seal)
                  </div>
                  <span className="text-[11px] font-bold uppercase px-2.5 py-0.5 rounded-full bg-white/10 text-emerald-200">
                    {hasQanatSeal ? 'Unlocked' : 'Complete Touran Reserve to Unlock'}
                  </span>
                </div>

                {hasQanatSeal ? (
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {BONUS_ECO_FACTS.map((fact) => (
                      <div
                        key={fact.title}
                        className="p-3.5 rounded-xl bg-[#071920] border border-emerald-400/30 space-y-1"
                      >
                        <div className="text-xs font-bold text-[#fbe294]">{fact.title}</div>
                        <p className="text-xs text-slate-200 leading-relaxed">{fact.detail}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-slate-300">
                    Restore the Qanat &amp; Cheetah corridor in Touran Reserve to unlock 3 bonus UNESCO conservation insights here and eliminate travel energy fatigue on the map.
                  </p>
                )}
              </div>
            </div>
          )}

          {tab === 'regions' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {REGIONS.map((reg) => {
                const done = completedRegions.includes(reg.id);
                return (
                  <div
                    key={reg.id}
                    className={`rounded-xl p-4 border ${
                      done
                        ? 'bg-[#0d2834] border-[#2ec4b6]/45'
                        : 'bg-[#081a23]/75 border-white/10'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <div className="font-display font-bold text-base sm:text-lg text-[#faf3e0] flex items-center gap-2.5 min-w-0">
                        <RegionSealSvg regionId={reg.id} unlocked={done} size={32} />
                        <span className="truncate">{reg.name}</span>
                      </div>
                      <span
                        className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full shrink-0 ${
                          done
                            ? 'bg-[#52b788]/20 text-[#86efac]'
                            : 'bg-white/10 text-slate-300'
                        }`}
                      >
                        {done ? 'Seal Restored' : 'Pending'}
                      </span>
                    </div>
                    <div className="text-xs font-semibold text-[#8ce9df] mb-2">
                      {reg.subtitle} • {reg.scholarOrSymbol}
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      {reg.culturalTakeaway}
                    </p>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
