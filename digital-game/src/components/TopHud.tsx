import React from 'react';
import {
  Award,
  BookOpen,
  Compass,
  GraduationCap,
  Home,
  Languages,
  Music,
  RotateCcw,
  Sparkles,
  Volume2,
  VolumeX,
  Zap,
} from 'lucide-react';
import type { ScreenView } from '../types/game';

interface TopHudProps {
  screen: ScreenView;
  onNavigate: (s: ScreenView) => void;
  energy?: number;
  maxEnergy?: number;
  wisdom?: number;
  sealsCount?: number;
  sfxEnabled: boolean;
  ttsEnabled: boolean;
  musicEnabled: boolean;
  showPersian: boolean;
  onToggleSfx: () => void;
  onToggleTts: () => void;
  onToggleMusic: () => void;
  onTogglePersian: () => void;
  onResetGame?: () => void;
  showStats?: boolean;
}

export const TopHud: React.FC<TopHudProps> = ({
  screen,
  onNavigate,
  energy = 6,
  maxEnergy = 6,
  wisdom = 0,
  sealsCount = 0,
  sfxEnabled,
  ttsEnabled,
  musicEnabled,
  showPersian,
  onToggleSfx,
  onToggleTts,
  onToggleMusic,
  onTogglePersian,
  onResetGame,
  showStats = false,
}) => {
  return (
    <header className="sticky top-0 z-40 border-b-2 border-[#c8922e]/65 bg-gradient-to-r from-[#041016] via-[#09232e] to-[#041016] shadow-[0_8px_24px_rgba(0,0,0,0.58),inset_0_-1px_0_rgba(255,241,194,0.16)]">
      {/* Subtle top brass gallery hairline */}
      <div
        aria-hidden="true"
        className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#e9b949]/65 to-transparent"
      />
      <div className="max-w-7xl mx-auto px-3 sm:px-4 py-2 flex flex-wrap lg:flex-nowrap items-center justify-between gap-2">
        {/* Brand Crest */}
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="flex items-center gap-2 sm:gap-2.5 group cursor-pointer shrink-0"
        >
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-gradient-to-br from-[#4fe6d7] via-[#0e867e] to-[#062d32] flex items-center justify-center border-2 border-[#e9b949] shadow-[0_0_16px_rgba(46,196,182,0.38),inset_0_1px_0_rgba(255,255,255,0.55)] group-hover:scale-105 transition">
            <Compass className="w-4 h-4 sm:w-5 sm:h-5 text-[#fff6d6]" />
          </div>
          <div className="text-left">
            <div className="font-display text-xs sm:text-sm lg:text-base font-bold tracking-wide text-[#fbf3df] leading-tight whitespace-nowrap">
              The Turquoise Compass
            </div>
            <div className="hidden xl:block text-[10.5px] tracking-wider uppercase text-[#8ce9df]/90 whitespace-nowrap font-semibold">
              Chronicles of Iran • Carsooq 8-2
            </div>
          </div>
        </button>

        {/* Live Recessed Brass & Jewel-Socket RPG Bar */}
        {showStats && (
          <div className="flex items-center gap-2 sm:gap-3 bg-gradient-to-b from-[#041016] to-[#081d27] px-2.5 sm:px-3.5 py-1.5 rounded-xl border border-[#e9b949]/50 shadow-[inset_0_2px_6px_rgba(0,0,0,0.75),0_1px_0_rgba(255,241,194,0.14)] shrink-0 whitespace-nowrap">
            <div
              className={`flex items-center gap-1 text-xs font-extrabold whitespace-nowrap ${
                energy === 0 ? 'text-amber-300' : 'text-[#6ee7b7]'
              }`}
              title="Compass Energy"
            >
              <Zap className="w-3.5 h-3.5 fill-current shrink-0" />
              <span>
                {energy}/{maxEnergy}
              </span>
            </div>
            <div className="h-4 w-px bg-[#e9b949]/25" />
            <div
              className="flex items-center gap-1 text-xs font-extrabold text-[#fbe294] whitespace-nowrap"
              title="Wisdom Score"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#e9b949] shrink-0" />
              <span>{wisdom}</span>
              <span className="hidden lg:inline text-[10.5px] font-bold uppercase tracking-wide text-[#e9b949]/90">
                Wisdom
              </span>
            </div>
            <div className="h-4 w-px bg-[#e9b949]/25" />
            <div
              className="flex items-center gap-1.5 text-xs font-extrabold text-[#8ce9df] whitespace-nowrap"
              title="Seals Restored"
            >
              <Award className="w-3.5 h-3.5 text-[#4fe6d7] shrink-0" />
              <div className="hidden lg:flex items-center gap-1.5 px-1.5 py-0.5 rounded-full bg-[#030c10]/85 border border-[#e9b949]/25">
                {Array.from({ length: 6 }).map((_, idx) => (
                  <span
                    key={idx}
                    className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                      idx < sealsCount
                        ? 'seal-cabochon-lit scale-105'
                        : 'seal-socket'
                    }`}
                  />
                ))}
              </div>
              <span>{sealsCount}/6</span>
            </div>
          </div>
        )}

        {/* Quick Brass-Bezel Controls & Nav */}
        <div className="flex flex-wrap items-center gap-1 shrink-0 whitespace-nowrap">
          {screen !== 'home' && (
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="px-2 py-1.5 rounded-lg bg-[#0b2430]/90 hover:bg-[#12384a] border border-white/15 hover:border-[#e9b949]/45 text-xs font-semibold text-slate-100 flex items-center gap-1 transition cursor-pointer whitespace-nowrap shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
              title="Main Menu"
              aria-label="Main Menu"
            >
              <Home className="w-3.5 h-3.5" />
              <span className="hidden lg:inline">Menu</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => onNavigate('codex')}
            className={`px-2 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1 transition cursor-pointer border whitespace-nowrap shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] ${
              screen === 'codex'
                ? 'bg-[#2ec4b6]/25 text-[#9ff7ee] border-[#4fe6d7]/65'
                : 'bg-[#0b2430]/90 hover:bg-[#12384a] border-white/15 hover:border-[#2ec4b6]/45 text-slate-100'
            }`}
            title="Cultural & Scientific Codex"
            aria-label="Cultural and Scientific Codex"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Codex</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('pedagogy')}
            className={`px-2 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1 transition cursor-pointer border whitespace-nowrap shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] ${
              screen === 'pedagogy'
                ? 'bg-[#e9b949]/25 text-[#fff2c2] border-[#fbe294]/70'
                : 'bg-[#191d19]/75 hover:bg-[#2a2717] border-[#e9b949]/38 text-[#fbe294]'
            }`}
            title="For Judges & Teachers: Carsooq Alignment Matrix"
            aria-label="Judge Alignment Matrix"
          >
            <GraduationCap className="w-3.5 h-3.5" />
            <span className="hidden lg:inline">Judge Matrix</span>
          </button>

          <button
            type="button"
            onClick={onTogglePersian}
            aria-pressed={showPersian}
            aria-label={showPersian ? 'Hide Persian Glossary Hints' : 'Show Persian Glossary Hints'}
            className={`p-1.5 rounded-lg text-xs font-semibold flex items-center gap-1 transition cursor-pointer border whitespace-nowrap ${
              showPersian
                ? 'bg-[#e9b949]/22 text-[#fbe294] border-[#e9b949]/50'
                : 'bg-[#091e28] border-white/10 text-slate-400 hover:bg-white/10'
            }`}
            title="Toggle Persian Glossary Hints"
          >
            <Languages className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={onToggleTts}
            aria-pressed={ttsEnabled}
            aria-label={ttsEnabled ? 'Disable Voice Narration' : 'Enable Voice Narration'}
            className={`px-2 py-1.5 rounded-lg text-[11px] font-bold transition cursor-pointer border whitespace-nowrap ${
              ttsEnabled
                ? 'bg-[#2ec4b6]/22 text-[#9ff7ee] border-[#2ec4b6]/50'
                : 'bg-[#091e28] border-white/10 text-slate-400 hover:bg-white/10'
            }`}
            title={ttsEnabled ? 'Voice Narration: ON' : 'Voice Narration: OFF'}
          >
            Voice
          </button>

          <button
            type="button"
            onClick={onToggleMusic}
            aria-pressed={musicEnabled}
            aria-label={musicEnabled ? 'Disable Ambient Soundscape' : 'Enable Ambient Soundscape'}
            className={`p-1.5 rounded-lg text-xs transition cursor-pointer border whitespace-nowrap ${
              musicEnabled
                ? 'bg-[#e9b949]/25 text-[#fbe294] border-[#e9b949]/55'
                : 'bg-[#091e28] border-white/10 text-slate-400 hover:bg-white/10'
            }`}
            title={musicEnabled ? 'Ambient Soundscape: ON' : 'Ambient Soundscape: OFF'}
          >
            <Music className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={onToggleSfx}
            aria-pressed={sfxEnabled}
            aria-label={sfxEnabled ? 'Mute Sound Effects' : 'Unmute Sound Effects'}
            className="p-1.5 rounded-lg bg-[#0b2430]/90 hover:bg-[#12384a] border border-white/15 text-slate-200 transition cursor-pointer"
            title={sfxEnabled ? 'Sound Effects: ON' : 'Sound Effects: OFF'}
          >
            {sfxEnabled ? <Volume2 className="w-4 h-4 text-[#4fe6d7]" /> : <VolumeX className="w-4 h-4 text-slate-500" />}
          </button>

          {showStats && onResetGame && (
            <button
              type="button"
              onClick={onResetGame}
              className="p-1.5 rounded-lg bg-rose-500/15 hover:bg-rose-500/30 border border-rose-400/30 text-rose-300 transition cursor-pointer"
              title="Start Fresh Expedition"
              aria-label="Start Fresh Expedition"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
