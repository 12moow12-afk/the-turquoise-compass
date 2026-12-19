import React from 'react';

interface PersianFrameProps {
  color?: string;
  accent?: string;
  size?: number;
}

/** Intricate Safavid Tazhib double-stroke filigree lotus/diamond corner brackets */
export const PersianCorners: React.FC<PersianFrameProps> = ({
  color = '#C8922E',
  accent = '#17B6A7',
  size = 28,
}) => {
  const cornerSvg = (
    <svg
      width={size}
      height={size}
      viewBox="0 0 44 44"
      fill="none"
      className="opacity-90 drop-shadow-[0_1px_2px_rgba(0,0,0,0.28)]"
    >
      {/* Outer brass step border */}
      <path
        d="M2 40V11C2 6.029 6.029 2 11 2H40"
        stroke={color}
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      {/* Delicate inner parallel hairline */}
      <path
        d="M6.5 34V13.5C6.5 9.634 9.634 6.5 13.5 6.5H34"
        stroke={color}
        strokeOpacity="0.65"
        strokeWidth="1"
        strokeLinecap="round"
      />
      {/* Turquoise curved arabesque sweep */}
      <path
        d="M9.5 26C9.5 16.887 16.887 9.5 26 9.5"
        stroke={accent}
        strokeWidth="1.45"
        strokeLinecap="round"
      />
      {/* Corner lotus diamond trefoil */}
      <path
        d="M10.5 15.5L15.5 10.5L20.5 15.5L15.5 20.5Z"
        fill={color}
        fillOpacity="0.88"
        stroke="#FEF3C7"
        strokeWidth="0.6"
      />
      <circle cx="15.5" cy="15.5" r="1.8" fill={accent} />
      {/* Corner terminal pearls */}
      <circle cx="5.8" cy="5.8" r="2.1" fill={accent} stroke={color} strokeWidth="0.6" />
      <circle cx="29" cy="9.5" r="1.3" fill={color} />
      <circle cx="9.5" cy="29" r="1.3" fill={color} />
    </svg>
  );

  return (
    <div aria-hidden="true">
      <span className="pointer-events-none absolute top-2 left-2 z-10">{cornerSvg}</span>
      <span className="pointer-events-none absolute top-2 right-2 rotate-90 z-10">
        {cornerSvg}
      </span>
      <span className="pointer-events-none absolute bottom-2 right-2 rotate-180 z-10">
        {cornerSvg}
      </span>
      <span className="pointer-events-none absolute bottom-2 left-2 -rotate-90 z-10">
        {cornerSvg}
      </span>
    </div>
  );
};

/** Delicate brass & turquoise Shamseh hairline divider */
export const BrassDivider: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`flex items-center justify-center gap-2.5 ${className}`} aria-hidden="true">
    <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#e9b949]/65 to-[#e9b949]" />
    <span className="w-1.5 h-1.5 rotate-45 bg-[#2ec4b6] opacity-90" />
    <span className="w-2.5 h-2.5 rotate-45 border border-[#fbe294] bg-[#e9b949]/85 shadow-[0_0_8px_rgba(233,185,73,0.45)]" />
    <span className="w-1.5 h-1.5 rotate-45 bg-[#2ec4b6] opacity-90" />
    <div className="h-px flex-1 bg-gradient-to-l from-transparent via-[#e9b949]/65 to-[#e9b949]" />
  </div>
);
