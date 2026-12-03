import React, { useEffect, useState } from 'react';

/**
 * Animated SVG matching frontend/public/favicon.svg verbatim, supporting
 * progressive stroke-draw choreography and Dark/Light theme surface inversion.
 */
export function BrandFaviconLogo({ size = 72, draw = false, className = '' }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      fill="none"
      width={size}
      height={size}
      className={className}
      aria-label="StudyMind AI logo"
    >
      <rect
        x="2"
        y="2"
        width="60"
        height="60"
        rx="15"
        fill="#FFFFFF"
        className="favicon-tile-surface"
      />
      <g
        transform="translate(12, 12) scale(1.6667)"
        stroke="#0D0D0D"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
        className="favicon-cap-stroke"
      >
        <path
          d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"
          className={draw ? 'animate-intro-cap-1' : undefined}
        />
        <path
          d="M22 10v6"
          className={draw ? 'animate-intro-cap-2' : undefined}
        />
        <path
          d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"
          className={draw ? 'animate-intro-cap-3' : undefined}
        />
      </g>
    </svg>
  );
}

/**
 * Full-screen splash intro curtain driven by the StudyMind favicon emblem.
 * Auto-dismisses smoothly after ~1.65s or immediately on click / Escape.
 */
export default function LandingSplash({ isOpen, onComplete }) {
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    setExiting(false);

    const exitTimer = setTimeout(() => setExiting(true), 1350);
    const doneTimer = setTimeout(() => {
      onComplete?.();
    }, 1820);

    const onKeyDown = (e) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        setExiting(true);
        setTimeout(() => onComplete?.(), 260);
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      clearTimeout(exitTimer);
      clearTimeout(doneTimer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onComplete]);

  if (!isOpen) return null;

  const handleSkip = () => {
    if (exiting) return;
    setExiting(true);
    setTimeout(() => onComplete?.(), 240);
  };

  return (
    <div
      onClick={handleSkip}
      role="dialog"
      aria-label="StudyMind AI loading animation"
      className={`landing-splash-backdrop fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0D0D0D] text-white cursor-pointer select-none transition-all duration-500 ease-out ${
        exiting ? 'opacity-0 scale-[1.03] pointer-events-none' : 'opacity-100 scale-100'
      }`}
    >
      {/* Subtle Radial Backdrop Glow */}
      <div
        className="pointer-events-none absolute w-72 h-72 rounded-full bg-white/[0.05] blur-3xl animate-hero-halo"
        aria-hidden="true"
      />

      {/* Animated Favicon Mark + Orbital Ring */}
      <div className="relative flex items-center justify-center">
        <div
          className="landing-orbital-ring pointer-events-none absolute -inset-4 rounded-[26px] border border-dashed border-white/25 animate-intro-orbital"
          aria-hidden="true"
        />
        <div className="animate-intro-tile drop-shadow-[0_14px_38px_rgba(255,255,255,0.12)]">
          <BrandFaviconLogo size={84} draw />
        </div>
      </div>

      {/* Brand Wordmark & Progress Sweep */}
      <div className="mt-6 flex flex-col items-center gap-2 animate-intro-word">
        <div className="flex items-center gap-2">
          <span className="text-xl sm:text-2xl font-bold tracking-tight text-white">
            StudyMind
          </span>
          <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-white text-black shadow-sm">
            AI
          </span>
        </div>
        <span className="text-[10px] font-mono uppercase tracking-[0.28em] text-[#9A9A9A]">
          Personal Learning Space
        </span>
        <div className="mt-2 h-[2px] w-32 rounded-full bg-[#262626] overflow-hidden">
          <div className="h-full w-full bg-white transition-all animate-intro-bar" />
        </div>
      </div>

      <span className="mt-8 text-[10px] font-mono text-[#666666] tracking-wider">
        Click anywhere to continue
      </span>
    </div>
  );
}
