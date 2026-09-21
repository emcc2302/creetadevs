import React, { useId } from 'react';

interface PearlProps {
  className?: string;
  size?: number; // Size in pixels
  blur?: boolean;
  blurAmount?: number; // Blur radius in pixels for depth-of-field variations
  opacity?: number;
  floatDelay?: number; // In seconds
  floatDuration?: number; // In seconds
  floatDistance?: number; // In pixels
  parallaxOffset?: { x: number; y: number };
  style?: React.CSSProperties;
}

export const Pearl: React.FC<PearlProps> = ({
  className = '',
  size = 50,
  blur = false,
  blurAmount,
  opacity = 0.95,
  floatDelay = 0,
  floatDuration = 4,
  floatDistance = 10,
  parallaxOffset,
  style = {},
}) => {
  const uniqueId = useId().replace(/:/g, '-');

  const transform = parallaxOffset
    ? `translate3d(${parallaxOffset.x}px, ${parallaxOffset.y}px, 0)`
    : undefined;

  const filterStyle = blurAmount
    ? `blur(${blurAmount}px)`
    : blur
    ? 'blur(3px)'
    : undefined;

  const gradId = `pearlGrad-${uniqueId}`;
  const glintId = `pearlGlint-${uniqueId}`;
  const rimId = `pearlRim-${uniqueId}`;

  return (
    <div
      aria-hidden="true"
      style={{
        width: size,
        height: size,
        opacity,
        filter: filterStyle,
        transform,
        transition: 'transform 0.4s cubic-bezier(0.2, 0.8, 0.2, 1)',
        ...style,
      }}
      className={`pointer-events-none select-none shrink-0 ${className}`}
    >
      <div
        style={{
          animation: floatDuration > 0 ? `pearlFloat ${floatDuration}s ease-in-out ${floatDelay}s infinite alternate` : undefined,
          '--float-dist': `-${floatDistance}px`,
        } as React.CSSProperties}
        className="w-full h-full relative"
      >
        {/* Soft Ambient Ground / Depth Shadow with subtle blush-crimson tint */}
        <div
          className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 w-[85%] h-[26%] rounded-full bg-[#8C2B32]/16 blur-md pointer-events-none"
        />

        {/* 3D Glossy Pearl Orb rendered via SVG with light, soft luminous pearlescent gradients */}
        <svg
          viewBox="0 0 100 100"
          className="w-full h-full relative z-[1] filter drop-shadow-[0_8px_20px_rgba(232,170,181,0.32)]"
        >
          <defs>
            {/* Main Pearl Spherical Body Gradient: Luminous ivory/cream with subtle rose/blush midtones */}
            <radialGradient id={gradId} cx="36%" cy="32%" r="68%" fx="30%" fy="26%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
              <stop offset="20%" stopColor="#FFF7F8" />
              <stop offset="45%" stopColor="#FCE7EC" />
              <stop offset="70%" stopColor="#F5CCD5" />
              <stop offset="86%" stopColor="#E5A6B4" />
              <stop offset="100%" stopColor="#CF8796" />
            </radialGradient>

            {/* Specular Glint Highlight */}
            <radialGradient id={glintId} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
              <stop offset="45%" stopColor="#FFFFFF" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
            </radialGradient>

            {/* Ambient Rim Bounce Light */}
            <radialGradient id={rimId} cx="60%" cy="82%" r="45%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.8" />
              <stop offset="65%" stopColor="#FCE4EA" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#FCE4EA" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Sphere Body */}
          <circle cx="50" cy="50" r="48" fill={`url(#${gradId})`} />

          {/* Subtle Ambient Rim Glow at bottom */}
          <ellipse cx="54" cy="74" rx="28" ry="14" fill={`url(#${rimId})`} />

          {/* Primary Crisp Gloss Glint */}
          <ellipse
            cx="33"
            cy="28"
            rx="14"
            ry="9"
            transform="rotate(-25 33 28)"
            fill={`url(#${glintId})`}
          />

          {/* Pinpoint Specular Hotspot */}
          <circle cx="29" cy="24" r="3.5" fill="#FFFFFF" opacity="0.9" />
        </svg>
      </div>
    </div>
  );
};
