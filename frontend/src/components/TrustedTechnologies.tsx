import React from 'react';
import {
  EthereumLogo,
  SolanaLogo,
  BnbLogo,
  AwsLogo,
  NextLogo,
  ReactLogo,
  MongoLogo,
} from './TechLogos';

export const TrustedTechnologies: React.FC = () => {
  const technologies = [
    { name: 'Ethereum', component: <EthereumLogo className="h-6 w-auto opacity-75 group-hover:opacity-100 transition-opacity" /> },
    { name: 'Solana', component: <SolanaLogo className="h-5 w-auto opacity-75 group-hover:opacity-100 transition-opacity" /> },
    { name: 'BNB Chain', component: <BnbLogo className="h-6 w-auto opacity-75 group-hover:opacity-100 transition-opacity" /> },
    { name: 'AWS', component: <AwsLogo className="h-5 w-auto opacity-75 group-hover:opacity-100 transition-opacity" /> },
    { name: 'Next.js', component: <NextLogo className="h-6 w-auto opacity-75 group-hover:opacity-100 transition-opacity" /> },
    { name: 'React', component: <ReactLogo className="h-6 w-auto opacity-75 group-hover:opacity-100 transition-opacity" /> },
    { name: 'MongoDB', component: <MongoLogo className="h-6 w-auto opacity-75 group-hover:opacity-100 transition-opacity" /> },
  ];

  return (
    <section className="py-7 sm:py-12 border-y border-slate-200/60 bg-white/50 backdrop-blur-xs select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-[10px] sm:text-xs font-bold uppercase tracking-[0.2em] text-slate-500 mb-5 sm:mb-8">
          TRUSTED TECHNOLOGIES
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-10 md:gap-14 text-[#0F172A]">
          {technologies.map((tech) => (
            <div
              key={tech.name}
              className="group flex items-center gap-2 sm:gap-2.5 transition-transform duration-300 hover:scale-105 cursor-default"
              title={tech.name}
            >
              <div className="[&>svg]:h-4.5 sm:[&>svg]:h-6 [&>svg]:w-auto">
                {tech.component}
              </div>
              <span className="text-xs sm:text-sm font-semibold text-slate-700 group-hover:text-[#0F172A] transition-colors">
                {tech.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
