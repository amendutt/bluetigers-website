import React from 'react';

interface DoodleProps {
  className?: string;
}

export const AnimatedUnderlineDoodle: React.FC<DoodleProps> = ({ className = '' }) => (
  <svg
    viewBox="0 0 260 22"
    fill="none"
    className={`pointer-events-none ${className}`}
    aria-hidden="true"
  >
    <path
      d="M4 15.5C58 6.5 142 3.5 255 11.5"
      stroke="url(#bt-underline-grad)"
      strokeWidth="4.5"
      strokeLinecap="round"
      className="gsap-draw-path"
    />
    <path
      d="M28 19.5C95 13 175 11.5 236 16.5"
      stroke="#f59e0b"
      strokeOpacity="0.45"
      strokeWidth="2"
      strokeLinecap="round"
      className="gsap-draw-path"
    />
    <defs>
      <linearGradient id="bt-underline-grad" x1="4" y1="15" x2="255" y2="11" gradientUnits="userSpaceOnUse">
        <stop stopColor="#f59e0b" />
        <stop offset="0.55" stopColor="#38bdf8" />
        <stop offset="1" stopColor="#f59e0b" />
      </linearGradient>
    </defs>
  </svg>
);

export const HeroSparkleDoodle: React.FC<DoodleProps> = ({ className = '' }) => (
  <svg
    viewBox="0 0 120 120"
    fill="none"
    className={`pointer-events-none ${className}`}
    aria-hidden="true"
  >
    <path
      d="M60 12C62.5 40 80 57.5 108 60C80 62.5 62.5 80 60 108C57.5 80 40 62.5 12 60C40 57.5 57.5 40 60 12Z"
      stroke="#f59e0b"
      strokeWidth="2.5"
      strokeLinejoin="round"
      fill="#f59e0b"
      fillOpacity="0.14"
    />
    <circle cx="96" cy="24" r="4" fill="#38bdf8" />
    <circle cx="24" cy="94" r="3" fill="#f59e0b" />
    <path
      d="M20 26L28 26M24 22L24 30"
      stroke="#38bdf8"
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>
);

export const TigerClawDoodle: React.FC<DoodleProps> = ({ className = '' }) => (
  <svg
    viewBox="0 0 150 130"
    fill="none"
    className={`pointer-events-none ${className}`}
    aria-hidden="true"
  >
    <path
      d="M16 105C36 66 72 34 114 14"
      stroke="#f59e0b"
      strokeWidth="4"
      strokeLinecap="round"
      className="gsap-draw-path"
    />
    <path
      d="M38 114C60 76 92 48 134 28"
      stroke="#38bdf8"
      strokeWidth="3.5"
      strokeLinecap="round"
      className="gsap-draw-path"
    />
    <path
      d="M64 118C84 88 110 64 142 50"
      stroke="#f59e0b"
      strokeOpacity="0.7"
      strokeWidth="3"
      strokeLinecap="round"
      className="gsap-draw-path"
    />
  </svg>
);

export const CurvedArrowDoodle: React.FC<DoodleProps> = ({ className = '' }) => (
  <svg
    viewBox="0 0 160 88"
    fill="none"
    className={`pointer-events-none ${className}`}
    aria-hidden="true"
  >
    <path
      d="M12 16C48 12 88 26 118 68"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeDasharray="6 6"
      strokeLinecap="round"
    />
    <path
      d="M104 64L120 71L124 53"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const FloatingDoodleCluster: React.FC<DoodleProps> = ({ className = '' }) => (
  <svg
    viewBox="0 0 180 180"
    fill="none"
    className={`pointer-events-none ${className}`}
    aria-hidden="true"
  >
    <path
      d="M20 96C34 78 52 78 66 96C80 114 98 114 112 96C126 78 144 78 158 96"
      stroke="#38bdf8"
      strokeOpacity="0.55"
      strokeWidth="2.5"
      strokeLinecap="round"
    />
    <rect
      x="32"
      y="28"
      width="22"
      height="22"
      rx="6"
      transform="rotate(14 32 28)"
      stroke="#f59e0b"
      strokeOpacity="0.7"
      strokeWidth="2.5"
    />
    <circle cx="136" cy="42" r="10" stroke="#38bdf8" strokeOpacity="0.65" strokeWidth="2.5" />
    <path
      d="M84 140L96 124L108 140L96 156Z"
      stroke="#f59e0b"
      strokeOpacity="0.65"
      strokeWidth="2"
      fill="#f59e0b"
      fillOpacity="0.1"
    />
    <circle cx="52" cy="144" r="3.5" fill="#38bdf8" fillOpacity="0.7" />
    <circle cx="146" cy="134" r="4" fill="#f59e0b" fillOpacity="0.7" />
  </svg>
);

export const SectionOrbitDoodle: React.FC<DoodleProps> = ({ className = '' }) => (
  <svg
    viewBox="0 0 220 120"
    fill="none"
    className={`pointer-events-none ${className}`}
    aria-hidden="true"
  >
    <ellipse
      cx="110"
      cy="60"
      rx="92"
      ry="32"
      transform="rotate(-10 110 60)"
      stroke="#38bdf8"
      strokeOpacity="0.28"
      strokeWidth="2"
      strokeDasharray="6 6"
    />
    <circle cx="38" cy="44" r="5" fill="#f59e0b" fillOpacity="0.75" />
    <circle cx="184" cy="72" r="4" fill="#38bdf8" fillOpacity="0.75" />
    <path
      d="M156 18L160 28L170 32L160 36L156 46L152 36L142 32L152 28Z"
      fill="#f59e0b"
      fillOpacity="0.45"
    />
  </svg>
);

export const GridPatternDoodle: React.FC<DoodleProps> = ({ className = '' }) => (
  <svg
    viewBox="0 0 120 120"
    fill="none"
    className={`pointer-events-none ${className}`}
    aria-hidden="true"
  >
    {[0, 24, 48, 72, 96].map((x) =>
      [0, 24, 48, 72, 96].map((y) => (
        <circle
          key={`${x}-${y}`}
          cx={x + 12}
          cy={y + 12}
          r="2"
          fill="currentColor"
          fillOpacity="0.28"
        />
      ))
    )}
  </svg>
);
