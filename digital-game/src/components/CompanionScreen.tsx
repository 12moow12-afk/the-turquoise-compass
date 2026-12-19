import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  Dice5,
  Play,
  QrCode,
  RotateCcw,
  Search,
  Volume2,
  X,
} from 'lucide-react';
import { COMPANION_CARDS } from '../data/companionData';
import { sound } from '../utils/sound';
import { PersianCorners } from './PersianFrame';

interface CompanionScreenProps {
  onBack: () => void;
}

const CompanionDieSvg: React.FC<{ value: number; rolling: boolean }> = ({
  value,
  rolling,
}) => {
  const pipMap: Record<number, [number, number][]> = {
    1: [[50, 50]],
    2: [
      [28, 28],
      [72, 72],
    ],
    3: [
      [28, 28],
      [50, 50],
      [72, 72],
    ],
    4: [
      [28, 28],
      [72, 28],
      [28, 72],
      [72, 72],
    ],
    5: [
      [28, 28],
      [72, 28],
      [50, 50],
      [28, 72],
      [72, 72],
    ],
    6: [
      [28, 24],
      [72, 24],
      [28, 50],
      [72, 50],
      [28, 76],
      [72, 76],
    ],
  };
  const pips = pipMap[value] || pipMap[1];

  return (
    <svg
      viewBox="0 0 100 100"
      className={`w-12 h-12 mx-auto my-1.5 drop-shadow-[0_6px_12px_rgba(0,0,0,0.55)] transition-transform duration-200 ${
        rolling ? 'animate-spin scale-110' : ''
      }`}
      aria-label={`Compass Die showing ${value}`}
    >
      <defs>
        <linearGradient id="cmp-die-brass" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFF2C2" />
          <stop offset="50%" stopColor="#E9B949" />
          <stop offset="100%" stopColor="#8A5A0C" />
        </linearGradient>
        <radialGradient id="cmp-die-face" cx="35%" cy="28%" r="75%" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#164253" />
          <stop offset="68%" stopColor="#0A222D" />
          <stop offset="100%" stopColor="#041118" />
        </radialGradient>
      </defs>
      <rect
        x="5"
        y="5"
        width="90"
        height="90"
        rx="20"
        fill="url(#cmp-die-face)"
        stroke="url(#cmp-die-brass)"
        strokeWidth="5.5"
      />
      <rect
        x="12.5"
        y="12.5"
        width="75"
        height="75"
        rx="14"
        fill="none"
        stroke="#2EC4B6"
        strokeOpacity="0.5"
        strokeWidth="1.8"
      />
      {pips.map(([cx, cy], i) => (
        <g key={i}>
          <circle cx={cx} cy={cy + 1.2} r="8.2" fill="rgba(0,0,0,0.45)" />
          <circle
            cx={cx}
            cy={cy}
            r="7.8"
            fill={value === 6 ? '#3AE0D0' : '#FBE294'}
            stroke={value === 6 ? '#095C5B' : '#9A6814'}
            strokeWidth="1.2"
          />
          <circle cx={cx - 2.3} cy={cy - 2.3} r="2.2" fill="rgba(255,255,255,0.68)" />
        </g>
      ))}
    </svg>
  );
};

export const CompanionScreen: React.FC<CompanionScreenProps> = ({ onBack }) => {
  const [query, setQuery] = useState('');
  const [selectedCode, setSelectedCode] = useState(COMPANION_CARDS[0].code);
  const [showAnswer, setShowAnswer] = useState(false);

  // Digital Dice & Debate Timer for tabletop play
  const [diceVal, setDiceVal] = useState(4);
  const [diceRolling, setDiceRolling] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(60);
  const [timerRunning, setTimerRunning] = useState(false);

  const rollIntervalRef = useRef<number | null>(null);
  const rollTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (rollIntervalRef.current !== null) window.clearInterval(rollIntervalRef.current);
      if (rollTimeoutRef.current !== null) window.clearTimeout(rollTimeoutRef.current);
      sound.stopSpeech();
    };
  }, []);

  useEffect(() => {
    if (!timerRunning) return;
    if (secondsLeft <= 0) {
      setTimerRunning(false);
      sound.error();
      return;
    }
    const id = window.setTimeout(() => setSecondsLeft((s) => s - 1), 1000);
    return () => window.clearTimeout(id);
  }, [timerRunning, secondsLeft]);

  const normalizedQuery = query.trim().toLowerCase();
  const filtered = COMPANION_CARDS.filter(
    (c) =>
      c.code.toLowerCase().includes(normalizedQuery) ||
      c.title.toLowerCase().includes(normalizedQuery) ||
      c.region.toLowerCase().includes(normalizedQuery) ||
      c.type.toLowerCase().includes(normalizedQuery)
  );

  const activeCard =
    COMPANION_CARDS.find((c) => c.code === selectedCode) || COMPANION_CARDS[0];

  const handleRollDice = () => {
    if (diceRolling) return;
    setDiceRolling(true);
    sound.diceRoll();

    const finalVal = Math.floor(Math.random() * 6) + 1;
    rollIntervalRef.current = window.setInterval(() => {
      setDiceVal(Math.floor(Math.random() * 6) + 1);
    }, 75);

    rollTimeoutRef.current = window.setTimeout(() => {
      if (rollIntervalRef.current !== null) {
        window.clearInterval(rollIntervalRef.current);
        rollIntervalRef.current = null;
      }
      setDiceVal(finalVal);
      setDiceRolling(false);
    }, 440);
  };

  const handleToggleTimer = () => {
    sound.click();
    if (timerRunning) {
      setTimerRunning(false);
      return;
    }
    if (secondsLeft <= 0) {
      setSecondsLeft(60);
    }
    setTimerRunning(true);
  };

  return (
    <div className="min-h-[calc(100vh-58px)] persian-bg-pattern py-6 sm:py-8 px-3 sm:px-4">
      <div className="max-w-6xl mx-auto">
        <button
          type="button"
          onClick={() => {
            sound.stopSpeech();
            onBack();
          }}
          className="mb-5 inline-flex items-center gap-2 text-sm text-slate-300 hover:text-[#8ce9df] transition cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Main Menu
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left: Physical Card Code Selector + Tabletop Tools */}
          <div className="space-y-5">
            <div className="glass-panel gold-border-glow rounded-2xl p-4 sm:p-5">
              <div className="flex items-center justify-between gap-2 mb-3">
                <div className="flex items-center gap-2 font-display text-[#fbe294] font-bold text-sm">
                  <QrCode className="w-4 h-4 text-[#4fe6d7]" />
                  Physical Card Lookup
                </div>
                <span className="text-[11px] font-bold text-[#fbe294] bg-[#e9b949]/15 border border-[#e9b949]/40 px-2 py-0.5 rounded-full">
                  {filtered.length}/{COMPANION_CARDS.length}
                </span>
              </div>
              <div className="relative mb-3">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Enter code (e.g. ISF-M1, EVT-01)..."
                  aria-label="Search physical card code or region"
                  className="w-full pl-9 pr-8 py-2 rounded-xl bg-[#07161e] border border-white/15 text-sm text-[#faf3e0] focus:outline-none focus:border-[#2ec4b6]"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    aria-label="Clear search"
                    className="absolute right-2.5 top-2.5 p-0.5 rounded text-slate-400 hover:text-white cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              <div className="max-h-72 overflow-y-auto space-y-1.5 pr-1">
                {filtered.length > 0 ? (
                  filtered.map((card) => (
                    <button
                      key={card.code}
                      type="button"
                      onClick={() => {
                        sound.stopSpeech();
                        sound.click();
                        setSelectedCode(card.code);
                        setShowAnswer(false);
                      }}
                      className={`w-full text-left px-3 py-2.5 rounded-xl transition flex items-center justify-between gap-2 cursor-pointer ${
                        activeCard.code === card.code
                          ? 'bg-[#2ec4b6]/25 border border-[#2ec4b6]/50 text-[#faf3e0]'
                          : 'bg-white/5 hover:bg-white/10 text-slate-300'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-[#e9b949]">{card.code}</div>
                        <div className="text-xs font-medium truncate">{card.title}</div>
                      </div>
                      <span className="text-[10px] px-2 py-0.5 rounded bg-black/30 text-slate-300 shrink-0">
                        {card.type.split(' ')[0]}
                      </span>
                    </button>
                  ))
                ) : (
                  <div className="text-center py-6 px-3 rounded-xl bg-white/5 border border-white/10 space-y-2">
                    <p className="text-xs text-slate-300">
                      No matching card found for “{query}”. Try <code className="text-[#8ce9df]">ISF-M1</code> or <code className="text-[#8ce9df]">EVT-01</code>.
                    </p>
                    <button
                      type="button"
                      onClick={() => setQuery('')}
                      className="px-3 py-1 rounded-lg bg-[#2ec4b6]/20 text-[#8ce9df] text-xs font-bold cursor-pointer hover:bg-[#2ec4b6]/30"
                    >
                      Show All 18 Cards
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Tabletop Dice + Timer */}
            <div className="glass-panel rounded-2xl p-4 sm:p-5 grid grid-cols-2 gap-3.5 sm:gap-4">
              <div className="bg-[#07161e]/80 rounded-xl p-3 text-center border border-white/10 flex flex-col justify-between">
                <div className="text-[11px] font-bold uppercase text-[#8ce9df]">
                  Compass Die
                </div>
                <CompanionDieSvg value={diceVal} rolling={diceRolling} />
                <button
                  type="button"
                  disabled={diceRolling}
                  onClick={handleRollDice}
                  className="w-full py-1.5 rounded-lg bg-[#e9b949] text-[#141005] font-bold text-xs flex items-center justify-center gap-1 cursor-pointer disabled:opacity-60 hover:brightness-105"
                >
                  <Dice5 className="w-3.5 h-3.5" /> {diceRolling ? 'Rolling...' : `Roll (${diceVal})`}
                </button>
              </div>

              <div className="bg-[#07161e]/80 rounded-xl p-3 text-center border border-white/10 flex flex-col justify-between">
                <div className="text-[11px] font-bold uppercase text-[#8ce9df]">
                  Mission Timer
                </div>
                <div
                  className={`text-3xl font-display font-extrabold my-2.5 ${
                    secondsLeft <= 10 ? 'text-rose-400' : 'text-[#2ec4b6]'
                  }`}
                >
                  {secondsLeft}s
                </div>
                <div className="flex gap-1.5">
                  <button
                    type="button"
                    onClick={handleToggleTimer}
                    className="flex-1 py-1.5 rounded-lg bg-[#2ec4b6] text-[#05151c] font-bold text-xs flex items-center justify-center gap-1 cursor-pointer hover:brightness-105"
                  >
                    {timerRunning ? <Clock className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                    {timerRunning ? 'Pause' : secondsLeft <= 0 ? 'Restart' : 'Start'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      sound.click();
                      setTimerRunning(false);
                      setSecondsLeft(60);
                    }}
                    className="p-1.5 rounded-lg bg-white/10 text-slate-200 hover:bg-white/20 cursor-pointer"
                    title="Reset timer"
                    aria-label="Reset timer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Active Physical Card Digital Companion (Illuminated Parchment Card) */}
          <div className="lg:col-span-2 parchment-panel rounded-2xl p-5 sm:p-8 flex flex-col justify-between overflow-hidden">
            <PersianCorners color="#C8922E" accent="#0D8A80" size={24} />
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <div>
                  <span className="inline-block px-3 py-1 rounded-full bg-[#0d5c63] text-[#fef3c7] text-xs font-bold mb-2">
                    Card {activeCard.code} • {activeCard.type}
                  </span>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0c2630]">
                    {activeCard.title}
                  </h2>
                  <p className="text-xs font-bold text-[#0d5c63] mt-1">{activeCard.region}</p>
                </div>

                <button
                  type="button"
                  onClick={() => sound.speak(activeCard.audioScript)}
                  className="btn-turquoise px-4 py-2.5 rounded-xl font-extrabold text-sm flex items-center gap-2 transition cursor-pointer"
                >
                  <Volume2 className="w-4 h-4" />
                  Listen in English
                </button>
              </div>

              <div className="ivory-card rounded-2xl p-4 sm:p-5 mb-4">
                <div className="text-xs font-extrabold uppercase tracking-wider text-[#9a6312] mb-2">
                  Physical Card Mission Prompt
                </div>
                <p className="text-base sm:text-lg text-[#132229] leading-relaxed font-medium">
                  {activeCard.englishPrompt}
                </p>
              </div>

              <div className="rounded-xl p-3.5 bg-[#09232c] text-[#faf3e0] border border-[#c8922e]/40 mb-5">
                <div className="text-xs font-bold text-[#8ce9df] mb-0.5">
                  Pedagogical Alignment
                </div>
                <p className="text-xs text-slate-200">{activeCard.pedagogyNote}</p>
              </div>
            </div>

            <div>
              {!showAnswer ? (
                <button
                  type="button"
                  onClick={() => {
                    sound.snap();
                    setShowAnswer(true);
                  }}
                  className="btn-brass w-full py-3.5 rounded-xl font-extrabold text-sm transition cursor-pointer"
                >
                  Reveal Official Answer &amp; Oral Check Guide
                </button>
              ) : (
                <div className="rounded-2xl p-5 bg-emerald-950 text-emerald-50 border-2 border-emerald-500">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <div className="flex items-center gap-2 text-emerald-300 font-bold text-sm">
                      <CheckCircle2 className="w-5 h-5" />
                      Official Answer Key
                    </div>
                    <button
                      type="button"
                      onClick={() => setShowAnswer(false)}
                      className="text-xs text-emerald-300 hover:text-white underline cursor-pointer"
                    >
                      Hide
                    </button>
                  </div>
                  <p className="text-sm text-emerald-50 leading-relaxed">
                    {activeCard.answerExplanation}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
