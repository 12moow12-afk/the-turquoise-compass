import React, { useId } from 'react';

interface CompassEmblemProps {
  size?: number;
  sealsCount?: number;
  animate?: boolean;
}

export const CompassEmblem: React.FC<CompassEmblemProps> = ({
  size = 96,
  sealsCount = 6,
  animate = true,
}) => {
  const uid = useId().replace(/:/g, '');
  const goldGradId = `goldGrad-${uid}`;
  const goldDeepId = `goldDeep-${uid}`;
  const turqGemId = `turqGem-${uid}`;
  const dialWellId = `dialWell-${uid}`;

  return (
    <div
      className="relative inline-flex items-center justify-center select-none"
      style={{ width: size, height: size }}
    >
      {/* Subtle warm turquoise-gold gallery halo (pure radial gradient, no blur filter) */}
      <div className="absolute -inset-2 rounded-full pointer-events-none bg-[radial-gradient(circle,rgba(46,196,182,0.22)_0%,rgba(233,185,73,0.12)_48%,transparent_72%)]" />

      <svg
        viewBox="0 0 128 128"
        className="w-full h-full relative"
      >
        <defs>
          <linearGradient id={goldGradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFF4CC" />
            <stop offset="48%" stopColor="#E9B949" />
            <stop offset="100%" stopColor="#9A6814" />
          </linearGradient>
          <linearGradient id={goldDeepId} x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#C8922E" />
            <stop offset="100%" stopColor="#5D3B08" />
          </linearGradient>
          <radialGradient id={dialWellId} cx="42%" cy="32%" r="72%">
            <stop offset="0%" stopColor="#123A4B" />
            <stop offset="72%" stopColor="#071A24" />
            <stop offset="100%" stopColor="#030D12" />
          </radialGradient>
          <radialGradient id={turqGemId} cx="36%" cy="30%" r="68%">
            <stop offset="0%" stopColor="#C4FFF8" />
            <stop offset="42%" stopColor="#27CFC0" />
            <stop offset="82%" stopColor="#0B6D6A" />
            <stop offset="100%" stopColor="#063F3E" />
          </radialGradient>
        </defs>

        {/* Recessed dark-lapis backdrop disc */}
        <circle
          cx="64"
          cy="64"
          r="59"
          fill={`url(#${dialWellId})`}
          stroke={`url(#${goldDeepId})`}
          strokeWidth="2.5"
        />

        {/* Outer Engraved Brass Ring & 6 Cabochon Sockets */}
        <g className={animate ? 'animate-spin-compass' : undefined}>
          <circle
            cx="64"
            cy="64"
            r="56"
            fill="none"
            stroke={`url(#${goldGradId})`}
            strokeWidth="3.6"
          />
          <circle
            cx="64"
            cy="64"
            r="48.5"
            fill="none"
            stroke="rgba(46,196,182,0.52)"
            strokeWidth="1.2"
            strokeDasharray="3.5 3.5"
          />
          {/* 12 delicate degree ticks */}
          {Array.from({ length: 12 }).map((_, i) => {
            const deg = i * 30;
            return (
              <line
                key={deg}
                x1="64"
                y1="11.5"
                x2="64"
                y2={i % 2 === 0 ? '16' : '14.5'}
                stroke="#FBE294"
                strokeOpacity="0.72"
                strokeWidth="1.15"
                transform={`rotate(${deg} 64 64)`}
              />
            );
          })}
          {/* 6 Cabochon Seal Sockets around rim */}
          {[0, 60, 120, 180, 240, 300].map((deg, idx) => {
            const rad = (deg * Math.PI) / 180;
            const cx = 64 + 52.5 * Math.cos(rad);
            const cy = 64 + 52.5 * Math.sin(rad);
            const lit = idx < sealsCount;
            return (
              <g key={deg}>
                <circle
                  cx={cx}
                  cy={cy}
                  r="4.2"
                  fill={lit ? '#2EC4B6' : '#0D2632'}
                  stroke={`url(#${goldGradId})`}
                  strokeWidth="1.3"
                />
                {lit && (
                  <circle cx={cx - 1} cy={cy - 1} r="1.2" fill="#E6FFFC" opacity="0.9" />
                )}
              </g>
            );
          })}
        </g>

        {/* Counter-rotating 8-Point Persian Shamseh Star */}
        <g className={animate ? 'animate-spin-compass-rev' : undefined}>
          <polygon
            points="64,20 71.5,49.5 102,42 78.5,64 102,86 71.5,78.5 64,108 56.5,78.5 26,86 49.5,64 26,42 56.5,49.5"
            fill="rgba(8,26,35,0.92)"
            stroke={`url(#${goldGradId})`}
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <polygon
            points="64,31 69,55 93,64 69,73 64,97 59,73 35,64 59,55"
            fill="none"
            stroke="#2EC4B6"
            strokeOpacity="0.45"
            strokeWidth="1"
          />
        </g>

        {/* Split-Faceted 3D Compass Needles */}
        {/* North Turquoise Facet */}
        <polygon points="64,23 64,60 58,64" fill="#5CEEE0" />
        <polygon points="64,23 70,64 64,60" fill="#0F8E86" />
        {/* South Brass Facet */}
        <polygon points="64,105 64,68 58,64" fill="#FBE294" />
        <polygon points="64,105 70,64 64,68" fill="#A9741A" />
        {/* East/West subtle pointers */}
        <polygon points="27,64 60,64 64,60" fill="#E9B949" opacity="0.85" />
        <polygon points="101,64 68,64 64,68" fill="#2EC4B6" opacity="0.85" />

        {/* Central Domed Nishapur Turquoise Cabochon */}
        <circle
          cx="64"
          cy="64"
          r="13"
          fill={`url(#${turqGemId})`}
          stroke={`url(#${goldGradId})`}
          strokeWidth="2.8"
        />
        <circle
          cx="64"
          cy="64"
          r="10.2"
          fill="none"
          stroke="rgba(255,255,255,0.28)"
          strokeWidth="0.9"
        />
        {/* Specular cabochon crescent */}
        <ellipse
          cx="59.8"
          cy="59.2"
          rx="4.2"
          ry="2.2"
          transform="rotate(-32 59.8 59.2)"
          fill="rgba(255,255,255,0.72)"
        />
      </svg>
    </div>
  );
};
