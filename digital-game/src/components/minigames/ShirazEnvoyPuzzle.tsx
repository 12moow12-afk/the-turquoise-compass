import React, { useState } from 'react';
import { ArrowDown, ArrowUp, CheckCircle2, HeartHandshake, HelpCircle, Volume2 } from 'lucide-react';
import { SHIRAZ_DATA } from '../../data/puzzlesData';
import type { RegionCompletionResult } from '../../types/game';
import { sound } from '../../utils/sound';
import { GlossaryText } from '../GlossaryText';
import { BrassRivets, NpcPortraitSvg, StageRibbon } from '../GameArtSvgs';

interface Props {
  showPersian: boolean;
  hasPrecisionRelic?: boolean;
  onComplete: (result: RegionCompletionResult) => void;
}

export const ShirazEnvoyPuzzle: React.FC<Props> = ({
  showPersian,
  hasPrecisionRelic = false,
  onComplete,
}) => {
  const [stage, setStage] = useState<'dialogue' | 'poetry'>('dialogue');
  const [turn, setTurn] = useState(0);
  const [trust, setTrust] = useState(20);
  const [visitorReply, setVisitorReply] = useState<{ text: string; good: boolean } | null>(null);
  const [mistakes, setMistakes] = useState(0);
  const [relicUsed, setRelicUsed] = useState(false);

  const [lines, setLines] = useState([
    SHIRAZ_DATA.baniAdamLines[2],
    SHIRAZ_DATA.baniAdamLines[0],
    SHIRAZ_DATA.baniAdamLines[3],
    SHIRAZ_DATA.baniAdamLines[1],
  ]);
  const [selectedSwapIdx, setSelectedSwapIdx] = useState<number | null>(null);
  const [poemErr, setPoemErr] = useState<string | null>(null);
  const isPoemSolved = lines.every((l, i) => l.id === SHIRAZ_DATA.baniAdamLines[i].id);

  const currentTurn = SHIRAZ_DATA.dialogueTurns[turn];

  const handleChooseReply = (idx: number) => {
    const ch = currentTurn.choices[idx];
    const isGood = ch.trustDelta >= 25;
    if (isGood) {
      sound.success();
    } else {
      sound.error();
      setMistakes((m) => m + 1);
    }
    setTrust((t) => Math.min(100, t + ch.trustDelta));
    setVisitorReply({ text: ch.reply, good: isGood });
  };

  const handleNextTurn = () => {
    sound.stopSpeech();
    sound.click();
    setVisitorReply(null);
    if (turn + 1 < SHIRAZ_DATA.dialogueTurns.length) {
      setTurn((t) => t + 1);
    } else {
      setStage('poetry');
    }
  };

  const swapLine = (idx: number, dir: -1 | 1) => {
    const target = idx + dir;
    if (target < 0 || target >= lines.length) return;
    sound.snap();
    setPoemErr(null);
    setSelectedSwapIdx(null);
    const next = [...lines];
    [next[idx], next[target]] = [next[target], next[idx]];
    setLines(next);
  };

  const handleLineClickSwap = (idx: number) => {
    setPoemErr(null);
    if (selectedSwapIdx === null) {
      sound.click();
      setSelectedSwapIdx(idx);
    } else if (selectedSwapIdx === idx) {
      sound.click();
      setSelectedSwapIdx(null);
    } else {
      sound.snap();
      const next = [...lines];
      [next[selectedSwapIdx], next[idx]] = [next[idx], next[selectedSwapIdx]];
      setLines(next);
      setSelectedSwapIdx(null);
    }
  };

  const handleUseStarRingPoetry = () => {
    if (relicUsed) return;
    const mismatchIdx = lines.findIndex((l, i) => l.id !== SHIRAZ_DATA.baniAdamLines[i].id);
    if (mismatchIdx === -1) {
      setRelicUsed(true);
      return;
    }
    const targetId = SHIRAZ_DATA.baniAdamLines[mismatchIdx].id;
    const currentPos = lines.findIndex((l) => l.id === targetId);
    if (currentPos !== -1) {
      sound.snap();
      const next = [...lines];
      [next[mismatchIdx], next[currentPos]] = [next[currentPos], next[mismatchIdx]];
      setLines(next);
      setSelectedSwapIdx(null);
      setPoemErr(null);
    }
    setRelicUsed(true);
  };

  const handleVerifyPoem = () => {
    const ordered = lines.every(
      (l, i) => l.id === SHIRAZ_DATA.baniAdamLines[i].id
    );
    if (ordered) {
      sound.stopSpeech();
      sound.sealUnlock();
      const starsEarned = mistakes === 0 ? 3 : mistakes <= 2 ? 2 : 1;
      onComplete({
        regionId: 'shiraz',
        wisdomEarned: 80 + Math.round(trust / 4),
        competencyBonuses: {
          civicEmpathy: 22,
          fluency: 22,
          culturalWisdom: 15,
        },
        summaryHighlight: `You built ${trust}% Cultural Trust with an international journalist and reconstructed Saadi’s Bani Adam!`,
        perfectRun: mistakes === 0 && trust >= 85,
        starsEarned,
      });
    } else {
      sound.error();
      setMistakes((m) => m + 1);
      setPoemErr(
        'Check the rhyme and meaning! Read aloud: "whole / soul" first, then "pain / remain".'
      );
    }
  };

  return (
    <div className="space-y-3.5">
      <StageRibbon
        steps={[
          {
            label: 'Cultural Envoy Dialogue',
            active: stage === 'dialogue',
            done: stage === 'poetry',
          },
          {
            label: 'Saadi’s Bani Adam Verse',
            active: stage === 'poetry',
            done: false,
          },
        ]}
      />

      {stage === 'dialogue' ? (
        /* Twilight rose-and-cypress diplomatic correspondence enclosure */
        <div className="relative rounded-2xl p-1.5 bg-[radial-gradient(circle_at_90%_12%,rgba(225,29,72,0.22),transparent_42%),linear-gradient(155deg,#2d1930_0%,#11292d_55%,#091c22_100%)] border-2 border-[#d4a342]/75 shadow-[0_18px_38px_rgba(0,0,0,0.5)]">
          <div className="relative parchment-panel rounded-xl p-4 sm:p-6 space-y-4 overflow-hidden">
            <BrassRivets />
            <div className="flex flex-wrap items-center justify-between gap-3 pb-2.5 border-b border-[#c99738]/40">
              <div className="flex items-center gap-2 text-[#9a6312] font-extrabold text-sm">
                <HeartHandshake className="w-5 h-5 text-[#9f1239]" />
                Diplomatic Correspondence • Exchange {turn + 1}/{SHIRAZ_DATA.dialogueTurns.length}
              </div>
              <div className="flex items-center gap-2.5 bg-[linear-gradient(180deg,#1e1828,#0b1f27)] px-3.5 py-1.5 rounded-full border border-[#e9b949]/65 shadow-inner">
                <span className="text-xs font-bold text-[#fbe294]">
                  Cultural Trust: {trust}%
                </span>
                <div className="w-24 h-2.5 rounded-full bg-black/45 border border-[#e9b949]/35 p-[1px] overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#f43f5e] via-[#f4a261] to-[#2ec4b6] transition-all duration-500"
                    style={{ width: `${trust}%` }}
                  />
                </div>
              </div>
            </div>

            <div className="relative p-4 rounded-xl ivory-card border-2 border-[#d4a64a]/80 border-l-4 border-l-[#9f1239] flex items-start justify-between gap-3 shadow-md">
              <NpcPortraitSvg who="elena" />
              <div className="flex-1 min-w-0">
                <div className="text-[10.5px] font-extrabold uppercase tracking-[0.14em] text-[#9f1239] mb-1">
                  Elena Vance • International Travel Journalist
                </div>
                <p className="text-sm sm:text-base text-[#132229] leading-relaxed font-medium">
                  <GlossaryText text={currentTurn.visitorLine} showPersian={showPersian} />
                </p>
              </div>
              <button
                type="button"
                onClick={() => sound.speak(currentTurn.visitorLine)}
                className="btn-turquoise p-2 rounded-lg shrink-0 cursor-pointer"
                aria-label="Listen to Elena Vance"
                title="Listen to Elena Vance"
              >
                <Volume2 className="w-4 h-4" />
              </button>
            </div>

            {!visitorReply ? (
              <div className="space-y-2">
                {currentTurn.choices.map((ch, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleChooseReply(idx)}
                    className="w-full text-left p-3.5 rounded-xl bg-[linear-gradient(180deg,#fffef9,#f8eed8)] hover:bg-[linear-gradient(180deg,#f3fcfb,#e3f6f4)] border-2 border-[#c8922e]/55 hover:border-[#0d5c63] text-sm font-semibold text-[#0c2630] transition cursor-pointer shadow-[0_3px_10px_rgba(120,75,10,0.1)] flex items-start gap-3"
                  >
                    <span
                      aria-hidden="true"
                      className="w-2 h-2 rotate-45 bg-[#9f1239] mt-1.5 shrink-0"
                    />
                    <span>{ch.text}</span>
                  </button>
                ))}
              </div>
            ) : (
              <div className="space-y-3">
                <div
                  className={`p-4 rounded-xl border-2 text-sm shadow-inner ${
                    visitorReply.good
                      ? 'bg-[linear-gradient(155deg,#0c3b36,#072421)] border-[#2ec4b6] text-emerald-50'
                      : 'bg-[linear-gradient(155deg,#451a03,#2a1003)] border-[#e9b949] text-amber-100'
                  }`}
                >
                  Elena says: “{visitorReply.text}”
                </div>
                <button
                  type="button"
                  onClick={handleNextTurn}
                  className="btn-brass px-6 py-2.5 rounded-xl font-extrabold text-sm cursor-pointer"
                >
                  {turn + 1 < SHIRAZ_DATA.dialogueTurns.length
                    ? 'Continue Conversation'
                    : 'Proceed to Saadi Poetry Bridge'}
                </button>
              </div>
            )}
          </div>
        </div>
      ) : (
        /* Ornate Illuminated Gold Manuscript Panel with Shamseh emblem */
        <div className="relative rounded-2xl p-2 bg-[radial-gradient(circle_at_12%_10%,rgba(225,29,72,0.22),transparent_40%),radial-gradient(circle_at_88%_90%,rgba(22,163,74,0.2),transparent_42%),linear-gradient(155deg,#2b172c_0%,#0b272c_100%)] border-2 border-[#e9b949]/80 shadow-[0_20px_44px_rgba(0,0,0,0.55)]">
          <div className="relative parchment-panel rounded-xl p-4 sm:p-6 space-y-4 ring-2 ring-inset ring-[#b47b19]/50 overflow-hidden">
            <BrassRivets />
            {/* Decorative Shamseh Top Crest */}
            <div className="flex flex-col items-center gap-1.5">
              <svg viewBox="0 0 120 26" aria-hidden="true" className="w-32 h-7 opacity-90">
                <line x1="2" y1="13" x2="42" y2="13" stroke="#C8922E" strokeWidth="1.2" />
                <line x1="78" y1="13" x2="118" y2="13" stroke="#C8922E" strokeWidth="1.2" />
                <polygon points="60,2 67,10 76,13 67,16 60,24 53,16 44,13 53,10" fill="#0D5C63" stroke="#E9B949" strokeWidth="1.4" strokeLinejoin="round" />
                <circle cx="60" cy="13" r="3.2" fill="#FBE294" />
              </svg>
              <div className="text-center text-[10.5px] font-extrabold tracking-[0.26em] text-[#9a6312] uppercase">
                Golestan Illuminated Poetry Folio
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#c99738]/45 pb-3">
              <div>
                <h3 className="font-display text-xl font-bold text-[#09212c]">
                  Saadi’s Universal Verse: Bani Adam
                </h3>
                <p className="text-xs text-[#314650] mt-0.5 font-medium">
                  Click any two lines to swap them, or use the Up / Down arrows, to put the four English lines in true rhythmic order.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {hasPrecisionRelic && (
                  <button
                    type="button"
                    disabled={relicUsed}
                    onClick={handleUseStarRingPoetry}
                    className="text-xs font-extrabold text-[#9a6312] disabled:text-emerald-800 inline-flex items-center gap-1 hover:underline disabled:no-underline cursor-pointer disabled:cursor-default"
                  >
                    <HelpCircle className="w-3.5 h-3.5" />
                    {relicUsed ? 'Star Ring Applied ✓' : 'Use Star Ring (Place 1 Line)'}
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => sound.speakSequence(lines.map((l) => l.text))}
                  className="btn-turquoise px-3.5 py-2 rounded-xl text-xs font-extrabold flex items-center gap-1.5 cursor-pointer"
                >
                  <Volume2 className="w-4 h-4" />
                  Read Current Order
                </button>
              </div>
            </div>

            <div className="space-y-2.5 p-2 sm:p-3 rounded-xl bg-[#784b0a]/[0.07] border border-[#c8922e]/40 shadow-inner">
              {lines.map((line, idx) => {
                const isSelected = selectedSwapIdx === idx;
                const isExactSpot = line.id === SHIRAZ_DATA.baniAdamLines[idx].id;
                return (
                  <div
                    key={line.id}
                    className={`p-3 sm:p-3.5 rounded-xl border-2 flex items-center justify-between gap-2 sm:gap-3 shadow-sm transition ${
                      isSelected
                        ? 'bg-[linear-gradient(155deg,#0f4c52,#07272c)] text-[#fef3c7] border-[#e9b949] shadow-[0_6px_16px_rgba(7,39,44,0.35)]'
                        : isExactSpot
                        ? 'bg-[linear-gradient(155deg,#ecfdf5,#d7f5e8)] border-emerald-600/70 text-[#09212c]'
                        : 'bg-[linear-gradient(180deg,#fffef9,#f8eed8)] border-[#c99738]/60 text-[#09212c] hover:border-[#0d5c63]'
                    }`}
                  >
                    <button
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => handleLineClickSwap(idx)}
                      className="flex-1 min-w-0 text-left flex items-center gap-2.5 sm:gap-3 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e9b949] rounded-lg"
                    >
                      <span
                        className={`w-7 h-7 rounded-full border font-extrabold text-xs flex items-center justify-center shrink-0 shadow-sm ${
                          isSelected
                            ? 'bg-[#e9b949] border-[#fef3c7] text-[#141005]'
                            : isExactSpot
                            ? 'bg-emerald-700 border-emerald-300 text-[#fef3c7]'
                            : 'bg-[#0d5c63] border-[#e9b949]/60 text-[#fef3c7]'
                        }`}
                      >
                        {idx + 1}
                      </span>
                      <span className="font-display text-sm sm:text-base font-bold leading-snug">
                        {line.text}
                      </span>
                    </button>
                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        disabled={idx === 0}
                        onClick={() => swapLine(idx, -1)}
                        className={`p-1.5 rounded-lg disabled:opacity-30 cursor-pointer transition ${
                          isSelected
                            ? 'bg-white/15 hover:bg-white/25 text-[#fef3c7]'
                            : 'bg-[#0d5c63]/12 hover:bg-[#0d5c63]/25 text-[#09212c]'
                        }`}
                        aria-label={`Move line ${idx + 1} up`}
                      >
                        <ArrowUp className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        disabled={idx === lines.length - 1}
                        onClick={() => swapLine(idx, 1)}
                        className={`p-1.5 rounded-lg disabled:opacity-30 cursor-pointer transition ${
                          isSelected
                            ? 'bg-white/15 hover:bg-white/25 text-[#fef3c7]'
                            : 'bg-[#0d5c63]/12 hover:bg-[#0d5c63]/25 text-[#09212c]'
                        }`}
                        aria-label={`Move line ${idx + 1} down`}
                      >
                        <ArrowDown className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {isPoemSolved && (
              <div
                dir="rtl"
                className="relative font-persian text-center px-5 py-4 rounded-xl bg-[radial-gradient(circle_at_50%_50%,#144552_0%,#061b24_75%)] text-[#fbe294] border-2 border-[#e9b949] text-base sm:text-lg font-bold shadow-[0_0_24px_rgba(233,185,73,0.32),inset_0_1px_0_rgba(254,243,199,0.28)]"
              >
                <BrassRivets className="w-1 h-1" />
                بنی‌آدم اعضای یکدیگرند • که در آفرینش ز یک گوهرند
              </div>
            )}

            {poemErr && (
              <div className="p-3 rounded-xl bg-rose-100 border border-rose-500 text-xs font-bold text-rose-900">
                {poemErr}
              </div>
            )}

            <button
              type="button"
              onClick={handleVerifyPoem}
              className="btn-turquoise w-full py-3.5 rounded-xl font-extrabold text-sm flex items-center justify-center gap-2 cursor-pointer"
            >
              <CheckCircle2 className="w-4 h-4" />
              Share Saadi’s Message &amp; Claim Shiraz Seal
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
