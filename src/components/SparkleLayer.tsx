import React from 'react';

interface SparkleLayerProps {
  showPetals?: boolean;
  density?: 'subtle' | 'festive';
}

const STARS = [
  { top: '12%', left: '8%', size: 14, delay: '0s' },
  { top: '20%', left: '86%', size: 18, delay: '0.7s' },
  { top: '34%', left: '18%', size: 12, delay: '1.2s' },
  { top: '16%', left: '54%', size: 15, delay: '1.9s' },
  { top: '58%', left: '9%', size: 16, delay: '0.4s' },
  { top: '65%', left: '88%', size: 13, delay: '1.5s' },
  { top: '78%', left: '24%', size: 15, delay: '2.1s' },
  { top: '42%', left: '92%', size: 12, delay: '0.9s' },
];

const PETALS = [
  { left: '12%', delay: '0s', duration: '11s' },
  { left: '28%', delay: '2.4s', duration: '13s' },
  { left: '47%', delay: '1.1s', duration: '10.5s' },
  { left: '68%', delay: '3.6s', duration: '12.5s' },
  { left: '84%', delay: '0.8s', duration: '11.5s' },
];

export const SparkleLayer: React.FC<SparkleLayerProps> = ({
  showPetals = false,
  density = 'subtle',
}) => {
  const starList = density === 'festive' ? STARS : STARS.slice(0, 5);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {starList.map((s, idx) => (
        <svg
          key={idx}
          viewBox="0 0 24 24"
          width={s.size}
          height={s.size}
          style={{ top: s.top, left: s.left, animationDelay: s.delay }}
          className="animate-twinkle absolute text-amber-100 drop-shadow-[0_0_6px_rgba(255,243,196,0.9)]"
        >
          <path
            fill="currentColor"
            d="M12 2L14.2 9.8L22 12L14.2 14.2L12 22L9.8 14.2L2 12L9.8 9.8L12 2Z"
          />
        </svg>
      ))}

      {showPetals &&
        PETALS.map((p, idx) => (
          <div
            key={idx}
            style={{
              left: p.left,
              animationDelay: p.delay,
              animationDuration: p.duration,
            }}
            className="animate-petal absolute -top-6 h-3.5 w-2.5 rounded-full bg-gradient-to-br from-pink-200 to-rose-300 opacity-80 shadow-sm"
          />
        ))}
    </div>
  );
};
