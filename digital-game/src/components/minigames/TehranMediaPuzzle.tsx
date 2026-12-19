import React, { useMemo, useState } from 'react';
import { Briefcase, CheckCircle2, HelpCircle, Search, ShieldAlert, ShieldCheck, Volume2 } from 'lucide-react';
import { TEHRAN_DATA } from '../../data/puzzlesData';
import type { RegionCompletionResult } from '../../types/game';
import { sound } from '../../utils/sound';
import { GlossaryText } from '../GlossaryText';
import { BrassRivets, StageRibbon } from '../GameArtSvgs';

interface Props {
  showPersian: boolean;
  hasPrecisionRelic?: boolean;
  onComplete: (result: RegionCompletionResult) => void;
}

type VerdictType = 'verified' | 'fake' | 'trap';

export const TehranMediaPuzzle: React.FC<Props> = ({
  showPersian,
  hasPrecisionRelic = false,
  onComplete,
}) => {
  const [stage, setStage] = useState<'feed' | 'careers'>('feed');
  const [inspected, setInspected] = useState<Record<string, boolean>>({});
  const [choices, setChoices] = useState<Record<string, VerdictType>>({});
  const [checkedStatus, setCheckedStatus] = useState<Record<string, boolean>>({});
  const [feedErr, setFeedErr] = useState<string | null>(null);
  const [mistakes, setMistakes] = useState(0);
  const [relicUsed, setRelicUsed] = useState(false);

  const [careerAnswers, setCareerAnswers] = useState<Record<number, string>>({});
  const [careerChecked, setCareerChecked] = useState(false);
  const [careerErr, setCareerErr] = useState<string | null>(null);

  // Ensure correct career isn't always option #0 even before/regardless of data shuffling
  const careerDisplayOptions = useMemo(() => {
    const allSlotZeroCorrect = TEHRAN_DATA.careerMatches.every(
      (c) => c.options[0] === c.career
    );
    return TEHRAN_DATA.careerMatches.map((m, idx) => {
      if (!allSlotZeroCorrect || m.options.length !== 3) return m.options;
      if (idx % 3 === 0) return [m.options[1], m.options[0], m.options[2]];
      if (idx % 3 === 1) return [m.options[2], m.options[1], m.options[0]];
      return [m.options[1], m.options[2], m.options[0]];
    });
  }, []);

  const taggedCount = Object.keys(choices).length;
  const shieldIntegrity = Math.max(0, 100 - mistakes * 20);

  const handleUseStarRing = () => {
    if (relicUsed) return;
    const target =
      TEHRAN_DATA.feedPosts.find((p) => choices[p.id] !== p.verdict) ||
      TEHRAN_DATA.feedPosts[0];
    sound.snap();
    setInspected((prev) => ({ ...prev, [target.id]: true }));
    setChoices((prev) => ({ ...prev, [target.id]: target.verdict }));
    setCheckedStatus((prev) => ({ ...prev, [target.id]: true }));
    setFeedErr(null);
    setRelicUsed(true);
  };

  const handleCheckFeed = () => {
    const allAnswered = TEHRAN_DATA.feedPosts.every((p) => choices[p.id]);
    if (!allAnswered) {
      sound.error();
      setFeedErr('Inspect and classify all 5 media posts before filtering the feed!');
      return;
    }

    const nextStatus: Record<string, boolean> = {};
    let correctCount = 0;
    TEHRAN_DATA.feedPosts.forEach((p) => {
      const ok = choices[p.id] === p.verdict;
      nextStatus[p.id] = ok;
      if (ok) correctCount++;
    });
    setCheckedStatus(nextStatus);

    if (correctCount === TEHRAN_DATA.feedPosts.length) {
      sound.stopSpeech();
      sound.success();
      setStage('careers');
    } else {
      sound.error();
      setMistakes((m) => m + 1);
      setFeedErr(
        `${correctCount}/5 posts classified accurately. Click "Inspect Source Clue" on any flagged post to verify facts vs. traps and spin!`
      );
    }
  };

  const handleFinishTehran = () => {
    const allSelected = TEHRAN_DATA.careerMatches.every(
      (_, i) => Boolean(careerAnswers[i])
    );
    if (!allSelected) {
      sound.error();
      setCareerErr('Select one 2035 career for each of the 3 student skill bundles first.');
      return;
    }

    setCareerChecked(true);
    const ok = TEHRAN_DATA.careerMatches.every(
      (c, i) => careerAnswers[i] === c.career
    );
    if (ok) {
      sound.stopSpeech();
      sound.sealUnlock();
      const starsEarned = mistakes === 0 ? 3 : mistakes <= 2 ? 2 : 1;
      onComplete({
        regionId: 'tehran',
        wisdomEarned: Math.max(75, 100 - mistakes * 5),
        competencyBonuses: {
          criticalThinking: 25,
          fluency: 15,
          scienceLogic: 15,
        },
        summaryHighlight:
          'You protected the Youth Archive from fake news & privacy traps and mapped SAMPAD strengths to 2035 careers!',
        perfectRun: mistakes === 0,
        starsEarned,
      });
    } else {
      sound.error();
      setMistakes((m) => m + 1);
      setCareerErr('Check each student skill combo and match it to the realistic, ethical 2035 career!');
    }
  };

  return (
    <div className="space-y-3.5">
      <StageRibbon
        steps={[
          {
            label: 'Fact-Check Newsroom Feed',
            active: stage === 'feed',
            done: stage === 'careers',
          },
          {
            label: '2035 Career Bridge',
            active: stage === 'careers',
            done: false,
          },
        ]}
      />

      {stage === 'feed' ? (
        <div className="relative rounded-2xl p-4 sm:p-5 border-2 border-[#c8922e]/60 bg-[radial-gradient(circle_at_90%_8%,rgba(56,189,248,0.12),transparent_42%),linear-gradient(160deg,#071a27_0%,#04111a_100%)] space-y-4 shadow-[inset_0_0_32px_rgba(0,0,0,0.55)] overflow-hidden">
          <BrassRivets />
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#e9b949]/30 pb-3">
            <div>
              <div className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#8ce9df]">
                ✦ Youth Archive Terminal • Press Desk ✦
              </div>
              <h3 className="font-display text-lg sm:text-xl font-bold text-[#faf3e0] flex items-center gap-2 mt-0.5">
                <ShieldAlert className="w-5 h-5 text-[#e9b949]" />
                Newsroom Fact-Check Terminal
              </h3>
              <p className="text-xs text-slate-300 mt-0.5">
                Inspect each incoming youth dispatch, then stamp it <strong className="text-emerald-300">VERIFIED</strong>, <strong className="text-amber-300">RUMOR</strong>, or <strong className="text-rose-300">PRIVACY TRAP</strong>.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              {hasPrecisionRelic && (
                <button
                  type="button"
                  disabled={relicUsed}
                  onClick={handleUseStarRing}
                  className="text-xs font-extrabold text-[#fbe294] disabled:text-emerald-300 inline-flex items-center gap-1 hover:underline disabled:no-underline cursor-pointer disabled:cursor-default"
                >
                  <HelpCircle className="w-3.5 h-3.5" />
                  {relicUsed ? 'Star Ring Applied ✓' : 'Use Star Ring (Verify 1 Post)'}
                </button>
              )}
              {/* Sculpted Archive Shield Crest Gauge */}
              <div className="flex items-center gap-2.5 px-3 py-1.5 rounded-xl bg-[#041019]/90 border border-[#e9b949]/45 shadow-inner">
                <span className="w-7 h-7 rounded-lg bg-[linear-gradient(155deg,#0c4a6e,#072a40)] border border-[#38bdf8]/55 flex items-center justify-center shrink-0">
                  <ShieldCheck className={`w-4 h-4 ${shieldIntegrity >= 80 ? 'text-[#5eead4]' : 'text-[#fbe294]'}`} />
                </span>
                <div>
                  <div className="text-[9.5px] uppercase tracking-wider font-extrabold text-[#8ce9df] leading-none">
                    Archive Shield • {shieldIntegrity}%
                  </div>
                  <div className="w-24 h-1.5 rounded-full bg-black/50 border border-white/10 overflow-hidden mt-1">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${
                        shieldIntegrity >= 80
                          ? 'bg-gradient-to-r from-[#2ec4b6] to-sky-400'
                          : 'bg-gradient-to-r from-amber-500 to-amber-300'
                      }`}
                      style={{ width: `${shieldIntegrity}%` }}
                    />
                  </div>
                </div>
              </div>
              <span className="px-3 py-1 rounded-full bg-[#0d3550]/85 border border-sky-400/40 text-xs font-extrabold text-sky-200">
                {taggedCount}/{TEHRAN_DATA.feedPosts.length} Tagged
              </span>
            </div>
          </div>

          <div className="space-y-3">
            {TEHRAN_DATA.feedPosts.map((post) => {
              const sel = choices[post.id];
              const isInspected = inspected[post.id];
              const hasChecked = post.id in checkedStatus;
              const isCheckedOk = hasChecked && checkedStatus[post.id];
              return (
                <div
                  key={post.id}
                  className={`relative p-4 rounded-xl ivory-card border-2 space-y-2.5 shadow-[0_8px_20px_rgba(0,0,0,0.3)] ${
                    hasChecked && !isCheckedOk
                      ? 'border-rose-500 ring-2 ring-rose-400/50'
                      : 'border-[#d4a64a] border-l-4 border-l-[#0c4a6e]'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-1.5 border-b border-[#c99738]/30">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="w-7 h-7 rounded-full bg-[linear-gradient(155deg,#0f766e,#073335)] border border-[#e9b949]/65 text-[#fef3c7] text-xs font-bold flex items-center justify-center shrink-0">
                        @
                      </span>
                      <span className="text-xs font-extrabold text-[#0c4a6e] tracking-wide">
                        {post.handle}
                      </span>
                      {sel && (
                        <span
                          className={`text-[9.5px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded border ${
                            sel === 'verified'
                              ? 'bg-emerald-800 text-[#fef3c7] border-emerald-950'
                              : sel === 'fake'
                              ? 'bg-amber-700 text-[#fef3c7] border-amber-950'
                              : 'bg-rose-800 text-[#fef3c7] border-rose-950'
                          }`}
                        >
                          {sel === 'verified'
                            ? 'Stamped: Verified'
                            : sel === 'fake'
                            ? 'Stamped: Rumor'
                            : 'Stamped: Trap'}
                        </span>
                      )}
                      {hasChecked && (
                        <span
                          className={`text-[10px] font-extrabold px-2 py-0.5 rounded ${
                            isCheckedOk
                              ? 'bg-emerald-100 text-emerald-900 border border-emerald-500'
                              : 'bg-rose-100 text-rose-900 border border-rose-500'
                          }`}
                        >
                          {isCheckedOk ? '✓ Accurate' : '⚠ Re-inspect Clue'}
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => sound.speak(`${post.title}. ${post.body}`)}
                        className="p-1.5 rounded-lg bg-[#0d5c63]/12 border border-[#0d5c63]/25 text-[#0d5c63] hover:bg-[#0d5c63]/20 cursor-pointer transition"
                        aria-label={`Listen to post from ${post.handle}`}
                        title="Listen to post"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          sound.click();
                          setInspected((prev) => ({ ...prev, [post.id]: true }));
                        }}
                        className="px-2.5 py-1 rounded-lg bg-[linear-gradient(180deg,#0f605d,#073335)] border border-[#e9b949]/45 text-[#fef3c7] text-[11px] font-bold flex items-center gap-1 cursor-pointer hover:brightness-110 transition shadow-sm"
                      >
                        <Search className="w-3 h-3" />
                        Inspect Source Clue
                      </button>
                    </div>
                  </div>

                  <div className="font-display font-bold text-sm sm:text-[15px] text-[#0c2630] leading-snug">
                    {post.title}
                  </div>
                  <p className="text-xs sm:text-[13px] text-[#263a42] font-medium leading-relaxed">
                    <GlossaryText text={post.body} showPersian={showPersian} />
                  </p>

                  {isInspected && (
                    <div className="p-2.5 rounded-lg bg-[#071f2a] border border-[#e9b949]/30 border-l-4 border-l-[#e9b949] text-[11.5px] text-[#fbe294] shadow-inner">
                      {post.clue}
                    </div>
                  )}

                  <div className="flex flex-wrap gap-2 pt-1">
                    {[
                      { id: 'verified' as const, label: '✓ Verified', cls: 'border-emerald-700/55 text-emerald-900 bg-emerald-50/95 hover:bg-emerald-100' },
                      { id: 'fake' as const, label: '⚠ Rumor', cls: 'border-amber-700/55 text-amber-900 bg-amber-50/95 hover:bg-amber-100' },
                      { id: 'trap' as const, label: '🛡 Privacy Trap', cls: 'border-rose-700/55 text-rose-900 bg-rose-50/95 hover:bg-rose-100' },
                    ].map((btn) => (
                      <button
                        key={btn.id}
                        type="button"
                        aria-pressed={sel === btn.id}
                        onClick={() => {
                          sound.snap();
                          setChoices((c) => ({ ...c, [post.id]: btn.id }));
                          setCheckedStatus((prev) => {
                            const next = { ...prev };
                            delete next[post.id];
                            return next;
                          });
                          setFeedErr(null);
                        }}
                        className={`px-3.5 py-1.5 rounded-lg text-[11px] uppercase tracking-wider font-extrabold border-2 transition cursor-pointer ${
                          sel === btn.id
                            ? btn.id === 'verified'
                              ? 'bg-emerald-800 text-[#fef3c7] border-[#e9b949] shadow-[0_3px_10px_rgba(6,95,70,0.4)]'
                              : btn.id === 'fake'
                              ? 'bg-amber-700 text-[#fef3c7] border-[#fef3c7] shadow-[0_3px_10px_rgba(180,83,9,0.4)]'
                              : 'bg-rose-800 text-[#fef3c7] border-[#e9b949] shadow-[0_3px_10px_rgba(159,18,57,0.4)]'
                            : btn.cls
                        }`}
                      >
                        {btn.label}
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          {feedErr && (
            <div className="p-3 rounded-xl bg-rose-950/75 border border-rose-400/60 text-xs text-rose-100">
              {feedErr}
            </div>
          )}

          <button
            type="button"
            onClick={handleCheckFeed}
            className="btn-turquoise w-full py-3.5 rounded-xl font-extrabold text-sm flex items-center justify-center gap-2 cursor-pointer"
          >
            <ShieldCheck className="w-4 h-4" />
            Filter Feed &amp; Continue to 2035 Career Bridge
          </button>
        </div>
      ) : (
        <div className="relative rounded-2xl p-5 sm:p-6 border-2 border-[#c8922e]/65 bg-[radial-gradient(circle_at_85%_10%,rgba(56,189,248,0.12),transparent_42%),linear-gradient(160deg,#081d2b_0%,#05121b_100%)] space-y-4 overflow-hidden">
          <BrassRivets />
          <div className="pb-2.5 border-b border-[#e9b949]/30">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#8ce9df]">
              ✦ Horizon 2035 • Curated Vocation Plaques ✦
            </div>
            <h3 className="font-display text-xl font-bold text-[#faf3e0] flex items-center gap-2 mt-0.5">
              <Briefcase className="w-5 h-5 text-[#e9b949]" />
              From School Textbooks to 2035 Careers
            </h3>
            <p className="text-xs text-slate-300 mt-0.5">
              Match each SAMPAD student strength bundle to its real ethical future career!
            </p>
          </div>

          <div className="space-y-3">
            {TEHRAN_DATA.careerMatches.map((m, idx) => {
              const rowWrong = careerChecked && careerAnswers[idx] !== m.career;
              return (
                <div
                  key={m.skill}
                  className={`relative p-4 rounded-xl bg-[linear-gradient(155deg,#0c2938,#071a24)] border-2 border-l-4 space-y-2.5 shadow-md ${
                    rowWrong
                      ? 'border-rose-400/75 border-l-rose-400'
                      : 'border-[#e9b949]/30 border-l-[#e9b949]'
                  }`}
                >
                  <BrassRivets className="w-1 h-1 opacity-75" />
                  <div className="flex flex-wrap items-center justify-between gap-2 pl-1">
                    <div className="flex items-center gap-2">
                      <span className="w-6 h-6 rounded-full bg-[#e9b949]/18 border border-[#e9b949]/60 text-[#fbe294] text-[10px] font-extrabold flex items-center justify-center shrink-0">
                        {idx + 1}
                      </span>
                      <div className="text-xs sm:text-sm font-bold text-[#9ef0e6]">
                        {m.skill}
                      </div>
                    </div>
                    {careerChecked && (
                      <span
                        className={`text-[10px] font-extrabold px-2 py-0.5 rounded ${
                          rowWrong ? 'bg-rose-500/20 text-rose-200 border border-rose-400/40' : 'bg-emerald-500/20 text-emerald-200 border border-emerald-400/40'
                        }`}
                      >
                        {rowWrong ? 'Re-check match' : '✓ Matched'}
                      </span>
                    )}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {careerDisplayOptions[idx].map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        aria-pressed={careerAnswers[idx] === opt}
                        onClick={() => {
                          sound.click();
                          setCareerAnswers((prev) => ({ ...prev, [idx]: opt }));
                          setCareerChecked(false);
                          setCareerErr(null);
                        }}
                        className={`p-3 rounded-xl text-xs font-bold border-2 text-left transition cursor-pointer ${
                          careerAnswers[idx] === opt
                            ? 'bg-[linear-gradient(180deg,#f8d471_0%,#e1a832_60%,#c4891a_100%)] text-[#141005] border-[#fef3c7] shadow-[0_4px_14px_rgba(233,185,73,0.35)]'
                            : 'bg-[#061822]/85 text-slate-200 border-white/12 hover:border-[#2ec4b6]/55 hover:bg-[#0b2634]'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          {careerErr && (
            <div className="p-3 rounded-xl bg-rose-950/75 border border-rose-400/60 text-xs text-rose-100">
              {careerErr}
            </div>
          )}

          <button
            type="button"
            onClick={handleFinishTehran}
            className="btn-brass w-full py-3.5 rounded-xl font-extrabold text-sm flex items-center justify-center gap-2 cursor-pointer"
          >
            <CheckCircle2 className="w-4 h-4" />
            Lock Career Vision &amp; Claim Tehran Seal
          </button>
        </div>
      )}
    </div>
  );
};
