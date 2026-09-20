import React from 'react';

export const EthereumLogo: React.FC<{ className?: string }> = ({ className = "h-6 w-auto" }) => (
  <svg viewBox="0 0 256 417" className={className} fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M127.961 0l-2.795 9.5v275.668l2.795 2.79 127.962-75.638z" fillOpacity="0.75" />
    <path d="M127.962 0L0 212.32l127.962 75.639V154.158z" fillOpacity="0.9" />
    <path d="M127.961 312.187l-1.575 1.92v98.199l1.575 4.601 128.038-180.32z" fillOpacity="0.75" />
    <path d="M127.962 416.907v-104.72L0 236.585z" fillOpacity="0.9" />
    <path d="M127.961 287.958l127.96-75.637-127.96-58.162z" fillOpacity="0.5" />
    <path d="M0 212.32l127.96 75.638v-133.8z" fillOpacity="0.65" />
  </svg>
);

export const SolanaLogo: React.FC<{ className?: string }> = ({ className = "h-5 w-auto" }) => (
  <svg viewBox="0 0 398 312" className={className} fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M64.6 237.9c2.4-2.4 5.7-3.8 9.2-3.8h313.7c5.8 0 8.7 7 4.6 11.1l-62.7 62.7c-2.4 2.4-5.7 3.8-9.2 3.8H6.5c-5.8 0-8.7-7-4.6-11.1l62.7-62.7zM64.6 3.8C67 1.4 70.3 0 73.8 0h313.7c5.8 0 8.7 7 4.6 11.1L329.4 73.8c-2.4 2.4-5.7 3.8-9.2 3.8H6.5c-5.8 0-8.7-7-4.6-11.1L64.6 3.8zm264.4 115.1c-2.4-2.4-5.7-3.8-9.2-3.8H6.1c-5.8 0-8.7 7-4.6 11.1l62.7 62.7c2.4 2.4 5.7 3.8 9.2 3.8h313.7c5.8 0 8.7-7 4.6-11.1l-62.7-62.7z" />
  </svg>
);

export const BnbLogo: React.FC<{ className?: string }> = ({ className = "h-6 w-auto" }) => (
  <svg viewBox="0 0 124 124" className={className} fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M62 0L37.1 24.9l12.4 12.4L62 24.8l12.5 12.5 12.4-12.4L62 0zm-24.9 37.3L12.2 62.2l12.4 12.4 12.5-12.5V37.3zm49.8 0v24.8l12.5 12.5 12.4-12.4-24.9-24.9zm-24.9 12.4L49.6 62.1 62 74.5l12.4-12.4L62 49.7zM12.2 74.6L37.1 99.5 49.5 87.1 37.1 74.6H12.2zm74.7 0L74.5 87.1l12.4 12.4 24.9-24.9H86.9zm-24.9 24.9L49.6 87.1 37.1 99.5 62 124.4l24.9-24.9-12.5-12.4L62 99.5z" />
  </svg>
);

export const AwsLogo: React.FC<{ className?: string }> = ({ className = "h-5 w-auto" }) => (
  <svg viewBox="0 0 100 60" className={className} fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <text x="0" y="32" fontSize="32" fontWeight="800" letterSpacing="-1" fontFamily="sans-serif">aws</text>
    <path d="M 4 44 Q 50 60 96 38" stroke="currentColor" strokeWidth="4" strokeLinecap="round" fill="none" />
    <path d="M 96 38 L 86 36 L 91 46 Z" fill="currentColor" />
  </svg>
);

export const NextLogo: React.FC<{ className?: string }> = ({ className = "h-6 w-auto" }) => (
  <svg viewBox="0 0 180 180" className={className} fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <mask height="180" id="mask0" maskUnits="userSpaceOnUse" width="180" x="0" y="0" style={{ maskType: 'alpha' }}>
      <circle cx="90" cy="90" fill="black" r="90" />
    </mask>
    <g mask="url(#mask0)">
      <circle cx="90" cy="90" fill="currentColor" r="90" />
      <path d="M149.508 157.438L69.1554 54H54V125.967H66.1953V69.4442L139.996 164.872C143.342 162.614 146.524 160.125 149.508 157.438Z" fill="#FBFBFB" />
      <rect fill="#FBFBFB" height="72" width="12" x="115" y="54" />
    </g>
  </svg>
);

export const ReactLogo: React.FC<{ className?: string }> = ({ className = "h-6 w-auto" }) => (
  <svg viewBox="-11.5 -10.23174 23 20.46348" className={className} fill="none" stroke="currentColor" strokeWidth="1" xmlns="http://www.w3.org/2000/svg">
    <circle cx="0" cy="0" r="2.05" fill="currentColor" stroke="none" />
    <g stroke="currentColor">
      <ellipse rx="11" ry="4.2" />
      <ellipse rx="11" ry="4.2" transform="rotate(60)" />
      <ellipse rx="11" ry="4.2" transform="rotate(120)" />
    </g>
  </svg>
);

export const MongoLogo: React.FC<{ className?: string }> = ({ className = "h-6 w-auto" }) => (
  <svg viewBox="0 0 100 200" className={className} fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M50 0C48.2 1.4 34.5 12.3 26 27.6 13.9 49.3 9.4 71.9 12.3 94.7c4 31.4 20.6 57.6 35.3 75.3 1.7 2 2.4 3.7 2.4 5.3v24.7s2.5-1.4 3.7-3.1c7.2-10.7 27.8-43.2 33.7-72.3 6.6-32.5-.2-64.8-14.7-88.3C65.5 24 53 3.9 50 0z" />
  </svg>
);
