import React, { useId, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  BookOpen,
  Compass,
  Dice5,
  GraduationCap,
  Play,
  QrCode,
  Shield,
  Sparkles,
  Users,
} from 'lucide-react';
import { AVATARS, REGIONS } from '../data/worldData';
import type { GameMode, RegionId, ScreenView } from '../types/game';
import { sound } from '../utils/sound';
import { CompassEmblem } from './CompassEmblem';
import { RegionSealSvg } from './GameArtSvgs';
import { BrassDivider, PersianCorners } from './PersianFrame';

interface HomeScreenProps {
  hasSavedStory: boolean;
  onResumeStory: () => void;
  onStartMode: (mode: GameMode) => void;
  onNavigate: (s: ScreenView) => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  hasSavedStory,
  onResumeStory,
  onStartMode,
  onNavigate,
}) => {
  const [selectedSealId, setSelectedSealId] = useState<RegionId>(REGIONS[0].id);
  const previewRegion = REGIONS.find((r) => r.id === selectedSealId) || REGIONS[0];
  const uid = useId().replace(/:/g, '');
  const archClipId = `mihrab-clip-${uid}`;
  const archGradId = `mihrab-brass-${uid}`;

  return (
    <div className="min-h-[calc(100vh-58px)] persian-bg-pattern pb-12">
      {/* 1. Asymmetric Illuminated Persian Odyssey Hero */}
      <section className="relative overflow-hidden border-b-2 border-[#c8922e]/55 bg-gradient-to-br from-[#041016] via-[#071d27] to-[#040f15]">
        {/* Soft Warm Gallery Lantern Wash behind Showcase (pure radial gradient) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute z-0 right-[4%] top-[-2%] w-[520px] h-[520px] rounded-full bg-[radial-gradient(circle,rgba(233,185,73,0.14)_0%,rgba(46,196,182,0.06)_45%,transparent_72%)]"
        />

        {/* Ambient Rotating Astrolabe Mandala Watermark (GPU CSS transform) */}
        <svg
          viewBox="0 0 280 280"
          aria-hidden="true"
          className="pointer-events-none z-0 absolute -right-24 -top-20 w-[520px] h-[520px] opacity-[0.075] animate-spin-ultra-slow"
        >
          <circle cx="140" cy="140" r="130" fill="none" stroke="#E9B949" strokeWidth="1.2" strokeDasharray="6 6" />
          <circle cx="140" cy="140" r="102" fill="none" stroke="#2EC4B6" strokeWidth="1" />
          <polygon points="140,14 166,102 254,140 166,178 140,266 114,178 26,140 114,102" fill="none" stroke="#E9B949" strokeWidth="1.25" />
          <polygon points="140,42 158,116 232,140 158,164 140,238 122,164 48,140 122,116" fill="none" stroke="#2EC4B6" strokeWidth="0.9" />
        </svg>

        <div className="relative z-10 max-w-6xl mx-auto px-3 sm:px-4 pt-5 pb-6 sm:pt-7 sm:pb-7 lg:pt-6 lg:pb-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            {/* Left Column: Carved Title, Feature Ribbon & Above-the-Fold CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="lg:col-span-7 flex flex-col items-center text-center lg:items-start lg:text-left"
            >
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#08202b]/95 border border-[#e9b949]/65 text-[#fbe294] text-[10.5px] sm:text-xs font-bold tracking-[0.12em] uppercase shadow-[0_6px_18px_rgba(0,0,0,0.45)]">
                <Sparkles className="w-3.5 h-3.5 text-[#4fe6d7] shrink-0" />
                5th National SAMPAD Carsooq • Axis 8-2
              </div>

              <h1 className="mt-3 font-display text-3xl sm:text-5xl xl:text-[3.35rem] font-extrabold tracking-wide leading-[1.06] text-transparent bg-clip-text bg-gradient-to-b from-[#fff5d6] via-[#9ef2e8] to-[#eab848]">
                The Turquoise Compass
              </h1>

              <BrassDivider className="my-2.5 w-52 sm:w-64" />

              <p className="text-base sm:text-lg xl:text-xl font-semibold text-[#dfeff4] leading-snug">
                Chronicles of Iran: Science, Sacred Art, Nature &amp; Future Youth
              </p>

              <p className="mt-2 max-w-xl text-xs sm:text-sm text-slate-300 leading-relaxed">
                Journey across six living regions of Iran—solve heirloom puzzles, outsmart AI myths, and restore the Six Seals of Identity online or beside the printed board.
              </p>

              {/* Recessed Collector Feature Chips */}
              <div className="mt-3.5 flex flex-wrap items-center justify-center lg:justify-start gap-2">
                {[
                  '6 Interactive Regions',
                  '78 Neural Voice Clips',
                  'Phygital Dual Edition',
                ].map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-lg bg-[#08212c]/95 border border-[#e9b949]/30 text-[#96eee4] text-[11px] font-bold shadow-[inset_0_1px_0_rgba(255,241,194,0.1)]"
                  >
                    <span className="text-[#e9b949] mr-1">✦</span>
                    {tag}
                  </span>
                ))}
              </div>

              {/* Above-the-Fold Hero Actions */}
              <div className="mt-5 flex flex-wrap items-center justify-center lg:justify-start gap-3 w-full">
                {hasSavedStory ? (
                  <>
                    <button
                      type="button"
                      onClick={onResumeStory}
                      className="btn-turquoise px-5 sm:px-6 py-3 rounded-xl font-extrabold text-sm hover:scale-[1.015] inline-flex items-center gap-2 cursor-pointer"
                    >
                      <Play className="w-4 h-4 fill-current" />
                      Continue Saved Expedition
                    </button>
                    <button
                      type="button"
                      onClick={() => onStartMode('story')}
                      className="px-4 py-3 rounded-xl bg-[#0b2733]/90 hover:bg-[#103647] border border-[#2ec4b6]/50 text-[#e1f4f2] font-bold text-xs sm:text-sm transition inline-flex items-center gap-2 cursor-pointer shadow-md"
                    >
                      <Compass className="w-4 h-4 text-[#4fe6d7]" />
                      New Expedition
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={() => onStartMode('story')}
                    className="btn-turquoise px-6 py-3 rounded-xl font-extrabold text-sm sm:text-base hover:scale-[1.015] inline-flex items-center gap-2 cursor-pointer"
                  >
                    <Play className="w-4 h-4 fill-current" />
                    Begin Story Expedition
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => onStartMode('board')}
                  className="px-5 py-3 rounded-xl bg-[#e9b949]/14 hover:bg-[#e9b949]/24 border border-[#e9b949]/70 text-[#fbe294] font-extrabold text-sm transition inline-flex items-center gap-2 cursor-pointer shadow-[0_8px_20px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,241,194,0.22)]"
                >
                  <Dice5 className="w-4 h-4" />
                  Play 2–4 Player Battle
                </button>
              </div>
            </motion.div>

            {/* Right Column: Pointed Persian Mihrab Brass Archway + Six Seals Specimen Tray */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="lg:col-span-5 space-y-2.5 pt-6 lg:pt-5"
            >
              {/* Authentic Pointed Persian Mihrab / Ogee Brass Archway Showcase */}
              <div className="relative mx-auto max-w-sm lg:max-w-none">
                {/* Sculpted Centered Arch Keystone Compass Medallion */}
                <div className="absolute -top-9 left-1/2 -translate-x-1/2 z-20 animate-float-slow">
                  <div className="rounded-full p-1 bg-gradient-to-b from-[#fff2c2] via-[#c8922e] to-[#5d3b08] shadow-[0_10px_28px_rgba(0,0,0,0.75)]">
                    <CompassEmblem size={66} sealsCount={6} />
                  </div>
                </div>

                {/* Pointed Ogee Mihrab Arch SVG Frame + Clipped Artifact Photo */}
                <div className="relative aspect-[16/10.2]">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-x-4 -bottom-4 top-6 rounded-3xl bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.68)_0%,transparent_72%)]"
                  />
                  <svg
                    viewBox="0 0 400 255"
                    preserveAspectRatio="none"
                    className="absolute inset-0 w-full h-full pointer-events-none"
                    aria-hidden="true"
                  >
                    <defs>
                      <linearGradient id={archGradId} x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#FFF2C2" />
                        <stop offset="45%" stopColor="#E9B949" />
                        <stop offset="100%" stopColor="#8A5A0C" />
                      </linearGradient>
                      <clipPath id={archClipId} clipPathUnits="objectBoundingBox">
                        <path d="M 0.035,0.94 Q 0.025,0.975 0.075,0.975 L 0.925,0.975 Q 0.975,0.975 0.965,0.94 L 0.965,0.46 C 0.965,0.23 0.72,0.125 0.5,0.042 C 0.28,0.125 0.035,0.23 0.035,0.46 Z" />
                      </clipPath>
                    </defs>
                    {/* Outer Burnished Brass Arch Shell */}
                    <path
                      d="M 8,242 Q 4,252 24,252 L 376,252 Q 396,252 392,242 L 392,116 C 392,55 292,26 200,3 C 108,26 8,55 8,116 Z"
                      fill="#071922"
                      stroke={`url(#${archGradId})`}
                      strokeWidth="4.5"
                    />
                    {/* Fine Turquoise Inlay Hairline */}
                    <path
                      d="M 14,238 Q 11,246 28,246 L 372,246 Q 389,246 386,238 L 386,118 C 386,60 289,33 200,11 C 111,33 14,60 14,118 Z"
                      fill="none"
                      stroke="#2EC4B6"
                      strokeOpacity="0.45"
                      strokeWidth="1.2"
                    />
                  </svg>

                  {/* Clipped Bright Artifact Artwork */}
                  <div
                    className="absolute inset-0 overflow-hidden bg-[#061820]"
                    style={{ clipPath: `url(#${archClipId})` }}
                  >
                    <img
                      src="./assets/hero-compass.jpg"
                      alt="The Turquoise Compass artifact gleaming beside Persian astrolabe motifs"
                      className="w-full h-full object-cover object-center scale-[1.03]"
                    />
                    <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#041016]/90 via-[#041016]/35 to-transparent" />
                    <div className="absolute bottom-3 inset-x-5 flex items-end justify-between gap-2 text-left">
                      <div>
                        <div className="text-[9.5px] font-extrabold uppercase tracking-[0.18em] text-[#fbe294]">
                          Collector Showcase Artifact
                        </div>
                        <div className="font-display text-xs sm:text-sm font-bold text-[#faf3e0]">
                          Six Regions • Six Seals of Identity
                        </div>
                      </div>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-[#071921]/85 border border-[#e9b949]/50 text-[#fbe294] shrink-0">
                        2035
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Interactive 6-Region Seal Specimen Tray + Fixed-Height Cross-Fade Plaque */}
              <div className="glass-panel rounded-2xl p-3 border border-[#e9b949]/45">
                <div className="flex items-center justify-between gap-2 mb-2 px-1">
                  <span className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#fbe294]">
                    Inspect the Six Seals of Iran
                  </span>
                  <span className="text-[10px] font-semibold text-[#8ce9df]">
                    Hover or click a Seal
                  </span>
                </div>

                <div className="grid grid-cols-6 gap-1.5 sm:gap-2">
                  {REGIONS.map((reg) => {
                    const active = reg.id === previewRegion.id;
                    return (
                      <button
                        key={reg.id}
                        type="button"
                        onMouseEnter={() => setSelectedSealId(reg.id)}
                        onFocus={() => setSelectedSealId(reg.id)}
                        onClick={() => {
                          sound.click();
                          setSelectedSealId(reg.id);
                        }}
                        aria-label={`Inspect ${reg.name} Seal`}
                        aria-pressed={active}
                        className={`p-1.5 rounded-xl border transition flex items-center justify-center cursor-pointer ${
                          active
                            ? 'bg-gradient-to-b from-[#e9b949]/25 to-[#0b2a36] border-[#fbe294] shadow-[0_0_16px_rgba(233,185,73,0.38)] -translate-y-0.5'
                            : 'seal-socket hover:border-[#2ec4b6]/65'
                        }`}
                      >
                        <RegionSealSvg regionId={reg.id} unlocked size={32} />
                      </button>
                    );
                  })}
                </div>

                {/* Live Fixed-Height Specimen Plaque with Thumbnail Peek & AnimatePresence */}
                <div className="mt-2.5 px-3 py-2.5 rounded-xl bg-[#05151d]/95 border border-[#2ec4b6]/30 min-h-[82px] flex items-center overflow-hidden shadow-inner">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={previewRegion.id}
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -5 }}
                      transition={{ duration: 0.18 }}
                      className="flex items-center gap-3 w-full text-left"
                    >
                      <img
                        src={previewRegion.image}
                        alt={previewRegion.name}
                        className="w-11 h-11 sm:w-12 sm:h-12 rounded-full object-cover border-2 border-[#e9b949]/75 shadow-[0_0_12px_rgba(233,185,73,0.28)] shrink-0"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-display text-xs sm:text-sm font-bold text-[#faf3e0] leading-tight truncate">
                            {previewRegion.name}
                          </span>
                          <span className="text-[9.5px] font-extrabold uppercase px-2 py-0.5 rounded bg-[#2ec4b6]/15 text-[#8ce9df] border border-[#2ec4b6]/40 shrink-0">
                            {previewRegion.cardCodePrefix}
                          </span>
                        </div>
                        <div className="text-[11px] font-semibold text-[#8ce9df] leading-snug truncate">
                          {previewRegion.subtitle}
                        </div>
                        <div className="text-[10.5px] text-[#fbe294] leading-snug mt-0.5">
                          {previewRegion.sealName}
                        </div>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. Sculpted Mode Trio Showcase */}
      <section className="max-w-6xl mx-auto px-3 sm:px-4 pt-6 sm:pt-7 relative z-10">
        <div className="flex items-center justify-center gap-3 mb-5">
          <div className="h-px w-12 sm:w-28 bg-gradient-to-r from-transparent to-[#e9b949]/75" />
          <h2 className="font-display text-xs sm:text-base font-bold uppercase tracking-[0.22em] text-[#fbe294] whitespace-nowrap">
            Choose Your Path
          </h2>
          <div className="h-px w-12 sm:w-28 bg-gradient-to-l from-transparent to-[#e9b949]/75" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Mode 1: Story Expedition */}
          <motion.div
            whileHover={{ y: -4 }}
            className="parchment-panel heirloom-sheen rounded-2xl overflow-hidden flex flex-col justify-between"
          >
            <div className="relative h-32 sm:h-36 overflow-hidden border-b-[3px] border-[#c38c2b] bg-[#061820]">
              <img
                src="./assets/iran-map-board.jpg"
                alt="Story Expedition Map"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 ring-1 ring-inset ring-[#fff1c2]/30 pointer-events-none" />
              <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#05141b]/92 via-[#05141b]/45 to-transparent" />
              <span className="absolute top-2.5 right-2.5 text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#061921]/92 border border-[#4fe6d7]/80 text-[#9ff7ee] shadow">
                1 Player / Co-op
              </span>
              <div className="absolute bottom-2.5 left-3 flex items-center gap-2">
                <span className="w-9 h-9 rounded-xl bg-gradient-to-b from-[#0f3644] to-[#061820] border-2 border-[#e9b949] flex items-center justify-center text-[#8ce9df] shadow-lg">
                  <Compass className="w-5 h-5" />
                </span>
                <span className="text-[11px] font-bold text-[#faf3e0] drop-shadow">
                  6 Regions • Relics • Certificate
                </span>
              </div>
            </div>

            <div className="p-5 pt-4 flex-1 flex flex-col justify-between relative">
              <PersianCorners color="#B8821D" accent="#0D8A80" size={22} />
              <div>
                <h3 className="font-display text-xl font-bold text-[#0c2630]">
                  Story Expedition
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm text-[#2a3e46] leading-relaxed font-medium">
                  Explore Iran’s interactive map, collect Heritage Relics, resolve Silk Road dilemmas, master 6 unique mini-games, and earn your Certificate.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onStartMode('story')}
                className="btn-turquoise mt-4 w-full py-2.5 rounded-xl font-extrabold text-sm flex items-center justify-center gap-2 cursor-pointer"
              >
                <Play className="w-4 h-4 fill-current" />
                Start Story Mode
              </button>
            </div>
          </motion.div>

          {/* Mode 2: Board Battle */}
          <motion.div
            whileHover={{ y: -4 }}
            className="parchment-panel heirloom-sheen rounded-2xl overflow-hidden flex flex-col justify-between"
          >
            <div className="relative h-32 sm:h-36 overflow-hidden border-b-[3px] border-[#c38c2b] bg-[#061820]">
              <img
                src="./assets/finale-sanctuary.jpg"
                alt="Board Battle Sanctuary Arena"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 ring-1 ring-inset ring-[#fff1c2]/30 pointer-events-none" />
              <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#05141b]/92 via-[#05141b]/45 to-transparent" />
              <span className="absolute top-2.5 right-2.5 text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#061921]/92 border border-[#e9b949] text-[#fbe294] shadow">
                2–4 Players &amp; AI
              </span>
              <div className="absolute bottom-2.5 left-3 flex items-center gap-2">
                <span className="w-9 h-9 rounded-xl bg-gradient-to-b from-[#332309] to-[#170f04] border-2 border-[#e9b949] flex items-center justify-center text-[#fbe294] shadow-lg">
                  <Users className="w-5 h-5" />
                </span>
                <span className="text-[11px] font-bold text-[#faf3e0] drop-shadow">
                  18-Space Track • Action Cards
                </span>
              </div>
            </div>

            <div className="p-5 pt-4 flex-1 flex flex-col justify-between relative">
              <PersianCorners color="#B8821D" accent="#0D8A80" size={22} />
              <div>
                <h3 className="font-display text-xl font-bold text-[#0c2630]">
                  Board Battle Mode
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm text-[#2a3e46] leading-relaxed font-medium">
                  Tactical tabletop race! Play Pass-and-Play with teammates or smart AI Scholars—roll the Compass Die, play Action Cards, and race for Seals.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onStartMode('board')}
                className="btn-brass mt-4 w-full py-2.5 rounded-xl font-extrabold text-sm flex items-center justify-center gap-2 cursor-pointer"
              >
                <Dice5 className="w-4 h-4" />
                Launch Tabletop Mode
              </button>
            </div>
          </motion.div>

          {/* Mode 3: Physical Companion */}
          <motion.div
            whileHover={{ y: -4 }}
            className="parchment-panel heirloom-sheen rounded-2xl overflow-hidden flex flex-col justify-between"
          >
            <div className="relative h-32 sm:h-36 overflow-hidden border-b-[3px] border-[#c38c2b] bg-[#061820]">
              <img
                src="./assets/region-shiraz.jpg"
                alt="Physical Companion Mode"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 ring-1 ring-inset ring-[#fff1c2]/30 pointer-events-none" />
              <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#05141b]/92 via-[#05141b]/45 to-transparent" />
              <span className="absolute top-2.5 right-2.5 text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#061921]/92 border border-sky-300/80 text-sky-200 shadow">
                18 Card Codes Sync
              </span>
              <div className="absolute bottom-2.5 left-3 flex items-center gap-2">
                <span className="w-9 h-9 rounded-xl bg-gradient-to-b from-[#0b2f42] to-[#051621] border-2 border-[#e9b949] flex items-center justify-center text-sky-200 shadow-lg">
                  <QrCode className="w-5 h-5" />
                </span>
                <span className="text-[11px] font-bold text-[#faf3e0] drop-shadow">
                  Audio • 60s Timer • Answer Key
                </span>
              </div>
            </div>

            <div className="p-5 pt-4 flex-1 flex flex-col justify-between relative">
              <PersianCorners color="#B8821D" accent="#0D8A80" size={22} />
              <div>
                <h3 className="font-display text-xl font-bold text-[#0c2630]">
                  Physical Companion
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm text-[#2a3e46] leading-relaxed font-medium">
                  Playing with the printed board? Enter any Card Code (e.g., <code className="text-[#0c5d63] font-bold">ISF-M1</code>) for studio English voiceover, timer, dice, and answer key.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('companion')}
                className="mt-4 w-full py-2.5 rounded-xl bg-gradient-to-b from-[#114554] to-[#092730] hover:from-[#16576a] hover:to-[#0c3540] border border-[#d9a441] text-[#fef6dc] font-extrabold text-sm transition flex items-center justify-center gap-2 cursor-pointer shadow-[0_8px_18px_rgba(0,0,0,0.32),0_2px_0_#041319,inset_0_1px_0_rgba(255,241,194,0.28)] active:translate-y-[1px]"
              >
                <QrCode className="w-4 h-4 text-[#8ce9df]" />
                Open Card Companion
              </button>
            </div>
          </motion.div>
        </div>

        {/* 3. Sculpted Four Guardians Portrait Medallion Strip */}
        <div className="mt-6 glass-panel gold-border-glow rounded-2xl p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3.5">
            <span className="font-display text-xs sm:text-sm font-bold uppercase tracking-[0.16em] text-[#fbe294]">
              Meet the Four Guardians
            </span>
            <span className="text-[11px] text-slate-300">
              Choose your scholar hero in Story or Tabletop Battle
            </span>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {AVATARS.map((av) => (
              <div
                key={av.id}
                className="flex flex-col sm:flex-row items-center text-center sm:text-left gap-2.5 p-2.5 rounded-xl bg-gradient-to-b from-[#0b2734]/95 to-[#05141b]/95 border border-[#e9b949]/30 shadow-[inset_0_1px_0_rgba(255,241,194,0.12)]"
              >
                <div
                  className="p-0.5 rounded-full shrink-0 shadow-[0_4px_14px_rgba(0,0,0,0.55)]"
                  style={{
                    background: `linear-gradient(145deg, #fff2c2 0%, ${av.color} 55%, #6b4509 100%)`,
                  }}
                >
                  <img
                    src={av.image}
                    alt={av.name}
                    className="w-12 h-12 rounded-full object-cover border-2 border-[#05141b]"
                  />
                </div>
                <div className="min-w-0">
                  <div className="font-display text-xs sm:text-sm font-bold text-[#faf3e0]">
                    {av.name}
                  </div>
                  <div className="text-[10.5px] sm:text-[11px] font-semibold leading-tight" style={{ color: av.color }}>
                    {av.role}
                  </div>
                  <div className="text-[10px] text-slate-400 truncate hidden sm:block mt-0.5">
                    {av.trait}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 4. Elevated Judge & Codex Plaques */}
        <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
          <button
            type="button"
            onClick={() => onNavigate('pedagogy')}
            className="glass-panel heirloom-sheen rounded-xl p-4 flex items-center justify-between gap-4 border border-[#e9b949]/40 hover:border-[#fbe294]/80 transition text-left cursor-pointer"
          >
            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-xl bg-gradient-to-b from-[#e9b949]/25 to-[#8a5a0c]/20 border border-[#e9b949]/55 flex items-center justify-center text-[#fbe294] shrink-0 shadow-inner">
                <GraduationCap className="w-5 h-5" />
              </div>
              <div>
                <div className="font-display font-bold text-[#faf3e0] text-sm">
                  Judge &amp; Teacher Alignment Dashboard
                </div>
                <div className="text-xs text-slate-300 mt-0.5">
                  Carsooq Sec. 9 topics, Grades 7–9 CEFR A2+/B1 mapping &amp; live skill rubric
                </div>
              </div>
            </div>
            <Shield className="w-5 h-5 text-[#e9b949] shrink-0" />
          </button>

          <button
            type="button"
            onClick={() => onNavigate('codex')}
            className="glass-panel heirloom-sheen rounded-xl p-4 flex items-center justify-between gap-4 border border-[#2ec4b6]/35 hover:border-[#5ceee0]/80 transition text-left cursor-pointer"
          >
            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-xl bg-gradient-to-b from-[#2ec4b6]/25 to-[#095c5b]/25 border border-[#2ec4b6]/55 flex items-center justify-center text-[#8ce9df] shrink-0 shadow-inner">
                <BookOpen className="w-5 h-5" />
              </div>
              <div>
                <div className="font-display font-bold text-[#faf3e0] text-sm">
                  Cultural &amp; Scientific Codex
                </div>
                <div className="text-xs text-slate-300 mt-0.5">
                  Unlocked relics, Iranian scholars, and studio voice vocabulary
                </div>
              </div>
            </div>
            <Sparkles className="w-5 h-5 text-[#4fe6d7] shrink-0" />
          </button>
        </div>
      </section>
    </div>
  );
};
