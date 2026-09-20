import React, { useEffect, useRef } from 'react';
import { Mail, MapPin, Sparkles } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ContactForm } from './ContactForm';

gsap.registerPlugin(ScrollTrigger);

export const Contact: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const leftColRef = useRef<HTMLDivElement>(null);
  const rightColRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      if (leftColRef.current) {
        gsap.fromTo(
          leftColRef.current,
          { y: 30, opacity: 0 },
          {
            y: 0,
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

      if (rightColRef.current) {
        gsap.fromTo(
          rightColRef.current,
          { scale: 0.98, opacity: 0 },
          {
            scale: 1,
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
      id="contact"
      ref={sectionRef}
      className="py-12 sm:py-20 md:py-28 bg-[#FBFBFB] relative overflow-hidden font-['Manrope']"
    >
      {/* Subtle ambient lighting */}
      <div className="absolute bottom-10 left-1/4 w-80 h-80 bg-[#8C2B32]/5 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start">
          
          {/* Left Column: Contact Information */}
          <div
            ref={leftColRef}
            className="lg:col-span-5 flex flex-col items-start pt-2 sm:pt-4"
          >
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FDF2F4] border border-[#8C2B32]/15 text-[#8C2B32] text-[11px] sm:text-xs font-bold tracking-wider uppercase mb-3 sm:mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              <span>LET’S WORK TOGETHER</span>
            </div>

            {/* Headline */}
            <h2 className="text-2xl sm:text-4xl lg:text-[44px] font-extrabold text-[#0F172A] tracking-tight leading-tight mb-3 sm:mb-5">
              Have a Project<br />
              <span className="text-[#8C2B32]">in Mind?</span>
            </h2>

            {/* Supporting description */}
            <p className="text-xs sm:text-base text-slate-600 leading-relaxed mb-6 sm:mb-10 max-w-md">
              Tell us about your idea and we’ll get back to you directly via email. Whether you need a full smart contract audit, custom DApp, or high-throughput enterprise platform, our engineers are ready.
            </p>

            {/* Contact Details Cards */}
            <div className="flex flex-col gap-3 sm:gap-5 w-full max-w-md mb-6 lg:mb-0">
              {/* Email Card */}
              <div className="flex items-start gap-3 sm:gap-4 p-3 sm:p-4 rounded-2xl bg-white border border-slate-200/80 shadow-2xs">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-[#8C2B32] text-white flex items-center justify-center shrink-0 shadow-xs [&>svg]:w-4.5 [&>svg]:h-4.5 sm:[&>svg]:w-5 sm:[&>svg]:h-5">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <a
                    href="mailto:hello@creetadevs.com"
                    className="text-sm sm:text-base font-bold text-[#0F172A] hover:text-[#8C2B32] transition-colors"
                  >
                    hello@creetadevs.com
                  </a>
                  <p className="text-[11px] sm:text-xs text-slate-500 mt-0.5">
                    We usually reply within 24 hours.
                  </p>
                </div>
              </div>

              {/* Location Card */}
              <div className="flex items-start gap-3 sm:gap-4 p-3 sm:p-4 rounded-2xl bg-white border border-slate-200/80 shadow-2xs">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-[#8C2B32] text-white flex items-center justify-center shrink-0 shadow-xs [&>svg]:w-4.5 [&>svg]:h-4.5 sm:[&>svg]:w-5 sm:[&>svg]:h-5">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm sm:text-base font-bold text-[#0F172A]">
                    Kolkata, India
                  </h4>
                  <p className="text-[11px] sm:text-xs text-slate-500 mt-0.5">
                    Available for global projects & remote collaboration.
                  </p>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Contact Form */}
          <div
            ref={rightColRef}
            className="lg:col-span-7 w-full"
          >
            <ContactForm />
          </div>

        </div>
      </div>
    </section>
  );
};
