import React, { useRef } from 'react';
import { ArrowRight } from 'lucide-react';

export type ServiceCardVariant = 'dark' | 'blush' | 'light';

interface ServiceCardProps {
  id: string;
  indexNumber: string;
  title: string;
  description: string;
  tags: string[];
  icon: React.ReactNode;
  variant?: ServiceCardVariant;
  spanClass?: string;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({
  indexNumber,
  title,
  description,
  tags,
  icon,
  variant = 'light',
  spanClass = '',
}) => {
  const cardRef = useRef<HTMLAnchorElement>(null);

  const handlePointerMove = (e: React.PointerEvent<HTMLAnchorElement>) => {
    if (e.pointerType !== 'mouse' || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    cardRef.current.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    cardRef.current.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  const isDark = variant === 'dark';
  const isBlush = variant === 'blush';

  const cardSurfaceClasses = isDark
    ? 'bg-[#0F172A] text-white border-slate-800 hover:border-[#8C2B32] shadow-[0_12px_30px_rgba(15,23,42,0.14)] hover:shadow-[0_20px_42px_rgba(140,43,50,0.22)]'
    : isBlush
    ? 'bg-gradient-to-br from-[#FDF2F4] via-white to-[#FDF2F4]/60 text-[#0F172A] border-[#8C2B32]/20 hover:border-[#8C2B32]/55 shadow-[0_4px_16px_rgba(140,43,50,0.04)] hover:shadow-[0_16px_34px_rgba(140,43,50,0.12)]'
    : 'bg-white text-[#0F172A] border-slate-200/90 hover:border-[#8C2B32]/50 shadow-[0_4px_16px_rgba(15,23,42,0.03)] hover:shadow-[0_16px_34px_rgba(140,43,50,0.12)]';

  const iconBoxClasses = isDark
    ? 'bg-[#8C2B32] border-[#A53540] text-white motion-safe:group-hover:scale-105 group-hover:shadow-[0_8px_20px_rgba(140,43,50,0.4)]'
    : 'bg-[#FDF2F4] border-[#8C2B32]/15 text-[#8C2B32] motion-safe:group-hover:scale-105 group-hover:bg-[#8C2B32] group-hover:text-white group-hover:shadow-[0_6px_16px_rgba(140,43,50,0.28)]';

  const tagClasses = isDark
    ? 'bg-white/10 text-slate-200 border-white/10 group-hover:bg-[#8C2B32]/25 group-hover:border-[#8C2B32]/40 group-hover:text-white'
    : 'bg-slate-50 text-slate-600 border-slate-200/80 group-hover:bg-[#FDF2F4] group-hover:text-[#8C2B32] group-hover:border-[#8C2B32]/20';

  const actionButtonClasses = isDark
    ? 'bg-[#8C2B32] border-[#8C2B32] text-white shadow-[0_4px_12px_rgba(140,43,50,0.35)] motion-safe:group-hover:scale-105'
    : 'bg-white border-slate-200/90 text-slate-400 group-hover:bg-[#8C2B32] group-hover:border-[#8C2B32] group-hover:text-white group-hover:shadow-[0_6px_14px_rgba(140,43,50,0.28)]';

  const spotlightGradient = isDark
    ? 'radial-gradient(260px circle at var(--mx, 50%) var(--my, 25%), rgba(165, 53, 64, 0.22), rgba(255, 255, 255, 0.04) 45%, transparent 75%)'
    : 'radial-gradient(240px circle at var(--mx, 50%) var(--my, 25%), rgba(140, 43, 50, 0.06), rgba(140, 43, 50, 0.02) 45%, transparent 75%)';

  return (
    <div className={`relative group motion-safe:hover:-translate-y-1 transition-all duration-300 ease-out ${spanClass}`}>
      <a
        ref={cardRef}
        href="#contact"
        onPointerMove={handlePointerMove}
        className={`service-card relative overflow-hidden flex flex-col justify-between p-5 sm:p-6 pb-14 rounded-[22px] border transition-all duration-300 h-full ${cardSurfaceClasses}`}
      >
        {/* Subtle Wash */}
        {!isDark && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#FDF2F4]/50 via-white/80 to-[#8C2B32]/[0.03] opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          />
        )}

        {/* Cursor-Tracking Spotlight */}
        <div
          aria-hidden="true"
          style={{ background: spotlightGradient }}
          className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        />

        {/* Gentle Corner Glow Orb & Micro Grid */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute -top-12 -right-12 w-36 h-36 rounded-full blur-2xl opacity-0 scale-75 group-hover:opacity-100 motion-safe:group-hover:scale-125 transition-all duration-700 ease-out ${
            isDark ? 'bg-[#8C2B32]/25' : 'bg-[#8C2B32]/[0.045]'
          }`}
        />
        <div
          aria-hidden="true"
          style={{
            backgroundImage: isDark
              ? 'radial-gradient(rgba(253, 164, 175, 0.2) 1px, transparent 1px)'
              : 'radial-gradient(rgba(140, 43, 50, 0.085) 1px, transparent 1px)',
            backgroundSize: '12px 12px',
            maskImage: 'radial-gradient(circle at 90% 10%, #000 0%, transparent 70%)',
            WebkitMaskImage: 'radial-gradient(circle at 90% 10%, #000 0%, transparent 70%)',
          }}
          className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        />

        {/* Subtle Diagonal Sheen Sweep */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 -translate-x-full motion-safe:group-hover:translate-x-full transition-transform duration-700 ease-out bg-gradient-to-r from-transparent to-transparent skew-x-[-18deg] ${
            isDark ? 'via-white/[0.06]' : 'via-[#8C2B32]/[0.04]'
          }`}
        />

        {/* Card Header: Icon & Index */}
        <div className="relative z-10 flex items-start justify-between gap-3 mb-4">
          <div
            className={`w-11 h-11 sm:w-12 sm:h-12 rounded-xl border flex items-center justify-center transition-all duration-300 [&>svg]:w-5 [&>svg]:h-5 sm:[&>svg]:w-5.5 sm:[&>svg]:h-5.5 shadow-2xs ${iconBoxClasses}`}
          >
            {icon}
          </div>
          <span
            className={`font-mono text-xs font-bold tracking-wider ${
              isDark ? 'text-rose-300/80' : 'text-[#8C2B32]/65'
            }`}
          >
            {indexNumber}
          </span>
        </div>

        {/* Card Body: Title, Description & Tags */}
        <div className="relative z-10 flex-1 flex flex-col justify-between">
          <div>
            <h3
              className={`font-heading text-base sm:text-lg font-extrabold mb-1.5 transition-colors duration-200 leading-snug tracking-tight ${
                isDark ? 'text-white' : 'text-[#0F172A] group-hover:text-[#8C2B32]'
              }`}
            >
              {title}
            </h3>

            <p
              className={`font-subheading text-xs sm:text-sm transition-colors duration-200 font-normal leading-relaxed mb-4 ${
                isDark ? 'text-slate-300' : 'text-slate-500 group-hover:text-slate-600'
              }`}
            >
              {description}
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5 pr-14">
            {tags.map((tag) => (
              <span
                key={tag}
                className={`px-2.5 py-1 rounded-full text-[11px] sm:text-xs font-semibold border transition-colors duration-200 ${tagClasses}`}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Curved Bottom-Right Notch Dock */}
        <div className="service-notch-dock">
          <div
            className={`w-10 h-10 rounded-full border flex items-center justify-center transition-all duration-300 ${actionButtonClasses}`}
          >
            <ArrowRight className="w-4 h-4 transition-transform duration-300 motion-safe:group-hover:translate-x-0.5" />
          </div>
        </div>
      </a>
    </div>
  );
};
