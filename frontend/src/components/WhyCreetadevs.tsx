import React, { useEffect, useRef } from 'react';
import { 
  Gem, 
  Clock, 
  Users, 
  ArrowRight,
  TrendingUp,
  Target,
  Lightbulb,
  Sparkles
} from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const WhyCreetadevs: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const illusRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  // Floating elements refs
  const floatTargetRef = useRef<HTMLDivElement>(null);
  const floatChartRef = useRef<HTMLDivElement>(null);
  const floatBulbRef = useRef<HTMLDivElement>(null);
  const floatSphere1Ref = useRef<HTMLDivElement>(null);
  const floatSphere2Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const ctx = gsap.context(() => {
      // Entrance animation on scroll
      if (!prefersReducedMotion) {
        if (illusRef.current) {
          gsap.fromTo(
            illusRef.current,
            { x: -30, opacity: 0 },
            {
              x: 0,
              opacity: 1,
              duration: 0.8,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: sectionRef.current,
                start: 'top 85%',
                once: true,
              },
            }
          );
        }

        if (contentRef.current) {
          gsap.fromTo(
            contentRef.current,
            { x: 30, opacity: 0 },
            {
              x: 0,
              opacity: 1,
              duration: 0.8,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: sectionRef.current,
                start: 'top 85%',
                once: true,
              },
            }
          );
        }

        // Continuous subtle floating animations (yoyo/repeat)
        gsap.to(floatTargetRef.current, {
          y: -8,
          scale: 1.04,
          duration: 2.4,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });

        gsap.to(floatChartRef.current, {
          y: -10,
          duration: 2.8,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          delay: 0.3,
        });

        gsap.to(floatBulbRef.current, {
          rotation: 6,
          y: -6,
          duration: 2.2,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          delay: 0.6,
        });

        gsap.to(floatSphere1Ref.current, {
          y: -12,
          x: 4,
          duration: 3.2,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });

        gsap.to(floatSphere2Ref.current, {
          y: -10,
          x: -6,
          duration: 3.6,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          delay: 0.5,
        });
      }
    }, sectionRef);

    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 200);

    return () => {
      clearTimeout(timer);
      ctx.revert();
    };
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-12 sm:py-20 md:py-28 bg-[#FDFBFB] relative overflow-hidden"
    >
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-[#8C2B32]/4 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/4 right-10 w-80 h-80 bg-[#FDF2F4] rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center">
          
          {/* Left Column: 3D Isometric Illustration with Floating Overlays */}
          <div
            ref={illusRef}
            className="lg:col-span-6 relative flex items-center justify-center select-none"
          >
            <div className="relative w-full max-w-[340px] sm:max-w-[500px]">
              {/* Primary 3D Illustration */}
              <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-[0_16px_40px_rgba(15,23,42,0.06)] border border-slate-200/60 bg-white">
                <img
                  src="/why-illustration.png"
                  alt="Creetadevs Business and Technology Ecosystem Illustration"
                  className="w-full h-auto object-cover transform hover:scale-[1.02] transition-transform duration-500"
                  loading="eager"
                />
              </div>

              {/* Floating Element 1: Target / Goals Badge */}
              <div
                ref={floatTargetRef}
                className="absolute top-[-2%] right-[0%] sm:top-[-4%] sm:right-[-3%] bg-white/90 backdrop-blur-md p-2 sm:p-3 rounded-xl sm:rounded-2xl shadow-lg border border-slate-200/80 flex items-center gap-2 sm:gap-2.5 z-10"
              >
                <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg sm:rounded-xl bg-[#FDF2F4] text-[#8C2B32] flex items-center justify-center [&>svg]:w-3.5 [&>svg]:h-3.5 sm:[&>svg]:w-4 sm:[&>svg]:h-4">
                  <Target className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[10px] sm:text-[11px] font-bold text-[#0F172A]">Precision Delivery</div>
                  <div className="text-[8px] sm:text-[9px] text-slate-500">100% Milestone Adherence</div>
                </div>
              </div>

              {/* Floating Element 2: Growth Chart Badge */}
              <div
                ref={floatChartRef}
                className="absolute bottom-[20%] right-[-3%] sm:right-[-5%] bg-white/90 backdrop-blur-md p-2 sm:p-3 rounded-xl sm:rounded-2xl shadow-lg border border-slate-200/80 flex items-center gap-2 sm:gap-2.5 z-10 hidden sm:flex"
              >
                <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                  <TrendingUp className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[11px] font-bold text-[#0F172A]">+185% Scalability</div>
                  <div className="text-[9px] text-slate-500">Cloud-Native Architecture</div>
                </div>
              </div>

              {/* Floating Element 3: Lightbulb Innovation Badge */}
              <div
                ref={floatBulbRef}
                className="absolute bottom-[-2%] left-[4%] sm:bottom-[-3%] sm:left-[10%] bg-white/90 backdrop-blur-md p-2 sm:p-2.5 rounded-xl sm:rounded-2xl shadow-lg border border-slate-200/80 flex items-center gap-1.5 sm:gap-2 z-10"
              >
                <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-lg sm:rounded-xl bg-amber-50 text-amber-500 flex items-center justify-center [&>svg]:w-3 [&>svg]:h-3 sm:[&>svg]:w-3.5 sm:[&>svg]:h-3.5">
                  <Lightbulb className="w-3.5 h-3.5" />
                </div>
                <span className="text-[9px] sm:text-[10px] font-bold text-[#0F172A]">Product Mindset</span>
              </div>

              {/* Floating 3D Spheres */}
              <div
                ref={floatSphere1Ref}
                className="absolute -top-3 left-2 sm:-top-4 sm:left-4 w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-gradient-to-tr from-[#8C2B32] to-[#B33E47] shadow-md -z-10"
              />
              <div
                ref={floatSphere2Ref}
                className="absolute bottom-8 -left-3 sm:bottom-10 sm:-left-6 w-7 h-7 sm:w-9 sm:h-9 rounded-full bg-gradient-to-tr from-[#F2D6DC] to-white shadow-md -z-10"
              />
            </div>
          </div>

          {/* Right Column: Why Creetadevs Narrative & Benefits */}
          <div
            ref={contentRef}
            className="lg:col-span-6 flex flex-col items-start"
          >
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FDF2F4] border border-[#8C2B32]/15 text-[#8C2B32] text-[11px] sm:text-xs font-bold tracking-wider uppercase mb-3 sm:mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              <span>ABOUT CREETADEVS</span>
            </div>

            {/* Headline */}
            <h2 className="text-2xl sm:text-4xl lg:text-[44px] font-extrabold text-[#0F172A] tracking-tight leading-[1.18] mb-4 sm:mb-6">
              More Than Code.<br />
              <span className="text-[#8C2B32]">A True Partner.</span>
            </h2>

            {/* Supporting paragraph */}
            <p className="text-sm sm:text-base lg:text-lg text-slate-600 font-normal leading-relaxed mb-6 sm:mb-10 max-w-xl">
              We combine technical expertise with a product mindset to deliver reliable, scalable and future ready solutions. From architectural design to continuous deployment, we treat your product as our own.
            </p>

            {/* Three Benefits Row */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 sm:gap-6 w-full mb-6 sm:mb-10">
              {/* Benefit 1 */}
              <div className="group p-3.5 sm:p-5 rounded-2xl bg-white border-2 border-slate-300 hover:border-[#8C2B32]/70 shadow-[0_4px_16px_rgba(15,23,42,0.04)] hover:shadow-[0_12px_24px_rgba(140,43,50,0.1)] hover:-translate-y-1 transition-all duration-300">
                <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-[#FDF2F4] border border-[#8C2B32]/20 text-[#8C2B32] flex items-center justify-center mb-2.5 sm:mb-3 group-hover:scale-105 group-hover:bg-[#8C2B32] group-hover:text-white transition-all duration-300 [&>svg]:w-4 [&>svg]:h-4 sm:[&>svg]:w-5 sm:[&>svg]:h-5">
                  <Gem className="w-5 h-5" />
                </div>
                <h4 className="text-xs sm:text-sm font-bold text-[#0F172A] group-hover:text-[#8C2B32] transition-colors mb-1">Quality Focused</h4>
                <p className="text-[11px] sm:text-xs text-slate-500 group-hover:text-slate-600 leading-relaxed transition-colors">
                  Clean, production-ready code built to enterprise audit standards.
                </p>
              </div>

              {/* Benefit 2 */}
              <div className="group p-3.5 sm:p-5 rounded-2xl bg-white border-2 border-slate-300 hover:border-[#8C2B32]/70 shadow-[0_4px_16px_rgba(15,23,42,0.04)] hover:shadow-[0_12px_24px_rgba(140,43,50,0.1)] hover:-translate-y-1 transition-all duration-300">
                <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-[#FDF2F4] border border-[#8C2B32]/20 text-[#8C2B32] flex items-center justify-center mb-2.5 sm:mb-3 group-hover:scale-105 group-hover:bg-[#8C2B32] group-hover:text-white transition-all duration-300 [&>svg]:w-4 [&>svg]:h-4 sm:[&>svg]:w-5 sm:[&>svg]:h-5">
                  <Clock className="w-5 h-5" />
                </div>
                <h4 className="text-xs sm:text-sm font-bold text-[#0F172A] group-hover:text-[#8C2B32] transition-colors mb-1">On-Time Delivery</h4>
                <p className="text-[11px] sm:text-xs text-slate-500 group-hover:text-slate-600 leading-relaxed transition-colors">
                  Clear sprint milestones, transparent progress, and strict deadlines.
                </p>
              </div>

              {/* Benefit 3 */}
              <div className="group p-3.5 sm:p-5 rounded-2xl bg-white border-2 border-slate-300 hover:border-[#8C2B32]/70 shadow-[0_4px_16px_rgba(15,23,42,0.04)] hover:shadow-[0_12px_24px_rgba(140,43,50,0.1)] hover:-translate-y-1 transition-all duration-300">
                <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-[#FDF2F4] border border-[#8C2B32]/20 text-[#8C2B32] flex items-center justify-center mb-2.5 sm:mb-3 group-hover:scale-105 group-hover:bg-[#8C2B32] group-hover:text-white transition-all duration-300 [&>svg]:w-4 [&>svg]:h-4 sm:[&>svg]:w-5 sm:[&>svg]:h-5">
                  <Users className="w-5 h-5" />
                </div>
                <h4 className="text-xs sm:text-sm font-bold text-[#0F172A] group-hover:text-[#8C2B32] transition-colors mb-1">Long Term Partnership</h4>
                <p className="text-[11px] sm:text-xs text-slate-500 group-hover:text-slate-600 leading-relaxed transition-colors">
                  Post-launch support and ongoing architectural scaling.
                </p>
              </div>
            </div>

            {/* CTA Button */}
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 sm:px-7 sm:py-3.5 rounded-full text-xs sm:text-base font-semibold text-white bg-[#8C2B32] hover:bg-[#731F25] active:scale-95 shadow-[0_8px_24px_rgba(140,43,50,0.25)] hover:shadow-[0_12px_28px_rgba(140,43,50,0.35)] transition-all duration-300 group"
            >
              <span>Let’s Build Together</span>
              <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>

          </div>

        </div>
      </div>
    </section>
  );
};
