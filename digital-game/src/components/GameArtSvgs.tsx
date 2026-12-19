import React, { useId } from 'react';
import type { RegionId } from '../types/game';

/** Shared subtle corner brass rivets for engraved instrument plates */
export const BrassRivets: React.FC<{ className?: string }> = ({ className = '' }) => (
  <>
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute top-2 left-2 w-1.5 h-1.5 rounded-full bg-[radial-gradient(circle_at_30%_30%,#fef3c7,#b47b19_70%,#6b4509)] shadow-[0_1px_1px_rgba(0,0,0,0.45)] ${className}`}
    />
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute top-2 right-2 w-1.5 h-1.5 rounded-full bg-[radial-gradient(circle_at_30%_30%,#fef3c7,#b47b19_70%,#6b4509)] shadow-[0_1px_1px_rgba(0,0,0,0.45)] ${className}`}
    />
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute bottom-2 left-2 w-1.5 h-1.5 rounded-full bg-[radial-gradient(circle_at_30%_30%,#fef3c7,#b47b19_70%,#6b4509)] shadow-[0_1px_1px_rgba(0,0,0,0.45)] ${className}`}
    />
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute bottom-2 right-2 w-1.5 h-1.5 rounded-full bg-[radial-gradient(circle_at_30%_30%,#fef3c7,#b47b19_70%,#6b4509)] shadow-[0_1px_1px_rgba(0,0,0,0.45)] ${className}`}
    />
  </>
);

/** Cohesive illuminated brass ribbon stage tabs shared across all 6 mini-games */
export const StageRibbon: React.FC<{
  steps: { label: string; active: boolean; done: boolean }[];
}> = ({ steps }) => (
  <div
    className="relative flex flex-wrap items-center gap-2 rounded-xl px-2.5 py-2 border border-[#e9b949]/35 bg-[linear-gradient(180deg,rgba(12,42,56,0.92),rgba(5,20,28,0.96))] shadow-[inset_0_1px_0_rgba(254,243,199,0.16),0_6px_16px_rgba(0,0,0,0.3)]"
    role="list"
    aria-label="Challenge stages"
  >
    {steps.map((s, idx) => (
      <React.Fragment key={s.label}>
        <div
          role="listitem"
          aria-current={s.active ? 'step' : undefined}
          className={`relative inline-flex items-center gap-2 px-3 py-1 rounded-lg border text-[11px] sm:text-xs font-bold tracking-wide transition ${
            s.active
              ? 'border-[#fbe294]/85 text-[#081c24] bg-[linear-gradient(180deg,#f8d471_0%,#e1a832_60%,#c4891a_100%)] shadow-[0_0_16px_rgba(233,185,73,0.35),inset_0_1px_0_rgba(255,255,255,0.6)]'
              : s.done
              ? 'border-[#2ec4b6]/55 text-[#9ef0e6] bg-[#0b383b]/80 shadow-[inset_0_1px_0_rgba(140,233,223,0.2)]'
              : 'border-white/10 text-slate-400 bg-white/[0.03]'
          }`}
        >
          <span
            aria-hidden="true"
            className={`w-4 h-4 rounded-full text-[10px] font-extrabold flex items-center justify-center shrink-0 ${
              s.active
                ? 'bg-[#081e28] text-[#fbe294]'
                : s.done
                ? 'bg-[#2ec4b6] text-[#041d1f]'
                : 'bg-white/10 text-slate-400'
            }`}
          >
            {s.done ? '✓' : idx + 1}
          </span>
          <span className="leading-none">{s.label}</span>
        </div>
        {idx < steps.length - 1 && (
          <span
            aria-hidden="true"
            className={`hidden sm:block h-px w-5 shrink-0 ${
              s.done
                ? 'bg-gradient-to-r from-[#2ec4b6] to-[#e9b949]/70'
                : 'bg-gradient-to-r from-[#e9b949]/35 to-white/10'
            }`}
          />
        )}
      </React.Fragment>
    ))}
  </div>
);

/** 6 Unique Sculpted Region Seal Emblems */
export const RegionSealSvg: React.FC<{
  regionId: RegionId;
  unlocked?: boolean;
  size?: number;
}> = ({ regionId, unlocked = true, size = 48 }) => {
  const uid = useId();
  const discGradId = `seal-disc-${uid}`;
  const brassRimId = `seal-brass-${uid}`;
  const turqGradId = `seal-turq-${uid}`;
  const opacity = unlocked ? 'opacity-100' : 'opacity-40 grayscale';

  const inner = () => {
    switch (regionId) {
      case 'isfahan':
        // 8-Point Girih Turquoise Rosette
        return (
          <>
            <polygon
              points="32,8 38.5,23.5 56,32 38.5,40.5 32,56 25.5,40.5 8,32 25.5,23.5"
              fill={`url(#${turqGradId})`}
              stroke="#FEF3C7"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            <polygon
              points="32,14 42,22 50,32 42,42 32,50 22,42 14,32 22,22"
              fill="none"
              stroke={`url(#${brassRimId})`}
              strokeWidth="1.1"
              strokeOpacity="0.85"
              strokeLinejoin="round"
            />
            <polygon
              points="32,17 39.5,24.5 47,32 39.5,39.5 32,47 24.5,39.5 17,32 24.5,24.5"
              fill="#0B3B44"
              stroke={`url(#${brassRimId})`}
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <circle cx="32" cy="32" r="5.5" fill={`url(#${brassRimId})`} stroke="#FEF3C7" strokeWidth="0.9" />
            <circle cx="30.8" cy="30.8" r="1.4" fill="#FFFBEB" opacity="0.8" />
          </>
        );
      case 'hamadan':
        // Avicenna Balance & Saffron Cup
        return (
          <>
            <line x1="32" y1="14" x2="32" y2="48" stroke={`url(#${brassRimId})`} strokeWidth="3.2" strokeLinecap="round" />
            <line x1="15" y1="22" x2="49" y2="22" stroke="#FEF3C7" strokeWidth="2.4" strokeLinecap="round" />
            <circle cx="32" cy="14" r="2.8" fill={`url(#${turqGradId})`} stroke="#FEF3C7" strokeWidth="1" />
            <line x1="17.5" y1="22" x2="12.5" y2="36" stroke="#E2E8F0" strokeWidth="1.1" />
            <line x1="17.5" y1="22" x2="22.5" y2="36" stroke="#E2E8F0" strokeWidth="1.1" />
            <line x1="46.5" y1="22" x2="41.5" y2="36" stroke="#E2E8F0" strokeWidth="1.1" />
            <line x1="46.5" y1="22" x2="51.5" y2="36" stroke="#E2E8F0" strokeWidth="1.1" />
            <path d="M10.5 36 Q17.5 45 24.5 36 Z" fill={`url(#${turqGradId})`} stroke="#FEF3C7" strokeWidth="1.1" strokeLinejoin="round" />
            <path d="M39.5 36 Q46.5 45 53.5 36 Z" fill={`url(#${brassRimId})`} stroke="#FEF3C7" strokeWidth="1.1" strokeLinejoin="round" />
            <circle cx="32" cy="22" r="2.6" fill={`url(#${brassRimId})`} stroke="#071B24" strokeWidth="0.9" />
            <rect x="22" y="46.5" width="20" height="4.5" rx="2" fill={`url(#${brassRimId})`} stroke="#FEF3C7" strokeWidth="0.8" />
          </>
        );
      case 'maragheh':
        // Celestial Astrolabe Rings & Star
        return (
          <>
            <circle cx="32" cy="32" r="20" fill="none" stroke={`url(#${brassRimId})`} strokeWidth="2.4" />
            <circle cx="32" cy="32" r="16" fill="none" stroke="#FEF3C7" strokeOpacity="0.25" strokeWidth="0.9" strokeDasharray="2 3" />
            <ellipse cx="32" cy="32" rx="19" ry="7.8" transform="rotate(-32 32 32)" fill="none" stroke="#72B5E8" strokeWidth="1.9" />
            <ellipse cx="32" cy="32" rx="19" ry="7.8" transform="rotate(32 32 32)" fill="none" stroke={`url(#${turqGradId})`} strokeWidth="1.9" />
            <polygon points="32,24 34,30 40,32 34,34 32,40 30,34 24,32 30,30" fill="#FEF3C7" />
            <circle cx="32" cy="32" r="3" fill={`url(#${brassRimId})`} />
          </>
        );
      case 'touran':
        // Water Drop & Cheetah Crest
        return (
          <>
            <path
              d="M32 9.5 C42.5 23.5 48.5 32 48.5 40 C48.5 49 41 55.5 32 55.5 C23 55.5 15.5 49 15.5 40 C15.5 32 21.5 23.5 32 9.5 Z"
              fill={`url(#${turqGradId})`}
              stroke="#A7F3D0"
              strokeWidth="1.8"
            />
            <path d="M23 29 Q21.5 35 23 41" fill="none" stroke="#ECFEFF" strokeOpacity="0.45" strokeWidth="1.8" strokeLinecap="round" />
            <path d="M24 39 Q32 31 40 39" fill="none" stroke="#FEF08A" strokeWidth="2.3" strokeLinecap="round" />
            <circle cx="27.5" cy="45" r="2.3" fill={`url(#${brassRimId})`} />
            <circle cx="36.5" cy="45" r="2.3" fill={`url(#${brassRimId})`} />
            <circle cx="32" cy="40.5" r="2.3" fill={`url(#${brassRimId})`} />
          </>
        );
      case 'shiraz':
        // Cypress Tree & Rose Scroll
        return (
          <>
            <path d="M32 10.5 C40.5 23.5 41.5 36 37.5 44 L26.5 44 C22.5 36 23.5 23.5 32 10.5 Z" fill="#15803D" stroke="#FEF3C7" strokeWidth="1.5" strokeLinejoin="round" />
            <path d="M32 13 C36 22 36.5 33 34 42" fill="none" stroke="#86EFAC" strokeOpacity="0.45" strokeWidth="1.8" strokeLinecap="round" />
            <rect x="30" y="44" width="4" height="8.5" rx="1" fill={`url(#${brassRimId})`} />
            <circle cx="19.5" cy="40" r="5.3" fill="#E11D48" stroke="#FEF3C7" strokeWidth="1.2" />
            <circle cx="19.5" cy="40" r="2.1" fill="#FDA4AF" />
            <circle cx="44.5" cy="40" r="5.3" fill="#E11D48" stroke="#FEF3C7" strokeWidth="1.2" />
            <circle cx="44.5" cy="40" r="2.1" fill="#FDA4AF" />
          </>
        );
      case 'tehran':
        // Cyber Prism & Persian Arch
        return (
          <>
            <polygon points="32,9.5 52.5,32 32,54.5 11.5,32" fill="#0C4A6E" stroke="#38BDF8" strokeWidth="2" strokeLinejoin="round" />
            <polygon points="32,14.5 47.5,32 32,49.5 16.5,32" fill="none" stroke="#BAE6FD" strokeOpacity="0.35" strokeWidth="1" strokeLinejoin="round" />
            <path d="M21.5 43.5 Q25.5 25.5 32 21.5 Q38.5 25.5 42.5 43.5" fill="none" stroke={`url(#${brassRimId})`} strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="32" cy="32.5" r="4.6" fill={`url(#${turqGradId})`} stroke="#FEF3C7" strokeWidth="1" />
            <circle cx="30.8" cy="31.2" r="1.2" fill="#ECFEFF" />
          </>
        );
    }
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      aria-hidden="true"
      className={`shrink-0 drop-shadow-[0_4px_12px_rgba(46,196,182,0.38)] ${opacity}`}
    >
      <defs>
        <radialGradient id={discGradId} gradientUnits="userSpaceOnUse" cx="22" cy="18" r="44">
          <stop offset="0%" stopColor="#164A5E" />
          <stop offset="55%" stopColor="#092531" />
          <stop offset="100%" stopColor="#041118" />
        </radialGradient>
        <linearGradient id={brassRimId} gradientUnits="userSpaceOnUse" x1="8" y1="6" x2="56" y2="58">
          <stop offset="0%" stopColor="#FEF3C7" />
          <stop offset="45%" stopColor="#E9B949" />
          <stop offset="100%" stopColor="#A66D14" />
        </linearGradient>
        <linearGradient id={turqGradId} gradientUnits="userSpaceOnUse" x1="12" y1="10" x2="52" y2="54">
          <stop offset="0%" stopColor="#72EFE2" />
          <stop offset="52%" stopColor="#2EC4B6" />
          <stop offset="100%" stopColor="#0D6E6E" />
        </linearGradient>
      </defs>
      <circle cx="32" cy="32" r="30" fill={`url(#${discGradId})`} stroke={`url(#${brassRimId})`} strokeWidth="2.8" />
      <circle cx="32" cy="32" r="26.2" fill="none" stroke="#2EC4B6" strokeOpacity="0.45" strokeWidth="1" strokeDasharray="3 2.5" />
      <path d="M12 22 A23 23 0 0 1 42 10.5" fill="none" stroke="#FFFFFF" strokeOpacity="0.2" strokeWidth="1.2" strokeLinecap="round" />
      <circle cx="32" cy="5.5" r="1.4" fill="#FEF3C7" />
      <circle cx="32" cy="58.5" r="1.4" fill="#FEF3C7" />
      <circle cx="5.5" cy="32" r="1.4" fill="#FEF3C7" />
      <circle cx="58.5" cy="32" r="1.4" fill="#FEF3C7" />
      {inner()}
    </svg>
  );
};

/** 6 Bespoke Heritage Relic Illustrations */
export const RelicArtworkSvg: React.FC<{
  relicId: string;
  owned?: boolean;
  size?: number;
}> = ({ relicId, owned = true, size = 44 }) => {
  const uid = useId();
  const goldId = `rel-gold-${uid}`;
  const gemId = `rel-gem-${uid}`;
  const cls = owned ? 'opacity-100 drop-shadow-[0_2px_6px_rgba(233,185,73,0.3)]' : 'opacity-30 grayscale';

  const shape = () => {
    switch (relicId) {
      case 'relic-tile':
        return (
          <>
            <rect x="11" y="11" width="42" height="42" rx="8" fill="#172554" stroke={`url(#${goldId})`} strokeWidth="2.2" />
            <rect x="15" y="15" width="34" height="34" rx="5" fill="none" stroke="#93C5FD" strokeOpacity="0.35" strokeWidth="1" />
            <polygon points="32,14 38,26 50,32 38,38 32,50 26,38 14,32 26,26" fill={`url(#${gemId})`} stroke="#FEF3C7" strokeWidth="1.4" strokeLinejoin="round" />
            <circle cx="32" cy="32" r="4.2" fill={`url(#${goldId})`} stroke="#FEF3C7" strokeWidth="0.8" />
          </>
        );
      case 'relic-scale':
        return (
          <>
            <line x1="32" y1="13" x2="32" y2="50" stroke={`url(#${goldId})`} strokeWidth="3.6" strokeLinecap="round" />
            <line x1="13" y1="22" x2="51" y2="22" stroke="#FEF3C7" strokeWidth="2.4" strokeLinecap="round" />
            <line x1="16" y1="22" x2="11.5" y2="38" stroke="#E2E8F0" strokeWidth="1.2" />
            <line x1="16" y1="22" x2="20.5" y2="38" stroke="#E2E8F0" strokeWidth="1.2" />
            <line x1="48" y1="22" x2="43.5" y2="38" stroke="#E2E8F0" strokeWidth="1.2" />
            <line x1="48" y1="22" x2="52.5" y2="38" stroke="#E2E8F0" strokeWidth="1.2" />
            <path d="M9.5 38 Q16 47 22.5 38 Z" fill={`url(#${goldId})`} stroke="#FEF3C7" strokeWidth="1" />
            <path d="M41.5 38 Q48 47 54.5 38 Z" fill={`url(#${gemId})`} stroke="#FEF3C7" strokeWidth="1" />
            <rect x="23" y="48" width="18" height="4" rx="2" fill={`url(#${goldId})`} />
          </>
        );
      case 'relic-astrolabe':
        return (
          <>
            <circle cx="32" cy="34" r="19.5" fill="#0B2433" stroke={`url(#${goldId})`} strokeWidth="3" />
            <circle cx="32" cy="10.5" r="4.2" fill="none" stroke={`url(#${goldId})`} strokeWidth="2.4" />
            <circle cx="32" cy="34" r="12.5" fill="none" stroke="#72B5E8" strokeWidth="1.6" strokeDasharray="3 2.5" />
            <polygon points="32,19 35.5,34 32,49 28.5,34" fill={`url(#${gemId})`} stroke="#FEF3C7" strokeWidth="0.9" strokeLinejoin="round" />
            <circle cx="32" cy="34" r="2.6" fill={`url(#${goldId})`} />
          </>
        );
      case 'relic-qanat':
        return (
          <>
            <path d="M32 9.5 C43.5 24.5 48.5 34 48.5 41 C48.5 50 41 55.5 32 55.5 C23 55.5 15.5 50 15.5 41 C15.5 34 20.5 24.5 32 9.5 Z" fill="#059669" stroke="#FEF3C7" strokeWidth="1.9" />
            <path d="M23 41 Q28.5 33.5 32 41 T41 41" fill="none" stroke="#A7F3D0" strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="32" cy="28" r="2.5" fill={`url(#${goldId})`} />
          </>
        );
      case 'relic-scroll':
        return (
          <>
            <rect x="14.5" y="16" width="35" height="34" rx="3" fill="#FDE68A" stroke="#92400E" strokeWidth="1.8" />
            <rect x="11.5" y="12.5" width="41" height="6" rx="3" fill={`url(#${goldId})`} stroke="#78350F" strokeWidth="1" />
            <rect x="11.5" y="47.5" width="41" height="6" rx="3" fill={`url(#${goldId})`} stroke="#78350F" strokeWidth="1" />
            <line x1="21.5" y1="27" x2="42.5" y2="27" stroke="#78350F" strokeWidth="2" strokeLinecap="round" />
            <line x1="21.5" y1="34.5" x2="39" y2="34.5" stroke="#78350F" strokeWidth="2" strokeLinecap="round" />
            <circle cx="40" cy="41.5" r="3" fill="#BE123C" stroke="#FEF3C7" strokeWidth="0.8" />
          </>
        );
      default:
        return (
          <>
            <polygon points="32,8.5 53.5,24 45.5,51.5 18.5,51.5 10.5,24" fill="#0369A1" stroke="#67E8F9" strokeWidth="2" strokeLinejoin="round" />
            <polygon points="32,16.5 44.5,27 39.5,43.5 24.5,43.5 19.5,27" fill={`url(#${gemId})`} stroke="#FEF3C7" strokeWidth="1" strokeLinejoin="round" />
            <circle cx="32" cy="31" r="4.2" fill={`url(#${goldId})`} />
          </>
        );
    }
  };

  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" className={`mx-auto ${cls}`}>
      <defs>
        <linearGradient id={goldId} gradientUnits="userSpaceOnUse" x1="10" y1="10" x2="54" y2="54">
          <stop offset="0%" stopColor="#FEF3C7" />
          <stop offset="48%" stopColor="#E9B949" />
          <stop offset="100%" stopColor="#A66D14" />
        </linearGradient>
        <linearGradient id={gemId} gradientUnits="userSpaceOnUse" x1="14" y1="12" x2="50" y2="52">
          <stop offset="0%" stopColor="#72EFE2" />
          <stop offset="55%" stopColor="#2EC4B6" />
          <stop offset="100%" stopColor="#0D6E6E" />
        </linearGradient>
      </defs>
      {shape()}
    </svg>
  );
};

/** Miniature Illustrated Icons for Hamadan Apothecary Remedies */
export const RemedyIconSvg: React.FC<{ id: string }> = ({ id }) => {
  const uid = useId();
  const bgId = `rem-bg-${uid}`;
  const isRisk =
    id === 'energy-drink' ||
    id === 'late-gaming' ||
    id === 'skip-lunch' ||
    id === 'isolate-room' ||
    id === 'ignore-pain' ||
    id === 'fast-food';

  const ringColor = isRisk ? '#D97706' : '#E9B949';

  const inner = () => {
    switch (id) {
      case 'saffron-tea':
        return (
          <>
            <path d="M10.5 21 H26.5 C26.5 29.5 10.5 29.5 10.5 21 Z" fill="#F59E0B" stroke="#FEF3C7" strokeWidth="1.4" strokeLinejoin="round" />
            <ellipse cx="18.5" cy="21" rx="8" ry="2" fill="#B45309" stroke="#FEF3C7" strokeWidth="0.9" />
            <path d="M26.5 22.5 C31 22.5 31 26.8 26.2 26.8" fill="none" stroke="#FEF3C7" strokeWidth="1.5" />
            <path d="M15.5 15 Q17.5 12 15.5 9.5 M21.5 15 Q23.5 12 21.5 9.5" stroke="#FDE68A" strokeWidth="1.4" fill="none" strokeLinecap="round" />
            <line x1="16" y1="21" x2="18.5" y2="19.5" stroke="#E11D48" strokeWidth="1.1" strokeLinecap="round" />
          </>
        );
      case 'digital-sunset':
        return (
          <>
            <path d="M22.5 10.5 A9.5 9.5 0 1 0 30.5 25 A7.5 7.5 0 1 1 22.5 10.5 Z" fill="#FEF08A" stroke="#E9B949" strokeWidth="0.8" />
            <circle cx="13.5" cy="14" r="1.4" fill="#8CE9DF" />
            <circle cx="27" cy="12" r="1" fill="#FEF3C7" />
          </>
        );
      case 'balanced-breakfast':
        return (
          <>
            <ellipse cx="20" cy="26" rx="11.5" ry="5" fill="#FAF3E0" stroke="#D4A64A" strokeWidth="1" />
            <circle cx="15.5" cy="22.5" r="3.2" fill="#78350F" />
            <circle cx="22.8" cy="21.5" r="3.6" fill="#B45309" />
            <circle cx="19" cy="19.5" r="2.2" fill="#D97706" />
          </>
        );
      case 'family-story':
        return (
          <>
            <path d="M9.5 15 Q19.5 11.5 20 26.5 Q14.5 24 9.5 26.5 Z" fill="#FEF3C7" stroke="#C8922E" strokeWidth="0.9" strokeLinejoin="round" />
            <path d="M30.5 15 Q20.5 11.5 20 26.5 Q25.5 24 30.5 26.5 Z" fill="#FDE68A" stroke="#C8922E" strokeWidth="0.9" strokeLinejoin="round" />
            <line x1="20" y1="15.5" x2="20" y2="27.5" stroke="#0D5C63" strokeWidth="1.4" />
          </>
        );
      case 'garden-walk':
        return (
          <>
            <path d="M9 30 Q20 26 31 30" fill="none" stroke="#D4A64A" strokeWidth="1.4" />
            <rect x="18.4" y="22.5" width="3.2" height="7" fill="#92400E" />
            <circle cx="20" cy="17" r="7" fill="#22C55E" stroke="#BBF7D0" strokeWidth="1" />
            <circle cx="17" cy="15" r="2.4" fill="#4ADE80" />
          </>
        );
      case 'herbal-compress':
        return (
          <>
            <path d="M12.5 28 Q20 10.5 28.5 23.5 Q20 31.5 12.5 28 Z" fill="#34D399" stroke="#ECFDF5" strokeWidth="1" />
            <line x1="15" y1="26" x2="23.5" y2="19.5" stroke="#065F46" strokeWidth="1.1" strokeLinecap="round" />
            <circle cx="24.5" cy="14.5" r="3.2" fill="#FEF08A" stroke="#F59E0B" strokeWidth="0.8" />
          </>
        );
      case 'energy-drink':
        return (
          <>
            <rect x="14" y="10.5" width="12" height="19" rx="3" fill="#EA580C" stroke="#FEF3C7" strokeWidth="1.2" />
            <polygon points="21,13.5 17,20.5 20,20.5 19,26.5 23.5,19 20.5,19" fill="#FEF08A" />
          </>
        );
      case 'late-gaming':
        return (
          <>
            <rect x="9.5" y="12.5" width="21" height="14" rx="2.5" fill="#1E3A8A" stroke="#7DD3FC" strokeWidth="1.3" />
            <rect x="12" y="15" width="16" height="9" rx="1" fill="#38BDF8" fillOpacity="0.28" />
            <line x1="16" y1="29.5" x2="24" y2="29.5" stroke="#7DD3FC" strokeWidth="2" strokeLinecap="round" />
          </>
        );
      case 'skip-lunch':
        return (
          <>
            <circle cx="20" cy="20" r="9.2" fill="none" stroke="#FAF3E0" strokeWidth="1.6" />
            <line x1="20" y1="20" x2="20" y2="14" stroke="#FBE294" strokeWidth="1.8" strokeLinecap="round" />
            <line x1="20" y1="20" x2="25.2" y2="20" stroke="#FBE294" strokeWidth="1.8" strokeLinecap="round" />
            <circle cx="20" cy="20" r="1.3" fill="#E9B949" />
          </>
        );
      case 'isolate-room':
        return (
          <>
            <rect x="13" y="11" width="14" height="18.5" rx="2" fill="#334155" stroke="#CBD5E1" strokeWidth="1.3" />
            <path d="M13 15 Q20 10.5 27 15" fill="none" stroke="#94A3B8" strokeWidth="1" />
            <circle cx="23" cy="20.5" r="1.5" fill="#FBE294" />
          </>
        );
      case 'ignore-pain':
        return (
          <>
            <rect x="11.5" y="14" width="17" height="13.5" rx="2" fill="#92400E" stroke="#FDE68A" strokeWidth="1.2" />
            <line x1="11.5" y1="20.5" x2="28.5" y2="20.5" stroke="#FDE68A" strokeWidth="1.2" />
            <line x1="20" y1="14" x2="20" y2="27.5" stroke="#FDE68A" strokeWidth="1" strokeOpacity="0.65" />
          </>
        );
      case 'fast-food':
      default:
        return (
          <>
            <path d="M13 14.5 H27 L25 28.5 H15 Z" fill="#EA580C" stroke="#FEF3C7" strokeWidth="1.2" strokeLinejoin="round" />
            <circle cx="20" cy="21" r="3" fill="#FDE68A" />
          </>
        );
    }
  };

  return (
    <svg viewBox="0 0 40 40" aria-hidden="true" className="w-9 h-9 shrink-0 drop-shadow-[0_2px_4px_rgba(0,0,0,0.28)]">
      <defs>
        <radialGradient id={bgId} gradientUnits="userSpaceOnUse" cx="14" cy="12" r="26">
          <stop offset="0%" stopColor={isRisk ? '#1E3A52' : '#184958'} />
          <stop offset="100%" stopColor="#091D26" />
        </radialGradient>
      </defs>
      <circle cx="20" cy="20" r="18" fill={`url(#${bgId})`} stroke={ringColor} strokeWidth="1.6" />
      <circle cx="20" cy="20" r="15.2" fill="none" stroke={ringColor} strokeOpacity="0.28" strokeWidth="0.8" strokeDasharray="2 2" />
      {inner()}
    </svg>
  );
};

/** Character Portraits for NPCs (Master Bahram & Elena Vance) */
export const NpcPortraitSvg: React.FC<{ who: 'bahram' | 'elena' }> = ({ who }) => {
  const uid = useId();
  const bgId = `npc-bg-${uid}`;
  const skinId = `npc-skin-${uid}`;

  if (who === 'bahram') {
    return (
      <svg
        viewBox="0 0 64 64"
        aria-hidden="true"
        className="w-14 h-14 rounded-full border-2 border-[#E9B949] bg-[#0B2530] shrink-0 shadow-[0_6px_16px_rgba(0,0,0,0.4)] ring-2 ring-[#fef3c7]/30"
      >
        <defs>
          <radialGradient id={bgId} gradientUnits="userSpaceOnUse" cx="24" cy="20" r="46">
            <stop offset="0%" stopColor="#164E63" />
            <stop offset="100%" stopColor="#071B24" />
          </radialGradient>
          <radialGradient id={skinId} gradientUnits="userSpaceOnUse" cx="28" cy="26" r="18">
            <stop offset="0%" stopColor="#F2CBA7" />
            <stop offset="100%" stopColor="#D69E72" />
          </radialGradient>
        </defs>
        <rect width="64" height="64" fill={`url(#${bgId})`} />
        <circle cx="32" cy="32" r="28" fill="none" stroke="#E9B949" strokeOpacity="0.28" strokeWidth="1" strokeDasharray="2 3" />
        <path d="M12 62 Q32 43 52 62 Z" fill="#1E3A5F" stroke="#E9B949" strokeWidth="1.2" />
        <path d="M26 48 L32 56 L38 48" fill="none" stroke="#2EC4B6" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="32" cy="30" r="13" fill={`url(#${skinId})`} />
        {/* Layered white beard & embroidered workshop cap */}
        <path d="M19.5 34 Q32 54 44.5 34 L41.5 45 Q32 55 22.5 45 Z" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="0.7" />
        <path d="M18.5 23.5 Q32 9 45.5 23.5 Z" fill="#0D5C63" stroke="#E9B949" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M21 22.5 Q32 19.5 43 22.5" fill="none" stroke="#FBE294" strokeWidth="1.2" />
        <path d="M24 25.5 Q27 24 29.5 25.5" fill="none" stroke="#64748B" strokeWidth="1.2" strokeLinecap="round" />
        <path d="M34.5 25.5 Q37 24 40 25.5" fill="none" stroke="#64748B" strokeWidth="1.2" strokeLinecap="round" />
        <circle cx="27" cy="28.5" r="1.8" fill="#1E293B" />
        <circle cx="37" cy="28.5" r="1.8" fill="#1E293B" />
        <circle cx="26.4" cy="27.9" r="0.6" fill="#FFFFFF" />
        <circle cx="36.4" cy="27.9" r="0.6" fill="#FFFFFF" />
        <path d="M28 36.2 Q32 39.2 36 36.2" fill="none" stroke="#9A3412" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg
      viewBox="0 0 64 64"
      aria-hidden="true"
      className="w-14 h-14 rounded-full border-2 border-[#E9B949] bg-[#162736] shrink-0 shadow-[0_6px_16px_rgba(0,0,0,0.4)] ring-2 ring-[#f4a261]/35"
    >
      <defs>
        <radialGradient id={bgId} gradientUnits="userSpaceOnUse" cx="24" cy="18" r="46">
          <stop offset="0%" stopColor="#3B2340" />
          <stop offset="100%" stopColor="#141C2B" />
        </radialGradient>
        <radialGradient id={skinId} gradientUnits="userSpaceOnUse" cx="29" cy="26" r="17">
          <stop offset="0%" stopColor="#FBE0C8" />
          <stop offset="100%" stopColor="#E6B28E" />
        </radialGradient>
      </defs>
      <rect width="64" height="64" fill={`url(#${bgId})`} />
      <circle cx="32" cy="32" r="28" fill="none" stroke="#F4A261" strokeOpacity="0.28" strokeWidth="1" strokeDasharray="2 3" />
      <path d="M16.5 30 Q16.5 11 32 11 Q47.5 11 47.5 30 Q47.5 44 43 47 L21 47 Q16.5 44 16.5 30 Z" fill="#6D2F0E" />
      <path d="M12 62 Q32 43 52 62 Z" fill="#B45309" stroke="#FDE68A" strokeWidth="1" />
      <path d="M25.5 47 Q32 54 38.5 47" fill="none" stroke="#2EC4B6" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="32" cy="30" r="12" fill={`url(#${skinId})`} />
      <path d="M20.5 25 Q27 16.5 36.5 18 Q42.5 19 44 25.5" fill="#6D2F0E" />
      <circle cx="27.4" cy="29.2" r="1.8" fill="#1E293B" />
      <circle cx="36.6" cy="29.2" r="1.8" fill="#1E293B" />
      <circle cx="26.8" cy="28.6" r="0.6" fill="#FFFFFF" />
      <circle cx="36" cy="28.6" r="0.6" fill="#FFFFFF" />
      <path d="M28 35.4 Q32 38.6 36 35.4" fill="none" stroke="#9A3412" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
};
