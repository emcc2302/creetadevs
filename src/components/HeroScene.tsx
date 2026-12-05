import React, { useState, useRef } from "react";
import {
  BlockchainIcon,
  EcommerceIcon,
  FullStackIcon,
  MlmIcon,
  ProtocolForkIcon,
  RealEstateIcon,
  SolidityIcon,
} from "./BrandIcons";
import { Pearl } from "./Pearl";

interface TechCard {
  id: string;
  name: string;
  icon: React.ReactNode;
  positionClass: string;
  floatDuration: number;
  floatDelay: number;
  floatDist: number;
  sizeClass: string;
  rotation: string;
}

const techCards: TechCard[] = [
  {
    id: "blockchain",
    name: "Blockchain",
    icon: <BlockchainIcon className="w-7 h-7 sm:w-9 sm:h-9 text-[#8C2B32]" />,
    positionClass: "top-[0%] left-[50%] -translate-x-1/2",
    floatDuration: 3.8,
    floatDelay: 0,
    floatDist: 9,
    sizeClass: "w-[70px] h-[70px] sm:w-[84px] sm:h-[84px]",
    rotation: "rotate-[-2deg]",
  },
  {
    id: "solidity-left",
    name: "Solidity",
    icon: (
      <SolidityIcon className="w-7 h-7 sm:w-9 sm:h-9 text-[#8C2B32]" />
    ),
    positionClass: "top-[16%] left-[2%] sm:left-[5%]",
    floatDuration: 4.4,
    floatDelay: 0.6,
    floatDist: 11,
    sizeClass: "w-[64px] h-[64px] sm:w-[76px] sm:h-[76px]",
    rotation: "rotate-[4deg]",
  },
  {
    id: "solidity-right",
    name: "Solidity",
    icon: (
      <ProtocolForkIcon className="w-7 h-7 sm:w-9 sm:h-9 text-[#8C2B32]" />
    ),
    positionClass: "top-[14%] right-[2%] sm:right-[5%]",
    floatDuration: 4.0,
    floatDelay: 1.2,
    floatDist: 8,
    sizeClass: "w-[66px] h-[66px] sm:w-[78px] sm:h-[78px]",
    rotation: "rotate-[-5deg]",
  },
  {
    id: "mlm",
    name: "MLM",
    icon: (
      <MlmIcon className="w-7 h-7 sm:w-9 sm:h-9 text-[#8C2B32]" />
    ),
    positionClass: "top-[49%] left-[-2%] sm:left-[1%]",
    floatDuration: 4.8,
    floatDelay: 1.8,
    floatDist: 12,
    sizeClass: "w-[72px] h-[72px] sm:w-[86px] sm:h-[86px]",
    rotation: "rotate-[3deg]",
  },
  {
    id: "ecommerce",
    name: "E-commerce",
    icon: (
      <EcommerceIcon className="w-7 h-7 sm:w-9 sm:h-9 text-[#8C2B32]" />
    ),
    positionClass: "top-[36%] right-[-1%] sm:right-[2%]",
    floatDuration: 4.2,
    floatDelay: 0.9,
    floatDist: 10,
    sizeClass: "w-[76px] h-[76px] sm:w-[90px] sm:h-[90px]",
    rotation: "rotate-[-3deg]",
  },
  {
    id: "fullstack",
    name: "Full Stack",
    icon: <FullStackIcon className="w-7 h-7 sm:w-9 sm:h-9 text-[#8C2B32]" />,
    positionClass: "bottom-[4%] left-[10%] sm:left-[14%]",
    floatDuration: 4.6,
    floatDelay: 2.1,
    floatDist: 10,
    sizeClass: "w-[68px] h-[68px] sm:w-[80px] sm:h-[80px]",
    rotation: "rotate-[-4deg]",
  },
  {
    id: "realestate",
    name: "Real Estate",
    icon: <RealEstateIcon className="w-7 h-7 sm:w-9 sm:h-9 text-[#8C2B32]" />,
    positionClass: "bottom-[5%] sm:bottom-[6%] right-[26%] sm:right-[29%]",
    floatDuration: 3.9,
    floatDelay: 1.5,
    floatDist: 8,
    sizeClass: "w-[64px] h-[64px] sm:w-[76px] sm:h-[76px]",
    rotation: "rotate-[5deg]",
  },
];

export const HeroScene: React.FC = () => {
  const [modelTilt, setModelTilt] = useState({ rotX: 0, rotY: 0, scale: 1 });
  const [isHoveringModel, setIsHoveringModel] = useState(false);
  const modelRef = useRef<HTMLDivElement>(null);

  // Mouse ONLY moves the 3D model when cursor is directly over the 3D model itself
  const handleModelMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!modelRef.current) return;
    const rect = modelRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    // Relative offset from model center, bounded between -1 and 1
    const normX = Math.max(
      -1,
      Math.min(1, (e.clientX - centerX) / (rect.width / 2)),
    );
    const normY = Math.max(
      -1,
      Math.min(1, (e.clientY - centerY) / (rect.height / 2)),
    );

    // Subtle tilt: rotateX ±12deg, rotateY ±14deg
    setModelTilt({
      rotX: -normY * 12,
      rotY: normX * 14,
      scale: 1.04,
    });
  };

  const handleModelMouseEnter = () => {
    setIsHoveringModel(true);
  };

  // When mouse is NOT over the 3D model, smoothly glide back to default position
  const handleModelMouseLeave = () => {
    setIsHoveringModel(false);
    setModelTilt({
      rotX: 0,
      rotY: 0,
      scale: 1,
    });
  };

  return (
    <div className="relative w-full aspect-square max-w-[340px] sm:max-w-[450px] lg:max-w-[500px] mx-auto select-none">
      {/* Background ambient light soft blush glow & subtle silk wave matching reference */}
      <div className="absolute inset-0 bg-gradient-to-tr from-[#8C2B32]/14 via-[#FDF2F4]/80 to-transparent rounded-full blur-3xl -z-20 pointer-events-none" />
      <div className="absolute -inset-4 bg-[radial-gradient(circle_at_72%_62%,rgba(140,43,50,0.14)_0%,rgba(253,242,244,0.45)_45%,transparent_70%)] blur-2xl -z-20 pointer-events-none" />
      <div className="absolute top-[22%] -right-[8%] w-[360px] h-[360px] bg-gradient-to-bl from-[#8C2B32]/10 via-[#8C2B32]/4 to-transparent rounded-full blur-2xl -z-20 pointer-events-none rotate-[-12deg]" />

      {/* 3D Pearls in Hero - all placed in background behind cards and content with depth variations */}
      {/* 1. Top-Right Crisp Pearl */}
      <div className="absolute top-[8%] right-[16%] -z-10 pointer-events-none">
        <Pearl
          size={36}
          floatDelay={0.4}
          floatDuration={4.5}
          floatDistance={8}
        />
      </div>

      {/* 2. Top-Right Blurry Depth Pearl matching Image 1 */}
      <div className="absolute -top-[3%] -right-[2%] -z-10 pointer-events-none">
        <Pearl
          size={52}
          blurAmount={6}
          floatDelay={1.2}
          floatDuration={5.2}
          floatDistance={10}
          opacity={0.75}
        />
      </div>

      {/* 3. Deep Atmospheric Pearl behind Mascot Center */}
      <div className="absolute top-[32%] left-[30%] -z-10 pointer-events-none">
        <Pearl
          size={72}
          blurAmount={8}
          floatDelay={1.6}
          floatDuration={5.6}
          floatDistance={12}
          opacity={0.4}
        />
      </div>

      {/* 4. Lower-Left Crisp Pearl */}
      <div className="absolute bottom-[22%] left-[6%] sm:left-[8%] -z-10 pointer-events-none">
        <Pearl
          size={44}
          floatDelay={1.1}
          floatDuration={5.0}
          floatDistance={12}
        />
      </div>

      {/* 5. Lower-Right Soft Pearl near Real Estate */}
      <div className="absolute bottom-[18%] right-[12%] sm:right-[14%] -z-10 pointer-events-none">
        <Pearl
          size={32}
          blurAmount={2.5}
          floatDelay={2.2}
          floatDuration={3.8}
          floatDistance={8}
          opacity={0.75}
        />
      </div>

      {/* 6. Mid-Left Small Blurry Pearl near Solidity */}
      <div className="absolute top-[34%] left-[20%] -z-10 pointer-events-none">
        <Pearl
          size={24}
          blurAmount={3}
          floatDelay={1.8}
          floatDuration={4.2}
          floatDistance={6}
          opacity={0.65}
        />
      </div>

      {/* 7. Small Crisp Pearl near MLM */}
      <div className="absolute top-[65%] left-[2%] -z-10 pointer-events-none">
        <Pearl
          size={20}
          floatDelay={0.8}
          floatDuration={3.6}
          floatDistance={6}
          opacity={0.9}
        />
      </div>

      {/* Center 3D Mascot Model Container */}
      <div className="absolute inset-0 flex items-center justify-center z-10">
        {/* Soft Ambient Ground Shadow underneath the 3D Model */}
        <div
          style={{
            transform: `translate3d(0, 80px, 0) scale(${isHoveringModel ? 1.05 : 1})`,
            transition: "transform 0.4s ease-out",
          }}
          className="absolute w-[58%] h-[18%] rounded-full bg-[#8C2B32]/20 blur-xl -z-10 pointer-events-none"
        />

        {/* The 3D Model Interactive Wrapper - ONLY moves when hovered */}
        <div
          ref={modelRef}
          onMouseMove={handleModelMouseMove}
          onMouseEnter={handleModelMouseEnter}
          onMouseLeave={handleModelMouseLeave}
          style={{
            transform: `perspective(1000px) rotateX(${modelTilt.rotX}deg) rotateY(${modelTilt.rotY}deg) scale(${modelTilt.scale})`,
            transition: isHoveringModel
              ? "transform 0.12s ease-out"
              : "transform 0.7s cubic-bezier(0.2, 0.8, 0.2, 1)",
            transformStyle: "preserve-3d",
          }}
          className="relative w-[62%] sm:w-[68%] aspect-square flex items-center justify-center cursor-pointer p-3"
          title="CreetaDevs 3D Mascot"
        >
          {/* Subtle continuous idle floating when not interacting */}
          <div
            style={
              {
                animation: isHoveringModel
                  ? "none"
                  : "pearlFloat 5s ease-in-out infinite alternate",
                "--float-dist": "-6px",
              } as React.CSSProperties
            }
            className="w-full h-full flex items-center justify-center"
          >
            {/* 3D Mascot Logo Image Asset */}
            <img
              src="/3d-logo.png"
              alt="CreetaDevs 3D Logo Mascot"
              className="w-full h-auto object-contain select-none pointer-events-none filter drop-shadow-[0_20px_36px_rgba(140,43,50,0.28)] drop-shadow-[0_6px_14px_rgba(15,23,42,0.12)]"
              draggable={false}
            />
          </div>
        </div>
      </div>

      {/* 7 Floating SQUARE GLASS Cards with BIG LOGOS and independent floating animations */}
      {techCards.map((card) => {
        return (
          <div
            key={card.id}
            className={`absolute ${card.positionClass} z-20 pointer-events-auto`}
          >
            {/* Card has its OWN independent floating animation - NOT affected by mouse hover */}
            <div
              style={
                {
                  animation: `pearlFloat ${card.floatDuration}s ease-in-out ${card.floatDelay}s infinite alternate`,
                  "--float-dist": `-${card.floatDist}px`,
                } as React.CSSProperties
              }
            >
              <div
                className={`glass-square-card ${card.sizeClass} ${card.rotation} rounded-2xl flex flex-col items-center justify-center p-2 group hover:scale-105 transition-all duration-300 cursor-default`}
                title={card.name}
              >
                {/* Icon inside the card */}
                <div className="w-7 h-7 sm:w-9 sm:h-9 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  {card.icon}
                </div>

                {/* Clean Label */}
                <span className="mt-1 text-[9px] sm:text-[10px] font-extrabold text-[#0F172A] tracking-tight text-center leading-tight truncate max-w-[66px]">
                  {card.name}
                </span>
              </div>
            </div>
          </div>
        );
      })}

      {/* Handwritten cursive annotation matching reference: "Turning \n Ideas into \n Impact" with downward loop arching up-left towards Real Estate */}
      <div className="absolute bottom-[2%] sm:bottom-[3%] right-[3%] sm:right-[6%] pointer-events-none flex flex-col items-start z-20 select-none">
        <div className="font-cursive text-sm sm:text-base md:text-[17px] text-[#8C2B32] font-semibold tracking-wide rotate-[-3deg] leading-[1.18] drop-shadow-xs">
          Turning
          <br />
          Ideas into
          <br />
          Impact
        </div>

        {/* Hand-drawn arrow: loops downwards from under 'Impact' and sweeps up-left towards Real Estate card */}
        <div className="relative -ml-5 sm:-ml-6 -mt-0.5">
          <svg
            className="w-11 h-6 sm:w-14 sm:h-7 text-[#8C2B32] drop-shadow-xs"
            viewBox="0 0 60 32"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {/* Smooth U-curve arching down and sweeping up-left */}
            <path d="M 52 4 C 44 24, 22 28, 6 9" />
            {/* Arrowhead tip pointing up-left */}
            <path d="M 9 18 L 6 9 L 16 11" />
          </svg>
        </div>
      </div>
    </div>
  );
};
