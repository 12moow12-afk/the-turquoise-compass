import React from 'react';
import { ArrowLeft, CheckCircle2, GraduationCap, ShieldCheck, Sparkles } from 'lucide-react';
import { REGIONS } from '../data/worldData';
import type { CompetencyScores } from '../types/game';
import { BrassDivider, PersianCorners } from './PersianFrame';

interface PedagogyDashboardProps {
  competencies: CompetencyScores;
  onBack: () => void;
}

const REGION_MECHANICS = [
  'Dialogue + Girih Spatial Grid + Error Hunt',
  'Case Deduction + Brass Scale + Prescription',
  'Rotating Brass Astrolabe + AI Fact Debugger',
  'Qanat Eco-Grid Strategy + Youth Pledge',
  'Branching Envoy Dialogue + Saadi Poetry',
  'Newsroom Fact-Checker + Future Careers',
];

export const PedagogyDashboard: React.FC<PedagogyDashboardProps> = ({
  competencies,
  onBack,
}) => {
  const dims = [
    { label: 'Communicative English Fluency (A2+–B1)', val: competencies.fluency, color: '#2EC4B6' },
    { label: 'Iranian-Islamic Cultural Wisdom', val: competencies.culturalWisdom, color: '#E9B949' },
    { label: 'Media Literacy & Critical Thinking', val: competencies.criticalThinking, color: '#38BDF8' },
    { label: 'STEM & Historical Logic', val: competencies.scienceLogic, color: '#A78BFA' },
    { label: 'Civic Empathy & Environmental Stewardship', val: competencies.civicEmpathy, color: '#52B788' },
  ];

  return (
    <div className="min-h-[calc(100vh-58px)] persian-bg-pattern py-6 sm:py-8 px-3 sm:px-4">
      <div className="max-w-6xl mx-auto">
        <button
          type="button"
          onClick={onBack}
          className="mb-5 inline-flex items-center gap-2 text-sm text-slate-300 hover:text-[#8ce9df] transition cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Return to Game
        </button>

        <div className="glass-panel gold-border-glow rounded-2xl p-4 sm:p-8 space-y-6 sm:space-y-7 overflow-hidden">
          <PersianCorners color="#C8922E" accent="#2EC4B6" size={22} />
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#e9b949]/15 border border-[#e9b949]/45 text-[#fbe294] text-xs font-bold uppercase tracking-wider mb-2">
                <ShieldCheck className="w-4 h-4 shrink-0" />
                5th National SAMPAD Carsooq Compliance Report
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#faf3e0]">
                Educator &amp; Judge Alignment Matrix
              </h2>
              <p className="text-sm text-slate-300 mt-1 max-w-3xl">
                Designed specifically for Lower Secondary SAMPAD (Grades 7–9, CEFR A2+–B1) under Axis 8-2 (Educational Gamification), directly uniting Section 9 mandatory themes with modern English skills.
              </p>
            </div>
            <div className="p-2.5 rounded-2xl bg-[#041016]/85 border border-[#e9b949]/45 shadow-inner shrink-0">
              <GraduationCap className="w-9 h-9 text-[#e9b949]" />
            </div>
          </div>
          <BrassDivider className="opacity-70" />

          {/* Live Player Skill Telemetry */}
          <div className="bg-[#07161e]/85 rounded-2xl p-4 sm:p-5 border border-[#2ec4b6]/25">
            <h3 className="font-display text-base sm:text-lg font-bold text-[#8ce9df] mb-4 flex items-center gap-2">
              <Sparkles className="w-5 h-5 shrink-0" />
              Live Player Competency Telemetry (Current Session)
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {dims.map((d) => {
                const pct = Math.min(100, Math.round(d.val));
                return (
                  <div key={d.label} className="space-y-1.5">
                    <div className="flex justify-between text-xs font-semibold text-slate-200 gap-2">
                      <span>{d.label}</span>
                      <span className="shrink-0">{pct}%</span>
                    </div>
                    <div className="h-2.5 rounded-full bg-white/10 overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-500"
                        style={{ width: `${pct}%`, backgroundColor: d.color }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Mobile Stacked Cards (390px friendly) */}
          <div className="md:hidden space-y-3">
            {REGIONS.map((r, idx) => (
              <div
                key={r.id}
                className="rounded-xl p-4 bg-[#07161e]/85 border border-white/10 space-y-2"
              >
                <div>
                  <div className="font-display font-bold text-base text-[#faf3e0]">
                    {r.name}
                  </div>
                  <div className="text-xs text-[#8ce9df]">{REGION_MECHANICS[idx]}</div>
                </div>
                <div className="font-persian text-xs text-[#fbe294]">
                  {r.persianTheme}
                </div>
                <div className="text-[11px] text-slate-300">
                  <span className="font-semibold text-slate-200">Textbook:</span> {r.textbookLink}
                </div>
                <div className="text-xs text-slate-300">
                  <span className="font-semibold text-slate-200">Modern Hook:</span> {r.modernHook}
                </div>
                <div className="text-xs text-emerald-300 flex items-center gap-1.5 font-medium pt-0.5">
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                  <span>{r.keyVocab.map((v) => v.word).join(', ')}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop/Tablet Matrix Table */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-white/15 text-[#e9b949]">
                  <th className="py-3 px-3">Region &amp; Mechanic</th>
                  <th className="py-3 px-3">Mandatory Sec. 9 &amp; Textbook Alignment</th>
                  <th className="py-3 px-3">Modern Page 6 Topic</th>
                  <th className="py-3 px-3">Active English Skill</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 text-slate-200">
                {REGIONS.map((r, idx) => (
                  <tr key={r.id} className="hover:bg-white/5">
                    <td className="py-3 px-3 font-semibold text-[#faf3e0]">
                      <div>{r.name}</div>
                      <div className="text-[11px] text-[#8ce9df] font-normal">
                        {REGION_MECHANICS[idx]}
                      </div>
                    </td>
                    <td className="py-3 px-3">
                      <div className="font-persian text-xs text-[#fbe294] mb-0.5">
                        {r.persianTheme}
                      </div>
                      <div className="text-[11px] text-slate-400">{r.textbookLink}</div>
                    </td>
                    <td className="py-3 px-3 text-slate-300">{r.modernHook}</td>
                    <td className="py-3 px-3">
                      <span className="inline-flex items-center gap-1 text-emerald-300 font-medium">
                        <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                        {r.keyVocab.map((v) => v.word).join(', ')}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};
