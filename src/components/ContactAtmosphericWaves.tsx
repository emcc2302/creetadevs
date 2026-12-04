import React from 'react';
import { Pearl } from './Pearl';

export const ContactAtmosphericWaves: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 pointer-events-none select-none z-0 overflow-hidden"
    >
      {/* Ambient Rose & Ivory Aura Pools */}
      <div className="absolute top-[5%] right-[10%] w-[580px] h-[340px] bg-[#E8AAB5]/22 rounded-full blur-3xl" />
      <div className="absolute bottom-[10%] left-[8%] w-[520px] h-[300px] bg-[#8C2B32]/8 rounded-full blur-3xl" />
      <div className="absolute top-[40%] left-[30%] w-[450px] h-[250px] bg-[#FFF2F4]/60 rounded-full blur-2xl" />

      {/* Multi-layered Organic Diagonal & Flowing Wave Curves spanning the whole Contact background */}
      <svg
        viewBox="0 0 1440 900"
        fill="none"
        preserveAspectRatio="none"
        className="w-full h-full absolute inset-0"
      >
        <defs>
          {/* Wave 1: Flowing from Process down across upper Contact */}
          <linearGradient id="contactWaveGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.85" />
            <stop offset="30%" stopColor="#FFF2F4" stopOpacity="0.75" />
            <stop offset="65%" stopColor="#FDE3E8" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#F7C8D2" stopOpacity="0.45" />
          </linearGradient>

          {/* Wave 2: Sweeping Ribbon Fold behind Left Content & Form */}
          <linearGradient id="contactWaveGrad2" x1="0%" y1="20%" x2="100%" y2="80%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
            <stop offset="35%" stopColor="#FCEDF0" stopOpacity="0.85" />
            <stop offset="70%" stopColor="#FAD8E0" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#F4BDC9" stopOpacity="0.5" />
          </linearGradient>

          {/* Wave 3: Bottom Organic Flow curving into Footer */}
          <linearGradient id="contactWaveGrad3" x1="0%" y1="50%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
            <stop offset="50%" stopColor="#FFF5F7" stopOpacity="0.88" />
            <stop offset="85%" stopColor="#FCE7EC" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#FBD2DC" stopOpacity="0.5" />
          </linearGradient>

          {/* Wave Shadow Filters for Organic Depth */}
          <filter id="contactWaveShadow1" x="-5%" y="-15%" width="110%" height="135%">
            <feDropShadow dx="0" dy="-8" stdDeviation="14" floodColor="#8C2B32" floodOpacity="0.07" />
          </filter>
          <filter id="contactWaveShadow2" x="-5%" y="-15%" width="110%" height="135%">
            <feDropShadow dx="0" dy="-6" stdDeviation="10" floodColor="#E8AAB5" floodOpacity="0.18" />
          </filter>
        </defs>

        {/* Wave 1: Diagonal sweeping crest coming from Process section */}
        <path
          d="M0,0 C380,80 720,-20 1080,120 C1260,180 1380,140 1440,110 L1440,540 C1180,480 840,560 520,490 C260,430 80,490 0,510 Z"
          fill="url(#contactWaveGrad1)"
          filter="url(#contactWaveShadow1)"
        />

        {/* Wave 2: Middle Ribbon Fold undulating behind the Contact form & cards */}
        <path
          d="M0,280 C320,380 680,240 1040,360 C1240,420 1380,380 1440,340 L1440,780 C1160,720 860,820 480,740 C220,680 70,730 0,760 Z"
          fill="url(#contactWaveGrad2)"
          filter="url(#contactWaveShadow2)"
        />
        {/* Wave 2 Highlight Ridge */}
        <path
          d="M0,280 C320,380 680,240 1040,360 C1240,420 1380,380 1440,340"
          stroke="rgba(255, 255, 255, 0.9)"
          strokeWidth="2.2"
          fill="none"
        />

        {/* Wave 3: Lower Flow Wave easing into the footer */}
        <path
          d="M0,580 C340,680 700,560 1060,670 C1260,730 1380,700 1440,660 L1440,900 L0,900 Z"
          fill="url(#contactWaveGrad3)"
        />
        {/* Wave 3 Highlight Ridge */}
        <path
          d="M0,580 C340,680 700,560 1060,670 C1260,730 1380,700 1440,660"
          stroke="rgba(255, 255, 255, 0.95)"
          strokeWidth="2.5"
          fill="none"
        />
      </svg>

      {/* Soft Bottom Transition */}
      <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-b from-transparent to-[#FAFBFD]/20 pointer-events-none" />

      {/* Floating 3D Pearl Spheres matching Reference Image 2 */}
      {/* 1. Large Blurry Ambient Pearl on Upper Right Margin */}
      <div className="absolute top-[10%] -right-7 sm:-right-10 pointer-events-none">
        <Pearl
          size={110}
          blurAmount={6.5}
          opacity={0.84}
          floatDelay={0.4}
          floatDuration={5.8}
          floatDistance={12}
        />
      </div>

      {/* 2. Crisp Glossy 3D Pearl in Open Negative Space between info cards & form */}
      <div className="absolute bottom-10 sm:bottom-16 left-[34%] sm:left-[39%] pointer-events-none hidden sm:block">
        <Pearl
          size={54}
          opacity={0.96}
          floatDelay={1.2}
          floatDuration={4.6}
          floatDistance={9}
        />
      </div>

      {/* 3. Small Soft Asymmetric Pearl on Far Left Edge in negative space */}
      <div className="absolute top-[38%] -left-5 sm:-left-7 pointer-events-none">
        <Pearl
          size={38}
          blurAmount={3}
          opacity={0.75}
          floatDelay={1.8}
          floatDuration={4.2}
          floatDistance={8}
        />
      </div>
    </div>
  );
};
