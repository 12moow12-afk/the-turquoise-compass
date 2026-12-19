import React, { useState } from 'react';
import { CheckCircle2, Droplets, Footprints, HelpCircle, Volume2 } from 'lucide-react';
import { TOURAN_DATA, type EcoTileType } from '../../data/puzzlesData';
import type { RegionCompletionResult } from '../../types/game';
import { sound } from '../../utils/sound';
import { GlossaryText } from '../GlossaryText';
import { BrassRivets, StageRibbon } from '../GameArtSvgs';

interface Props {
  showPersian: boolean;
  hasPrecisionRelic?: boolean;
  onComplete: (result: RegionCompletionResult) => void;
}

const EcoTerrainGraphic: React.FC<{ cell: EcoTileType }> = ({ cell }) => {
  switch (cell) {
    case 'spring':
      return (
        <svg viewBox="0 0 64 64" aria-hidden="true" className="w-7 h-7 sm:w-10 sm:h-10">
          <polygon points="8,48 26,14 42,48" fill="#475569" />
          <polygon points="28,48 44,18 58,48" fill="#64748B" />
          <polygon points="26,14 20,26 32,26" fill="#F8FAFC" />
          <path d="M24 36 Q32 42 26 56 Q34 52 40 56 Q36 42 42 36 Z" fill="#38BDF8" />
        </svg>
      );
    case 'den':
      return (
        <svg viewBox="0 0 64 64" aria-hidden="true" className="w-7 h-7 sm:w-10 sm:h-10">
          <path d="M8 52 Q20 20 56 32 L56 54 L8 54 Z" fill="#92400E" />
          {/* Stylized Iranian Cheetah silhouette */}
          <ellipse cx="30" cy="40" rx="11" ry="6" fill="#FBBF24" />
          <circle cx="42" cy="34" r="5" fill="#FBBF24" />
          <line x1="23" y1="45" x2="21" y2="54" stroke="#FBBF24" strokeWidth="3" strokeLinecap="round" />
          <line x1="36" y1="45" x2="38" y2="54" stroke="#FBBF24" strokeWidth="3" strokeLinecap="round" />
          <circle cx="28" cy="39" r="1.3" fill="#451A03" />
          <circle cx="33" cy="41" r="1.3" fill="#451A03" />
          <circle cx="24" cy="41" r="1.3" fill="#451A03" />
        </svg>
      );
    case 'village':
      return (
        <svg viewBox="0 0 64 64" aria-hidden="true" className="w-7 h-7 sm:w-10 sm:h-10">
          <rect x="12" y="30" width="24" height="22" rx="2" fill="#D6B48C" />
          <path d="M12 30 Q24 18 36 30 Z" fill="#B48A5E" />
          <rect x="20" y="40" width="8" height="12" rx="3" fill="#451A03" />
          <line x1="48" y1="52" x2="48" y2="26" stroke="#78350F" strokeWidth="3" />
          <ellipse cx="48" cy="24" rx="9" ry="5" fill="#22C55E" />
        </svg>
      );
    case 'highway':
      return (
        <svg viewBox="0 0 64 64" aria-hidden="true" className="w-7 h-7 sm:w-10 sm:h-10">
          <rect x="4" y="20" width="56" height="24" rx="3" fill="#334155" />
          <line x1="8" y1="32" x2="20" y2="32" stroke="#FACC15" strokeWidth="3" />
          <line x1="26" y1="32" x2="38" y2="32" stroke="#FACC15" strokeWidth="3" />
          <line x1="44" y1="32" x2="56" y2="32" stroke="#FACC15" strokeWidth="3" />
        </svg>
      );
    case 'qanat':
      return (
        <svg viewBox="0 0 64 64" aria-hidden="true" className="w-7 h-7 sm:w-10 sm:h-10">
          <circle cx="32" cy="32" r="22" fill="#0F766E" stroke="#5EEAD4" strokeWidth="2.5" />
          <path d="M14 34 Q24 26 32 34 T50 34" fill="none" stroke="#99F6E4" strokeWidth="4" strokeLinecap="round" />
          <circle cx="32" cy="20" r="3" fill="#FEF08A" />
        </svg>
      );
    case 'bridge':
      return (
        <svg viewBox="0 0 64 64" aria-hidden="true" className="w-7 h-7 sm:w-10 sm:h-10">
          <rect x="4" y="22" width="56" height="20" rx="2" fill="#334155" opacity="0.7" />
          <path d="M16 10 L48 10 L44 54 L20 54 Z" fill="#16A34A" stroke="#86EFAC" strokeWidth="2" />
          <circle cx="28" cy="24" r="4" fill="#22C55E" />
          <circle cx="36" cy="38" r="4" fill="#22C55E" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 64 64" aria-hidden="true" className="w-7 h-7 sm:w-9 sm:h-9 opacity-65">
          <path d="M8 42 Q22 32 36 42 T56 38" fill="none" stroke="#D97706" strokeWidth="2" />
          <path d="M12 26 Q28 20 46 28" fill="none" stroke="#B45309" strokeWidth="1.5" strokeDasharray="3 3" />
        </svg>
      );
  }
};

const RECOMMENDED_PATH: { r: number; c: number; kind: 'qanat' | 'bridge' }[] = [
  { r: 1, c: 0, kind: 'qanat' },
  { r: 1, c: 1, kind: 'qanat' },
  { r: 2, c: 1, kind: 'bridge' },
  { r: 3, c: 1, kind: 'qanat' },
  { r: 3, c: 2, kind: 'qanat' },
];

export const TouranEcoPuzzle: React.FC<Props> = ({
  showPersian,
  hasPrecisionRelic = false,
  onComplete,
}) => {
  const [stage, setStage] = useState<'grid' | 'pledge'>('grid');
  const [grid, setGrid] = useState<EcoTileType[][]>(
    TOURAN_DATA.initialGrid.map((row) => [...row])
  );
  const [tool, setTool] = useState<'qanat' | 'bridge'>('qanat');
  const [gridErr, setGridErr] = useState<string | null>(null);
  const [relicUsed, setRelicUsed] = useState(false);
  const [mistakes, setMistakes] = useState(0);

  const [selectedPledges, setSelectedPledges] = useState<string[]>([]);
  const [pledgeErr, setPledgeErr] = useState<string | null>(null);

  let tokensUsed = 0;
  grid.forEach((row, r) =>
    row.forEach((cell, c) => {
      const orig = TOURAN_DATA.initialGrid[r][c];
      if (cell !== orig) tokensUsed++;
    })
  );
  const remaining = TOURAN_DATA.budget - tokensUsed;

  const handleCellClick = (r: number, c: number) => {
    setGridErr(null);
    const orig = TOURAN_DATA.initialGrid[r][c];
    const current = grid[r][c];

    if (orig === 'spring' || orig === 'den' || orig === 'village') {
      sound.click();
      setGridErr('Mountain Spring, Village, and Cheetah Den are fixed reserve landmarks.');
      return;
    }

    if (current !== orig) {
      sound.click();
      const next = grid.map((row) => [...row]);
      next[r][c] = orig;
      setGrid(next);
      return;
    }

    if (remaining <= 0) {
      sound.error();
      setGridErr('Conservation budget reached! Click an added tile to remove it first.');
      return;
    }

    if (orig === 'highway' && tool !== 'bridge') {
      sound.error();
      setGridErr('Select the Green Wildlife Bridge tool to cross the busy highway!');
      return;
    }

    if (orig === 'empty' && tool !== 'qanat') {
      sound.error();
      setGridErr('Use Underground Qanat Water Channels on desert tiles!');
      return;
    }

    sound.snap();
    const next = grid.map((row) => [...row]);
    next[r][c] = tool;
    setGrid(next);
  };

  const handleUseStarRing = () => {
    if (relicUsed) return;
    const nextStep = RECOMMENDED_PATH.find((step) => grid[step.r][step.c] !== step.kind);
    if (!nextStep) {
      setRelicUsed(true);
      return;
    }
    if (remaining <= 0) {
      sound.error();
      setGridErr('Remove 1 placed tile before applying the Star Ring corridor hint.');
      return;
    }
    sound.snap();
    setGridErr(null);
    const next = grid.map((row) => [...row]);
    next[nextStep.r][nextStep.c] = nextStep.kind;
    setGrid(next);
    setRelicUsed(true);
  };

  // Compute live connected water set from Spring (0,0) for visual glow feedback
  const getWaterReachSet = (): Set<string> => {
    const visited = new Set<string>();
    const queue: [number, number][] = [[0, 0]];
    visited.add('0,0');

    while (queue.length > 0) {
      const [r, c] = queue.shift()!;
      const dirs = [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1],
      ];
      for (const [dr, dc] of dirs) {
        const nr = r + dr;
        const nc = c + dc;
        if (nr < 0 || nr >= 4 || nc < 0 || nc >= 4) continue;
        const key = `${nr},${nc}`;
        if (visited.has(key)) continue;
        const cell = grid[nr][nc];
        if (cell === 'qanat' || cell === 'bridge' || cell === 'den') {
          visited.add(key);
          queue.push([nr, nc]);
        }
      }
    }
    return visited;
  };

  const wateredCells = getWaterReachSet();
  const hasBridgeInFlow = Array.from(wateredCells).some((key) => {
    const [r, c] = key.split(',').map(Number);
    return grid[r][c] === 'bridge';
  });
  const hasQanatInFlow = Array.from(wateredCells).some((key) => {
    const [r, c] = key.split(',').map(Number);
    return grid[r][c] === 'qanat';
  });
  const isConnected = (): boolean =>
    wateredCells.has('3,3') && hasBridgeInFlow && hasQanatInFlow;

  const handleCheckEcoGrid = () => {
    if (isConnected()) {
      sound.stopSpeech();
      sound.success();
      setStage('pledge');
    } else {
      sound.error();
      setMistakes((m) => m + 1);
      setGridErr(
        'The Qanat & Green Bridge path is not yet connected continuously from Mountain Spring (0,0) to the Cheetah Den (3,3)!'
      );
    }
  };

  const togglePledge = (id: string) => {
    setPledgeErr(null);
    if (selectedPledges.includes(id)) {
      sound.click();
      setSelectedPledges((prev) => prev.filter((x) => x !== id));
    } else if (selectedPledges.length < 3) {
      sound.click();
      setSelectedPledges((prev) => [...prev, id]);
    } else {
      sound.error();
      setPledgeErr('You already picked 3 commitments. Click a selected one to change your choice.');
    }
  };

  const handleFinishTouran = () => {
    const picked = TOURAN_DATA.pledgeOptions.filter((p) =>
      selectedPledges.includes(p.id)
    );
    if (picked.length < 3) {
      sound.error();
      setPledgeErr('Select all 3 responsible youth conservation actions before sealing your pledge.');
      return;
    }

    if (picked.every((p) => p.strong)) {
      sound.stopSpeech();
      sound.sealUnlock();
      const starsEarned = mistakes === 0 ? 3 : mistakes <= 2 ? 2 : 1;
      onComplete({
        regionId: 'touran',
        wisdomEarned: Math.max(75, 95 - mistakes * 5),
        competencyBonuses: {
          civicEmpathy: 24,
          scienceLogic: 16,
          fluency: 14,
        },
        summaryHighlight:
          'You restored an ancient underground Qanat corridor to save the endangered Iranian Cheetah and signed a strong youth climate pledge!',
        perfectRun: mistakes === 0,
        starsEarned,
      });
    } else {
      sound.error();
      setMistakes((m) => m + 1);
      setPledgeErr('One or more chosen lines are passive excuses. Pick the 3 genuine positive commitments!');
    }
  };

  const tileStyle = (cell: EcoTileType) => {
    switch (cell) {
      case 'spring':
        return {
          bg: 'bg-[linear-gradient(160deg,#0e4c6b,#082c42)] border-sky-300 shadow-[inset_0_1px_0_rgba(186,230,253,0.4),0_4px_8px_rgba(0,0,0,0.4)]',
          label: 'Spring',
        };
      case 'den':
        return {
          bg: 'bg-[linear-gradient(160deg,#7c3a0f,#4a2007)] border-amber-300 shadow-[inset_0_1px_0_rgba(253,230,138,0.35),0_4px_8px_rgba(0,0,0,0.4)]',
          label: 'Cheetah',
        };
      case 'village':
        return {
          bg: 'bg-[linear-gradient(160deg,#574c41,#342c25)] border-stone-300/75 shadow-[inset_0_1px_0_rgba(231,229,228,0.28),0_4px_8px_rgba(0,0,0,0.4)]',
          label: 'Village',
        };
      case 'highway':
        return {
          bg: 'bg-[linear-gradient(160deg,#334155,#1e293b)] border-rose-400/70 shadow-[inset_0_2px_6px_rgba(0,0,0,0.45)]',
          label: 'Highway',
        };
      case 'qanat':
        return {
          bg: 'bg-[linear-gradient(160deg,#0f605d,#073335)] border-[#5eead4] shadow-[inset_0_1px_0_rgba(153,246,228,0.4),0_4px_10px_rgba(0,0,0,0.45)]',
          label: 'Qanat',
        };
      case 'bridge':
        return {
          bg: 'bg-[linear-gradient(160deg,#166534,#0b381e)] border-emerald-300 shadow-[inset_0_1px_0_rgba(187,247,208,0.4),0_4px_10px_rgba(0,0,0,0.45)]',
          label: 'Bridge',
        };
      default:
        return {
          bg: 'bg-[linear-gradient(160deg,#3a2c1c,#231a10)] border-[#c8922e]/40 hover:border-[#2ec4b6] shadow-[inset_0_3px_8px_rgba(0,0,0,0.5)]',
          label: 'Desert',
        };
    }
  };

  return (
    <div className="space-y-3.5">
      <StageRibbon
        steps={[
          {
            label: 'Restore Qanat & Wildlife Corridor',
            active: stage === 'grid',
            done: stage === 'pledge',
          },
          {
            label: 'Youth Eco-Action Pledge',
            active: stage === 'pledge',
            done: false,
          },
        ]}
      />

      {stage === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3.5 items-stretch">
          <div className="relative md:col-span-5 parchment-panel rounded-2xl p-4 sm:p-5 space-y-3 flex flex-col justify-between overflow-hidden">
            <BrassRivets />
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2 pb-1.5 border-b border-[#c99738]/40">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-[linear-gradient(180deg,#15803d,#0d4a26)] text-emerald-50 border border-[#e9b949]/45 shadow-sm">
                  <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-[#fef08a]" />
                  Touran Ranger Log
                </span>
                <button
                  type="button"
                  onClick={() => sound.speak(TOURAN_DATA.dispatches.join(' '))}
                  className="btn-turquoise p-1.5 rounded-lg cursor-pointer"
                  aria-label="Listen to Touran ranger dispatches"
                  title="Listen to Touran ranger dispatches"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              </div>
              <div className="space-y-1.5">
                {TOURAN_DATA.dispatches.map((d, idx) => (
                  <div
                    key={idx}
                    className="p-2.5 rounded-xl ivory-card border-l-[3px] border-l-emerald-700 text-xs text-[#1a2b33] leading-relaxed font-medium"
                  >
                    <GlossaryText text={d} showPersian={showPersian} />
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-1 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#9a6312]">
                  Conservation Tools
                </span>
                <span className="text-[11px] font-extrabold px-2 py-0.5 rounded bg-[#0a2d28] text-[#8ce9df] border border-[#2ec4b6]/40">
                  Budget: {remaining} {remaining === 1 ? 'Token' : 'Tokens'}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2 p-1.5 rounded-xl bg-[#2c1b0e]/12 border border-[#b47b19]/30 shadow-inner">
                <button
                  type="button"
                  aria-pressed={tool === 'qanat'}
                  onClick={() => {
                    sound.click();
                    setTool('qanat');
                  }}
                  className={`p-2.5 rounded-lg border-2 text-xs font-bold flex items-center gap-2 cursor-pointer transition ${
                    tool === 'qanat'
                      ? 'bg-[linear-gradient(160deg,#0f605d,#073335)] border-[#e9b949] text-white shadow-md'
                      : 'ivory-card text-[#132229] hover:border-[#0d5c63]'
                  }`}
                >
                  <Droplets className={`w-4 h-4 shrink-0 ${tool === 'qanat' ? 'text-[#8ce9df]' : 'text-[#0d5c63]'}`} />
                  Qanat Channel
                </button>
                <button
                  type="button"
                  aria-pressed={tool === 'bridge'}
                  onClick={() => {
                    sound.click();
                    setTool('bridge');
                  }}
                  className={`p-2.5 rounded-lg border-2 text-xs font-bold flex items-center gap-2 cursor-pointer transition ${
                    tool === 'bridge'
                      ? 'bg-[linear-gradient(160deg,#166534,#0b381e)] border-[#e9b949] text-white shadow-md'
                      : 'ivory-card text-[#132229] hover:border-emerald-700'
                  }`}
                >
                  <Footprints className={`w-4 h-4 shrink-0 ${tool === 'bridge' ? 'text-emerald-300' : 'text-emerald-700'}`} />
                  Green Bridge
                </button>
              </div>
              {hasPrecisionRelic && (
                <button
                  type="button"
                  disabled={relicUsed}
                  onClick={handleUseStarRing}
                  className="text-xs font-extrabold text-[#9a6312] disabled:text-emerald-800 inline-flex items-center gap-1 hover:underline disabled:no-underline cursor-pointer disabled:cursor-default"
                >
                  <HelpCircle className="w-3.5 h-3.5" />
                  {relicUsed ? 'Star Ring Applied ✓' : 'Use Star Ring (Place Next Corridor Tile)'}
                </button>
              )}
            </div>
          </div>

          {/* Right: Desert Brass Diorama Tray */}
          <div className="relative md:col-span-7 rounded-2xl p-4 sm:p-5 border-2 border-[#c8922e]/75 bg-[radial-gradient(circle_at_50%_28%,#3b2c1a_0%,#1c1711_58%,#0d1413_100%)] flex flex-col justify-between gap-3 shadow-[inset_0_0_32px_rgba(0,0,0,0.55),0_14px_30px_rgba(0,0,0,0.45)] overflow-hidden">
            <BrassRivets />
            <div className="text-center text-[10px] font-extrabold uppercase tracking-[0.22em] text-[#fbe294]/90">
              ✦ Touran Biosphere Diorama Tray ✦
            </div>
            <div className="p-2.5 sm:p-3 rounded-2xl bg-[linear-gradient(145deg,#4f361b,#26180b)] border-[3px] border-[#d4a342] shadow-[0_14px_28px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(254,243,199,0.28)] max-w-md mx-auto w-full">
              <div className="p-1.5 sm:p-2 rounded-xl bg-[#18130d]/90 border border-[#52b788]/35 shadow-[inset_0_4px_14px_rgba(0,0,0,0.7)]">
                <div className="grid grid-cols-4 gap-1.5 sm:gap-2">
                  {grid.map((row, rIdx) =>
                    row.map((cell, cIdx) => {
                      const st = tileStyle(cell);
                      const hasFlow = wateredCells.has(`${rIdx},${cIdx}`);
                      return (
                        <button
                          key={`${rIdx}-${cIdx}`}
                          type="button"
                          aria-label={`Row ${rIdx}, Column ${cIdx}: ${st.label}${hasFlow ? ' (water flowing)' : ''}`}
                          onClick={() => handleCellClick(rIdx, cIdx)}
                          className={`relative aspect-square rounded-xl border-2 p-0.5 sm:p-1 flex flex-col items-center justify-center text-center transition cursor-pointer overflow-hidden ${
                            st.bg
                          } ${hasFlow ? 'ring-2 ring-cyan-300/70 shadow-[0_0_14px_rgba(46,196,182,0.45)]' : ''}`}
                        >
                          {hasFlow && (
                            <span
                              aria-hidden="true"
                              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(94,234,212,0.22),transparent_72%)]"
                            />
                          )}
                          <span className="absolute top-0.5 left-1 sm:top-1 sm:left-1.5 text-[8px] font-bold text-white/65 leading-none z-10">
                            {rIdx},{cIdx}
                          </span>
                          {hasFlow && (
                            <span className="absolute top-1 right-1 sm:right-1.5 w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-cyan-300 shadow-[0_0_6px_#67e8f9] z-10" />
                          )}
                          <div className="relative z-10 pointer-events-none">
                            <EcoTerrainGraphic cell={cell} />
                          </div>
                          <span className="relative z-10 text-[8.5px] sm:text-[9.5px] font-bold text-[#faf3e0] leading-tight mt-0.5 drop-shadow">
                            {st.label}
                          </span>
                        </button>
                      );
                    })
                  )}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-bold text-[#8ce9df] px-1">
              <span>
                Qanat Reach: {wateredCells.size} {wateredCells.size === 1 ? 'cell' : 'cells'} •{' '}
                {isConnected() ? '✓ Cheetah Oasis Connected!' : 'Connecting...'}
              </span>
              <button
                type="button"
                onClick={() => {
                  sound.click();
                  setGrid(TOURAN_DATA.initialGrid.map((row) => [...row]));
                  setGridErr(null);
                }}
                className="text-slate-300 hover:text-[#fbe294] underline cursor-pointer"
              >
                Reset Eco-Grid
              </button>
            </div>

            {gridErr && (
              <div className="p-2.5 rounded-xl bg-rose-950/75 border border-rose-400/60 text-xs text-rose-100">
                {gridErr}
              </div>
            )}

            <button
              type="button"
              onClick={handleCheckEcoGrid}
              className="btn-turquoise w-full py-3 rounded-xl font-extrabold text-sm cursor-pointer"
            >
              Open Qanat Water &amp; Verify Cheetah Corridor
            </button>
          </div>
        </div>
      ) : (
        <div className="relative rounded-2xl p-1.5 bg-[linear-gradient(145deg,#1b4332,#0b2219)] border-2 border-[#c8922e] shadow-[0_16px_36px_rgba(0,0,0,0.5)]">
          <div className="relative parchment-panel rounded-xl p-5 sm:p-6 space-y-4 overflow-hidden">
            <BrassRivets />
            <div className="border-b-2 border-[#c99738]/40 pb-3">
              <div className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-emerald-800">
                ✦ Touran Biosphere Reserve • Official Charter ✦
              </div>
              <h3 className="font-display text-xl font-bold text-[#0c2630] mt-0.5">
                Sign the Youth Eco-Action Pledge
              </h3>
              <p className="text-xs text-[#2f454f] mt-0.5 font-medium">
                Select the <strong>3 genuine positive commitments</strong> to seal Touran Reserve ({selectedPledges.length}/3):
              </p>
            </div>

            <div className="space-y-2.5">
              {TOURAN_DATA.pledgeOptions.map((opt) => {
                const active = selectedPledges.includes(opt.id);
                return (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => togglePledge(opt.id)}
                    className={`w-full text-left p-3.5 rounded-xl border-2 text-sm font-semibold transition flex items-center justify-between gap-3 cursor-pointer ${
                      active
                        ? 'bg-[linear-gradient(155deg,#134e3e,#0b3228)] border-[#e9b949] text-[#faf3e0] shadow-md'
                        : 'ivory-card border-[#d4a64a]/75 text-[#132229] hover:border-emerald-700'
                    }`}
                  >
                    <span>{opt.text}</span>
                    <span
                      aria-hidden="true"
                      className={`w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 ${
                        active
                          ? 'bg-[#e9b949] border-[#fef3c7] text-[#0b2a22]'
                          : 'bg-[#f4e7c6] border-[#b47b19]/55'
                      }`}
                    >
                      {active && <CheckCircle2 className="w-4 h-4" />}
                    </span>
                  </button>
                );
              })}
            </div>

            {pledgeErr && (
              <div className="p-3 rounded-xl bg-rose-100 border border-rose-500 text-xs font-bold text-rose-900">
                {pledgeErr}
              </div>
            )}

            <button
              type="button"
              onClick={handleFinishTouran}
              className="btn-brass w-full py-3.5 rounded-xl font-extrabold text-sm cursor-pointer"
            >
              Seal Pledge &amp; Claim Touran Seal
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
