import React from 'react';
import { ArrowRight } from 'lucide-react';

interface ServiceCardProps {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({ title, description, icon }) => {
  return (
    <div className="relative group hover:-translate-y-1.5 transition-all duration-300 ease-out">
      <a
        href="#contact"
        className="service-card flex flex-col justify-between p-5 sm:p-6 rounded-2xl bg-white border-2 border-slate-200/90 hover:border-[#8C2B32]/50 shadow-[0_4px_16px_rgba(15,23,42,0.03)] hover:shadow-[0_16px_32px_rgba(140,43,50,0.12)] transition-all duration-300 h-full font-['Manrope']"
      >
        {/* Card Body */}
        <div>
          {/* Icon Box with blush background */}
          <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-[#FDF2F4] border border-[#8C2B32]/15 text-[#8C2B32] flex items-center justify-center mb-4 group-hover:scale-105 group-hover:bg-[#8C2B32] group-hover:text-white transition-all duration-300 [&>svg]:w-5 [&>svg]:h-5 sm:[&>svg]:w-5.5 sm:[&>svg]:h-5.5 shadow-2xs">
            {icon}
          </div>

          {/* Title */}
          <h3 className="text-sm sm:text-base font-bold text-[#0F172A] mb-1.5 group-hover:text-[#8C2B32] transition-colors duration-200 leading-snug tracking-tight">
            {title}
          </h3>

          {/* Description */}
          <p className="text-xs sm:text-sm text-slate-500 group-hover:text-slate-600 transition-colors duration-200 font-normal leading-relaxed">
            {description}
          </p>
        </div>

        {/* Action arrow footer */}
        <div className="mt-5 pt-3.5 border-t border-slate-100 flex items-center justify-between transition-colors duration-300">
          <span className="text-[11px] sm:text-xs font-semibold text-[#8C2B32] opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
            Explore Service
          </span>
          <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-slate-50 border border-slate-200/80 group-hover:bg-[#8C2B32] group-hover:border-[#8C2B32] flex items-center justify-center text-slate-400 group-hover:text-white transition-all duration-300 ml-auto shadow-2xs group-hover:shadow-[0_4px_10px_rgba(140,43,50,0.25)]">
            <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
          </div>
        </div>
      </a>
    </div>
  );
};
