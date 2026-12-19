import React, { useId, useMemo, useState } from 'react';
import { CheckCircle2, HelpCircle, Scale, Sparkles, Volume2 } from 'lucide-react';
import { HAMADAN_DATA } from '../../data/puzzlesData';
import type { RegionCompletionResult } from '../../types/game';
import { sound } from '../../utils/sound';
import { GlossaryText } from '../GlossaryText';
import { BrassRivets, RemedyIconSvg, StageRibbon } from '../GameArtSvgs';

interface Props {
  showPersian: boolean;
  hasPrecisionRelic?: boolean;
  onComplete: (result: RegionCompletionResult) => void;
}

const clampPct = (val: number) => Math.max(0, Math.min(100, Math.round(val)));

export const HamadanHealingPuzzle: React.FC<Props> = ({
  showPersian,
  hasPrecisionRelic = false,
  onComplete,
}) => {
  const uid = useId();
  const brassGradId = `brass-base-${uid}`;

  const [patientIdx, setPatientIdx] = useState(0);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [patientSuccess, setPatientSuccess] = useState<string | null>(null);
  const [scaleMsg, setScaleMsg] = useState<string | null>(null);
  const [rxStage, setRxStage] = useState(false);
  const [mistakes, setMistakes] = useState(0);
  const [relicUsed, setRelicUsed] = useState(false);

  const [rxAnswers, setRxAnswers] = useState<Record<string, string>>({
    rx1: '',
    rx2: '',
    rx3: '',
  });
  const [rxError, setRxError] = useState<string | null>(null);

  const patient = HAMADAN_DATA.patients[patientIdx];

  // Ensure healthy remedies aren't always grouped in the first 3 positions
  const displayItems = useMemo(() => {
    const items = patient.items;
    const firstThreeAllHealthy =
      items.length === 6 && items.slice(0, 3).every((i) => i.healthy);
    if (!firstThreeAllHealthy) return items;
    return patientIdx === 0
      ? [items[0], items[3], items[4], items[1], items[2], items[5]]
      : [items[3], items[0], items[1], items[4], items[5], items[2]];
  }, [patient, patientIdx]);

  const selectedItems = patient.items.filter((i) => selectedIds.includes(i.id));
  const badCount = selectedItems.filter((i) => !i.healthy).length;
  const goodCount = selectedItems.filter((i) => i.healthy).length;
  const tiltDeg = badCount > 0 ? 13 : goodCount === 3 ? 0 : (3 - goodCount) * -4;
  const isBalanced = badCount === 0 && goodCount === 3;

  const calmPct = clampPct(25 + goodCount * 25 - badCount * 30);
  const vitalityPct = clampPct(
    15 + goodCount * 28 - badCount * 25 + (isBalanced ? 1 : 0)
  );
  const harmonyPct = clampPct(
    badCount > 0 ? Math.max(0, 20 - badCount * 10) : isBalanced ? 100 : 25 + goodCount * 20
  );

  const toggleItem = (id: string) => {
    if (patientSuccess) return;
    sound.click();
    setScaleMsg(null);
    if (selectedIds.includes(id)) {
      setSelectedIds((prev) => prev.filter((x) => x !== id));
    } else if (selectedIds.length < 3) {
      setSelectedIds((prev) => [...prev, id]);
    } else {
      setScaleMsg('The scale holds 3 remedies. Deselect one before adding another.');
    }
  };

  const handleUseStarRing = () => {
    if (relicUsed || patientSuccess) return;
    const nextHealthy = patient.items.find(
      (it) => it.healthy && !selectedIds.includes(it.id)
    );
    if (!nextHealthy) return;
    sound.snap();
    setScaleMsg(null);
    const cleaned = selectedIds.filter((id) =>
      patient.items.find((it) => it.id === id)?.healthy
    );
    const next = cleaned.length < 3 ? [...cleaned, nextHealthy.id] : [...cleaned.slice(0, 2), nextHealthy.id];
    setSelectedIds(next);
    setRelicUsed(true);
  };

  const handleCheckScale = () => {
    if (isBalanced) {
      sound.success();
      setPatientSuccess(patient.successNote);
    } else {
      sound.error();
      setMistakes((m) => m + 1);
      setScaleMsg(
        'The brass scale is off-balance! Remove unhealthy habits and place the 3 healing choices.'
      );
    }
  };

  const handleNextPatient = () => {
    sound.stopSpeech();
    sound.click();
    setPatientSuccess(null);
    setSelectedIds([]);
    setScaleMsg(null);
    if (patientIdx + 1 < HAMADAN_DATA.patients.length) {
      setPatientIdx((p) => p + 1);
    } else {
      setRxStage(true);
    }
  };

  const handleFinishRx = () => {
    const allFilled = HAMADAN_DATA.prescriptionBlanks.every(
      (b) => Boolean(rxAnswers[b.id])
    );
    if (!allFilled) {
      sound.error();
      setRxError('Choose an option for all 3 prescription blanks before signing.');
      return;
    }

    const ok = HAMADAN_DATA.prescriptionBlanks.every(
      (b) => rxAnswers[b.id] === b.correct
    );
    if (ok) {
      sound.stopSpeech();
      sound.sealUnlock();
      const starsEarned = mistakes === 0 ? 3 : mistakes <= 2 ? 2 : 1;
      onComplete({
        regionId: 'hamadan',
        wisdomEarned: Math.max(75, 95 - mistakes * 5),
        competencyBonuses: {
          scienceLogic: 18,
          civicEmpathy: 20,
          fluency: 16,
        },
        summaryHighlight:
          'You balanced Avicenna’s brass scale for both student and elder and wrote an accurate English wellness prescription!',
        perfectRun: mistakes === 0,
        starsEarned,
      });
    } else {
      sound.error();
      setMistakes((m) => m + 1);
      setRxError(
        'Check grammar & meaning in Avicenna’s prescription blanks ("should", "because", "instead of").'
      );
    }
  };

  return (
    <div className="space-y-3.5">
      <StageRibbon
        steps={[
          { label: 'Balance Brass Scale (2 Visitors)', active: !rxStage, done: rxStage },
          { label: 'English Wellness Prescription', active: rxStage, done: false },
        ]}
      />

      {!rxStage ? (
        /* Open Illuminated Manuscript Folio with subtle spine crease & crimson bookmark */
        <div className="relative rounded-2xl p-1.5 bg-[linear-gradient(145deg,#5a3514,#2d1807)] border-2 border-[#c8922e] shadow-[0_18px_40px_rgba(0,0,0,0.5)]">
          {/* Woven crimson silk bookmark peeking out */}
          <span
            aria-hidden="true"
            className="pointer-events-none hidden sm:block absolute -top-1.5 right-6 w-4 h-5 bg-[linear-gradient(180deg,#9f1239,#be123c)] rounded-t-sm shadow-md z-20 [clip-path:polygon(0_0,100%_0,100%_100%,50%_72%,0_100%)]"
          />
          <div className="relative grid grid-cols-1 md:grid-cols-12 rounded-xl overflow-hidden parchment-panel border border-[#b47b19]/60">
            {/* Subtle manuscript spine crease on desktop */}
            <div
              aria-hidden="true"
              className="hidden md:block pointer-events-none absolute top-0 bottom-0 left-[41.666%] -translate-x-1/2 w-5 bg-[linear-gradient(90deg,transparent_0%,rgba(104,64,12,0.22)_50%,transparent_100%)] z-10"
            />
            <div className="relative md:col-span-5 p-4 sm:p-5 space-y-3 flex flex-col justify-between">
              <BrassRivets />
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[linear-gradient(180deg,#0f766e,#083e44)] text-[#fef3c7] border border-[#e9b949]/45 shadow-sm">
                    Folio {patientIdx + 1}/{HAMADAN_DATA.patients.length} • {patient.name}
                  </span>
                  <button
                    type="button"
                    onClick={() => sound.speak(patient.complaint)}
                    className="btn-turquoise p-1.5 rounded-lg cursor-pointer shrink-0"
                    aria-label="Listen to visitor complaint"
                    title="Listen to visitor complaint"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                </div>
                <p className="text-xs sm:text-[13px] text-[#1a2b33] italic ivory-card p-3 rounded-xl font-medium border-l-[3px] border-l-[#b47b19]">
                  <GlossaryText text={patient.complaint} showPersian={showPersian} />
                </p>
              </div>

              {/* Ornate Candlelit Brass Scale Niche with etched degree arc */}
              <div className="relative py-2 flex flex-col items-center bg-[radial-gradient(circle_at_50%_20%,#123747_0%,#061820_65%,#030d12_100%)] rounded-2xl border-2 border-[#c8922e] shadow-[inset_0_0_24px_rgba(0,0,0,0.65)]">
                <BrassRivets className="w-1 h-1" />
                <svg viewBox="0 0 260 152" aria-hidden="true" className="w-56 sm:w-60 h-32">
                  <defs>
                    <linearGradient id={brassGradId} gradientUnits="userSpaceOnUse" x1="40" y1="15" x2="220" y2="148">
                      <stop offset="0%" stopColor="#FEF3C7" />
                      <stop offset="50%" stopColor="#E9B949" />
                      <stop offset="100%" stopColor="#B47B19" />
                    </linearGradient>
                  </defs>
                  {/* Etched equilibrium degree arc behind beam */}
                  <path
                    d="M66 56 A68 68 0 0 1 194 56"
                    fill="none"
                    stroke="#E9B949"
                    strokeOpacity="0.28"
                    strokeWidth="1.2"
                    strokeDasharray="3 3"
                  />
                  {[-24, -12, 0, 12, 24].map((deg) => (
                    <line
                      key={deg}
                      x1="130"
                      y1="8"
                      x2="130"
                      y2={deg === 0 ? '18' : '13'}
                      stroke={deg === 0 ? '#5EEAD4' : '#E9B949'}
                      strokeOpacity={deg === 0 ? 0.9 : 0.45}
                      strokeWidth={deg === 0 ? '2' : '1.1'}
                      transform={`rotate(${deg} 130 78)`}
                    />
                  ))}
                  <line x1="130" y1="20" x2="130" y2="130" stroke={`url(#${brassGradId})`} strokeWidth="6" strokeLinecap="round" />
                  <polygon points="104,130 156,130 170,145 90,145" fill={`url(#${brassGradId})`} stroke="#FEF3C7" strokeWidth="0.9" strokeLinejoin="round" />
                  <circle cx="130" cy="18" r="5.5" fill="#2EC4B6" stroke="#FEF3C7" strokeWidth="1.4" />

                  <g
                    style={{
                      transform: `rotate(${tiltDeg}deg)`,
                      transformOrigin: '130px 36px',
                      transformBox: 'view-box',
                      transition: 'transform 500ms cubic-bezier(0.34, 1.56, 0.64, 1)',
                    }}
                  >
                    <line x1="40" y1="36" x2="220" y2="36" stroke="#FBE294" strokeWidth="5" strokeLinecap="round" />
                    {/* Left Pan: Patient Burden (counter-rotated so pan hangs plumb) */}
                    <g
                      style={{
                        transform: `rotate(${-tiltDeg}deg)`,
                        transformOrigin: '50px 36px',
                        transformBox: 'view-box',
                        transition: 'transform 500ms cubic-bezier(0.34, 1.56, 0.64, 1)',
                      }}
                    >
                      <line x1="50" y1="36" x2="34" y2="84" stroke="#CBD5E1" strokeWidth="1.4" />
                      <line x1="50" y1="36" x2="66" y2="84" stroke="#CBD5E1" strokeWidth="1.4" />
                      <path d="M26 84 Q50 104 74 84 Z" fill="#2EC4B6" stroke="#FAF3E0" strokeWidth="1.5" />
                      <circle cx="44" cy="79" r="5" fill="#FBE294" />
                      <circle cx="56" cy="79" r="5" fill="#8CE9DF" />
                    </g>

                    {/* Right Pan: Placed Remedies (counter-rotated so pan hangs plumb) */}
                    <g
                      style={{
                        transform: `rotate(${-tiltDeg}deg)`,
                        transformOrigin: '210px 36px',
                        transformBox: 'view-box',
                        transition: 'transform 500ms cubic-bezier(0.34, 1.56, 0.64, 1)',
                      }}
                    >
                      <line x1="210" y1="36" x2="194" y2="84" stroke="#CBD5E1" strokeWidth="1.4" />
                      <line x1="210" y1="36" x2="226" y2="84" stroke="#CBD5E1" strokeWidth="1.4" />
                      <path
                        d="M186 84 Q210 104 234 84 Z"
                        fill={badCount > 0 ? '#E11D48' : isBalanced ? '#10B981' : '#E9B949'}
                        stroke="#FAF3E0"
                        strokeWidth="1.5"
                      />
                      {selectedItems.map((it, idx) => (
                        <circle
                          key={it.id}
                          cx={198 + idx * 12}
                          cy={78}
                          r="5.5"
                          fill={it.healthy ? '#5EEAD4' : '#FDA4AF'}
                          stroke="#07161e"
                          strokeWidth="1"
                        />
                      ))}
                    </g>
                  </g>
                  <circle cx="130" cy="36" r="7" fill="#2EC4B6" stroke="#FAF3E0" strokeWidth="2" />
                </svg>
                <div
                  className={`text-xs font-bold pb-2 ${
                    badCount > 0
                      ? 'text-rose-300'
                      : isBalanced
                      ? 'text-emerald-300'
                      : 'text-[#fbe294]'
                  }`}
                >
                  {badCount > 0
                    ? 'Warning: Unhealthy habit tipping scale!'
                    : isBalanced
                    ? 'Perfect Equilibrium Achieved!'
                    : `Selected ${selectedIds.length}/3 Remedies`}
                </div>
                <div className="w-full px-4 pb-2 grid grid-cols-3 gap-2 text-[10px] font-bold">
                  {[
                    { label: 'Calm', pct: calmPct, textCls: 'text-[#8ce9df]', barCls: 'bg-gradient-to-r from-[#0d8a80] to-[#5eead4]' },
                    { label: 'Vitality', pct: vitalityPct, textCls: 'text-[#fbe294]', barCls: 'bg-gradient-to-r from-[#c4891a] to-[#fbe294]' },
                    { label: 'Harmony', pct: harmonyPct, textCls: 'text-emerald-300', barCls: 'bg-gradient-to-r from-emerald-600 to-emerald-300' },
                  ].map((m) => (
                    <div key={m.label} className="space-y-1 text-center">
                      <div className={m.textCls}>
                        {m.label}: {m.pct}%
                      </div>
                      <div className="h-2 w-full rounded-full bg-black/45 border border-[#e9b949]/35 p-[1px] overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all duration-300 ${badCount > 0 ? 'bg-rose-400' : m.barCls}`}
                          style={{ width: `${m.pct}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="relative md:col-span-7 p-4 sm:p-5 flex flex-col justify-between gap-3 md:border-l border-[#b47b19]/30">
              <BrassRivets />
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3 pb-1.5 border-b border-[#c99738]/40">
                  <h3 className="font-display text-base sm:text-lg font-bold text-[#0c2630] flex items-center gap-2">
                    <Scale className="w-5 h-5 text-[#9a6312]" />
                    Apothecary Shelf • Pick 3 for {patient.name}
                  </h3>
                  {hasPrecisionRelic && !patientSuccess && (
                    <button
                      type="button"
                      disabled={relicUsed}
                      onClick={handleUseStarRing}
                      className="text-xs font-extrabold text-[#9a6312] disabled:text-emerald-800 inline-flex items-center gap-1 hover:underline disabled:no-underline cursor-pointer disabled:cursor-default"
                    >
                      <HelpCircle className="w-3.5 h-3.5" />
                      {relicUsed ? 'Star Ring Applied ✓' : 'Use Star Ring'}
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {displayItems.map((item) => {
                    const active = selectedIds.includes(item.id);
                    return (
                      <button
                        key={item.id}
                        type="button"
                        disabled={Boolean(patientSuccess)}
                        onClick={() => toggleItem(item.id)}
                        className={`p-2.5 rounded-xl border-2 text-left transition flex items-center gap-2.5 ${
                          active
                            ? 'bg-[linear-gradient(155deg,#0d3844,#071f27)] border-[#e9b949] text-[#faf3e0] shadow-[0_6px_14px_rgba(7,31,39,0.35),inset_0_1px_0_rgba(254,243,199,0.22)]'
                            : 'ivory-card border-[#d4a64a] hover:border-[#0d5c63] text-[#132229] shadow-[inset_0_1px_0_rgba(255,255,255,0.85)]'
                        } ${patientSuccess ? 'opacity-85 cursor-default' : 'cursor-pointer'}`}
                      >
                        <RemedyIconSvg id={item.id} />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-2">
                            <div className="text-xs font-bold leading-snug">
                              {item.label}
                            </div>
                            <span
                              className={`w-2.5 h-2.5 rounded-full shrink-0 border ${
                                active
                                  ? 'bg-[#e9b949] border-[#fef3c7] shadow-[0_0_8px_#e9b949]'
                                  : 'bg-[#c8922e]/20 border-[#b47b19]/50'
                              }`}
                            />
                          </div>
                          <div className={`text-[10.5px] font-semibold mt-0.5 ${active ? 'text-[#8ce9df]' : 'text-[#0d5c63]'}`}>
                            {item.tag}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {scaleMsg && (
                <div className="p-2.5 rounded-xl bg-rose-100 border border-rose-500 text-xs font-bold text-rose-900">
                  {scaleMsg}
                </div>
              )}

              {!patientSuccess ? (
                <button
                  type="button"
                  onClick={handleCheckScale}
                  className="btn-turquoise w-full py-3 rounded-xl font-extrabold text-sm cursor-pointer"
                >
                  Weigh Remedies on Brass Scale
                </button>
              ) : (
                <div className="space-y-2.5">
                  <div className="p-3 rounded-xl bg-emerald-950 text-emerald-50 border border-emerald-500 text-xs sm:text-sm flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-emerald-300 shrink-0 mt-0.5" />
                    <span>{patientSuccess}</span>
                  </div>
                  <button
                    type="button"
                    onClick={handleNextPatient}
                    className="btn-brass w-full py-3 rounded-xl font-extrabold text-sm cursor-pointer"
                  >
                    {patientIdx + 1 < HAMADAN_DATA.patients.length
                      ? `Treat Next Visitor (${HAMADAN_DATA.patients[patientIdx + 1].name.split(' (')[0]})`
                      : 'Write English Wellness Prescription'}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      ) : (
        <div className="relative parchment-panel rounded-2xl p-5 sm:p-6 space-y-4 ring-1 ring-inset ring-[#b47b19]/40 overflow-hidden">
          <BrassRivets />
          <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-[#c99738]/45 pb-3">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 rounded-full bg-[linear-gradient(155deg,#0f766e,#062f33)] border-2 border-[#e9b949] text-[#fbe294] font-display text-base font-bold flex items-center justify-center shadow-md shrink-0">
                Rx
              </span>
              <div>
                <div className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#9a6312]">
                  Canon of Medicine • Official Folio
                </div>
                <div className="text-[#0c2630] font-display text-lg sm:text-xl font-bold flex items-center gap-2">
                  Avicenna’s Wellness Prescription
                  <Sparkles className="w-4 h-4 text-[#b45309]" />
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            {HAMADAN_DATA.prescriptionBlanks.map((blank, idx) => (
              <div
                key={blank.id}
                className="p-4 rounded-xl ivory-card border-l-4 border-l-[#0d5c63] space-y-2.5"
              >
                <p className="text-sm sm:text-base text-slate-900 font-medium leading-relaxed">
                  {idx + 1}. {blank.sentenceBefore}
                  <span className="inline-block min-w-20 px-2.5 py-0.5 mx-1 rounded-md bg-[#0d5c63] text-[#fef3c7] border border-[#e9b949]/60 font-bold text-center shadow-sm">
                    {rxAnswers[blank.id] || '___'}
                  </span>
                  {blank.sentenceAfter}
                </p>
                <div className="flex flex-wrap gap-2">
                  {blank.options.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => {
                        sound.snap();
                        setRxAnswers((prev) => ({ ...prev, [blank.id]: opt }));
                        setRxError(null);
                      }}
                      className={`px-3.5 py-1.5 rounded-lg text-xs font-bold border-2 transition cursor-pointer ${
                        rxAnswers[blank.id] === opt
                          ? 'bg-[#0d5c63] text-[#fef3c7] border-[#e9b949] shadow-sm'
                          : 'bg-[#f6ebd0] text-slate-900 border-[#c99738] hover:bg-[#ead8b0]'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {rxError && (
            <div className="p-3 rounded-xl bg-rose-100 border border-rose-500 text-xs font-bold text-rose-900">
              {rxError}
            </div>
          )}

          <button
            type="button"
            onClick={handleFinishRx}
            className="btn-turquoise w-full py-3.5 rounded-xl font-extrabold text-sm cursor-pointer"
          >
            Sign Prescription &amp; Claim Hamadan Seal
          </button>
        </div>
      )}
    </div>
  );
};
