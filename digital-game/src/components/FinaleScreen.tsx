import React, { useState } from 'react';
import { Award, CheckCircle2, Compass, HelpCircle, Sparkles } from 'lucide-react';
import { FINALE_DATA } from '../data/puzzlesData';
import { sound } from '../utils/sound';
import { CompassEmblem } from './CompassEmblem';
import { BrassDivider, PersianCorners } from './PersianFrame';

interface FinaleScreenProps {
  playerName: string;
  onCompleteFinale: (bonusWisdom: number) => void;
  onBackToMap: () => void;
}

export const FinaleScreen: React.FC<FinaleScreenProps> = ({
  playerName,
  onCompleteFinale,
  onBackToMap,
}) => {
  const [sciChoice, setSciChoice] = useState<string | null>(null);
  const [idChoice, setIdChoice] = useState<string | null>(null);
  const [actChoice, setActChoice] = useState<string | null>(null);
  const [showHints, setShowHints] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleIgnite = () => {
    const sciOk = FINALE_DATA.pillars.science.find((x) => x.id === sciChoice)?.correct;
    const idOk = FINALE_DATA.pillars.identity.find((x) => x.id === idChoice)?.correct;
    const actOk = FINALE_DATA.pillars.action.find((x) => x.id === actChoice)?.correct;

    if (!sciChoice || !idChoice || !actChoice) {
      sound.error();
      setErrorMsg('Please select one guiding card from each of the three Pillars first.');
      return;
    }

    if (sciOk && idOk && actOk) {
      sound.sealUnlock();
      onCompleteFinale(100);
    } else {
      sound.error();
      const wrongPillars: string[] = [];
      if (!sciOk) wrongPillars.push('1. Scientific Authority');
      if (!idOk) wrongPillars.push('2. Iranian-Islamic Identity');
      if (!actOk) wrongPillars.push('3. Youth Action & Voice');
      setErrorMsg(
        `Check ${wrongPillars.join(', ')}: choose the path grounded in verification, authentic heritage, and active youth responsibility.`
      );
    }
  };

  return (
    <div className="min-h-[calc(100vh-58px)] persian-bg-pattern py-6 px-3 sm:px-4">
      <div className="max-w-4xl mx-auto parchment-panel rounded-3xl overflow-hidden shadow-2xl">
        <PersianCorners color="#C8922E" accent="#0D8A80" size={26} />
        <div className="relative min-h-52 sm:min-h-60 bg-[#041016] flex items-center justify-center py-7 px-4 border-b-[3px] border-[#c8922e]">
          <img
            src="./assets/finale-sanctuary.jpg"
            alt="Grand Convergence Sanctuary"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#041016] via-[#041016]/55 to-[#041016]/25" />
          <div className="relative z-10 flex flex-col items-center justify-center text-center">
            <div className="rounded-full p-1 bg-gradient-to-b from-[#fff2c2] via-[#c8922e] to-[#5d3b08] shadow-[0_0_32px_rgba(233,185,73,0.45)] animate-float-slow">
              <CompassEmblem size={76} sealsCount={6} />
            </div>
            <div className="mt-2.5 inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-[#05141b]/92 border border-[#e9b949]/70 text-[#fbe294] text-[11px] font-bold uppercase tracking-wider shadow">
              <Sparkles className="w-3.5 h-3.5 text-[#4fe6d7]" />
              Grand Convergence Finale
            </div>
            <h2 className="font-display text-xl sm:text-3xl font-bold text-[#faf3e0] mt-1.5 drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)] break-words max-w-2xl">
              Calibrate the Turquoise Compass, {playerName}
            </h2>
          </div>
        </div>

        <div className="p-4 sm:p-8 space-y-5">
          <BrassDivider className="max-w-md mx-auto opacity-80" />
          <div className="text-center space-y-2">
            <p className="text-sm text-[#1a2b33] font-medium max-w-2xl mx-auto">
              All six Seals now shine in your compass! Unite the three Pillars—Scientific Authority, Iranian-Islamic Identity, and Modern Youth Action—to seal the 2035 Living Archive forever.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2 text-[11px] font-bold text-[#0d5c63]">
              <span className="px-2.5 py-0.5 rounded-full bg-[#0d5c63]/10 border border-[#0d5c63]/25">
                +100 Wisdom
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-[#0d5c63]/10 border border-[#0d5c63]/25">
                +10% Fluency
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-[#0d5c63]/10 border border-[#0d5c63]/25">
                +12% Cultural Wisdom
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-[#0d5c63]/10 border border-[#0d5c63]/25">
                +10% Critical Thinking
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-[#0d5c63]/10 border border-[#0d5c63]/25">
                +10% STEM Logic
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-[#0d5c63]/10 border border-[#0d5c63]/25">
                +12% Civic Empathy
              </span>
            </div>
          </div>

          <div className="flex justify-center">
            <button
              type="button"
              onClick={() => {
                sound.click();
                setShowHints((h) => !h);
              }}
              className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#9a6312] hover:underline cursor-pointer"
            >
              <HelpCircle className="w-4 h-4" />
              {showHints ? 'Hide Guardian Compass Hints' : 'Need a Clue? Show Guardian Hints'}
            </button>
          </div>

          {showHints && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs bg-[#09232c] text-[#faf3e0] p-3.5 rounded-2xl border border-[#e9b949]/45">
              <div>
                <span className="font-bold text-[#38bdf8]">Pillar 1 Hint:</span> Follow Al-Biruni and Ibn Sina—verify facts ethically rather than blindly rushing.
              </div>
              <div>
                <span className="font-bold text-[#fbe294]">Pillar 2 Hint:</span> Value authentic Persian craft, elders, and Saadi’s empathy over hollow trends.
              </div>
              <div>
                <span className="font-bold text-[#8ce9df]">Pillar 3 Hint:</span> Youth build the future through active English communication and eco-action.
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Pillar 1: Science */}
            <div className="ivory-card rounded-xl p-4 space-y-2.5">
              <div className="text-xs font-extrabold uppercase text-[#0369a1]">
                1. Scientific Authority
              </div>
              {FINALE_DATA.pillars.science.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => {
                    sound.click();
                    setSciChoice(opt.id);
                    setErrorMsg(null);
                  }}
                  className={`w-full text-left p-3 rounded-xl border-2 transition cursor-pointer ${
                    sciChoice === opt.id
                      ? 'bg-[#092838] text-[#faf3e0] border-[#38bdf8] shadow'
                      : 'bg-white border-[#c8922e]/45 text-[#132229] hover:border-[#0369a1]'
                  }`}
                >
                  <div className="text-xs font-bold flex items-center justify-between gap-1">
                    {opt.title}
                    {sciChoice === opt.id && <CheckCircle2 className="w-4 h-4 text-[#38bdf8] shrink-0" />}
                  </div>
                  <p className={`text-[11px] mt-1 ${sciChoice === opt.id ? 'text-slate-300' : 'text-[#3f555e]'}`}>
                    {opt.desc}
                  </p>
                </button>
              ))}
            </div>

            {/* Pillar 2: Identity */}
            <div className="ivory-card rounded-xl p-4 space-y-2.5">
              <div className="text-xs font-extrabold uppercase text-[#9a6312]">
                2. Iranian-Islamic Identity
              </div>
              {FINALE_DATA.pillars.identity.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => {
                    sound.click();
                    setIdChoice(opt.id);
                    setErrorMsg(null);
                  }}
                  className={`w-full text-left p-3 rounded-xl border-2 transition cursor-pointer ${
                    idChoice === opt.id
                      ? 'bg-[#2a200a] text-[#faf3e0] border-[#e9b949] shadow'
                      : 'bg-white border-[#c8922e]/45 text-[#132229] hover:border-[#9a6312]'
                  }`}
                >
                  <div className="text-xs font-bold flex items-center justify-between gap-1">
                    {opt.title}
                    {idChoice === opt.id && <CheckCircle2 className="w-4 h-4 text-[#e9b949] shrink-0" />}
                  </div>
                  <p className={`text-[11px] mt-1 ${idChoice === opt.id ? 'text-slate-300' : 'text-[#3f555e]'}`}>
                    {opt.desc}
                  </p>
                </button>
              ))}
            </div>

            {/* Pillar 3: Youth Action */}
            <div className="ivory-card rounded-xl p-4 space-y-2.5">
              <div className="text-xs font-extrabold uppercase text-[#0d5c63]">
                3. Youth Action &amp; Voice
              </div>
              {FINALE_DATA.pillars.action.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => {
                    sound.click();
                    setActChoice(opt.id);
                    setErrorMsg(null);
                  }}
                  className={`w-full text-left p-3 rounded-xl border-2 transition cursor-pointer ${
                    actChoice === opt.id
                      ? 'bg-[#0b3130] text-[#faf3e0] border-[#2ec4b6] shadow'
                      : 'bg-white border-[#c8922e]/45 text-[#132229] hover:border-[#0d5c63]'
                  }`}
                >
                  <div className="text-xs font-bold flex items-center justify-between gap-1">
                    {opt.title}
                    {actChoice === opt.id && <CheckCircle2 className="w-4 h-4 text-[#2ec4b6] shrink-0" />}
                  </div>
                  <p className={`text-[11px] mt-1 ${actChoice === opt.id ? 'text-slate-300' : 'text-[#3f555e]'}`}>
                    {opt.desc}
                  </p>
                </button>
              ))}
            </div>
          </div>

          {errorMsg && (
            <div className="p-3.5 rounded-xl bg-rose-100 border border-rose-500 text-xs sm:text-sm font-bold text-rose-900 text-center">
              {errorMsg}
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <button
              type="button"
              onClick={onBackToMap}
              className="px-4 py-2.5 rounded-xl bg-[#e7d6af] hover:bg-[#dbc490] text-sm font-bold text-[#16242b] cursor-pointer"
            >
              Back to Map
            </button>
            <button
              type="button"
              onClick={handleIgnite}
              className="btn-brass px-6 sm:px-7 py-3.5 rounded-xl font-extrabold text-sm sm:text-base transition flex items-center justify-center gap-2 cursor-pointer"
            >
              <Compass className="w-5 h-5" />
              Ignite the Turquoise Compass
              <Award className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
