import React from 'react';
import { Pearl } from './Pearl';

export const HeroAtmosphericWaves: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 pointer-events-none select-none z-0 overflow-hidden"
    >
      {/* Lower Hero Waves Container: Occupies approximately the bottom 25–35% of Hero */}
      <div className="absolute bottom-0 left-0 right-0 w-full h-[36%] min-h-[260px] max-h-[460px]">
        {/* Soft Ambient Rose/Ivory Aura Glows */}
        <div className="absolute -bottom-12 left-[8%] w-[540px] h-[260px] bg-[#E8AAB5]/25 rounded-full blur-3xl" />
        <div className="absolute -bottom-8 right-[12%] w-[480px] h-[240px] bg-[#8C2B32]/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-16 left-[40%] w-[420px] h-[200px] bg-[#FFF2F4]/70 rounded-full blur-2xl" />

        {/* Multi-layered Organic Silk Wave SVGs */}
        <svg
          viewBox="0 0 1440 340"
          fill="none"
          preserveAspectRatio="none"
          className="w-full h-full absolute inset-0"
        >
          <defs>
            {/* Wave 1 Gradient: Deep Base Flow with soft blush-champagne undertones */}
            <linearGradient id="heroWaveGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.85" />
              <stop offset="28%" stopColor="#FFF1F3" stopOpacity="0.75" />
              <stop offset="65%" stopColor="#FDE1E7" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#F8C6D1" stopOpacity="0.5" />
            </linearGradient>

            {/* Wave 2 Gradient: Middle Silk Fold with luminous highlights */}
            <linearGradient id="heroWaveGrad2" x1="0%" y1="0%" x2="100%" y2="80%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
              <stop offset="35%" stopColor="#FCEDF0" stopOpacity="0.85" />
              <stop offset="70%" stopColor="#FAD8E0" stopOpacity="0.7" />
              <stop offset="100%" stopColor="#F5BFCC" stopOpacity="0.55" />
            </linearGradient>

            {/* Wave 3 Gradient: Gentle Foreground Crest */}
            <linearGradient id="heroWaveGrad3" x1="0%" y1="0%" x2="100%" y2="50%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
              <stop offset="45%" stopColor="#FFF5F7" stopOpacity="0.88" />
              <stop offset="85%" stopColor="#FCE7EC" stopOpacity="0.7" />
              <stop offset="100%" stopColor="#FAD3DC" stopOpacity="0.5" />
            </linearGradient>

            {/* Soft Fold Drop Shadow Filter */}
            <filter id="heroWaveShadow1" x="-5%" y="-15%" width="110%" height="140%">
              <feDropShadow dx="0" dy="-8" stdDeviation="12" floodColor="#8C2B32" floodOpacity="0.08" />
            </filter>
            <filter id="heroWaveShadow2" x="-5%" y="-15%" width="110%" height="140%">
              <feDropShadow dx="0" dy="-6" stdDeviation="9" floodColor="#E8AAB5" floodOpacity="0.2" />
            </filter>
          </defs>

          {/* Layer 1: Deep Base Ambient Wave */}
          <path
            d="M0,80 C320,16 620,180 960,95 C1180,40 1340,120 1440,85 L1440,340 L0,340 Z"
            fill="url(#heroWaveGrad1)"
            filter="url(#heroWaveShadow1)"
          />

          {/* Layer 2: Sweeping Organic Ribbon Fold */}
          <path
            d="M0,145 C280,85 540,225 880,140 C1120,80 1300,165 1440,130 L1440,340 L0,340 Z"
            fill="url(#heroWaveGrad2)"
            filter="url(#heroWaveShadow2)"
          />
          {/* Wave 2 Highlight Ridge */}
          <path
            d="M0,145 C280,85 540,225 880,140 C1120,80 1300,165 1440,130"
            stroke="rgba(255, 255, 255, 0.9)"
            strokeWidth="2"
            fill="none"
          />

          {/* Layer 3: Foreground Gentle Flow Wave */}
          <path
            d="M0,210 C360,150 680,260 1020,195 C1220,155 1360,215 1440,185 L1440,340 L0,340 Z"
            fill="url(#heroWaveGrad3)"
          />
          {/* Wave 3 Highlight Ridge */}
          <path
            d="M0,210 C360,150 680,260 1020,195 C1220,155 1360,215 1440,185"
            stroke="rgba(255, 255, 255, 0.95)"
            strokeWidth="2.5"
            fill="none"
          />
        </svg>

        {/* Seamless Bottom Opacity Fade into Next Section (Eliminates any visible boundary) */}
        <div className="absolute bottom-0 left-0 right-0 h-28 sm:h-36 bg-gradient-to-b from-transparent via-[#FBFBFB]/60 to-[#FBFBFB] pointer-events-none" />

        {/* Floating 3D Pearl Spheres (Positioned strategically in negative spaces matching Reference Image 1) */}
        {/* 1. Large Asymmetric Pearl on Far Left Margin */}
        <div className="absolute bottom-[36%] -left-6 sm:-left-8 pointer-events-none">
          <Pearl
            size={76}
            blurAmount={2.5}
            opacity={0.9}
            floatDelay={0.2}
            floatDuration={5.6}
            floatDistance={12}
          />
        </div>

        {/* 2. Crisp 3D Pearl in Open Space below Left Text */}
        <div className="absolute bottom-[22%] left-[12%] sm:left-[16%] pointer-events-none hidden sm:block">
          <Pearl
            size={40}
            opacity={0.96}
            floatDelay={1.1}
            floatDuration={4.4}
            floatDistance={9}
          />
        </div>

        {/* 3. Small Subtle Pearl near Center Wave Dip */}
        <div className="absolute bottom-[32%] left-[43%] sm:left-[46%] pointer-events-none">
          <Pearl
            size={26}
            opacity={0.92}
            floatDelay={2.1}
            floatDuration={3.8}
            floatDistance={7}
          />
        </div>

        {/* 4. Medium Pearl on Mid-Right Negative Space */}
        <div className="absolute bottom-[24%] right-[18%] sm:right-[22%] pointer-events-none hidden md:block">
          <Pearl
            size={34}
            opacity={0.94}
            floatDelay={1.6}
            floatDuration={4.8}
            floatDistance={8}
          />
        </div>

        {/* 5. Medium-Large Pearl on Far Right Viewport Margin */}
        <div className="absolute bottom-[44%] -right-5 sm:-right-7 pointer-events-none">
          <Pearl
            size={64}
            blurAmount={3.5}
            opacity={0.85}
            floatDelay={0.9}
            floatDuration={5.2}
            floatDistance={11}
          />
        </div>
      </div>
    </div>
  );
};
