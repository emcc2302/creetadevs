import React from 'react';
import { ArrowRight } from 'lucide-react';

interface ServiceCardProps {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({ title, description, icon }) => {
  // Cut corner polygon styles (16px cut on all 4 corners)
  const outerCutStyle = {
    clipPath:
      'polygon(16px 0, calc(100% - 16px) 0, 100% 16px, 100% calc(100% - 16px), calc(100% - 16px) 100%, 16px 100%, 0 calc(100% - 16px), 0 16px)',
  };

  const innerCutStyle = {
    clipPath:
      'polygon(14.5px 0, calc(100% - 14.5px) 0, 100% 14.5px, 100% calc(100% - 14.5px), calc(100% - 14.5px) 100%, 14.5px 100%, 0 calc(100% - 14.5px), 0 14.5px)',
  };

  return (
    <div className="relative group hover:-translate-y-2 transition-transform duration-300 ease-out filter drop-shadow-[0_4px_16px_rgba(15,23,42,0.03)] hover:drop-shadow-[0_20px_35px_rgba(140,43,50,0.12)]">
      {/* Outer container providing the cut-corner border */}
      <a
        href="#contact"
        style={outerCutStyle}
        className="service-card block p-[1.5px] bg-slate-400/25 group-hover:bg-gradient-to-br group-hover:from-[#8C2B32]/45 group-hover:via-[#B83844]/50 group-hover:to-[#8C2B32]/45 transition-all duration-300 font-['Manrope']"
      >
        {/* Inner Card Content with matching cut-corners */}
        <div
          style={innerCutStyle}
          className="relative flex flex-col justify-between p-4 sm:p-7 bg-white group-hover:bg-[#FFFDFD] transition-colors duration-300 h-full overflow-hidden"
        >
          {/* Internal Hover Effect 1: Ambient Top-Left Warm Rose Flare */}
          <div className="absolute -top-12 -left-12 w-36 h-36 bg-[#8C2B32]/0 group-hover:bg-[#8C2B32]/10 rounded-full blur-2xl transition-all duration-500 pointer-events-none" />

          {/* Internal Hover Effect 2: Soft Bottom-Right Glow Mesh */}
          <div className="absolute -bottom-10 -right-10 w-44 h-44 bg-[#FDF2F4]/0 group-hover:bg-[#FDF2F4] rounded-full blur-2xl transition-all duration-500 pointer-events-none" />

          {/* Internal Hover Effect 3: Diagonal Light Sweep Shimmer */}
          <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-[#8C2B32]/[0.03] to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out pointer-events-none" />

          {/* Internal Hover Effect 4: Top Accent Line */}
          <div className="absolute top-0 left-4 right-4 h-0.5 bg-gradient-to-r from-transparent via-[#8C2B32] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

          {/* Card Body */}
          <div className="relative z-10">
            {/* Animated Icon Box with cut corners & hover glow */}
            <div
              style={{
                clipPath:
                  'polygon(8px 0, calc(100% - 8px) 0, 100% 8px, 100% calc(100% - 8px), calc(100% - 8px) 100%, 8px 100%, 0 calc(100% - 8px), 0 8px)',
              }}
              className="w-10 h-10 sm:w-13 sm:h-13 bg-[#FDF2F4] flex items-center justify-center text-[#8C2B32] mb-3.5 sm:mb-5 group-hover:scale-110 group-hover:rotate-3 group-hover:bg-[#8C2B32] group-hover:text-white group-hover:shadow-[0_6px_16px_rgba(140,43,50,0.3)] transition-all duration-300 [&>svg]:w-5 [&>svg]:h-5 sm:[&>svg]:w-6 sm:[&>svg]:h-6"
            >
              {icon}
            </div>

            {/* Title with color shift on hover */}
            <h3 className="text-sm sm:text-base font-bold text-[#0F172A] mb-1.5 sm:mb-2 group-hover:text-[#8C2B32] transition-colors duration-200 leading-snug tracking-tight">
              {title}
            </h3>

            {/* Description */}
            <p className="text-[11px] sm:text-sm text-slate-500 group-hover:text-slate-700 transition-colors duration-200 font-normal leading-relaxed">
              {description}
            </p>
          </div>

          {/* Arrow footer action */}
          <div className="mt-4 sm:mt-6 pt-3 sm:pt-4 border-t border-slate-100 group-hover:border-[#8C2B32]/15 flex items-center justify-between relative z-10 transition-colors duration-300">
            <span className="text-[11px] sm:text-xs font-semibold text-[#8C2B32] opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
              Explore Service
            </span>
            <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-slate-50 border border-slate-200/70 group-hover:bg-[#8C2B32] group-hover:border-[#8C2B32] flex items-center justify-center text-slate-400 group-hover:text-white transition-all duration-300 ml-auto shadow-2xs group-hover:shadow-[0_4px_12px_rgba(140,43,50,0.25)]">
              <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </div>
          </div>
        </div>
      </a>
    </div>
  );
};
