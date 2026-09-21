import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Play, X } from 'lucide-react';
import gsap from 'gsap';
import { HeroScene } from './HeroScene';
import { Pearl } from './Pearl';
import { HeroAtmosphericWaves } from './HeroAtmosphericWaves';

export const Hero: React.FC = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const eyebrowRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const paragraphRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const trustRef = useRef<HTMLDivElement>(null);
  const sceneWrapperRef = useRef<HTMLDivElement>(null);

  const [showreelOpen, setShowreelOpen] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.fromTo(
        eyebrowRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.7, delay: 0.2 }
      )
        .fromTo(
          headingRef.current,
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.9 },
          '-=0.4'
        )
        .fromTo(
          paragraphRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.8 },
          '-=0.5'
        )
        .fromTo(
          ctaRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.7 },
          '-=0.5'
        )
        .fromTo(
          trustRef.current,
          { opacity: 0, y: 15 },
          { opacity: 1, y: 0, duration: 0.6 },
          '-=0.4'
        )
        .fromTo(
          sceneWrapperRef.current,
          { opacity: 0, scale: 0.92 },
          { opacity: 1, scale: 1, duration: 1.1, ease: 'back.out(1.2)' },
          '-=0.8'
        );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative isolate bg-[#FBFBFB] pt-24 pb-14 sm:pt-32 sm:pb-20 md:pt-36 md:pb-28 flex items-center overflow-hidden"
    >
      {/* 3D Silk Drapery Texture matching reference */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden select-none">
        <img
          src="/silk-waves-hero.jpg"
          alt=""
          className="absolute -right-[15%] -top-[10%] w-[130%] sm:w-[95%] lg:w-[78%] h-[120%] object-cover object-center opacity-55 mix-blend-multiply filter contrast-[1.04] brightness-[1.03]"
        />
        {/* Soft edge blending gradients */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#FBFBFB] via-[#FBFBFB]/75 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#FBFBFB]/30 via-transparent to-[#FBFBFB]" />
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#8C2B32]/8 rounded-full blur-3xl" />
        <div className="absolute top-1/3 left-10 w-72 h-72 bg-[#FDF2F4]/90 rounded-full blur-3xl" />
      </div>

      {/* Upper Subtle Ambient Background Glow */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#8C2B32]/8 rounded-full blur-3xl pointer-events-none z-0" />
      <div className="absolute top-1/3 left-10 w-72 h-72 bg-[#FDF2F4]/90 rounded-full blur-3xl pointer-events-none z-0" />

      {/* Atmospheric Pearls in Upper Hero */}
      <div className="absolute top-[20%] left-[3%] sm:left-[6%] z-0 pointer-events-none hidden sm:block">
        <Pearl
          size={42}
          opacity={0.92}
          floatDelay={1.1}
          floatDuration={4.4}
          floatDistance={9}
        />
      </div>

      <div className="absolute top-[14%] -right-6 sm:-right-8 z-0 pointer-events-none">
        <Pearl
          size={58}
          blurAmount={5}
          opacity={0.7}
          floatDelay={1.5}
          floatDuration={4.8}
          floatDistance={11}
        />
      </div>

      {/* Atmospheric Organic Background Waves occupying bottom 15–25% of Hero */}
      <HeroAtmosphericWaves />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 items-center">
          
          {/* Left Column: Messaging & CTAs */}
          <div className="lg:col-span-6 flex flex-col items-start text-left z-10">
            {/* Small Eyebrow */}
            <div
              ref={eyebrowRef}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FDF2F4] border border-[#8C2B32]/15 text-[#8C2B32] text-[11px] sm:text-xs font-bold tracking-wider uppercase mb-4 sm:mb-6"
            >
              <span>BUILD • INNOVATE • SCALE</span>
            </div>

            {/* Main Headline */}
            <h1
              ref={headingRef}
              className="text-3xl sm:text-4xl lg:text-[46px] font-extrabold text-[#0F172A] tracking-tight leading-[1.14] mb-3 sm:mb-5"
            >
              Ideas to Products,<br />
              Built by <span className="text-[#8C2B32]">Creetadevs</span>.
            </h1>

            {/* Supporting Text */}
            <p
              ref={paragraphRef}
              className="text-sm sm:text-base text-slate-600 font-normal leading-relaxed max-w-xl mb-5 sm:mb-7"
            >
              We turn ambitious ideas into powerful digital products. From blockchain and DApps to full stack web apps, we build solutions that create real value.
            </p>

            {/* CTA Buttons Group */}
            <div
              ref={ctaRef}
              className="flex flex-wrap items-center gap-3 sm:gap-4 mb-8 sm:mb-10 w-full sm:w-auto"
            >
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 sm:px-7 sm:py-3.5 rounded-full text-xs sm:text-base font-semibold text-white bg-[#8C2B32] hover:bg-[#731F25] active:scale-95 shadow-[0_8px_24px_rgba(140,43,50,0.25)] hover:shadow-[0_12px_28px_rgba(140,43,50,0.35)] transition-all duration-300 group"
              >
                <span>Start a Project</span>
                <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>

              <button
                onClick={() => setShowreelOpen(true)}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 sm:px-6 sm:py-3.5 rounded-full text-xs sm:text-base font-semibold text-[#0F172A] bg-white hover:bg-slate-50 border border-slate-200/80 active:scale-95 shadow-xs transition-all duration-300 group"
              >
                <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-[#8C2B32]/10 flex items-center justify-center text-[#8C2B32] group-hover:bg-[#8C2B32] group-hover:text-white transition-colors duration-300">
                  <Play className="w-2.5 h-2.5 sm:w-3 sm:h-3 fill-current ml-0.5" />
                </div>
                <span>Watch Showreel</span>
              </button>
            </div>

            {/* Trust Statement with Overlapping Avatars */}
            <div
              ref={trustRef}
              className="flex items-center gap-3 sm:gap-4 pt-2 border-t border-slate-200/60 w-full sm:w-auto"
            >
              <div className="flex -space-x-2 overflow-hidden shrink-0">
                <img
                  className="inline-block h-7 w-7 sm:h-8 sm:w-8 rounded-full ring-2 ring-white object-cover"
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80"
                  alt="Client avatar"
                />
                <img
                  className="inline-block h-7 w-7 sm:h-8 sm:w-8 rounded-full ring-2 ring-white object-cover"
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80"
                  alt="Client avatar"
                />
                <img
                  className="inline-block h-7 w-7 sm:h-8 sm:w-8 rounded-full ring-2 ring-white object-cover"
                  src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80"
                  alt="Client avatar"
                />
                <img
                  className="inline-block h-7 w-7 sm:h-8 sm:w-8 rounded-full ring-2 ring-white object-cover"
                  src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80"
                  alt="Client avatar"
                />
              </div>

              <span className="text-[11px] sm:text-xs md:text-sm font-medium text-slate-600 leading-snug">
                Trusted by startups, businesses and creators worldwide.
              </span>
            </div>
          </div>

          {/* Right Column: Interactive 3D Scene */}
          <div
            ref={sceneWrapperRef}
            className="lg:col-span-6 flex items-center justify-center relative w-full"
          >
            <HeroScene />
          </div>

        </div>
      </div>

      {/* Showreel Modal */}
      {showreelOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md">
          <div className="relative w-full max-w-3xl bg-white rounded-2xl overflow-hidden shadow-2xl p-6 border border-slate-200">
            <button
              onClick={() => setShowreelOpen(false)}
              className="absolute top-4 right-4 p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            <h3 className="text-xl font-bold text-[#0F172A] mb-2">Creetadevs Engineering Showreel</h3>
            <p className="text-sm text-slate-600 mb-4">
              A glimpse into our high-performance blockchain architectures, scalable web applications, and fintech platforms.
            </p>
            <div className="aspect-video w-full rounded-xl bg-slate-900 flex flex-col items-center justify-center text-white p-8 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-tr from-[#8C2B32]/40 to-[#0F172A]/80 flex items-center justify-center">
                <div className="text-center p-6 max-w-md">
                  <div className="w-16 h-16 rounded-full bg-[#8C2B32] text-white flex items-center justify-center mx-auto mb-4 shadow-lg animate-pulse">
                    <Play className="w-8 h-8 fill-current ml-1" />
                  </div>
                  <h4 className="text-lg font-bold">Showreel 2026</h4>
                  <p className="text-xs text-slate-300 mt-2">
                    Turn ideas into production reality with Creetadevs full stack engineering.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
