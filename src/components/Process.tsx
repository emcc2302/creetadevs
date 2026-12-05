import React, { useEffect, useRef, useState } from 'react';
import {
  MessageSquare,
  FileText,
  Code2,
  Send,
  ArrowRight,
  Loader2,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Pearl } from './Pearl';

gsap.registerPlugin(ScrollTrigger);

interface ProcessStep {
  num: string;
  name: string;
  description: string;
  processingLabel: string;
  icon: React.ReactNode;
}

const steps: ProcessStep[] = [
  {
    num: '01',
    name: 'Discuss',
    description:
      'We listen to your vision, define product goals, and clarify core specifications.',
    processingLabel: 'Gathering goals...',
    icon: <MessageSquare className="w-4 h-4" />,
  },
  {
    num: '02',
    name: 'Plan',
    description:
      'Architecture blueprints, technical scoping, UX wireframes, and sprint roadmaps.',
    processingLabel: 'Synthesizing architecture...',
    icon: <FileText className="w-4 h-4" />,
  },
  {
    num: '03',
    name: 'Develop',
    description:
      'Agile sprints, test-driven smart contracts, clean code, and continuous integration.',
    processingLabel: 'Compiling code & smart contracts...',
    icon: <Code2 className="w-4 h-4" />,
  },
  {
    num: '04',
    name: 'Launch',
    description:
      'Production deployment, security audits, stress testing, and ongoing scaling support.',
    processingLabel: 'Deploying to live environment!',
    icon: <Send className="w-4 h-4" />,
  },
];

export const Process: React.FC = () => {
  const [activeStep, setActiveStep] = useState<number>(0);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [isCelebrated, setIsCelebrated] = useState<boolean>(false);

  const [segmentProgress, setSegmentProgress] = useState<
    [number, number, number]
  >([0, 0, 0]);

  const sectionRef = useRef<HTMLElement>(null);
  const confettiCanvasRef = useRef<HTMLCanvasElement>(null);

  // Prevent animation from running more than once
  const hasStartedRef = useRef(false);

  // Keep track of every timeout so they can all be cleaned up
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  const addTimer = (callback: () => void, delay: number) => {
    const timer = setTimeout(callback, delay);
    timersRef.current.push(timer);
    return timer;
  };

  const clearAllTimers = () => {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
  };

  // --------------------------------------------------
  // Confetti
  // --------------------------------------------------

  const fireConfetti = () => {
    const canvas = confettiCanvasRef.current;

    if (!canvas) return;

    const ctx = canvas.getContext('2d');

    if (!ctx) return;

    canvas.width = canvas.parentElement?.clientWidth || 900;
    canvas.height = canvas.parentElement?.clientHeight || 450;

    const particles: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      color: string;
      size: number;
      rotation: number;
      vRot: number;
      shape: 'rect' | 'circle';
    }> = [];

    const colors = [
      '#8C2B32',
      '#B83844',
      '#10B981',
      '#F59E0B',
      '#3B82F6',
      '#EC4899',
      '#0F172A',
    ];

    const originX = canvas.width * 0.9;
    const originY = 140;

    for (let i = 0; i < 90; i++) {
      const angle = Math.random() * Math.PI * 1.8 - Math.PI * 0.9;
      const speed = Math.random() * 8 + 4;

      particles.push({
        x: originX,
        y: originY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 3,
        color: colors[Math.floor(Math.random() * colors.length)],
        size: Math.random() * 7 + 4,
        rotation: Math.random() * 360,
        vRot: (Math.random() - 0.5) * 12,
        shape: Math.random() > 0.4 ? 'rect' : 'circle',
      });
    }

    let opacity = 1;

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;

        p.vy += 0.22;
        p.vx *= 0.98;
        p.rotation += p.vRot;

        ctx.save();

        ctx.translate(p.x, p.y);
        ctx.rotate((p.rotation * Math.PI) / 180);
        ctx.globalAlpha = Math.max(0, opacity);
        ctx.fillStyle = p.color;

        if (p.shape === 'rect') {
          ctx.fillRect(
            -p.size / 2,
            -p.size / 2,
            p.size,
            p.size * 0.6
          );
        } else {
          ctx.beginPath();
          ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.restore();
      });

      opacity -= 0.009;

      if (opacity > 0) {
        requestAnimationFrame(render);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    };

    render();
  };

  // --------------------------------------------------
  // Process Animation
  // --------------------------------------------------

  const runSequence = () => {
    // Safety guard — never allow it to start twice
    if (hasStartedRef.current) return;

    hasStartedRef.current = true;

    clearAllTimers();

    setIsCelebrated(false);
    setIsProcessing(false);

    setActiveStep(0);
    setSegmentProgress([0, 0, 0]);

    // -----------------------------------------------
    // STEP 1 — Discuss
    // -----------------------------------------------

    addTimer(() => {
      // Fill first connector
      setSegmentProgress([100, 0, 0]);

      // Wait for connector to reach Plan
      addTimer(() => {
        setActiveStep(1);
        setIsProcessing(true);

        // -------------------------------------------
        // STEP 2 — Plan processing
        // -------------------------------------------

        addTimer(() => {
          setIsProcessing(false);

          // Fill second connector
          setSegmentProgress([100, 100, 0]);

          // Wait for connector to reach Develop
          addTimer(() => {
            setActiveStep(2);
            setIsProcessing(true);

            // ---------------------------------------
            // STEP 3 — Develop processing
            // ---------------------------------------

            addTimer(() => {
              setIsProcessing(false);

              // Fill third connector
              setSegmentProgress([100, 100, 100]);

              // Wait for connector to reach Launch
              addTimer(() => {
                setActiveStep(3);
                setIsProcessing(false);
                setIsCelebrated(true);

                fireConfetti();

                // IMPORTANT:
                // No runSequence() here.
                // Animation ends permanently.
              }, 800);
            }, 1200);
          }, 800);
        }, 800);
      }, 800);
    }, 1200);
  };

  // --------------------------------------------------
  // ScrollTrigger
  // --------------------------------------------------

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const trigger = ScrollTrigger.create({
      trigger: section,

      // Start when the top of the section reaches
      // roughly 75% down the viewport.
      start: 'top 75%',

      // Critical:
      // ScrollTrigger will only fire once.
      once: true,

      onEnter: () => {
        runSequence();
      },
    });

    return () => {
      trigger.kill();
      clearAllTimers();
    };
  }, []);

  // --------------------------------------------------
  // Render
  // --------------------------------------------------

  return (
    <section
      ref={sectionRef}
      id="process"
      className="py-12 sm:py-16 md:py-24 relative isolate bg-[#FBFBFB] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 sm:mb-14">
          <div>
            <div className="font-subheading inline-flex items-center px-3 py-1 rounded-full bg-[#FDF2F4] border border-[#8C2B32]/20 text-[#8C2B32] text-[11px] sm:text-xs font-bold tracking-wider uppercase mb-2.5 sm:mb-3">
              OUR PROCESS
            </div>

            <h2 className="font-heading text-2xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight">
              From Idea to Launch
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
            <p className="font-subheading text-xs sm:text-sm text-slate-600 max-w-sm leading-relaxed">
              A simple, transparent and automated milestone process to bring
              your ideas to life.
            </p>
          </div>
        </div>

        {/* Timeline */}
        <div className="relative mt-4">

          {/* Confetti */}
          <canvas
            ref={confettiCanvasRef}
            className="absolute inset-0 w-full h-full pointer-events-none z-30"
          />

          {/* Pearl */}
          <div className="absolute -top-10 -right-4 sm:-right-6 -z-10 pointer-events-none hidden md:block">
            <Pearl
              size={72}
              floatDelay={0.4}
              floatDuration={5.2}
              floatDistance={12}
            />
          </div>

          {/* ---------------------------------------- */}
          {/* Desktop */}
          {/* ---------------------------------------- */}

          <div className="hidden lg:flex items-center justify-between w-full relative z-10">

            {steps.map((step, idx) => {
              const isActive = activeStep === idx;
              const isPast = activeStep > idx;
              const isCurrentProcessing = isActive && isProcessing;
              const isStepCelebrated = idx === 3 && isCelebrated;

              const connectorIndex = idx;
              const isConnectorVisible = idx < 3;

              const progressVal =
                connectorIndex < 3
                  ? segmentProgress[connectorIndex]
                  : 0;

              const isConnectorFilling =
                progressVal > 0 && progressVal < 100;

              const isConnectorFilled =
                progressVal === 100;

              return (
                <React.Fragment key={step.num}>

                  {/* Step Card */}
                  <div
                    onClick={() => {
                      setActiveStep(idx);

                      const newProg: [number, number, number] = [
                        idx > 0 ? 100 : 0,
                        idx > 1 ? 100 : 0,
                        idx > 2 ? 100 : 0,
                      ];

                      setSegmentProgress(newProg);
                    }}
                    className={`cursor-pointer group flex flex-col items-center text-center p-4 rounded-xl bg-white transition-all duration-400 w-[205px] shrink-0 ${
                      isStepCelebrated
                        ? 'border-2 border-[#10B981] shadow-[0_12px_28px_rgba(16,185,129,0.18)] -translate-y-1.5'
                        : isActive
                        ? 'border-2 border-[#8C2B32] shadow-[0_12px_28px_rgba(140,43,50,0.14)] -translate-y-1.5'
                        : isPast
                        ? 'border-2 border-slate-300 shadow-2xs hover:border-[#8C2B32]/50'
                        : 'border-2 border-slate-300 shadow-2xs opacity-80 hover:opacity-100'
                    }`}
                  >

                    {/* Icon */}
                    <div
                      className={`w-11 h-11 rounded-xl flex items-center justify-center mb-3 transition-all duration-300 relative ${
                        isStepCelebrated
                          ? 'bg-[#10B981] text-white ring-4 ring-[#10B981]/25 scale-105'
                          : isActive
                          ? 'bg-[#8C2B32] text-white ring-4 ring-[#8C2B32]/25 scale-105 shadow-sm'
                          : isPast
                          ? 'bg-[#FDF2F4] border border-[#8C2B32]/30 text-[#8C2B32]'
                          : 'bg-slate-50 border border-slate-200 text-slate-500'
                      }`}
                    >
                      {step.icon}

                      {isCurrentProcessing && (
                        <div className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-amber-500 text-white flex items-center justify-center shadow-xs animate-spin">
                          <Loader2 className="w-3 h-3" />
                        </div>
                      )}

                      {isPast && !isActive && (
                        <div className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-[#8C2B32] text-white flex items-center justify-center shadow-xs">
                          <CheckCircle2 className="w-3 h-3" />
                        </div>
                      )}

                      {isStepCelebrated && (
                        <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-amber-400 text-amber-950 flex items-center justify-center shadow-md animate-bounce">
                          <Sparkles className="w-3.5 h-3.5" />
                        </div>
                      )}
                    </div>

                    {/* Number + Title */}
                    <div className="flex items-center gap-1.5 mb-1.5">
                      <span
                        className={`text-xs font-extrabold tracking-wider ${
                          isStepCelebrated
                            ? 'text-[#10B981]'
                            : isActive
                            ? 'text-[#8C2B32]'
                            : 'text-slate-400'
                        }`}
                      >
                        {step.num}
                      </span>

                      <h3
                        className={`font-heading text-sm font-bold ${
                          isStepCelebrated
                            ? 'text-[#10B981]'
                            : isActive
                            ? 'text-[#8C2B32]'
                            : 'text-[#0F172A]'
                        }`}
                      >
                        {step.name}
                      </h3>
                    </div>

                    {/* Description */}
                    <p className="font-subheading text-[11px] text-slate-500 leading-snug max-w-[175px] mb-2.5">
                      {step.description}
                    </p>

                    {/* Status */}
                    <div className="mt-auto w-full pt-2 border-t border-slate-100 flex items-center justify-center min-h-[22px]">

                      {isCurrentProcessing ? (
                        <span className="inline-flex items-center gap-1 text-[10px] font-bold text-amber-600 animate-pulse">
                          <Loader2 className="w-3 h-3 animate-spin" />
                          <span>Processing...</span>
                        </span>
                      ) : isStepCelebrated ? (
                        <span className="inline-flex items-center gap-1 text-[10px] font-extrabold text-[#10B981]">
                          <span>🎉 Launched!</span>
                        </span>
                      ) : isActive ? (
                        <span className="text-[10px] font-bold text-[#8C2B32]">
                          ● Active
                        </span>
                      ) : isPast ? (
                        <span className="text-[10px] font-semibold text-emerald-600">
                          ✓ Completed
                        </span>
                      ) : (
                        <span className="text-[10px] font-medium text-slate-400">
                          Upcoming
                        </span>
                      )}

                    </div>
                  </div>

                  {/* Connector */}
                  {isConnectorVisible && (
                    <div className="flex-1 px-2 flex items-center relative">

                      <div className="w-full h-1 bg-slate-200 rounded-full relative overflow-hidden">

                        <div
                          className="h-full bg-gradient-to-r from-[#8C2B32] via-[#B83844] to-[#8C2B32] rounded-full transition-all duration-800 ease-out"
                          style={{
                            width: `${progressVal}%`,
                          }}
                        />

                      </div>

                      {/* Traveling Arrow */}
                      <div
                        className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 transition-all duration-800 ease-out z-20 pointer-events-none"
                        style={{
                          left: `${Math.min(
                            Math.max(progressVal, 6),
                            94
                          )}%`,
                          opacity:
                            isConnectorFilling ||
                            isConnectorFilled
                              ? 1
                              : 0.4,
                        }}
                      >
                        <div
                          className={`w-6 h-6 rounded-full flex items-center justify-center transition-all duration-300 ${
                            isConnectorFilling
                              ? 'bg-[#8C2B32] text-white shadow-[0_0_12px_rgba(140,43,50,0.8)] scale-110'
                              : isConnectorFilled
                              ? 'bg-[#8C2B32] text-white shadow-xs'
                              : 'bg-slate-200 text-slate-400'
                          }`}
                        >
                          <ArrowRight className="w-3.5 h-3.5" />
                        </div>
                      </div>

                    </div>
                  )}
                </React.Fragment>
              );
            })}

          </div>

          {/* ---------------------------------------- */}
{/* Mobile / Tablet — Vertical Timeline */}
{/* ---------------------------------------- */}

<div className="lg:hidden relative z-10">

  {steps.map((step, idx) => {
    const isActive = activeStep === idx;
    const isPast = activeStep > idx;
    const isCurrentProcessing = isActive && isProcessing;
    const isStepCelebrated = idx === 3 && isCelebrated;

    /*
     * Connector before the current card.
     * Connector 0 = Discuss → Plan
     * Connector 1 = Plan → Develop
     * Connector 2 = Develop → Launch
     */
    const connectorProgress =
      idx > 0 ? segmentProgress[idx - 1] : 0;

    const isConnectorFilling =
      connectorProgress > 0 && connectorProgress < 100;

    const isConnectorFilled =
      connectorProgress === 100;

    return (
      <React.Fragment key={step.num}>

        {/* ------------------------------------ */}
        {/* Connector BEFORE card */}
        {/* ------------------------------------ */}

        {idx > 0 && (
          <div className="relative ml-[19px] h-14 sm:h-16">

            {/* Background Track */}
            <div className="absolute left-1/2 top-0 -translate-x-1/2 w-1 h-full bg-slate-200 rounded-full overflow-hidden">

              {/* Progress */}
              <div
                className="w-full bg-gradient-to-b from-[#8C2B32] via-[#B83844] to-[#8C2B32] rounded-full transition-all duration-800 ease-out"
                style={{
                  height: `${connectorProgress}%`,
                }}
              />

            </div>

            {/* Traveling Arrow */}
            <div
              className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 transition-all duration-800 ease-out z-20 pointer-events-none"
              style={{
                top: `${Math.min(
                  Math.max(connectorProgress, 8),
                  92
                )}%`,
                opacity:
                  isConnectorFilling || isConnectorFilled
                    ? 1
                    : 0.4,
              }}
            >

              <div
                className={`w-7 h-7 rounded-full flex items-center justify-center transition-all duration-300 ${
                  isConnectorFilling
                    ? 'bg-[#8C2B32] text-white shadow-[0_0_12px_rgba(140,43,50,0.8)] scale-110'
                    : isConnectorFilled
                    ? 'bg-[#8C2B32] text-white shadow-sm'
                    : 'bg-slate-200 text-slate-400'
                }`}
              >
                <ArrowRight className="w-3.5 h-3.5 rotate-90" />
              </div>

            </div>
          </div>
        )}

        {/* ------------------------------------ */}
        {/* Step Card */}
        {/* ------------------------------------ */}

        <div className="relative flex items-stretch">

          {/* Timeline Node */}
          <div className="relative w-10 shrink-0 flex justify-center">

            <div
              className={`absolute top-1/2 -translate-y-1/2 w-3.5 h-3.5 rounded-full border-2 border-white z-10 transition-all duration-300 ${
                isStepCelebrated
                  ? 'bg-[#10B981] shadow-[0_0_0_4px_rgba(16,185,129,0.15)]'
                  : isActive
                  ? 'bg-[#8C2B32] shadow-[0_0_0_4px_rgba(140,43,50,0.15)]'
                  : isPast
                  ? 'bg-[#8C2B32]'
                  : 'bg-slate-300'
              }`}
            />

          </div>

          {/* Card */}
          <div
            onClick={() => {
              setActiveStep(idx);

              const newProg: [number, number, number] = [
                idx > 0 ? 100 : 0,
                idx > 1 ? 100 : 0,
                idx > 2 ? 100 : 0,
              ];

              setSegmentProgress(newProg);
            }}
            className={`flex-1 p-4 rounded-xl bg-white border-2 transition-all duration-300 cursor-pointer ${
              isStepCelebrated
                ? 'border-[#10B981] shadow-[0_8px_24px_rgba(16,185,129,0.12)]'
                : isActive
                ? 'border-[#8C2B32] shadow-[0_8px_24px_rgba(140,43,50,0.10)]'
                : isPast
                ? 'border-slate-300'
                : 'border-slate-300'
            }`}
          >

            {/* Card Header */}
            <div className="flex items-center gap-3">

              {/* Icon */}
              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-all duration-300 ${
                  isStepCelebrated
                    ? 'bg-[#10B981] text-white ring-4 ring-[#10B981]/20'
                    : isActive
                    ? 'bg-[#8C2B32] text-white ring-4 ring-[#8C2B32]/15'
                    : isPast
                    ? 'bg-[#FDF2F4] text-[#8C2B32]'
                    : 'bg-slate-50 border border-slate-200 text-slate-500'
                }`}
              >
                {step.icon}

                {isCurrentProcessing && (
                  <div className="absolute" />
                )}
              </div>

              {/* Number + Title */}
              <div className="flex-1">

                <div className="flex items-center gap-1.5">

                  <span
                    className={`text-xs font-extrabold tracking-wider ${
                      isStepCelebrated
                        ? 'text-[#10B981]'
                        : isActive
                        ? 'text-[#8C2B32]'
                        : 'text-slate-400'
                    }`}
                  >
                    {step.num}
                  </span>

                  <h3
                    className={`font-heading text-sm font-bold ${
                      isStepCelebrated
                        ? 'text-[#10B981]'
                        : isActive
                        ? 'text-[#8C2B32]'
                        : 'text-[#0F172A]'
                    }`}
                  >
                    {step.name}
                  </h3>

                </div>

                {/* Processing */}
                {isCurrentProcessing && (
                  <div className="mt-1 flex items-center gap-1 text-[10px] font-bold text-amber-600">
                    <Loader2 className="w-3 h-3 animate-spin" />
                    <span>Processing...</span>
                  </div>
                )}

                {/* Completed */}
                {isPast && !isActive && !isStepCelebrated && (
                  <div className="mt-1 text-[10px] font-semibold text-emerald-600">
                    ✓ Completed
                  </div>
                )}

                {/* Launch */}
                {isStepCelebrated && (
                  <div className="mt-1 text-[10px] font-extrabold text-[#10B981]">
                    🎉 Launched!
                  </div>
                )}

              </div>

              {/* Status Icon */}
              <div className="shrink-0">

                {isCurrentProcessing && (
                  <div className="w-6 h-6 rounded-full bg-amber-500 text-white flex items-center justify-center animate-spin">
                    <Loader2 className="w-3 h-3" />
                  </div>
                )}

                {isPast && !isActive && !isStepCelebrated && (
                  <div className="w-6 h-6 rounded-full bg-[#8C2B32] text-white flex items-center justify-center">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                  </div>
                )}

                {isStepCelebrated && (
                  <div className="w-7 h-7 rounded-full bg-amber-400 text-amber-950 flex items-center justify-center shadow-md animate-bounce">
                    <Sparkles className="w-3.5 h-3.5" />
                  </div>
                )}

              </div>

            </div>

            {/* Description */}
            <p className="font-subheading mt-3 text-[11px] sm:text-xs text-slate-500 leading-relaxed">
              {step.description}
            </p>

          </div>

        </div>

      </React.Fragment>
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
              <stop
                offset="0%"
                stopColor="#FFFFFF"
                stopOpacity="0.8"
              />
              <stop
                offset="40%"
                stopColor="#FFF4F6"
                stopOpacity="0.65"
              />
              <stop
                offset="75%"
                stopColor="#FDE3E8"
                stopOpacity="0.5"
              />
              <stop
                offset="100%"
                stopColor="#F9CAD4"
                stopOpacity="0.35"
              />
            </linearGradient>
          </defs>
        </svg>

        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-b from-transparent to-[#FBFBFB]" />

      </div>
    </section>
  );
};