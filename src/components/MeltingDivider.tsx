import React from 'react';

interface MeltingDividerProps {
  fillColor?: string;
  flip?: boolean;
  className?: string;
}

export const MeltingDivider: React.FC<MeltingDividerProps> = ({
  fillColor = '#FFF8EE',
  flip = false,
  className = '',
}) => {
  return (
    <div className={`w-full overflow-hidden leading-none z-10 relative ${flip ? 'rotate-180' : ''} ${className}`}>
      <svg
        className="relative block w-full h-12 md:h-16 text-[#FFF8EE]"
        viewBox="0 0 1200 120"
        preserveAspectRatio="none"
        style={{ fill: fillColor }}
      >
        <path d="M0,0 C150,90 350,-40 500,50 C650,140 850,20 1000,70 C1100,100 1170,40 1200,30 L1200,120 L0,120 Z" />
        {/* Soft ice cream drip circles */}
        <circle cx="280" cy="55" r="14" />
        <circle cx="280" cy="75" r="9" />
        <circle cx="680" cy="70" r="16" />
        <circle cx="680" cy="94" r="10" />
        <circle cx="1020" cy="65" r="12" />
        <circle cx="1020" cy="85" r="7" />
      </svg>
    </div>
  );
};
