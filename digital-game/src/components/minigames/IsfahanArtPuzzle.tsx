import React, { useState } from 'react';
import { CheckCircle2, HelpCircle, Sparkles, Volume2 } from 'lucide-react';
import { ISFAHAN_DATA } from '../../data/puzzlesData';
import type { RegionCompletionResult } from '../../types/game';
import { sound } from '../../utils/sound';
import { GlossaryText } from '../GlossaryText';
import { BrassRivets, NpcPortraitSvg, StageRibbon } from '../GameArtSvgs';

type TileBrush = 'empty' | 'star' | 'rosette' | 'border';

interface Props {
  showPersian: boolean;
  hasPrecisionRelic: boolean;
  onComplete: (result: RegionCompletionResult) => void;
}

const TileGraphic: React.FC<{ kind: TileBrush }> = ({ kind }) => {
  if (kind === 'empty') {
    return (
      <div className="flex flex-col items-center gap-1 opacity-55">
        <div className="w-5 h-5 rounded-full border border-dashed border-slate-500" />
        <span className="text-[10px] text-slate-400">Place tile</span>
      </div>
    );
  }
  if (kind === 'star') {
    return (
      <svg viewBox="0 0 64 64" aria-hidden="true" className="w-12 h-12 drop-shadow-[0_2px_6px_rgba(46,196,182,0.45)]">
        <rect x="4" y="4" width="56" height="56" rx="8" fill="#0B2E38" stroke="#2EC4B6" strokeWidth="1.5" />
        <polygon
          points="32,7 38,24 57,32 38,40 32,57 26,40 7,32 26,24"
          fill="#2EC4B6"
          stroke="#FAF3E0"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <polygon points="32,16 36,27 48,32 36,37 32,48 28,37 16,32 28,27" fill="#0D5C63" />
        <circle cx="32" cy="32" r="4.5" fill="#E9B949" />
      </svg>
    );
  }
  if (kind === 'rosette') {
    return (
      <svg viewBox="0 0 64 64" aria-hidden="true" className="w-12 h-12 drop-shadow-[0_2px_8px_rgba(233,185,73,0.5)]">
        <rect x="4" y="4" width="56" height="56" rx="8" fill="#2A1D08" stroke="#E9B949" strokeWidth="1.5" />
        <circle cx="32" cy="32" r="22" fill="#E9B949" stroke="#FAF3E0" strokeWidth="1.8" />
        <polygon
          points="32,11 37,25 53,32 37,39 32,53 27,39 11,32 27,25"
          fill="#0B2D39"
          stroke="#FAF3E0"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        <circle cx="32" cy="32" r="6" fill="#2EC4B6" stroke="#FAF3E0" strokeWidth="1.2" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className="w-12 h-12 drop-shadow-[0_2px_6px_rgba(59,130,246,0.45)]">
      <rect x="4" y="4" width="56" height="56" rx="8" fill="#172554" stroke="#93C5FD" strokeWidth="1.8" />
      <rect x="14" y="14" width="36" height="36" rx="4" fill="#1D4ED8" stroke="#E9B949" strokeWidth="1.5" />
      <rect x="21" y="21" width="22" height="22" transform="rotate(45 32 32)" fill="#2EC4B6" opacity="0.9" />
      <circle cx="32" cy="32" r="4" fill="#FAF3E0" />
    </svg>
  );
};

export const IsfahanArtPuzzle: React.FC<Props> = ({
  showPersian,
  hasPrecisionRelic,
  onComplete,
}) => {
  const [stage, setStage] = useState<1 | 2 | 3>(1);
  const [dialogueStep, setDialogueStep] = useState(0);
  const [dialogueFeedback, setDialogueFeedback] = useState<{
    text: string;
    good: boolean;
  } | null>(null);
  const [score, setScore] = useState(0);

  const [brush, setBrush] = useState<TileBrush>('rosette');
  const [grid, setGrid] = useState<TileBrush[]>(Array(9).fill('empty'));
  const [hoveredCell, setHoveredCell] = useState<number | null>(null);
  const [gridError, setGridError] = useState<string | null>(null);
  const [relicUsed, setRelicUsed] = useState(false);
  const [mistakes, setMistakes] = useState(0);

  const [fixes, setFixes] = useState<Record<string, string>>(() =>
    Object.fromEntries(ISFAHAN_DATA.brochureSegments.map((s) => [s.id, s.buggy]))
  );
  const [editedSegments, setEditedSegments] = useState<Record<string, boolean>>({});
  const [brochureErrorIds, setBrochureErrorIds] = useState<string[]>([]);
  const [brochureCheckedOnce, setBrochureCheckedOnce] = useState(false);
  const [activeSegment, setActiveSegment] = useState<string>('b1');
  const [brochureError, setBrochureError] = useState<string | null>(null);

  const currentDialogue = ISFAHAN_DATA.dialogue[dialogueStep];

  const handleChooseDialogue = (optIdx: number) => {
    const opt = currentDialogue.options[optIdx];
    const isGood = opt.points >= 15;
    setScore((s) => s + opt.points);
    if (isGood) {
      sound.success();
    } else {
      sound.error();
      setMistakes((m) => m + 1);
    }
    setDialogueFeedback({ text: opt.feedback, good: isGood });
  };

  const handleNextDialogue = () => {
    sound.stopSpeech();
    sound.click();
    setDialogueFeedback(null);
    if (dialogueStep + 1 < ISFAHAN_DATA.dialogue.length) {
      setDialogueStep((d) => d + 1);
    } else {
      setStage(2);
    }
  };

  const handleCellClick = (idx: number) => {
    sound.snap();
    setGridError(null);
    setHoveredCell(null);
    const next = [...grid];
    next[idx] = next[idx] === brush ? 'empty' : brush;
    setGrid(next);
  };

  const handleVerifyGirih = () => {
    const isExact = ISFAHAN_DATA.girihTarget.every((t, i) => grid[i] === t);
    if (isExact) {
      sound.stopSpeech();
      sound.success();
      setScore((s) => s + 35);
      setStage(3);
    } else {
      sound.error();
      setMistakes((m) => m + 1);
      setGridError(
        'Check symmetry! Center = Gold Rosette, 4 Corners = Turquoise Stars, 4 Middle Edges = Lapis Borders.'
      );
    }
  };

  const handleAutoHintGirih = () => {
    if (relicUsed) return;
    sound.snap();
    setGridError(null);
    const next = [...grid];
    next[4] = 'rosette';
    next[0] = 'star';
    next[2] = 'star';
    setGrid(next);
    setRelicUsed(true);
  };

  const handleCheckBrochure = () => {
    const wrongIds = ISFAHAN_DATA.brochureSegments
      .filter((seg) => fixes[seg.id] !== seg.correct)
      .map((seg) => seg.id);

    setBrochureCheckedOnce(true);
    setBrochureErrorIds(wrongIds);

    if (wrongIds.length === 0) {
      sound.stopSpeech();
      sound.sealUnlock();
      const starsEarned = mistakes === 0 ? 3 : mistakes <= 2 ? 2 : 1;
      onComplete({
        regionId: 'isfahan',
        wisdomEarned: score + 45,
        competencyBonuses: {
          culturalWisdom: 22,
          fluency: 18,
          criticalThinking: 10,
        },
        summaryHighlight:
          'You persuaded tourists respectfully, crafted a symmetric Girih mosaic, and fixed all 3 brochure errors!',
        perfectRun: mistakes === 0 && score >= 70,
        starsEarned,
      });
    } else {
      sound.error();
      setMistakes((m) => m + 1);
      setActiveSegment(wrongIds[0]);
      setBrochureError(
        `${wrongIds.length} of 3 highlighted phrases still need an accurate historical replacement. Select each highlighted phrase to fix it!`
      );
    }
  };

  return (
    <div className="space-y-3.5">
      <StageRibbon
        steps={[
          { label: 'Artisan Dialogue', active: stage === 1, done: stage > 1 },
          { label: 'Girih Geometry Grid', active: stage === 2, done: stage > 2 },
          { label: 'Fix Brochure Errors', active: stage === 3, done: false },
        ]}
      />

      {stage === 1 && (
        <div className="relative parchment-panel rounded-2xl p-4 sm:p-5 space-y-3.5 overflow-hidden">
          <BrassRivets />
          <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#c99738]/40">
            <span className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-[linear-gradient(180deg,#0f766e,#083e44)] text-[#fef3c7] border border-[#e9b949]/50 shadow-sm">
              <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-[#fbe294]" />
              {currentDialogue.speaker} asks ({dialogueStep + 1}/{ISFAHAN_DATA.dialogue.length})
            </span>
            <button
              type="button"
              onClick={() => sound.speak(currentDialogue.prompt)}
              className="btn-turquoise p-2 rounded-lg cursor-pointer"
              aria-label="Listen to Master Bahram"
              title="Listen to Master Bahram"
            >
              <Volume2 className="w-4 h-4" />
            </button>
          </div>
          <div className="relative ivory-card p-4 rounded-xl flex items-start gap-3.5 border-2 border-[#c8922e]/65 border-l-4 border-l-[#0d5c63]">
            <NpcPortraitSvg who="bahram" />
            <p className="text-sm sm:text-base text-[#132229] leading-relaxed font-medium">
              <GlossaryText text={currentDialogue.prompt} showPersian={showPersian} />
            </p>
          </div>

          {!dialogueFeedback ? (
            <div className="space-y-2">
              {currentDialogue.options.map((opt, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleChooseDialogue(idx)}
                  className="w-full text-left p-3.5 rounded-xl bg-[linear-gradient(180deg,#fffef9,#f8eed8)] hover:bg-[linear-gradient(180deg,#f3fcfb,#e3f6f4)] border-2 border-[#c8922e]/55 hover:border-[#0d5c63] text-sm font-semibold text-[#0c2630] transition cursor-pointer shadow-[0_3px_10px_rgba(120,75,10,0.1)] flex items-start gap-3"
                >
                  <span
                    aria-hidden="true"
                    className="w-2 h-2 rotate-45 bg-[#c8922e] mt-1.5 shrink-0"
                  />
                  <span>{opt.text}</span>
                </button>
              ))}
            </div>
          ) : (
            <div className="space-y-3">
              <div
                className={`p-4 rounded-xl border-2 text-sm shadow-inner ${
                  dialogueFeedback.good
                    ? 'bg-[linear-gradient(155deg,#0c3840,#072329)] border-[#2ec4b6] text-[#e8fffb]'
                    : 'bg-[linear-gradient(155deg,#451a03,#2a1003)] border-[#e9b949] text-amber-100'
                }`}
              >
                {dialogueFeedback.text}
              </div>
              <button
                type="button"
                onClick={handleNextDialogue}
                className="btn-turquoise px-6 py-2.5 rounded-xl font-extrabold text-sm cursor-pointer"
              >
                {dialogueStep + 1 < ISFAHAN_DATA.dialogue.length
                  ? 'Next Question'
                  : 'Continue to Girih Mosaic Puzzle'}
              </button>
            </div>
          )}
        </div>
      )}

      {stage === 2 && (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3.5 items-stretch">
          <div className="relative md:col-span-6 parchment-panel rounded-2xl p-4 sm:p-5 space-y-3 flex flex-col justify-between overflow-hidden">
            <BrassRivets />
            <div className="space-y-2.5">
              <div className="flex items-center justify-between pb-1.5 border-b border-[#c99738]/40">
                <h3 className="font-display text-base sm:text-lg font-bold text-[#0c2630]">
                  Girih Mosaic Blueprint
                </h3>
                <button
                  type="button"
                  onClick={() => sound.speak(ISFAHAN_DATA.girihRules.join(' '))}
                  className="btn-turquoise p-1.5 rounded-lg cursor-pointer"
                  aria-label="Listen to Girih rules"
                  title="Listen to Girih rules"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              </div>
              <ul className="space-y-1.5 text-xs sm:text-[13px] text-[#1a2b33] font-medium">
                {ISFAHAN_DATA.girihRules.map((rule, i) => (
                  <li
                    key={i}
                    className="p-2.5 rounded-xl ivory-card border-l-[3px] border-l-[#0d5c63] flex items-start gap-2"
                  >
                    <span className="w-5 h-5 rounded-md bg-[#0d5c63] text-[#fef3c7] text-[10px] font-extrabold flex items-center justify-center shrink-0 mt-0.5">
                      {i + 1}
                    </span>
                    <span>
                      <GlossaryText text={rule} showPersian={showPersian} />
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-2">
              <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#9a6312]">
                Ceramic Tile Palette — Pick a brush, then tap squares:
              </div>
              <div className="grid grid-cols-3 gap-2.5 p-2 rounded-xl bg-[#2c1b0e]/12 border border-[#b47b19]/35 shadow-inner">
                {[
                  { id: 'rosette' as const, label: 'Gold Rosette' },
                  { id: 'star' as const, label: 'Turquoise Star' },
                  { id: 'border' as const, label: 'Lapis Border' },
                ].map((b) => (
                  <button
                    key={b.id}
                    type="button"
                    aria-pressed={brush === b.id}
                    onClick={() => {
                      sound.click();
                      setBrush(b.id);
                    }}
                    className={`p-2 rounded-xl border-2 flex flex-col items-center gap-1 cursor-pointer transition ${
                      brush === b.id
                        ? 'bg-[linear-gradient(160deg,#0f3542,#071c25)] border-[#e9b949] text-[#fef3c7] scale-[1.03] shadow-[0_6px_14px_rgba(7,28,37,0.35),inset_0_1px_0_rgba(254,243,199,0.28)]'
                        : 'ivory-card text-[#132229] hover:border-[#0d5c63] shadow-[inset_0_1px_0_rgba(255,255,255,0.85)]'
                    }`}
                  >
                    <TileGraphic kind={b.id} />
                    <span className="text-[10.5px] font-bold leading-tight text-center">{b.label}</span>
                  </button>
                ))}
              </div>
              <p className="text-[11px] text-[#3f555e]">
                Tap a square to place the active tile; tap again with the same brush to clear.
              </p>
            </div>

            {hasPrecisionRelic && (
              <button
                type="button"
                disabled={relicUsed}
                onClick={handleAutoHintGirih}
                className="text-xs font-extrabold text-[#9a6312] disabled:text-emerald-800 inline-flex items-center gap-1.5 hover:underline disabled:no-underline cursor-pointer disabled:cursor-default"
              >
                <HelpCircle className="w-4 h-4" />
                {relicUsed
                  ? 'Star Ring Insight Applied ✓ (Center & Top Corners Placed)'
                  : 'Use Star Ring Relic (Place Center & Top Corners)'}
              </button>
            )}
          </div>

          {/* Right: Carved Walnut & Turquoise Plaster Niche */}
          <div className="relative md:col-span-6 rounded-2xl p-4 sm:p-5 border-2 border-[#c8922e]/75 bg-[radial-gradient(circle_at_50%_30%,#124652_0%,#092630_55%,#05141b_100%)] flex flex-col justify-between gap-3 shadow-[inset_0_0_32px_rgba(0,0,0,0.55),0_14px_30px_rgba(0,0,0,0.45)] overflow-hidden">
            <BrassRivets />
            <div className="text-center text-[10px] font-extrabold uppercase tracking-[0.22em] text-[#fbe294]/90">
              ✦ Naqsh-e Jahan Recessed Plaster Niche ✦
            </div>
            {/* Carved Walnut Outer Frame -> Recessed Turquoise Plaster -> Deep Grout Tray */}
            <div className="p-2.5 rounded-2xl bg-[linear-gradient(145deg,#4f3016,#271508)] border-[3px] border-[#d4a342] shadow-[0_16px_32px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(254,243,199,0.3)] max-w-[300px] mx-auto w-full">
              <div className="p-2 rounded-xl bg-[#0d4d52]/85 border border-[#2ec4b6]/45 shadow-[inset_0_4px_12px_rgba(0,0,0,0.65)]">
                <div className="grid grid-cols-3 gap-2">
                  {grid.map((cell, idx) => {
                    const previewing = cell === 'empty' && hoveredCell === idx;
                    const row = Math.floor(idx / 3) + 1;
                    const col = (idx % 3) + 1;
                    return (
                      <button
                        key={idx}
                        type="button"
                        onMouseEnter={() => setHoveredCell(idx)}
                        onMouseLeave={() => setHoveredCell(null)}
                        onFocus={() => setHoveredCell(idx)}
                        onBlur={() => setHoveredCell(null)}
                        onClick={() => handleCellClick(idx)}
                        className={`relative aspect-square rounded-xl border-2 flex items-center justify-center transition cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e9b949] ${
                          cell === 'empty'
                            ? 'bg-[#071c24] border-[#2ec4b6]/30 hover:border-[#e9b949] shadow-[inset_0_3px_10px_rgba(0,0,0,0.7)]'
                            : 'bg-[linear-gradient(160deg,#123a48,#071e27)] border-[#e9b949]/65 shadow-[0_4px_10px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(254,243,199,0.35)]'
                        }`}
                        aria-label={`Row ${row}, Column ${col}: ${cell === 'empty' ? 'empty' : cell}`}
                      >
                        <div className={previewing ? 'opacity-45 scale-95 pointer-events-none' : 'pointer-events-none'}>
                          <TileGraphic kind={previewing ? brush : cell} />
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between text-[11px] font-bold text-[#8ce9df] px-1">
              <span>Tiles Placed: {grid.filter((c) => c !== 'empty').length}/9</span>
              <button
                type="button"
                onClick={() => {
                  sound.click();
                  setGrid(Array(9).fill('empty'));
                  setGridError(null);
                }}
                className="text-slate-300 hover:text-[#fbe294] underline cursor-pointer"
              >
                Clear Mosaic
              </button>
            </div>

            {gridError && (
              <div className="p-2.5 rounded-xl bg-rose-950/70 border border-rose-400/60 text-xs text-rose-100">
                {gridError}
              </div>
            )}

            <button
              type="button"
              onClick={handleVerifyGirih}
              className="btn-turquoise w-full py-3 rounded-xl font-extrabold text-sm cursor-pointer flex items-center justify-center gap-2"
            >
              <CheckCircle2 className="w-4 h-4" />
              Verify Girih Symmetry
            </button>
          </div>
        </div>
      )}

      {stage === 3 && (
        <div className="relative rounded-2xl p-4 sm:p-5 border-2 border-[#c8922e]/60 bg-[linear-gradient(160deg,#081d29_0%,#05121a_100%)] space-y-4 overflow-hidden">
          <BrassRivets />
          <div className="pb-2 border-b border-[#e9b949]/25">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#8ce9df]">
              ✦ Cultural Press Proofreading Desk ✦
            </div>
            <h3 className="font-display text-lg sm:text-xl font-bold text-[#faf3e0] flex items-center gap-2 mt-0.5">
              <Sparkles className="w-5 h-5 text-[#e9b949]" />
              Fix the Misleading Travel Brochure
            </h3>
            <p className="text-xs text-slate-300 mt-0.5">
              Click each highlighted phrase on the folded travel leaflet below and stamp the accurate historical replacement!
            </p>
          </div>

          {/* Folded Travel Guidebook Spread */}
          <div className="relative parchment-panel rounded-2xl p-4 sm:p-5 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 items-center ring-1 ring-inset ring-[#b47b19]/35">
            {/* Subtle vertical center fold crease on desktop */}
            <div
              aria-hidden="true"
              className="hidden md:block absolute top-3 bottom-3 left-1/3 w-px bg-gradient-to-b from-transparent via-[#9a6b16]/45 to-transparent shadow-[1px_0_8px_rgba(0,0,0,0.18)]"
            />
            <div className="md:col-span-4 space-y-2.5 text-center">
              <div className="p-1.5 rounded-xl bg-[#2a1b0d]/15 border-2 border-[#c99738] shadow-md">
                <img
                  src="./assets/region-isfahan.jpg"
                  alt="Isfahan Travel Guide"
                  className="w-full h-32 object-cover rounded-lg"
                />
              </div>
              <div className="inline-block px-3 py-1 rounded border border-[#9a6b16]/50 bg-[#f9eed2] font-display text-[10.5px] font-extrabold uppercase tracking-[0.14em] text-[#784b0a]">
                Official Naqsh-e Jahan Leaflet
              </div>
            </div>
            <div className="md:col-span-8 text-sm sm:text-base leading-loose font-medium text-[#1b2b33]">
              {ISFAHAN_DATA.brochureSegments.map((seg) => {
                const val = fixes[seg.id];
                const isSelected = activeSegment === seg.id;
                const hasError = brochureErrorIds.includes(seg.id);
                const verifiedOk = brochureCheckedOnce && !hasError;
                const wasEdited = editedSegments[seg.id];
                const marginCls = /^[.,!?;:]/.test(seg.after) ? 'ml-1 mr-0' : 'mx-1';
                return (
                  <span key={seg.id}>
                    {seg.before}
                    <button
                      type="button"
                      onClick={() => {
                        sound.click();
                        setActiveSegment(seg.id);
                      }}
                      className={`${marginCls} px-2.5 py-0.5 rounded-lg font-bold border-2 inline text-left whitespace-normal break-words transition cursor-pointer shadow-sm ${
                        hasError
                          ? 'bg-rose-200 border-rose-700 text-rose-950'
                          : verifiedOk
                          ? 'bg-emerald-800 text-[#fef3c7] border-emerald-950'
                          : wasEdited
                          ? 'bg-[#0d5c63] text-[#fef3c7] border-[#07262b]'
                          : 'bg-amber-200/95 border-amber-700 text-amber-950 border-dashed'
                      } ${isSelected ? 'ring-2 ring-[#e9b949] ring-offset-1 ring-offset-[#f7ecd2]' : ''}`}
                    >
                      {val}
                    </button>
                    {seg.after}
                  </span>
                );
              })}
            </div>
          </div>

          {activeSegment && (
            <div className="bg-[#091f2a] rounded-xl p-4 border border-[#e9b949]/35 space-y-2.5 shadow-inner">
              <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#fbe294]">
                Proofreader Stamp — Choose the accurate replacement (Phrase{' '}
                {ISFAHAN_DATA.brochureSegments.findIndex((s) => s.id === activeSegment) + 1} of{' '}
                {ISFAHAN_DATA.brochureSegments.length}):
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {ISFAHAN_DATA.brochureSegments
                  .find((s) => s.id === activeSegment)
                  ?.options.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => {
                        sound.snap();
                        setFixes((prev) => ({ ...prev, [activeSegment]: opt }));
                        setEditedSegments((prev) => ({ ...prev, [activeSegment]: true }));
                        setBrochureErrorIds((prev) => prev.filter((id) => id !== activeSegment));
                        setBrochureError(null);
                      }}
                      className={`p-2.5 rounded-xl text-xs font-semibold border-2 text-left transition cursor-pointer ${
                        fixes[activeSegment] === opt
                          ? 'bg-[#0e4249] border-[#2ec4b6] text-[#faf3e0] shadow-[0_0_12px_rgba(46,196,182,0.25)]'
                          : 'bg-white/[0.04] border-white/12 text-slate-200 hover:border-[#e9b949]/45 hover:bg-white/[0.08]'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
              </div>
            </div>
          )}

          {brochureError && (
            <div className="p-3 rounded-xl bg-rose-950/70 border border-rose-400/60 text-xs text-rose-100">
              {brochureError}
            </div>
          )}

          <button
            type="button"
            onClick={handleCheckBrochure}
            className="btn-brass w-full py-3.5 rounded-xl font-extrabold text-sm transition cursor-pointer"
          >
            Publish Corrected Guide &amp; Claim Isfahan Seal
          </button>
        </div>
      )}
    </div>
  );
};
