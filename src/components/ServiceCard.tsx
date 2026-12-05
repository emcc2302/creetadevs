import React, { useRef } from 'react';
import { ArrowRight } from 'lucide-react';

interface ServiceCardProps {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({ title, description, icon }) => {
  const cardRef = useRef<HTMLAnchorElement>(null);

  const handlePointerMove = (e: React.PointerEvent<HTMLAnchorElement>) => {
    if (e.pointerType !== 'mouse' || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    cardRef.current.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    cardRef.current.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    <div className="relative group motion-safe:hover:-translate-y-1.5 transition-all duration-300 ease-out">
      <a
        ref={cardRef}
        href="#contact"
        onPointerMove={handlePointerMove}
        className="service-card relative overflow-hidden flex flex-col justify-between p-5 sm:p-6 rounded-2xl bg-white border-2 border-slate-200/90 hover:border-[#8C2B32]/55 shadow-[0_4px_16px_rgba(15,23,42,0.03)] hover:shadow-[0_16px_34px_rgba(140,43,50,0.14)] transition-all duration-300 h-full"
      >
        {/* Inside Animated Hover Layer 1: Soft Burgundy Gradient Wash */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#FDF2F4]/90 via-white/30 to-[#8C2B32]/[0.09] opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        />

        {/* Inside Animated Hover Layer 2: Cursor-Tracking Burgundy Spotlight */}
        <div
          aria-hidden="true"
          style={{
            background:
              'radial-gradient(240px circle at var(--mx, 50%) var(--my, 25%), rgba(140, 43, 50, 0.14), rgba(140, 43, 50, 0.05) 45%, transparent 75%)',
          }}
          className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        />

        {/* Inside Animated Hover Layer 3: Expanding Corner Glow Orb & Micro Grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-12 -right-12 w-36 h-36 rounded-full bg-[#8C2B32]/[0.11] blur-2xl opacity-0 scale-75 group-hover:opacity-100 motion-safe:group-hover:scale-125 transition-all duration-700 ease-out"
        />
        <div
          aria-hidden="true"
          style={{
            backgroundImage: 'radial-gradient(rgba(140, 43, 50, 0.18) 1px, transparent 1px)',
            backgroundSize: '12px 12px',
            maskImage: 'radial-gradient(circle at 90% 10%, #000 0%, transparent 72%)',
            WebkitMaskImage: 'radial-gradient(circle at 90% 10%, #000 0%, transparent 72%)',
          }}
          className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        />

        {/* Inside Animated Hover Layer 4: Diagonal Burgundy Sheen Sweep */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -translate-x-full motion-safe:group-hover:translate-x-full transition-transform duration-700 ease-out bg-gradient-to-r from-transparent via-[#8C2B32]/[0.09] to-transparent skew-x-[-18deg]"
        />

        {/* Inside Animated Hover Layer 5: Top Accent Bar */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#8C2B32]/40 via-[#8C2B32] to-[#A53540] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500 ease-out"
        />

        {/* Card Body */}
        <div className="relative z-10">
          {/* Icon Box with blush background */}
          <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-[#FDF2F4] border border-[#8C2B32]/15 text-[#8C2B32] flex items-center justify-center mb-4 motion-safe:group-hover:scale-105 group-hover:bg-[#8C2B32] group-hover:text-white group-hover:shadow-[0_6px_16px_rgba(140,43,50,0.28)] transition-all duration-300 [&>svg]:w-5 [&>svg]:h-5 sm:[&>svg]:w-5.5 sm:[&>svg]:h-5.5 shadow-2xs">
            {icon}
          </div>

          {/* Title */}
          <h3 className="font-heading text-sm sm:text-base font-bold text-[#0F172A] mb-1.5 group-hover:text-[#8C2B32] transition-colors duration-200 leading-snug tracking-tight">
            {title}
          </h3>

          {/* Description */}
          <p className="font-subheading text-xs sm:text-sm text-slate-500 group-hover:text-slate-600 transition-colors duration-200 font-normal leading-relaxed">
            {description}
          </p>
        </div>

        {/* Action arrow footer */}
        <div className="relative z-10 mt-5 pt-3.5 border-t border-slate-100 group-hover:border-[#8C2B32]/15 flex items-center justify-between transition-colors duration-300">
          <span className="text-[11px] sm:text-xs font-semibold text-[#8C2B32] opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
            Explore Service
          </span>
          <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-slate-50 border border-slate-200/80 group-hover:bg-[#8C2B32] group-hover:border-[#8C2B32] flex items-center justify-center text-slate-400 group-hover:text-white transition-all duration-300 ml-auto shadow-2xs group-hover:shadow-[0_4px_10px_rgba(140,43,50,0.25)]">
            <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform duration-300 motion-safe:group-hover:translate-x-0.5" />
          </div>
        </div>
      </a>
    </div>
  );
};
