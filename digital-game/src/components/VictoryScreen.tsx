import React, { useEffect, useState } from 'react';
import confetti from 'canvas-confetti';
import { Award, CheckCircle2, Download, Home, RotateCcw, Sparkles, Trophy } from 'lucide-react';
import type { StoryProgress } from '../types/game';
import { sound } from '../utils/sound';
import { CompassEmblem } from './CompassEmblem';
import { BrassDivider, PersianCorners } from './PersianFrame';

interface VictoryScreenProps {
  progress: StoryProgress;
  onReturnHome: () => void;
  onPlayAgain: () => void;
}

const drawCornerOrnament = (
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  flipX: number,
  flipY: number
) => {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(flipX, flipY);

  ctx.strokeStyle = '#E9B949';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(0, 48);
  ctx.lineTo(0, 12);
  ctx.quadraticCurveTo(0, 0, 12, 0);
  ctx.lineTo(48, 0);
  ctx.stroke();

  ctx.strokeStyle = '#2EC4B6';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(10, 34);
  ctx.quadraticCurveTo(10, 10, 34, 10);
  ctx.stroke();

  ctx.fillStyle = '#E9B949';
  ctx.beginPath();
  ctx.moveTo(18, 12);
  ctx.lineTo(24, 18);
  ctx.lineTo(18, 24);
  ctx.lineTo(12, 18);
  ctx.closePath();
  ctx.fill();

  ctx.restore();
};

const drawVectorCompassEmblem = (
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  r: number
) => {
  ctx.save();
  ctx.translate(cx, cy);

  // Subtle turquoise halo
  const halo = ctx.createRadialGradient(0, 0, r * 0.2, 0, 0, r * 1.45);
  halo.addColorStop(0, 'rgba(46, 196, 182, 0.28)');
  halo.addColorStop(1, 'rgba(46, 196, 182, 0)');
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(0, 0, r * 1.45, 0, Math.PI * 2);
  ctx.fill();

  // Outer brass ring
  ctx.strokeStyle = '#E9B949';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.stroke();

  // 6 lit turquoise seal gems
  for (let i = 0; i < 6; i++) {
    const rad = (i * Math.PI) / 3;
    const gx = Math.cos(rad) * (r - 5);
    const gy = Math.sin(rad) * (r - 5);
    ctx.fillStyle = '#2EC4B6';
    ctx.strokeStyle = '#FBE294';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.arc(gx, gy, 4.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }

  // 8-point Persian star
  ctx.fillStyle = 'rgba(11, 31, 42, 0.92)';
  ctx.strokeStyle = '#E9B949';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  for (let i = 0; i < 16; i++) {
    const angle = (i * Math.PI) / 8 - Math.PI / 2;
    const rad = i % 2 === 0 ? r * 0.78 : r * 0.36;
    const px = Math.cos(angle) * rad;
    const py = Math.sin(angle) * rad;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // North/South compass needles
  ctx.fillStyle = '#2EC4B6';
  ctx.beginPath();
  ctx.moveTo(0, -r * 0.6);
  ctx.lineTo(5.5, 0);
  ctx.lineTo(0, -6);
  ctx.lineTo(-5.5, 0);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#E9B949';
  ctx.beginPath();
  ctx.moveTo(0, r * 0.6);
  ctx.lineTo(5.5, 0);
  ctx.lineTo(0, 6);
  ctx.lineTo(-5.5, 0);
  ctx.closePath();
  ctx.fill();

  // Center jewel
  ctx.fillStyle = '#14B8A6';
  ctx.strokeStyle = '#FBE294';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.22, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.restore();
};

export const VictoryScreen: React.FC<VictoryScreenProps> = ({
  progress,
  onReturnHome,
  onPlayAgain,
}) => {
  const [downloaded, setDownloaded] = useState(false);

  useEffect(() => {
    confetti({ particleCount: 140, spread: 90, origin: { y: 0.55 } });
    return () => {
      confetti.reset();
      sound.stopSpeech();
    };
  }, []);

  const rankTitle =
    progress.wisdom >= 380
      ? 'Grand Guardian of the Turquoise Compass'
      : progress.wisdom >= 260
      ? 'Master Chronicler of Heritage'
      : 'Rising Cultural Navigator';

  const handleDownloadCertificate = async () => {
    sound.snap();
    // Ensure offline Cinzel & Plus Jakarta Sans WOFF2 fonts are loaded before drawing
    const docFonts = (document as unknown as { fonts?: { ready: Promise<unknown> } }).fonts;
    if (docFonts?.ready) {
      try {
        await docFonts.ready;
      } catch {
        // Proceed with fallback fonts if font readiness fails
      }
    }

    const canvas = document.createElement('canvas');
    canvas.width = 1400;
    canvas.height = 980;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Deep Lapis Gradient Background
    const bgGrad = ctx.createRadialGradient(700, 320, 80, 700, 490, 850);
    bgGrad.addColorStop(0, '#0c2836');
    bgGrad.addColorStop(1, '#06131a');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, 1400, 980);

    // Gold + Turquoise Filigree Borders
    ctx.strokeStyle = '#E9B949';
    ctx.lineWidth = 10;
    ctx.strokeRect(36, 36, 1328, 908);
    ctx.strokeStyle = '#2EC4B6';
    ctx.lineWidth = 3;
    ctx.strokeRect(56, 56, 1288, 868);

    // Persian Corner Ornaments
    drawCornerOrnament(ctx, 74, 74, 1, 1);
    drawCornerOrnament(ctx, 1326, 74, -1, 1);
    drawCornerOrnament(ctx, 1326, 906, -1, -1);
    drawCornerOrnament(ctx, 74, 906, 1, -1);

    // Vector Turquoise Compass Emblem
    drawVectorCompassEmblem(ctx, 700, 128, 44);

    // Header
    ctx.fillStyle = '#E9B949';
    ctx.font = 'bold 24px "Cinzel", Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText(
      '5TH NATIONAL SAMPAD FOREIGN LANGUAGES CARSOOQ • AXIS 8-2',
      700,
      208,
      1180
    );

    ctx.fillStyle = '#FAF3E0';
    ctx.font = 'bold 52px "Cinzel", Georgia, serif';
    ctx.fillText('CERTIFICATE OF CULTURAL GUARDIANSHIP', 700, 272, 1180);

    ctx.fillStyle = '#8CE9DF';
    ctx.font = '600 24px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('This proudly honors', 700, 328, 1180);

    // Dynamically size long player names while clamping maxWidth so nothing clips
    const displayName = progress.playerName.trim() || 'Navigator';
    let nameFontSize = 56;
    ctx.font = `bold ${nameFontSize}px "Cinzel", Georgia, serif`;
    while (ctx.measureText(displayName).width > 1100 && nameFontSize > 32) {
      nameFontSize -= 2;
      ctx.font = `bold ${nameFontSize}px "Cinzel", Georgia, serif`;
    }
    ctx.fillStyle = '#FBE294';
    ctx.fillText(displayName, 700, 398, 1120);

    // Subtle divider line beneath player name
    ctx.strokeStyle = 'rgba(233, 185, 73, 0.55)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(390, 418);
    ctx.lineTo(1010, 418);
    ctx.stroke();

    ctx.fillStyle = '#E2E8F0';
    ctx.font = '500 24px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(
      'for restoring all Six Seals of Iran’s Scientific, Artistic, Ecological & Spiritual Heritage',
      700,
      465,
      1180
    );

    ctx.fillStyle = '#8CE9DF';
    ctx.font = 'bold 26px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(`Achieving the Rank of: ${rankTitle}`, 700, 512, 1180);

    // Wide Stats Box (1160px wide) with generous padding so text never overflows
    ctx.fillStyle = '#0D2430';
    ctx.fillRect(120, 560, 1160, 224);
    ctx.strokeStyle = '#2EC4B6';
    ctx.lineWidth = 2.5;
    ctx.strokeRect(120, 560, 1160, 224);

    ctx.fillStyle = '#FAF3E0';
    ctx.font = 'bold 28px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(
      `Total Wisdom: ${progress.wisdom}   |   Seals Restored: 6 / 6   |   Heritage Relics: ${progress.unlockedRelics.length} / 6`,
      700,
      622,
      1100
    );

    const fPct = Math.min(100, Math.round(progress.competencies.fluency));
    const cPct = Math.min(100, Math.round(progress.competencies.culturalWisdom));
    const ctPct = Math.min(100, Math.round(progress.competencies.criticalThinking));
    const slPct = Math.min(100, Math.round(progress.competencies.scienceLogic));
    const cePct = Math.min(100, Math.round(progress.competencies.civicEmpathy));

    ctx.fillStyle = '#8CE9DF';
    ctx.font = '600 22px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(
      `English Fluency: ${fPct}%   •   Cultural Wisdom: ${cPct}%   •   Critical Thinking: ${ctPct}%`,
      700,
      688,
      1100
    );
    ctx.fillText(
      `STEM & Historical Logic: ${slPct}%   •   Civic Empathy & Stewardship: ${cePct}%`,
      700,
      736,
      1100
    );

    ctx.fillStyle = '#94A3B8';
    ctx.font = '600 20px "Cinzel", Georgia, serif';
    ctx.fillText(
      'The Turquoise Compass: Chronicles of Iran — Official Phygital Edition',
      700,
      862,
      1180
    );

    const safeFileName = displayName.replace(/[^a-zA-Z0-9_-]+/g, '-').replace(/^-|-$/g, '') || 'Navigator';
    const link = document.createElement('a');
    link.download = `Turquoise-Compass-Certificate-${safeFileName}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
    setDownloaded(true);
  };

  return (
    <div className="min-h-[calc(100vh-58px)] persian-bg-pattern py-5 px-3 sm:px-4">
      <div className="max-w-3xl mx-auto glass-panel gold-border-glow rounded-3xl p-4 sm:p-7 text-center space-y-4 overflow-hidden">
        <PersianCorners color="#E9B949" size={28} />
        <div className="flex justify-center">
          <CompassEmblem size={88} sealsCount={6} />
        </div>

        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#e9b949]/20 border border-[#e9b949]/50 text-[#fbe294] text-xs font-bold uppercase">
          <Trophy className="w-4 h-4 shrink-0" />
          Official Guardian Certificate Unlocked • 6/6 Seals
        </div>

        {/* Illuminated Gilded Certificate Showcase */}
        <div className="rounded-2xl bg-gradient-to-b from-[#081f2a] to-[#041016] border-2 border-[#e9b949]/80 p-5 sm:p-6 shadow-[inset_0_0_28px_rgba(233,185,73,0.12),0_12px_28px_rgba(0,0,0,0.45)] relative">
          <span aria-hidden="true" className="brass-rivet absolute top-2 left-2" />
          <span aria-hidden="true" className="brass-rivet absolute top-2 right-2" />
          <span aria-hidden="true" className="brass-rivet absolute bottom-2 right-2" />
          <span aria-hidden="true" className="brass-rivet absolute bottom-2 left-2" />
          <div className="text-[11px] uppercase tracking-[0.18em] text-[#e9b949] font-bold">
            5th National SAMPAD Foreign Languages Carsooq
          </div>
          <h1 className="font-display text-2xl sm:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-b from-[#fff5d6] to-[#f2c45a] mt-1.5 break-words">
            {progress.playerName}
          </h1>
          <BrassDivider className="max-w-xs mx-auto my-2.5 opacity-80" />
          <p className="text-base sm:text-lg font-bold text-[#9ff7ee]">
            {rankTitle}
          </p>
        </div>

        <div className="grid grid-cols-3 gap-2 sm:gap-3 bg-gradient-to-b from-[#061820] to-[#041016] p-3.5 sm:p-4 rounded-2xl border border-[#e9b949]/35 shadow-inner">
          <div className="min-w-0">
            <div className="text-xl sm:text-2xl font-display font-bold text-[#e9b949]">
              {progress.wisdom}
            </div>
            <div className="text-[11px] sm:text-xs text-slate-400">Wisdom Score</div>
          </div>
          <div className="min-w-0">
            <div className="text-xl sm:text-2xl font-display font-bold text-[#2ec4b6]">
              6 / 6
            </div>
            <div className="text-[11px] sm:text-xs text-slate-400">Seals Restored</div>
          </div>
          <div className="min-w-0">
            <div className="text-xl sm:text-2xl font-display font-bold text-emerald-400">
              {progress.unlockedRelics.length} / 6
            </div>
            <div className="text-[11px] sm:text-xs text-slate-400">Relics Earned</div>
          </div>
        </div>

        {/* 5 Skill Breakdown */}
        <div className="text-left bg-[#081b24] p-4 sm:p-5 rounded-2xl border border-white/10 space-y-2.5">
          <div className="text-xs font-bold uppercase text-[#e9b949] flex items-center gap-1.5 mb-2">
            <Sparkles className="w-4 h-4" />
            English &amp; Identity Competency Breakdown
          </div>
          {[
            { label: 'Communicative English Fluency', val: progress.competencies.fluency },
            { label: 'Iranian-Islamic Cultural Wisdom', val: progress.competencies.culturalWisdom },
            { label: 'Media & Critical Thinking', val: progress.competencies.criticalThinking },
            { label: 'STEM & Historical Logic', val: progress.competencies.scienceLogic },
            { label: 'Civic Empathy & Stewardship', val: progress.competencies.civicEmpathy },
          ].map((b) => (
            <div key={b.label}>
              <div className="flex justify-between text-xs text-slate-200 mb-1 gap-2">
                <span>{b.label}</span>
                <span className="font-bold text-[#8ce9df] shrink-0">
                  {Math.min(100, Math.round(b.val))}%
                </span>
              </div>
              <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-[#2ec4b6] to-[#e9b949]"
                  style={{ width: `${Math.min(100, Math.round(b.val))}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={handleDownloadCertificate}
            className="btn-brass px-6 py-3 rounded-xl font-extrabold text-sm flex items-center gap-2 cursor-pointer"
          >
            {downloaded ? (
              <CheckCircle2 className="w-4 h-4" />
            ) : (
              <Download className="w-4 h-4" />
            )}
            {downloaded
              ? 'Certificate Downloaded (Download Again)'
              : 'Download Guardian Certificate (PNG)'}
          </button>
          <button
            type="button"
            onClick={onPlayAgain}
            className="px-5 py-3 rounded-xl bg-[#2ec4b6]/20 border border-[#2ec4b6]/50 text-[#8ce9df] font-bold text-sm flex items-center gap-2 hover:bg-[#2ec4b6]/30 transition cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            New Expedition
          </button>
          <button
            type="button"
            onClick={onReturnHome}
            className="px-5 py-3 rounded-xl bg-white/10 text-slate-200 font-bold text-sm flex items-center gap-2 hover:bg-white/20 transition cursor-pointer"
          >
            <Home className="w-4 h-4" />
            Main Menu
          </button>
        </div>

        <div className="text-xs text-slate-400 flex items-center justify-center gap-1.5">
          <Award className="w-4 h-4 text-[#e9b949]" />
          5th National SAMPAD Foreign Languages Carsooq • Axis 8-2
        </div>
      </div>
    </div>
  );
};
