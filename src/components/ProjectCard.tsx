import React from 'react';
import { ArrowRight } from 'lucide-react';

interface ProjectCardProps {
  id: string;
  title: string;
  category: string[];
  image: string;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ title, category, image }) => {
  return (
    <div className="project-card group flex flex-col bg-white rounded-2xl overflow-hidden border-2 border-slate-300 hover:border-[#8C2B32]/70 shadow-[0_4px_16px_rgba(15,23,42,0.04)] hover:shadow-[0_20px_35px_rgba(140,43,50,0.12)] hover:-translate-y-2 transition-all duration-300 font-['Manrope']">
      {/* Project Image Thumbnail */}
      <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>

      {/* Card Content */}
      <div className="p-3.5 sm:p-4 flex flex-col justify-between flex-grow">
        <h3 className="text-xs sm:text-sm lg:text-[15px] font-bold text-[#0F172A] group-hover:text-[#8C2B32] transition-colors leading-snug mb-2 tracking-tight">
          {title}
        </h3>

        <div className="flex items-center justify-between pt-2 border-t border-slate-100 mt-auto">
          {/* Category Badges with Brand Burgundy Logo Color */}
          <div className="flex flex-wrap gap-1">
            {category.map((cat) => (
              <span
                key={cat}
                className="px-2 py-0.5 rounded-md bg-[#FDF2F4] border border-[#8C2B32]/20 text-[#8C2B32] text-[10px] font-bold tracking-tight group-hover:bg-[#8C2B32]/10 transition-colors"
              >
                {cat}
              </span>
            ))}
          </div>

          {/* Action Arrow Button */}
          <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-slate-50 border border-slate-200/80 group-hover:bg-[#8C2B32] group-hover:border-[#8C2B32] text-slate-500 group-hover:text-white flex items-center justify-center transition-all duration-300 shadow-2xs group-hover:shadow-[0_4px_12px_rgba(140,43,50,0.25)] shrink-0 ml-2">
            <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
          </div>
        </div>
      </div>
    </div>
  );
};
