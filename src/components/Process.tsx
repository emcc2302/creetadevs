import React, { useEffect, useRef, useState } from 'react';
import {
  CheckIcon,
  DevelopIcon,
  DiscussIcon,
  LaunchIcon,
  PlanIcon,
} from './BrandIcons';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Pearl } from './Pearl';

gsap.registerPlugin(ScrollTrigger);

interface ProcessPhase {
  id: string;
  name: string;
  cadence: string;
  deliverableTitle: string;
  description: string;
  highlights: string[];
  icon: React.ReactNode;
}

const phases: ProcessPhase[] = [
  {
    id: 'discuss',
    name: 'Discuss',
    cadence: 'Discovery · Day 1–2',
    deliverableTitle: 'Discovery Brief & Scope Lock',
    description:
      'We listen to your vision, map core user journeys, and align on technical requirements before writing a single line of code.',
    highlights: [
      'Business goals & KPI alignment',
      'User flows & feature scope',
      'Tech & chain architecture fit',
    ],
    icon: <DiscussIcon className="w-4 h-4 sm:w-5 sm:h-5" />,
  },
  {
    id: 'plan',
    name: 'Plan',
    cadence: 'Blueprint · Week 1',
    deliverableTitle: 'Architecture & Sprint Blueprint',
    description:
      'Clear system architecture, database schemas, interactive UI wireframes, and sprint milestones with transparent timelines.',
    highlights: [
      'Interactive UI/UX flows',
      'API, DB & contract schemas',
      'Milestone roadmap & SLA',
    ],
    icon: <PlanIcon className="w-4 h-4 sm:w-5 sm:h-5" />,
  },
  {
    id: 'develop',
    name: 'Develop',
    cadence: 'Build · Agile Sprints',
    deliverableTitle: 'Production Code & Staging Builds',
    description:
      'Test-driven engineering, audited smart contracts, weekly live demos, and continuous integration staging previews.',
    highlights: [
      'Weekly live staging builds',
      'Unit & smart contract tests',
      'Code reviews & optimization',
    ],
    icon: <DevelopIcon className="w-4 h-4 sm:w-5 sm:h-5" />,
  },
  {
    id: 'launch',
    name: 'Launch',
    cadence: 'Ship · Zero-Downtime',
    deliverableTitle: 'Live Production & Scale Support',
    description:
      'Final security verification, cloud edge deployment, live telemetry monitoring, and ongoing engineering support as you grow.',
    highlights: [
      'Zero-downtime deployment',
      'SSL & uptime monitoring',
      'Post-launch scaling support',
    ],
    icon: <LaunchIcon className="w-4 h-4 sm:w-5 sm:h-5" />,
  },
];

export const Process: React.FC = () => {
  const [reachedStep, setReachedStep] = useState<number>(() =>
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ? phases.length - 1
      : 0
  );

  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const progressBeamRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    const section = sectionRef.current;
    const timeline = timelineRef.current;
    const beam = progressBeamRef.current;
    if (!section || !timeline || !beam) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      gsap.set(beam, { scaleY: 1 });
      return;
    }

    const ctx = gsap.context(() => {
      if (headerRef.current) {
        gsap.fromTo(
          headerRef.current,
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 88%',
              once: true,
            },
          }
        );
      }

      // Smoothly scrub the vertical progress beam as the user scrolls through the timeline
      gsap.fromTo(
        beam,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: timeline,
            start: 'top 68%',
            end: 'bottom 68%',
            scrub: 0.45,
          },
        }
      );

      // Reveal cards and update active milestone cleanly with scroll direction
      itemRefs.current.forEach((el, idx) => {
        if (!el) return;
        const card = el.querySelector('.process-milestone-card');
        if (card) {
          gsap.fromTo(
            card,
            { y: 28, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.65,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: el,
                start: 'top 86%',
                once: true,
              },
            }
          );
        }

        ScrollTrigger.create({
          trigger: el,
          start: 'top 68%',
          end: 'bottom 68%',
          onEnter: () => setReachedStep((prev) => Math.max(prev, idx)),
          onEnterBack: () => setReachedStep(idx),
          onLeaveBack: () => {
            if (idx > 0) setReachedStep(idx - 1);
          },
        });
      });
    }, section);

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
      ref={sectionRef}
      id="process"
      className="py-12 sm:py-16 md:py-24 relative isolate bg-[#FBFBFB] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div
          ref={headerRef}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 sm:mb-16"
        >
          <div>
            <div className="font-subheading inline-flex items-center px-3 py-1 rounded-full bg-[#FDF2F4] border border-[#8C2B32]/20 text-[#8C2B32] text-[11px] sm:text-xs font-bold tracking-wider uppercase mb-2.5 sm:mb-3">
              OUR PROCESS
            </div>

            <h2 className="font-heading text-2xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight">
              From Idea to <span className="text-[#8C2B32]">Launch</span>
            </h2>
          </div>

          <p className="font-subheading text-xs sm:text-sm text-slate-600 max-w-sm leading-relaxed">
            A transparent, milestone-driven workflow that moves with clarity from initial discovery to production scale.
          </p>
        </div>

        {/* Scroll-Driven Timeline (Left-aligned on mobile, Alternating Left/Right on desktop) */}
        <div ref={timelineRef} className="relative max-w-5xl mx-auto">
          {/* Decorative Pearl */}
          <div className="absolute -top-10 -right-4 sm:-right-8 -z-10 pointer-events-none hidden md:block">
            <Pearl
              size={68}
              floatDelay={0.4}
              floatDuration={5.2}
              floatDistance={12}
            />
          </div>

          {/* Vertical Spine Track */}
          <div
            aria-hidden="true"
            className="absolute top-6 bottom-6 left-4 sm:left-5 lg:left-1/2 lg:-translate-x-1/2 w-[3px] bg-slate-200/90 rounded-full overflow-hidden z-0"
          >
            <div
              ref={progressBeamRef}
              className="w-full h-full origin-top bg-gradient-to-b from-[#8C2B32] via-[#B83844] to-[#8C2B32] rounded-full will-change-transform"
              style={{ transform: 'scaleY(0)' }}
            />
          </div>

          {/* Milestones */}
          <div className="space-y-6 sm:space-y-8 lg:space-y-12 relative z-10">
            {phases.map((phase, idx) => {
              const isLeftCard = idx % 2 === 0;
              const isActive = reachedStep === idx;
              const isCompleted = reachedStep > idx;
              const isReached = reachedStep >= idx;

              return (
                <div
                  key={phase.id}
                  ref={(el) => {
                    itemRefs.current[idx] = el;
                  }}
                  className="relative pl-12 sm:pl-14 lg:pl-0 lg:grid lg:grid-cols-2 lg:gap-16 lg:items-center"
                >
                  {/* Center / Left Spine Node */}
                  <div
                    aria-hidden="true"
                    className={`absolute left-4 sm:left-5 lg:left-1/2 top-7 lg:top-1/2 -translate-x-1/2 lg:-translate-y-1/2 z-20 w-8 h-8 sm:w-9 sm:h-9 rounded-full border-2 flex items-center justify-center transition-all duration-400 ${
                      isActive
                        ? 'bg-[#8C2B32] border-white text-white ring-4 ring-[#8C2B32]/20 scale-110 shadow-[0_6px_18px_rgba(140,43,50,0.3)]'
                        : isCompleted
                        ? 'bg-[#8C2B32] border-white text-white shadow-sm'
                        : 'bg-white border-slate-300 text-slate-400'
                    }`}
                  >
                    {isCompleted ? (
                      <CheckIcon className="w-4 h-4" />
                    ) : (
                      <span
                        className={`w-2.5 h-2.5 rounded-full transition-colors duration-300 ${
                          isActive ? 'bg-white' : 'bg-slate-300'
                        }`}
                      />
                    )}
                  </div>

                  {/* Desktop Horizontal Connector Arm */}
                  <div
                    aria-hidden="true"
                    className={`hidden lg:block absolute top-1/2 -translate-y-1/2 h-[2px] w-8 transition-colors duration-400 ${
                      isLeftCard ? 'right-1/2 mr-4' : 'left-1/2 ml-4'
                    } ${isReached ? 'bg-[#8C2B32]/65' : 'bg-slate-200'}`}
                  />

                  {/* Opposing Side Cadence Callout (Desktop Only) */}
                  <div
                    className={`hidden lg:flex flex-col justify-center ${
                      isLeftCard
                        ? 'lg:col-start-2 lg:items-start lg:pl-6'
                        : 'lg:col-start-1 lg:row-start-1 lg:items-end lg:pr-6 text-right'
                    }`}
                  >
                    <span
                      className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold border transition-all duration-400 ${
                        isActive
                          ? 'bg-[#FDF2F4] border-[#8C2B32]/30 text-[#8C2B32] shadow-xs'
                          : isReached
                          ? 'bg-white border-slate-200 text-[#0F172A]'
                          : 'bg-white/60 border-slate-200/70 text-slate-400'
                      }`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          isActive ? 'bg-[#8C2B32]' : isCompleted ? 'bg-emerald-500' : 'bg-slate-300'
                        }`}
                      />
                      {phase.cadence}
                    </span>
                    <p
                      className={`mt-2 text-xs font-semibold transition-colors duration-300 ${
                        isReached ? 'text-slate-600' : 'text-slate-400'
                      }`}
                    >
                      {phase.deliverableTitle}
                    </p>
                  </div>

                  {/* Milestone Card (Alternates Left/Right on Desktop, Same Side on Mobile) */}
                  <div
                    className={`process-milestone-card ${
                      isLeftCard
                        ? 'lg:col-start-1 lg:row-start-1 lg:pr-4'
                        : 'lg:col-start-2 lg:pl-4'
                    }`}
                  >
                    <div
                      className={`group rounded-2xl sm:rounded-3xl bg-white border p-5 sm:p-6 transition-all duration-400 ${
                        isActive
                          ? 'border-[#8C2B32]/55 shadow-[0_18px_40px_rgba(140,43,50,0.12)] -translate-y-0.5'
                          : isCompleted
                          ? 'border-[#8C2B32]/25 shadow-[0_8px_24px_rgba(15,23,42,0.04)]'
                          : 'border-slate-200/90 shadow-[0_4px_16px_rgba(15,23,42,0.03)] hover:border-[#8C2B32]/35'
                      }`}
                    >
                      {/* Card Header */}
                      <div className="flex items-start justify-between gap-3 mb-3.5">
                        <div className="flex items-center gap-3">
                          <div
                            className={`w-10 h-10 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center shrink-0 transition-all duration-300 ${
                              isActive
                                ? 'bg-[#8C2B32] text-white shadow-[0_6px_16px_rgba(140,43,50,0.28)]'
                                : isCompleted
                                ? 'bg-[#FDF2F4] border border-[#8C2B32]/20 text-[#8C2B32]'
                                : 'bg-slate-50 border border-slate-200 text-slate-500'
                            }`}
                          >
                            {phase.icon}
                          </div>
                          <div>
                            <h3
                              className={`font-heading text-base sm:text-lg font-extrabold tracking-tight transition-colors duration-300 ${
                                isActive ? 'text-[#8C2B32]' : 'text-[#0F172A]'
                              }`}
                            >
                              {phase.name}
                            </h3>
                            <p className="text-[11px] font-semibold text-slate-400 lg:hidden">
                              {phase.cadence}
                            </p>
                          </div>
                        </div>

                        <span
                          className={`px-2.5 py-1 rounded-full text-[11px] font-bold transition-colors duration-300 ${
                            isActive
                              ? 'bg-[#FDF2F4] text-[#8C2B32]'
                              : isCompleted
                              ? 'bg-emerald-50 text-emerald-700'
                              : 'bg-slate-100 text-slate-500'
                          }`}
                        >
                          {isActive ? 'In Focus' : isCompleted ? 'Completed' : 'Milestone'}
                        </span>
                      </div>

                      {/* Description */}
                      <p className="font-subheading text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
                        {phase.description}
                      </p>

                      {/* Deliverable Highlight Pills */}
                      <div className="flex flex-wrap gap-1.5 pt-3 border-t border-slate-100">
                        {phase.highlights.map((highlight) => (
                          <span
                            key={highlight}
                            className={`px-2.5 py-1 rounded-full text-[11px] font-semibold border transition-colors duration-300 ${
                              isReached
                                ? 'bg-[#FDF2F4]/80 border-[#8C2B32]/15 text-[#8C2B32]'
                                : 'bg-slate-50 border-slate-200/80 text-slate-600'
                            }`}
                          >
                            {highlight}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom Atmospheric Waves */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 right-0 h-48 overflow-hidden pointer-events-none z-0 select-none"
      >
        <div className="absolute -bottom-8 left-[15%] w-[480px] h-[200px] bg-[#E8AAB5]/18 rounded-full blur-3xl" />
        <div className="absolute -bottom-12 right-[10%] w-[520px] h-[240px] bg-[#FFF2F4]/70 rounded-full blur-2xl" />

        <svg
          viewBox="0 0 1440 200"
          fill="none"
          preserveAspectRatio="none"
          className="w-full h-full absolute inset-0 opacity-80"
        >
          <path
            d="M0,80 C360,140 720,40 1080,110 C1260,145 1380,120 1440,90 L1440,200 L0,200 Z"
            fill="url(#processWaveGrad)"
          />
          <defs>
            <linearGradient
              id="processWaveGrad"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.8" />
              <stop offset="40%" stopColor="#FFF4F6" stopOpacity="0.65" />
              <stop offset="75%" stopColor="#FDE3E8" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#F9CAD4" stopOpacity="0.35" />
            </linearGradient>
          </defs>
        </svg>

        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-b from-transparent to-[#FBFBFB]" />
      </div>
    </section>
  );
};
