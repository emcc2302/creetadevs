import React, { useEffect, useRef } from 'react';
import { MailIcon, MapPinIcon } from './BrandIcons';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ContactForm } from './ContactForm';
import { ContactAtmosphericWaves } from './ContactAtmosphericWaves';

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
      className="py-6 sm:py-12 md:pt-16 md:pb-24 bg-[#FBFBFB] relative isolate overflow-hidden"
    >
      {/* Organic Flowing Atmospheric Waves & Pearls in Contact */}
      <ContactAtmosphericWaves />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-stretch">
          
          {/* Left Column: Contact Information */}
          <div
            ref={leftColRef}
            className="lg:col-span-5 flex flex-col items-start"
          >
            {/* Eyebrow */}
            <div className="font-subheading inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FDF2F4] border border-[#8C2B32]/15 text-[#8C2B32] text-[11px] sm:text-xs font-bold tracking-wider uppercase mb-3 sm:mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[#8C2B32]" />
              <span>LET’S WORK TOGETHER</span>
            </div>

            {/* Headline */}
            <h2 className="font-heading text-2xl sm:text-4xl lg:text-[44px] font-extrabold text-[#0F172A] tracking-tight leading-tight mb-3 sm:mb-5">
              Have a Project<br />
              <span className="text-[#8C2B32]">in Mind?</span>
            </h2>

            {/* Supporting description */}
            <p className="font-subheading text-xs sm:text-base text-slate-600 leading-relaxed mb-6 sm:mb-10 max-w-md">
              Tell us about your idea and we’ll get back to you directly via email. Whether you need a full smart contract audit, custom DApp, or high-throughput enterprise platform, our engineers are ready.
            </p>

            {/* Contact Details Cards */}
            <div className="flex flex-col gap-3 sm:gap-5 w-full max-w-md mb-6 lg:mb-0">
              {/* Email Card */}
              <a
                href={`mailto:${import.meta.env.VITE_CONTACT_EMAIL || 'info@creetadevs.com'}`}
                className="flex items-start gap-3 sm:gap-4 p-3 sm:p-4 rounded-2xl bg-white border border-slate-200/80 hover:border-[#8C2B32]/40 shadow-2xs hover:shadow-sm transition-all group"
              >
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-[#8C2B32] text-white flex items-center justify-center shrink-0 shadow-xs [&>svg]:w-4.5 [&>svg]:h-4.5 sm:[&>svg]:w-5 sm:[&>svg]:h-5">
                  <MailIcon className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-sm sm:text-base font-bold text-[#0F172A] group-hover:text-[#8C2B32] transition-colors">
                    {import.meta.env.VITE_CONTACT_EMAIL || 'info@creetadevs.com'}
                  </span>
                  <p className="font-subheading text-[11px] sm:text-xs text-slate-500 mt-0.5">
                    We usually reply within 24 hours.
                  </p>
                </div>
              </a>

              {/* WhatsApp Connect Card */}
              <a
                href="https://wa.me/918328796973"
                target="_blank"
                rel="noreferrer"
                className="flex items-start gap-3 sm:gap-4 p-3 sm:p-4 rounded-2xl bg-white border border-slate-200/80 hover:border-[#8C2B32]/40 shadow-2xs hover:shadow-sm transition-all group"
              >
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-[#8C2B32] text-white flex items-center justify-center shrink-0 shadow-xs">
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.375c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2Zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.531.078-1.203.109-1.938-.125-.453-.141-1.031-.328-1.766-.656-3.109-1.344-5.141-4.469-5.297-4.672-.156-.203-1.266-1.688-1.266-3.219s.797-2.281 1.078-2.594c.281-.312.609-.391.813-.391s.406 0 .578.016c.188.016.438-.078.688.516.25.609.859 2.094.938 2.25.078.156.125.344.031.547-.094.203-.141.328-.281.5-.141.172-.297.391-.422.516-.141.141-.297.297-.125.594.172.297.766 1.266 1.641 2.047 1.125 1 2.078 1.313 2.375 1.453.297.141.469.125.641-.078.172-.203.75-.875.953-1.172.203-.297.406-.25.672-.141.266.109 1.719.813 2.016.953.297.141.484.219.563.344.078.125.078.734-.172 1.438Z" />
                  </svg>
                </div>
                <div>
                  <span className="text-sm sm:text-base font-bold text-[#0F172A] group-hover:text-[#8C2B32] transition-colors">
                    +91 8328796973
                  </span>
                  <p className="font-subheading text-[11px] sm:text-xs text-slate-500 mt-0.5">
                    Chat with us directly on WhatsApp.
                  </p>
                </div>
              </a>

              {/* Location Card */}
              <div className="flex items-start gap-3 sm:gap-4 p-3 sm:p-4 rounded-2xl bg-white border border-slate-200/80 shadow-2xs">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-[#8C2B32] text-white flex items-center justify-center shrink-0 shadow-xs [&>svg]:w-4.5 [&>svg]:h-4.5 sm:[&>svg]:w-5 sm:[&>svg]:h-5">
                  <MapPinIcon className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-sans text-sm sm:text-base font-bold text-[#0F172A]">
                    Kolkata, India
                  </h4>
                  <p className="font-subheading text-[11px] sm:text-xs text-slate-500 mt-0.5">
                    Available for global projects & remote collaboration.
                  </p>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Contact Form */}
          <div
            ref={rightColRef}
            className="lg:col-span-7 w-full flex"
          >
            <ContactForm />
          </div>

        </div>
      </div>

      {/* Visual 3D Wave Separator separating Contact from Footer */}
      <div className="absolute -bottom-1 left-0 right-0 w-full overflow-hidden leading-none pointer-events-none z-20">
        <svg
          viewBox="0 0 1440 120"
          fill="none"
          preserveAspectRatio="none"
          className="w-full h-14 sm:h-20 md:h-24"
        >
          <defs>
            <filter id="contactFooterWaveShadow" x="-5%" y="-20%" width="110%" height="150%">
              <feDropShadow dx="0" dy="-6" stdDeviation="8" floodColor="#8C2B32" floodOpacity="0.08" />
            </filter>
            <linearGradient id="contactFooterWaveGrad" x1="0%" y1="0%" x2="100%" y2="50%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.9" />
              <stop offset="35%" stopColor="#FFF0F3" stopOpacity="0.75" />
              <stop offset="70%" stopColor="#FCE4EA" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#F8CBD5" stopOpacity="0.45" />
            </linearGradient>
          </defs>

          {/* Under-layer pearlescent wave fold for organic depth */}
          <path
            d="M0,38 C300,5 640,75 980,28 C1180,-2 1340,50 1440,32 L1440,120 L0,120 Z"
            fill="url(#contactFooterWaveGrad)"
            filter="url(#contactFooterWaveShadow)"
          />
          {/* Wave Accent Highlight Line */}
          <path
            d="M0,38 C300,5 640,75 980,28 C1180,-2 1340,50 1440,32"
            stroke="rgba(255, 255, 255, 0.95)"
            strokeWidth="2.5"
            fill="none"
          />

          {/* Main Solid Wave Fill matching Footer background color (#FAFBFD) */}
          <path
            d="M0,52 C340,18 680,88 1020,38 C1200,10 1360,60 1440,44 L1440,120 L0,120 Z"
            fill="#FAFBFD"
          />
          {/* Subtle 3D Crest Shadow Line */}
          <path
            d="M0,52 C340,18 680,88 1020,38 C1200,10 1360,60 1440,44"
            stroke="rgba(140,43,50,0.08)"
            strokeWidth="2"
            fill="none"
          />
        </svg>
      </div>
    </section>
  );
};
