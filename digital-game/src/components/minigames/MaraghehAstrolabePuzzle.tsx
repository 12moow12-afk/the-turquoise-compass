import React, { useId, useState } from 'react';
import { CheckCircle2, Compass, HelpCircle, RotateCw, ShieldAlert, Volume2 } from 'lucide-react';
import { MARAGHEH_DATA } from '../../data/puzzlesData';
import type { RegionCompletionResult } from '../../types/game';
import { sound } from '../../utils/sound';
import { GlossaryText } from '../GlossaryText';
import { BrassRivets, StageRibbon } from '../GameArtSvgs';

interface Props {
  showPersian: boolean;
  hasPrecisionRelic?: boolean;
  onComplete: (result: RegionCompletionResult) => void;
}

const ROMAN_QUADRANTS = ['I', 'II', 'III', 'IV'] as const;

export const MaraghehAstrolabePuzzle: React.FC<Props> = ({
  showPersian,
  hasPrecisionRelic = false,
  onComplete,
}) => {
  const uid = useId();
  const astGoldId = `ast-gold-${uid}`;
  const dialSkyId = `ast-sky-${uid}`;

  const [stage, setStage] = useState<'astrolabe' | 'ai-debug'>('astrolabe');
  const [missionIdx, setMissionIdx] = useState(0);
  // Cumulative turn counters keep CSS rotation monotonic clockwise (+90deg per click)
  const [scholarTurns, setScholarTurns] = useState(1);
  const [breakTurns, setBreakTurns] = useState(2);
  const [modernTurns, setModernTurns] = useState(3);
  const [activeRing, setActiveRing] = useState<'scholar' | 'break' | 'modern'>('scholar');
  const [dialFeedback, setDialFeedback] = useState<{ text: string; ok: boolean } | null>(null);

  const [verdicts, setVerdicts] = useState<Record<string, boolean | null>>({});
  const [checkedClaimStatus, setCheckedClaimStatus] = useState<Record<string, boolean>>({});
  const [aiSubmitted, setAiSubmitted] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);
  const [mistakes, setMistakes] = useState(0);
  const [relicUsed, setRelicUsed] = useState(false);

  const ringScholar = scholarTurns % 4;
  const ringBreak = breakTurns % 4;
  const ringModern = modernTurns % 4;

  const mission = MARAGHEH_DATA.missions[missionIdx];

  const turnRing = (which: 'scholar' | 'break' | 'modern') => {
    sound.dialTurn();
    setActiveRing(which);
    setDialFeedback(null);
    if (which === 'scholar') setScholarTurns((v) => v + 1);
    if (which === 'break') setBreakTurns((v) => v + 1);
    if (which === 'modern') setModernTurns((v) => v + 1);
  };

  const snapTurnsToIndex = (currentTurns: number, targetIdx: number) => {
    const delta = (targetIdx - (currentTurns % 4) + 4) % 4;
    return currentTurns + delta;
  };

  const handleUseStarRing = () => {
    if (relicUsed) return;
    sound.snap();
    if (stage === 'astrolabe') {
      if (activeRing === 'scholar') {
        setScholarTurns((t) => snapTurnsToIndex(t, mission.targetScholar));
      } else if (activeRing === 'break') {
        setBreakTurns((t) => snapTurnsToIndex(t, mission.targetBreakthrough));
      } else {
        setModernTurns((t) => snapTurnsToIndex(t, mission.targetModern));
      }
      setDialFeedback({
        text: 'Star Ring aligned the selected ring to its true celestial quadrant!',
        ok: true,
      });
    } else {
      const targetClaim =
        MARAGHEH_DATA.aiClaims.find((c) => verdicts[c.id] !== c.isTrue) ||
        MARAGHEH_DATA.aiClaims[0];
      setVerdicts((v) => ({ ...v, [targetClaim.id]: targetClaim.isTrue }));
      setCheckedClaimStatus((s) => ({ ...s, [targetClaim.id]: true }));
      setAiSubmitted(true);
      setAiError(null);
    }
    setRelicUsed(true);
  };

  const handleLockAstrolabe = () => {
    const ok =
      ringScholar === mission.targetScholar &&
      ringBreak === mission.targetBreakthrough &&
      ringModern === mission.targetModern;

    if (ok) {
      sound.stopSpeech();
      sound.success();
      if (missionIdx + 1 < MARAGHEH_DATA.missions.length) {
        setMissionIdx((m) => m + 1);
        setDialFeedback({
          text: 'Aligned! Calibrating next observatory star target...',
          ok: true,
        });
      } else {
        setStage('ai-debug');
      }
    } else {
      sound.error();
      setMistakes((m) => m + 1);
      setDialFeedback({
        text: 'Astrolabe rings are misaligned. Rotate each ring until Scholar, Breakthrough, and Modern Impact match the clue!',
        ok: false,
      });
    }
  };

  const handleVerifyAI = () => {
    const allAnswered = MARAGHEH_DATA.aiClaims.every(
      (c) => verdicts[c.id] !== undefined && verdicts[c.id] !== null
    );
    if (!allAnswered) {
      sound.error();
      setAiError('Classify all 4 AI encyclopedia entries as Verified Fact or AI Myth.');
      return;
    }

    const statusMap: Record<string, boolean> = {};
    MARAGHEH_DATA.aiClaims.forEach((c) => {
      statusMap[c.id] = verdicts[c.id] === c.isTrue;
    });
    setCheckedClaimStatus(statusMap);
    setAiSubmitted(true);

    const allCorrect = MARAGHEH_DATA.aiClaims.every((c) => statusMap[c.id]);
    if (allCorrect) {
      sound.stopSpeech();
      sound.sealUnlock();
      const starsEarned = mistakes === 0 ? 3 : mistakes <= 2 ? 2 : 1;
      onComplete({
        regionId: 'maragheh',
        wisdomEarned: Math.max(75, 100 - mistakes * 5),
        competencyBonuses: {
          scienceLogic: 24,
          criticalThinking: 18,
          fluency: 12,
        },
        summaryHighlight:
          'You calibrated the Maragheh brass astrolabe for all 3 scholars and debugged every AI hallucination!',
        perfectRun: mistakes === 0,
        starsEarned,
      });
    } else {
      sound.error();
      setMistakes((m) => m + 1);
      setAiError(
        'One or more AI claims are misclassified! Re-check historical dates and whether students should blindly trust AI.'
      );
    }
  };

  const ringSpecs = [
    {
      key: 'scholar' as const,
      title: 'Outer Ring • Scholar',
      val: MARAGHEH_DATA.scholars[ringScholar],
      quad: ROMAN_QUADRANTS[ringScholar],
      matched: ringScholar === mission.targetScholar,
      swatch: '#E9B949',
      badge: 'bg-[linear-gradient(180deg,#b47b19,#784b0a)] text-[#fef3c7] border-[#fbe294]/60',
      plateBorder: 'border-[#c8922e] border-l-[#e9b949]',
      activeRingCls: 'ring-2 ring-[#e9b949] shadow-[0_8px_22px_rgba(233,185,73,0.28)]',
    },
    {
      key: 'break' as const,
      title: 'Middle Ring • Breakthrough',
      val: MARAGHEH_DATA.breakthroughs[ringBreak],
      quad: ROMAN_QUADRANTS[ringBreak],
      matched: ringBreak === mission.targetBreakthrough,
      swatch: '#2EC4B6',
      badge: 'bg-[linear-gradient(180deg,#0f766e,#083f44)] text-[#d8fff9] border-[#5eead4]/55',
      plateBorder: 'border-[#0f766e]/70 border-l-[#2ec4b6]',
      activeRingCls: 'ring-2 ring-[#2ec4b6] shadow-[0_8px_22px_rgba(46,196,182,0.28)]',
    },
    {
      key: 'modern' as const,
      title: 'Inner Ring • Modern Impact',
      val: MARAGHEH_DATA.modernLinks[ringModern],
      quad: ROMAN_QUADRANTS[ringModern],
      matched: ringModern === mission.targetModern,
      swatch: '#72B5E8',
      badge: 'bg-[linear-gradient(180deg,#1d4ed8,#172554)] text-sky-100 border-sky-300/55',
      plateBorder: 'border-[#1d4ed8]/60 border-l-[#72b5e8]',
      activeRingCls: 'ring-2 ring-[#72b5e8] shadow-[0_8px_22px_rgba(114,181,232,0.28)]',
    },
  ];

  const matchedCount = ringSpecs.filter((r) => r.matched).length;

  return (
    <div className="space-y-3">
      <StageRibbon
        steps={[
          {
            label: 'Calibrate Brass Astrolabe',
            active: stage === 'astrolabe',
            done: stage === 'ai-debug',
          },
          {
            label: 'Star-Chart AI Verification',
            active: stage === 'ai-debug',
            done: false,
          },
        ]}
      />

      {stage === 'astrolabe' ? (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3.5 items-stretch">
          {/* Left: Midnight Starlit Observatory Dial Instrument */}
          <div className="relative md:col-span-5 rounded-2xl p-3.5 sm:p-4 border-2 border-[#c8922e]/70 bg-[radial-gradient(circle_at_50%_42%,#0e2d44_0%,#061724_58%,#030c14_100%)] flex flex-col justify-between gap-2.5 shadow-[inset_0_0_32px_rgba(0,0,0,0.6),0_14px_30px_rgba(0,0,0,0.45)] overflow-hidden">
            <BrassRivets />
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#0d3550]/85 text-sky-200 border border-sky-400/40">
                  <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-[#fbe294]" />
                  Calibration {missionIdx + 1} of {MARAGHEH_DATA.missions.length}
                </span>
                <button
                  type="button"
                  onClick={() => sound.speak(mission.clue)}
                  className="p-1.5 rounded-lg bg-[#2ec4b6]/20 border border-[#2ec4b6]/40 text-[#8ce9df] hover:bg-[#2ec4b6]/30 cursor-pointer transition"
                  aria-label="Listen to observatory clue"
                  title="Listen to observatory clue"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              </div>
              <p className="text-xs sm:text-[13px] text-[#faf3e0] leading-snug">
                <GlossaryText text={mission.clue} showPersian={showPersian} />
              </p>
            </div>

            {/* Engraved Brass Astrolabe Dial (compact for crisp 1280x800 fold balance) */}
            <div className="flex flex-col items-center justify-center py-1.5 px-2 bg-[#041019]/80 rounded-2xl border border-[#e9b949]/35 shadow-[inset_0_0_24px_rgba(0,0,0,0.65)]">
              <svg
                viewBox="0 0 260 260"
                className="w-44 h-44 sm:w-[196px] sm:h-[196px] select-none drop-shadow-[0_6px_18px_rgba(0,0,0,0.55)]"
                aria-label="Interactive concentric brass astrolabe dial"
              >
                <defs>
                  <linearGradient id={astGoldId} gradientUnits="userSpaceOnUse" x1="20" y1="20" x2="240" y2="240">
                    <stop offset="0%" stopColor="#FEF3C7" />
                    <stop offset="50%" stopColor="#E9B949" />
                    <stop offset="100%" stopColor="#9A6B16" />
                  </linearGradient>
                  <radialGradient id={dialSkyId} gradientUnits="userSpaceOnUse" cx="130" cy="118" r="102">
                    <stop offset="0%" stopColor="#123852" />
                    <stop offset="68%" stopColor="#061724" />
                    <stop offset="100%" stopColor="#030B12" />
                  </radialGradient>
                </defs>

                {/* Celestial starplate backdrop */}
                <circle cx="130" cy="130" r="102" fill={`url(#${dialSkyId})`} stroke="#E9B949" strokeOpacity="0.45" strokeWidth="1.4" />
                {/* Subtle stars */}
                {[
                  [92, 68, 1.1],
                  [172, 74, 1.0],
                  [80, 160, 0.9],
                  [178, 164, 1.2],
                  [148, 52, 0.9],
                  [112, 204, 1.0],
                ].map(([sx, sy, sr], idx) => (
                  <circle key={idx} cx={sx} cy={sy} r={sr} fill="#FEF3C7" fillOpacity="0.42" />
                ))}

                {/* Subtle 4-quadrant alignment crosshairs */}
                <line x1="130" y1="28" x2="130" y2="232" stroke="#FAF3E0" strokeOpacity="0.18" strokeWidth="1" strokeDasharray="3 3" />
                <line x1="28" y1="130" x2="232" y2="130" stroke="#FAF3E0" strokeOpacity="0.18" strokeWidth="1" strokeDasharray="3 3" />

                {/* Outer engraved bezel & degree tick marks (r=94..102) */}
                <circle cx="130" cy="130" r="97" fill="none" stroke="#E9B949" strokeOpacity="0.25" strokeWidth="1" />
                {Array.from({ length: 24 }).map((_, i) => {
                  const deg = i * 15;
                  return (
                    <line
                      key={i}
                      x1="130"
                      y1="28"
                      x2="130"
                      y2={i % 2 === 0 ? '36' : '33'}
                      stroke="#E9B949"
                      strokeOpacity="0.65"
                      strokeWidth="1.5"
                      transform={`rotate(${deg} 130 130)`}
                    />
                  );
                })}

                {/* Offset Quadrant Roman numerals outside ticks with dark pill badge */}
                {[
                  { label: 'I', x: 130, y: 14, idx: 0 },
                  { label: 'II', x: 246, y: 130, idx: 1 },
                  { label: 'III', x: 130, y: 246, idx: 2 },
                  { label: 'IV', x: 14, y: 130, idx: 3 },
                ].map((q) => {
                  const isAnyMatched =
                    (ringScholar === q.idx && ringScholar === mission.targetScholar) ||
                    (ringBreak === q.idx && ringBreak === mission.targetBreakthrough) ||
                    (ringModern === q.idx && ringModern === mission.targetModern);
                  return (
                    <g key={q.label}>
                      <circle
                        cx={q.x}
                        cy={q.y}
                        r="11.5"
                        fill="#061824"
                        stroke={isAnyMatched ? '#2EC4B6' : '#E9B949'}
                        strokeOpacity={isAnyMatched ? 1 : 0.65}
                        strokeWidth="1.6"
                      />
                      <text
                        x={q.x}
                        y={q.y}
                        textAnchor="middle"
                        dominantBaseline="central"
                        fill="#FBE294"
                        fontSize="10.5"
                        fontWeight="bold"
                      >
                        {q.label}
                      </text>
                    </g>
                  );
                })}

                {/* Starlight Alignment Beams toward actual aligned ring quadrant */}
                {ringScholar === mission.targetScholar && (
                  <g transform={`rotate(${ringScholar * 90} 130 130)`}>
                    <line x1="130" y1="130" x2="130" y2="48" stroke="#FACC15" strokeWidth="2.5" strokeOpacity="0.7" />
                  </g>
                )}
                {ringBreak === mission.targetBreakthrough && (
                  <g transform={`rotate(${ringBreak * 90} 130 130)`}>
                    <line x1="130" y1="130" x2="130" y2="71" stroke="#2EC4B6" strokeWidth="2.5" strokeOpacity="0.7" />
                  </g>
                )}
                {ringModern === mission.targetModern && (
                  <g transform={`rotate(${ringModern * 90} 130 130)`}>
                    <line x1="130" y1="130" x2="130" y2="93" stroke="#72B5E8" strokeWidth="2.5" strokeOpacity="0.75" />
                  </g>
                )}

                {/* Outer Ring: Scholar (r=82) */}
                <g
                  style={{
                    transform: `rotate(${scholarTurns * 90}deg)`,
                    transformOrigin: '130px 130px',
                    transformBox: 'view-box',
                    transition: 'transform 320ms cubic-bezier(0.22, 1, 0.36, 1)',
                  }}
                  onClick={() => turnRing('scholar')}
                  className="cursor-pointer"
                >
                  <circle cx="130" cy="130" r="82" fill="none" stroke="transparent" strokeWidth="18" />
                  {activeRing === 'scholar' && (
                    <circle cx="130" cy="130" r="82" fill="none" stroke="#FEF3C7" strokeOpacity="0.38" strokeWidth="12" />
                  )}
                  <circle cx="130" cy="130" r="82" fill="none" stroke={`url(#${astGoldId})`} strokeWidth="7" />
                  <polygon points="130,39 135.5,51 124.5,51" fill="#FEF3C7" stroke="#07161e" strokeWidth="0.8" />
                </g>

                {/* Middle Ring: Breakthrough (r=59) */}
                <g
                  style={{
                    transform: `rotate(${breakTurns * 90}deg)`,
                    transformOrigin: '130px 130px',
                    transformBox: 'view-box',
                    transition: 'transform 320ms cubic-bezier(0.22, 1, 0.36, 1)',
                  }}
                  onClick={() => turnRing('break')}
                  className="cursor-pointer"
                >
                  <circle cx="130" cy="130" r="59" fill="none" stroke="transparent" strokeWidth="16" />
                  {activeRing === 'break' && (
                    <circle cx="130" cy="130" r="59" fill="none" stroke="#8CE9DF" strokeOpacity="0.38" strokeWidth="11" />
                  )}
                  <circle cx="130" cy="130" r="59" fill="none" stroke="#2EC4B6" strokeWidth="6" strokeDasharray="11 5" />
                  <circle cx="130" cy="71" r="6.5" fill="#2EC4B6" stroke="#FAF3E0" strokeWidth="1.5" />
                </g>

                {/* Inner Ring: Modern Impact (r=37) */}
                <g
                  style={{
                    transform: `rotate(${modernTurns * 90}deg)`,
                    transformOrigin: '130px 130px',
                    transformBox: 'view-box',
                    transition: 'transform 320ms cubic-bezier(0.22, 1, 0.36, 1)',
                  }}
                  onClick={() => turnRing('modern')}
                  className="cursor-pointer"
                >
                  <circle cx="130" cy="130" r="37" fill="none" stroke="transparent" strokeWidth="15" />
                  {activeRing === 'modern' && (
                    <circle cx="130" cy="130" r="37" fill="none" stroke="#BAE6FD" strokeOpacity="0.42" strokeWidth="10" />
                  )}
                  <circle cx="130" cy="130" r="37" fill="none" stroke="#72B5E8" strokeWidth="5" />
                  <circle cx="130" cy="93" r="5.5" fill="#72B5E8" stroke="#FAF3E0" strokeWidth="1.5" />
                </g>

                <circle cx="130" cy="130" r="14" fill="#0B2238" stroke={`url(#${astGoldId})`} strokeWidth="3" />
                <circle cx="130" cy="130" r="4.5" fill="#2EC4B6" />
              </svg>
            </div>

            {/* Etched Celestial Ring Legend & Live Status Readout */}
            <div className="grid grid-cols-3 gap-1.5 text-[10px] font-bold">
              {ringSpecs.map((r) => (
                <div
                  key={r.key}
                  className={`px-2 py-1.5 rounded-lg border text-center transition ${
                    r.matched
                      ? 'bg-emerald-950/75 border-emerald-400/60 text-emerald-200'
                      : 'bg-[#071c29]/90 border-[#e9b949]/25 text-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-center gap-1 leading-none">
                    <span
                      aria-hidden="true"
                      className="w-2 h-2 rounded-full shrink-0"
                      style={{ backgroundColor: r.swatch }}
                    />
                    <span className="uppercase tracking-wider text-[9px] text-[#fbe294]">
                      {r.key === 'scholar' ? 'Outer' : r.key === 'break' ? 'Middle' : 'Inner'}
                    </span>
                  </div>
                  <div className="mt-1 font-extrabold leading-none">
                    {r.quad} {r.matched ? '• Lock' : ''}
                  </div>
                </div>
              ))}
            </div>
            <div className="text-center text-[10.5px] font-bold tracking-wider uppercase text-[#8ce9df]/90">
              {matchedCount}/3 Celestial Bearings Aligned
            </div>
          </div>

          {/* Right: Engraved Brass & Parchment Astrolabe Index Plates */}
          <div className="relative md:col-span-7 parchment-panel rounded-2xl p-4 sm:p-5 flex flex-col justify-between gap-3 overflow-hidden">
            <BrassRivets />
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-1.5 border-b border-[#c99738]/40">
                <h3 className="font-display text-base sm:text-lg font-bold text-[#0c2630] flex items-center gap-2">
                  <Compass className="w-5 h-5 text-[#9a6312]" />
                  Concentric Astrolabe Index Plates
                </h3>
                {hasPrecisionRelic && (
                  <button
                    type="button"
                    disabled={relicUsed}
                    onClick={handleUseStarRing}
                    className="text-xs font-extrabold text-[#9a6312] disabled:text-emerald-800 inline-flex items-center gap-1 hover:underline disabled:no-underline cursor-pointer disabled:cursor-default"
                  >
                    <HelpCircle className="w-3.5 h-3.5" />
                    {relicUsed ? 'Star Ring Applied ✓' : 'Use Star Ring (Align Active Ring)'}
                  </button>
                )}
              </div>

              {ringSpecs.map((ring) => {
                const isActive = activeRing === ring.key;
                return (
                  <div
                    key={ring.key}
                    onClick={() => {
                      sound.click();
                      setActiveRing(ring.key);
                    }}
                    className={`relative rounded-xl px-4 py-2.5 bg-[linear-gradient(155deg,#fffdf6_0%,#f2e3c0_100%)] border-2 border-l-4 ${ring.plateBorder} flex items-center justify-between gap-3 transition cursor-pointer shadow-[0_4px_12px_rgba(120,75,10,0.12),inset_0_1px_0_rgba(255,255,255,0.8)] ${
                      isActive ? ring.activeRingCls : 'hover:brightness-[0.99]'
                    }`}
                  >
                    <BrassRivets className="w-1 h-1 opacity-75" />
                    <div className="min-w-0 pl-1">
                      <div className="flex flex-wrap items-center gap-1.5 mb-0.5">
                        <span className={`inline-block text-[9.5px] uppercase tracking-wider font-extrabold px-2 py-0.5 rounded border shadow-sm ${ring.badge}`}>
                          {ring.title}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[10px] font-extrabold px-1.5 py-0.5 rounded bg-[#071c26] text-[#fbe294] border border-[#e9b949]/45">
                          Pos {ring.quad}
                        </span>
                        {ring.matched && (
                          <span className="text-[10px] font-extrabold px-1.5 py-0.5 rounded bg-emerald-700/15 text-emerald-900 border border-emerald-700/35">
                            ✓ Aligned
                          </span>
                        )}
                      </div>
                      <div className="font-display text-sm sm:text-[15px] font-bold text-[#0c2630] leading-snug">
                        {ring.val}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        turnRing(ring.key);
                      }}
                      className="btn-brass px-3 py-1.5 rounded-lg text-xs font-extrabold flex items-center gap-1.5 cursor-pointer shrink-0 active:scale-[0.97] transition"
                    >
                      <RotateCw className="w-3.5 h-3.5" />
                      Rotate
                    </button>
                  </div>
                );
              })}
            </div>

            {dialFeedback && (
              <div
                className={`px-3.5 py-2 rounded-xl border text-xs font-semibold ${
                  dialFeedback.ok
                    ? 'bg-emerald-950 border-emerald-500 text-emerald-100'
                    : 'bg-rose-950/90 border-rose-400 text-rose-100'
                }`}
              >
                {dialFeedback.text}
              </div>
            )}

            <button
              type="button"
              onClick={handleLockAstrolabe}
              className="btn-turquoise w-full py-3 rounded-xl font-extrabold text-sm cursor-pointer active:scale-[0.99] transition"
            >
              Lock Astrolabe Coordinates
            </button>
          </div>
        </div>
      ) : (
        <div className="relative rounded-2xl p-5 sm:p-6 border-2 border-[#c8922e]/65 bg-[radial-gradient(circle_at_85%_10%,rgba(114,181,232,0.12),transparent_45%),linear-gradient(160deg,#081d2b_0%,#05121b_100%)] space-y-4 shadow-[inset_0_0_30px_rgba(0,0,0,0.5)] overflow-hidden">
          <BrassRivets />
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#e9b949]/30">
            <div>
              <div className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#8ce9df]">
                ✦ Observatory Verification Ledger ✦
              </div>
              <h3 className="font-display text-xl font-bold text-[#faf3e0] flex items-center gap-2 mt-0.5">
                <ShieldAlert className="w-5 h-5 text-[#e9b949]" />
                Star-Chart AI Verification Desk
              </h3>
              <p className="text-xs font-medium text-slate-300 mt-0.5">
                Stamp each AI-generated star-chart entry with either <strong className="text-emerald-300">VERIFIED FACT</strong> or <strong className="text-rose-300">AI MYTH</strong>.
              </p>
            </div>
            {hasPrecisionRelic && (
              <button
                type="button"
                disabled={relicUsed}
                onClick={handleUseStarRing}
                className="text-xs font-extrabold text-[#fbe294] disabled:text-emerald-300 inline-flex items-center gap-1 hover:underline disabled:no-underline cursor-pointer disabled:cursor-default"
              >
                <HelpCircle className="w-4 h-4" />
                {relicUsed ? 'Star Ring Applied ✓' : 'Use Star Ring (Verify 1 Entry)'}
              </button>
            )}
          </div>

          <div className="space-y-2.5">
            {MARAGHEH_DATA.aiClaims.map((claim, idx) => {
              const chosen = verdicts[claim.id];
              const checked = aiSubmitted && claim.id in checkedClaimStatus;
              const isRight = checked && checkedClaimStatus[claim.id];
              return (
                <div
                  key={claim.id}
                  className="relative p-3.5 sm:p-4 rounded-xl ivory-card border-2 border-[#d4a64a] space-y-2.5 shadow-md"
                >
                  <div className="flex items-start gap-2.5">
                    <span className="w-6 h-6 rounded-full bg-[#09232e] border border-[#e9b949]/70 text-[#fbe294] text-[10px] font-extrabold flex items-center justify-center shrink-0 mt-0.5">
                      {ROMAN_QUADRANTS[idx] ?? idx + 1}
                    </span>
                    <p className="text-sm font-semibold text-[#0c2630] leading-snug">{claim.statement}</p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 pl-8">
                    <button
                      type="button"
                      onClick={() => {
                        sound.click();
                        setVerdicts((v) => ({ ...v, [claim.id]: true }));
                        setCheckedClaimStatus((prev) => {
                          const next = { ...prev };
                          delete next[claim.id];
                          return next;
                        });
                        setAiError(null);
                      }}
                      className={`px-3.5 py-1.5 rounded-lg text-[11px] uppercase tracking-wider font-extrabold border-2 cursor-pointer transition ${
                        chosen === true
                          ? 'bg-emerald-800 text-[#fef3c7] border-emerald-950 shadow-[inset_0_1px_0_rgba(255,255,255,0.25),0_3px_10px_rgba(6,95,70,0.4)]'
                          : 'bg-emerald-50/90 text-emerald-900 border-emerald-700/45 hover:bg-emerald-100'
                      }`}
                    >
                      ✓ Verified Fact
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        sound.click();
                        setVerdicts((v) => ({ ...v, [claim.id]: false }));
                        setCheckedClaimStatus((prev) => {
                          const next = { ...prev };
                          delete next[claim.id];
                          return next;
                        });
                        setAiError(null);
                      }}
                      className={`px-3.5 py-1.5 rounded-lg text-[11px] uppercase tracking-wider font-extrabold border-2 cursor-pointer transition ${
                        chosen === false
                          ? 'bg-rose-800 text-[#fef3c7] border-rose-950 shadow-[inset_0_1px_0_rgba(255,255,255,0.25),0_3px_10px_rgba(159,18,57,0.4)]'
                          : 'bg-rose-50/90 text-rose-900 border-rose-700/45 hover:bg-rose-100'
                      }`}
                    >
                      ✕ AI Myth
                    </button>
                    {checked && (
                      <span
                        className={`text-xs font-bold px-2.5 py-1 rounded-lg ${
                          isRight
                            ? 'text-emerald-900 bg-emerald-100 border border-emerald-500/60'
                            : 'text-rose-900 bg-rose-100 border border-rose-500/60'
                        }`}
                      >
                        {isRight ? `✓ ${claim.explanation}` : 'Needs review — check historical date or verification rule.'}
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {aiError && (
            <div className="p-3 rounded-xl bg-rose-950/75 border border-rose-400/60 text-xs font-bold text-rose-100">
              {aiError}
            </div>
          )}

          <button
            type="button"
            onClick={handleVerifyAI}
            className="btn-brass w-full py-3.5 rounded-xl font-extrabold text-sm flex items-center justify-center gap-2 cursor-pointer"
          >
            <CheckCircle2 className="w-4 h-4" />
            Publish Verified Science &amp; Claim Maragheh Seal
          </button>
        </div>
      )}
    </div>
  );
};
