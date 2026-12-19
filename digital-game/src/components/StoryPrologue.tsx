import React, { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Compass,
  SkipForward,
  Sparkles,
  Volume2,
} from 'lucide-react';
import { AVATARS } from '../data/worldData';
import { PROLOGUE_SLIDES } from '../data/prologueData';
import { sound } from '../utils/sound';
import { BrassDivider, PersianCorners } from './PersianFrame';

export { PROLOGUE_SLIDES };

interface StoryPrologueProps {
  playerName: string;
  avatarId: string;
  onFinish: () => void;
}

export const StoryPrologue: React.FC<StoryPrologueProps> = ({
  playerName,
  avatarId,
  onFinish,
}) => {
  const [step, setStep] = useState(0);
  const avatar = AVATARS.find((a) => a.id === avatarId) || AVATARS[0];
  const slide = PROLOGUE_SLIDES[step];

  const handleSkip = useCallback(() => {
    sound.stopSpeech();
    sound.click();
    onFinish();
  }, [onFinish]);

  const handleGoToStep = useCallback((nextIdx: number) => {
    if (nextIdx < 0 || nextIdx >= PROLOGUE_SLIDES.length) return;
    sound.stopSpeech();
    sound.click();
    setStep(nextIdx);
  }, []);

  const handleNext = useCallback(() => {
    sound.stopSpeech();
    if (step + 1 < PROLOGUE_SLIDES.length) {
      sound.snap();
      setStep((s) => s + 1);
    } else {
      sound.success();
      onFinish();
    }
  }, [onFinish, step]);

  const handlePrev = useCallback(() => {
    if (step <= 0) return;
    sound.stopSpeech();
    sound.click();
    setStep((s) => Math.max(0, s - 1));
  }, [step]);

  useEffect(() => {
    return () => {
      sound.stopSpeech();
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        handleNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handlePrev();
      } else if (e.key === 'Escape') {
        e.preventDefault();
        handleSkip();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleNext, handlePrev, handleSkip]);

  return (
    <div className="min-h-[calc(100vh-58px)] persian-bg-pattern flex items-center justify-center p-3 sm:p-4">
      <div className="max-w-4xl w-full parchment-panel rounded-3xl overflow-hidden shadow-2xl">
        <PersianCorners color="#C8922E" accent="#0D8A80" size={26} />

        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28 }}
          >
            <div className="relative h-56 sm:h-72 bg-[#041016] border-b-[3px] border-[#c8922e]">
              <img
                src={slide.image}
                alt={slide.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#041016] via-[#041016]/45 to-[#041016]/15" />
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-[#fbe294]/80 to-transparent"
              />

              <button
                type="button"
                onClick={handleSkip}
                className="absolute top-3.5 right-3.5 px-3 py-1.5 rounded-full bg-[#061820]/92 hover:bg-[#0d2d3a] text-[#faf3e0] border border-[#e9b949]/60 text-xs font-bold flex items-center gap-1.5 cursor-pointer z-10 shadow-lg"
              >
                <SkipForward className="w-3.5 h-3.5 text-[#fbe294]" />
                Skip Intro
              </button>

              <div className="absolute bottom-3.5 left-4 right-4 sm:bottom-4 sm:left-6 sm:right-6 flex items-end justify-between gap-3">
                <div className="min-w-0">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#05151d]/90 border border-[#e9b949]/60 text-[#fbe294] text-[10px] sm:text-[11px] font-bold uppercase tracking-wider shadow">
                    <Sparkles className="w-3 h-3 text-[#4fe6d7] shrink-0" />
                    {slide.tag}
                  </span>
                  <h2 className="font-display text-xl sm:text-3xl font-bold text-[#faf3e0] mt-1.5 drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)] leading-tight">
                    {slide.title}
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={() => sound.speak(slide.text)}
                  className="btn-turquoise p-2.5 rounded-xl cursor-pointer shrink-0"
                  title="Listen to Chapter"
                  aria-label="Listen to Chapter"
                >
                  <Volume2 className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="p-4 sm:p-8 space-y-5">
              <div className="flex items-start gap-3 sm:gap-4 ivory-card p-4 sm:p-5 rounded-2xl">
                <div
                  className="p-0.5 rounded-xl shrink-0 shadow-md"
                  style={{
                    background: `linear-gradient(145deg, #fff2c2 0%, ${avatar.color} 55%, #6b4509 100%)`,
                  }}
                >
                  <img
                    src={avatar.image}
                    alt={avatar.name}
                    className="w-12 h-12 sm:w-14 sm:h-14 rounded-[10px] object-cover border-2 border-[#fffaf0]"
                  />
                </div>
                <div className="min-w-0">
                  <div className="text-[11px] sm:text-xs font-extrabold uppercase tracking-wider text-[#0d5c63] mb-1">
                    Navigator {playerName} • {avatar.role}
                  </div>
                  <p className="text-sm sm:text-base text-[#16242b] leading-relaxed font-medium">
                    {slide.text}
                  </p>
                </div>
              </div>

              <BrassDivider className="opacity-65" />

              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  {PROLOGUE_SLIDES.map((_, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => handleGoToStep(i)}
                      className={`h-2.5 rounded-full transition-all cursor-pointer ${
                        i === step ? 'w-8 bg-[#0d5c63]' : 'w-2.5 bg-[#c8922e]/45 hover:bg-[#c8922e]'
                      }`}
                      aria-label={`Slide ${i + 1}`}
                      aria-current={i === step ? 'step' : undefined}
                    />
                  ))}
                  <span className="ml-1 text-[11px] font-bold text-[#52656d] hidden sm:inline">
                    {step + 1} / {PROLOGUE_SLIDES.length}
                  </span>
                </div>

                <div className="flex items-center gap-2 ml-auto">
                  {step > 0 && (
                    <button
                      type="button"
                      onClick={handlePrev}
                      className="px-3.5 py-2.5 sm:py-3 rounded-xl bg-[#ead9b5] hover:bg-[#dec797] text-[#16242b] font-bold text-xs sm:text-sm flex items-center gap-1.5 cursor-pointer transition"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      Back
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={handleNext}
                    className="btn-brass px-5 sm:px-6 py-2.5 sm:py-3 rounded-xl font-extrabold text-xs sm:text-sm flex items-center gap-2 cursor-pointer"
                  >
                    {step + 1 < PROLOGUE_SLIDES.length ? (
                      <>
                        Next Chapter
                        <ArrowRight className="w-4 h-4" />
                      </>
                    ) : (
                      <>
                        <Compass className="w-4 h-4" />
                        Open Map of Iran
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};
