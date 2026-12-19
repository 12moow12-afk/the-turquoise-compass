import React, { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Volume2, BookOpen, X } from 'lucide-react';
import { GLOBAL_GLOSSARY } from '../data/worldData';
import type { GlossaryTerm } from '../types/game';
import { sound } from '../utils/sound';
import { BrassRivets } from './GameArtSvgs';

interface GlossaryTextProps {
  text: string;
  showPersian?: boolean;
  className?: string;
}

const TERM_KEYS = Object.keys(GLOBAL_GLOSSARY);
const TERM_PATTERN = `\\b(${TERM_KEYS.join('|')})s?\\b`;

export const GlossaryText: React.FC<GlossaryTextProps> = ({
  text,
  showPersian = true,
  className = '',
}) => {
  const [activeTerm, setActiveTerm] = useState<GlossaryTerm | null>(null);
  const spokeInModalRef = useRef(false);

  const closeModal = useCallback(() => {
    if (spokeInModalRef.current) {
      sound.stopSpeech();
      spokeInModalRef.current = false;
    }
    setActiveTerm(null);
  }, []);

  useEffect(() => {
    if (!activeTerm) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeModal();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeTerm, closeModal]);

  useEffect(() => {
    return () => {
      if (spokeInModalRef.current) {
        sound.stopSpeech();
        spokeInModalRef.current = false;
      }
    };
  }, []);

  const parts: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  const termRegex = new RegExp(TERM_PATTERN, 'gi');

  while ((match = termRegex.exec(text)) !== null) {
    const prefixStart = lastIndex;
    let leadingQuote = '';
    if (
      match.index > prefixStart &&
      (text[match.index - 1] === '"' || text[match.index - 1] === '“')
    ) {
      leadingQuote = text[match.index - 1];
      if (match.index - 1 > prefixStart) {
        parts.push(text.slice(prefixStart, match.index - 1));
      }
    } else if (match.index > prefixStart) {
      parts.push(text.slice(prefixStart, match.index));
    }

    const rawWord = match[0];
    const baseKey = match[1].toLowerCase();
    const term = GLOBAL_GLOSSARY[baseKey];

    // Attach immediately following punctuation/quote so it never orphans onto a new line
    let trailingPunct = '';
    const afterIdx = termRegex.lastIndex;
    if (afterIdx < text.length && /^["”.,!?;:]+/.test(text.slice(afterIdx))) {
      const punctMatch = text.slice(afterIdx).match(/^["”.,!?;:]+/);
      if (punctMatch) {
        trailingPunct = punctMatch[0];
        termRegex.lastIndex += trailingPunct.length;
      }
    }

    if (term) {
      parts.push(
        <span key={`${match.index}-${rawWord}`} className="whitespace-nowrap">
          {leadingQuote}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              sound.click();
              setActiveTerm(term);
            }}
            className="inline border-b-2 border-dotted border-[#d49b28] text-inherit bg-[#e9b949]/18 px-1 rounded-sm hover:bg-[#e9b949]/35 hover:shadow-[0_0_10px_rgba(233,185,73,0.3)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e9b949] transition-all font-bold cursor-pointer"
            title="Click for definition & audio pronunciation"
          >
            {rawWord}
          </button>
          {trailingPunct}
        </span>
      );
    } else {
      parts.push(leadingQuote + rawWord + trailingPunct);
    }
    lastIndex = termRegex.lastIndex;
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }

  const modalContent =
    activeTerm && typeof document !== 'undefined'
      ? createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`Glossary definition: ${activeTerm.word}`}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
            onClick={(e) => {
              e.stopPropagation();
              closeModal();
            }}
          >
            <div
              className="relative glass-panel gold-border-glow max-w-md w-full rounded-2xl p-6 text-left shadow-[0_28px_70px_rgba(0,0,0,0.75)] ring-1 ring-inset ring-[#fbe294]/35 bg-[radial-gradient(circle_at_15%_0%,rgba(46,196,182,0.18),transparent_48%),linear-gradient(160deg,rgba(12,44,58,0.97),rgba(5,19,27,0.99))] overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <BrassRivets />
              <div className="flex items-start justify-between gap-3 mb-3 pb-2.5 border-b border-[#e9b949]/30">
                <div className="flex items-center gap-2.5">
                  <span className="w-9 h-9 rounded-full bg-[radial-gradient(circle_at_30%_30%,#1b5c69,#082530)] border border-[#e9b949]/65 flex items-center justify-center shadow-inner shrink-0">
                    <BookOpen className="w-4 h-4 text-[#fbe294]" />
                  </span>
                  <div>
                    <div className="text-[9.5px] font-extrabold uppercase tracking-[0.18em] text-[#8ce9df]">
                      Heritage Lexicon
                    </div>
                    <span className="font-display text-xl font-bold capitalize text-[#faf3e0] leading-tight block">
                      {activeTerm.word}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      spokeInModalRef.current = true;
                      sound.speak(`${activeTerm.word}. ${activeTerm.definition}`);
                    }}
                    className="p-2 rounded-lg bg-[#2ec4b6]/20 border border-[#2ec4b6]/45 text-[#8ce9df] hover:bg-[#2ec4b6]/35 transition cursor-pointer"
                    title="Listen to pronunciation"
                    aria-label={`Listen to pronunciation of ${activeTerm.word}`}
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={closeModal}
                    className="p-2 rounded-lg bg-white/5 border border-white/10 text-slate-300 hover:bg-white/15 cursor-pointer"
                    aria-label="Close definition"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <p className="text-sm text-[#eef3f5] leading-relaxed mb-3.5">
                {activeTerm.definition}
              </p>

              <div className="text-xs italic text-[#cde0e8] bg-[#041219]/75 rounded-lg p-3 mb-2.5 border border-[#e9b949]/20 border-l-2 border-l-[#e9b949]">
                <span className="not-italic font-bold uppercase tracking-wider text-[10px] text-[#fbe294] block mb-0.5">
                  In Context
                </span>
                “{activeTerm.example}”
              </div>

              {showPersian && (
                <div
                  dir="rtl"
                  className="font-persian text-sm text-[#fbe294] bg-[#e9b949]/12 rounded-lg px-3.5 py-2 border border-[#e9b949]/35"
                >
                  معنی فارسی: {activeTerm.persian}
                </div>
              )}
            </div>
          </div>,
          document.body
        )
      : null;

  return (
    <span className={`relative ${className}`}>
      {parts}
      {modalContent}
    </span>
  );
};
