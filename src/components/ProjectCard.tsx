import React from 'react';
import { ArrowRightIcon } from './BrandIcons';

interface ProjectCardProps {
  id: string;
  title: string;
  summary: string;
  highlight: string;
  category: string[];
  image: string;
  href?: string;
  isActive: boolean;
  onActivate: () => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  title,
  summary,
  highlight,
  category,
  image,
  href = '#contact',
  isActive,
  onActivate,
}) => {
  const isExternal = href.startsWith('http://') || href.startsWith('https://');
  return (
    <article
      onMouseEnter={onActivate}
      onFocus={onActivate}
      onClick={onActivate}
      tabIndex={0}
      aria-expanded={isActive}
      className={`project-card group relative rounded-2xl sm:rounded-3xl overflow-hidden border-2 cursor-pointer min-h-[260px] sm:min-h-[300px] lg:min-h-0 transition-[flex-grow,border-color,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8C2B32] ${
        isActive
          ? 'lg:flex-[3.2_1_0%] border-[#8C2B32]/65 shadow-[0_22px_48px_rgba(140,43,50,0.16)]'
          : 'lg:flex-[0.85_1_0%] border-slate-200/90 hover:border-[#8C2B32]/40 shadow-[0_6px_20px_rgba(15,23,42,0.05)]'
      }`}
    >
      {/* Background Project Image */}
      <img
        src={image}
        alt={title}
        loading="lazy"
        className={`absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out motion-reduce:transition-none ${
          isActive ? 'scale-105' : 'scale-100'
        }`}
      />

      {/* Active Scrim Overlay */}
      <div
        aria-hidden="true"
        className={`absolute inset-0 bg-gradient-to-t from-[#0F172A]/95 via-[#0F172A]/50 to-[#0F172A]/15 transition-opacity duration-500 ${
          isActive ? 'opacity-100' : 'opacity-100 lg:opacity-0'
        }`}
      />

      {/* Collapsed Scrim Overlay (Desktop inactive strips) */}
      <div
        aria-hidden="true"
        className={`hidden lg:block absolute inset-0 bg-[#0F172A]/78 backdrop-blur-[1px] transition-opacity duration-500 ${
          isActive ? 'opacity-0' : 'opacity-100'
        }`}
      />

      {/* Subtle Burgundy Hover Glow inside active panel */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -bottom-16 -right-16 w-64 h-64 rounded-full bg-[#8C2B32]/30 blur-3xl transition-opacity duration-500 ${
          isActive ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {/* Expanded Content (Always shown on mobile, smoothly cross-fades on desktop) */}
      <div
        className={`relative z-10 h-full flex flex-col justify-between p-5 sm:p-6 lg:p-7 transition-all duration-400 ease-out motion-reduce:transition-none ${
          isActive
            ? 'opacity-100 translate-y-0 delay-100'
            : 'opacity-100 translate-y-0 lg:opacity-0 lg:translate-y-3 lg:pointer-events-none lg:delay-0'
        }`}
      >
        {/* Top Pills */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/95 text-[#8C2B32] text-[11px] sm:text-xs font-bold shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-[#8C2B32]" />
            {highlight}
          </span>

          <div className="flex flex-wrap gap-1.5">
            {category.map((cat) => (
              <span
                key={cat}
                className="px-2.5 py-1 rounded-full bg-[#0F172A]/70 backdrop-blur-md border border-white/15 text-white text-[11px] font-semibold"
              >
                {cat}
              </span>
            ))}
          </div>
        </div>

        {/* Bottom Title, Summary & CTA */}
        <div className="mt-auto pt-12 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="min-w-0">
            <h3 className="font-heading text-lg sm:text-xl lg:text-2xl font-extrabold text-white tracking-tight leading-snug">
              {title}
            </h3>
            <p className="font-subheading text-xs sm:text-sm text-slate-200 mt-1.5 max-w-md leading-relaxed">
              {summary}
            </p>
          </div>

          <a
            href={href}
            target={isExternal ? '_blank' : undefined}
            rel={isExternal ? 'noopener noreferrer' : undefined}
            onClick={(e) => e.stopPropagation()}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#8C2B32] hover:bg-[#731F25] text-white text-xs font-bold shrink-0 shadow-[0_8px_20px_rgba(140,43,50,0.35)] transition-all duration-300 hover:translate-x-0.5 self-start sm:self-auto"
          >
            <span>Explore Project</span>
            <ArrowRightIcon className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {/* Collapsed Vertical Strip (Desktop only when inactive) */}
      <div
        aria-hidden={isActive}
        className={`hidden lg:flex absolute inset-0 z-10 flex-col items-center justify-between py-6 px-3 text-white transition-all duration-300 ease-out motion-reduce:transition-none ${
          isActive ? 'opacity-0 scale-95 pointer-events-none' : 'opacity-100 scale-100 delay-100'
        }`}
      >
        <span className="w-2.5 h-2.5 rounded-full bg-[#8C2B32] ring-4 ring-[#8C2B32]/25" />

        <span
          className="font-heading text-sm font-bold tracking-wide text-white/95 whitespace-nowrap select-none"
          style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
        >
          {title}
        </span>

        <div className="w-9 h-9 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white group-hover:bg-[#8C2B32] group-hover:border-[#8C2B32] transition-colors duration-300">
          <ArrowRightIcon className="w-4 h-4" />
        </div>
      </div>
    </article>
  );
};
