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
  RotateCcw 
} from 'lucide-react';
import { Pearl } from './Pearl';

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
    description: 'We listen to your vision, define product goals, and clarify core specifications.',
    processingLabel: 'Gathering goals...',
    icon: <MessageSquare className="w-4 h-4" />,
  },
  {
    num: '02',
    name: 'Plan',
    description: 'Architecture blueprints, technical scoping, UX wireframes, and sprint roadmaps.',
    processingLabel: 'Synthesizing architecture...',
    icon: <FileText className="w-4 h-4" />,
  },
  {
    num: '03',
    name: 'Develop',
    description: 'Agile sprints, test-driven smart contracts, clean code, and continuous integration.',
    processingLabel: 'Compiling code & smart contracts...',
    icon: <Code2 className="w-4 h-4" />,
  },
  {
    num: '04',
    name: 'Launch',
    description: 'Production deployment, security audits, stress testing, and ongoing scaling support.',
    processingLabel: 'Deploying to live environment!',
    icon: <Send className="w-4 h-4" />,
  },
];

export const Process: React.FC = () => {
  // 0: Discuss, 1: Plan, 2: Develop, 3: Launch
  const [activeStep, setActiveStep] = useState<number>(0);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [isCelebrated, setIsCelebrated] = useState<boolean>(false);

  // Segment fill progress: 0 to 100 for each of the 3 connecting lines between the 4 cards
  const [segmentProgress, setSegmentProgress] = useState<[number, number, number]>([0, 0, 0]);

  const confettiCanvasRef = useRef<HTMLCanvasElement>(null);
  const animationTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Canvas particle celebration effect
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

    const colors = ['#8C2B32', '#B83844', '#10B981', '#F59E0B', '#3B82F6', '#EC4899', '#0F172A'];

    // Spawn origin near Step 4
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
          ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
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

  // Run sequential animation across the connectors
  const runSequence = () => {
    if (animationTimerRef.current) clearTimeout(animationTimerRef.current);
    setIsCelebrated(false);
    setIsProcessing(false);

    // Initial state: Step 0
    setActiveStep(0);
    setSegmentProgress([0, 0, 0]);

    // 1. Pause at Step 0 (1.2s), then arrow travels along Line 0 to Step 1
    animationTimerRef.current = setTimeout(() => {
      setSegmentProgress([100, 0, 0]);

      // Arrives at Step 1
      setTimeout(() => {
        setActiveStep(1);
        setIsProcessing(true); // Wait and process at Step 1

        // Processing for 1.8s
        setTimeout(() => {
          setIsProcessing(false);
          setSegmentProgress([100, 100, 0]); // Arrow travels along Line 1 to Step 2

          // Arrives at Step 2
          setTimeout(() => {
            setActiveStep(2);
            setIsProcessing(true); // Wait and process at Step 2

            // Processing for 1.8s
            setTimeout(() => {
              setIsProcessing(false);
              setSegmentProgress([100, 100, 100]); // Arrow travels along Line 2 to Step 3

              // Arrives at Step 3
              setTimeout(() => {
                setActiveStep(3);
                setIsProcessing(false);
                setIsCelebrated(true);
                fireConfetti();

                // Wait 4s after celebration, then loop
                setTimeout(() => {
                  runSequence();
                }, 4200);
              }, 800);
            }, 1800);
          }, 800);
        }, 1800);
      }, 800);
    }, 1200);
  };

  useEffect(() => {
    runSequence();
    return () => {
      if (animationTimerRef.current) clearTimeout(animationTimerRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <section
      id="process"
      className="py-12 sm:py-16 md:py-24 relative isolate bg-[#FBFBFB] overflow-hidden font-['Manrope']"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 sm:mb-14">
          <div>
            <div className="inline-flex items-center px-3 py-1 rounded-full bg-[#FDF2F4] border border-[#8C2B32]/20 text-[#8C2B32] text-[11px] sm:text-xs font-bold tracking-wider uppercase mb-2.5 sm:mb-3">
              OUR PROCESS
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight">
              From Idea to Launch
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
            <p className="text-xs sm:text-sm text-slate-600 max-w-sm leading-relaxed">
              A simple, transparent and automated milestone process to bring your ideas to life.
            </p>
            <button
              onClick={() => runSequence()}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold text-[#8C2B32] bg-[#FDF2F4] border border-[#8C2B32]/25 hover:bg-[#8C2B32] hover:text-white transition-all duration-300 shadow-2xs shrink-0 active:scale-95 self-start sm:self-auto"
              title="Replay journey animation"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Replay Journey</span>
            </button>
          </div>
        </div>

        {/* Timeline Container with Confetti Canvas */}
        <div className="relative mt-4">
          <canvas
            ref={confettiCanvasRef}
            className="absolute inset-0 w-full h-full pointer-events-none z-30"
          />

          {/* 3D Atmospheric Pearl in background */}
          <div className="absolute -top-10 -right-4 sm:-right-6 -z-10 pointer-events-none hidden md:block">
            <Pearl size={72} floatDelay={0.4} floatDuration={5.2} floatDistance={12} />
          </div>

          {/* Desktop Layout: Cards and Connecting Lines in the EXACT SAME Row Layout */}
          <div className="hidden lg:flex items-center justify-between w-full relative z-10">
            {steps.map((step, idx) => {
              const isActive = activeStep === idx;
              const isPast = activeStep > idx;
              const isCurrentProcessing = isActive && isProcessing;
              const isStepCelebrated = idx === 3 && isCelebrated;

              // Connector segment state
              const connectorIndex = idx;
              const isConnectorVisible = idx < 3;
              const progressVal = connectorIndex < 3 ? segmentProgress[connectorIndex] : 0;
              const isConnectorFilling = progressVal > 0 && progressVal < 100;
              const isConnectorFilled = progressVal === 100;

              return (
                <React.Fragment key={step.num}>
                  {/* Smaller, Sleeker Step Card */}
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
                    {/* Compact Icon Badge */}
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

                      {/* Status pill in corner */}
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

                    {/* Step Number & Title */}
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
                        className={`text-sm font-bold ${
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

                    {/* Description (compact) */}
                    <p className="text-[11px] text-slate-500 leading-snug max-w-[175px] mb-2.5">
                      {step.description}
                    </p>

                    {/* Processing / Status Label */}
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

                  {/* CONNECTING LINE IN SAME ROW (Between Cards, NOT Behind!) */}
                  {isConnectorVisible && (
                    <div className="flex-1 px-2 flex items-center relative">
                      {/* Track Background */}
                      <div className="w-full h-1 bg-slate-200 rounded-full relative overflow-hidden">
                        {/* Progress Fill Line */}
                        <div
                          className="h-full bg-gradient-to-r from-[#8C2B32] via-[#B83844] to-[#8C2B32] rounded-full transition-all duration-800 ease-out"
                          style={{ width: `${progressVal}%` }}
                        />
                      </div>

                      {/* Traveling Glowing Arrow Indicator along this segment */}
                      <div
                        className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 transition-all duration-800 ease-out z-20 pointer-events-none"
                        style={{
                          left: `${Math.min(Math.max(progressVal, 6), 94)}%`,
                          opacity: isConnectorFilling || isConnectorFilled ? 1 : 0.4,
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

          {/* Mobile / Tablet View: Stacked Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 lg:hidden relative z-10">
            {steps.map((step, idx) => {
              const isActive = activeStep === idx;
              const isCurrentProcessing = isActive && isProcessing;
              const isStepCelebrated = idx === 3 && isCelebrated;

              return (
                <div
                  key={step.num}
                  onClick={() => setActiveStep(idx)}
                  className={`p-3 sm:p-4 rounded-xl bg-white border-2 transition-all ${
                    isStepCelebrated
                      ? 'border-[#10B981]'
                      : isActive
                      ? 'border-[#8C2B32] shadow-sm'
                      : 'border-slate-300'
                  }`}
                >
                  <div className="flex items-center gap-2.5 sm:gap-3 mb-1.5 sm:mb-2">
                    <div
                      className={`w-8 h-8 sm:w-9 sm:h-9 rounded-lg flex items-center justify-center shrink-0 ${
                        isActive ? 'bg-[#8C2B32] text-white' : 'bg-[#FDF2F4] text-[#8C2B32]'
                      }`}
                    >
                      {step.icon}
                    </div>
                    <div>
                      <span className="text-xs font-bold text-[#8C2B32] mr-1.5">{step.num}</span>
                      <span className="text-xs sm:text-sm font-bold text-[#0F172A]">{step.name}</span>
                    </div>
                  </div>
                  <p className="text-[11px] sm:text-xs text-slate-500 leading-relaxed">{step.description}</p>
                  {isCurrentProcessing && (
                    <div className="mt-2 text-[11px] font-semibold text-amber-600 flex items-center gap-1">
                      <Loader2 className="w-3 h-3 animate-spin" />
                      <span>{step.processingLabel}</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

        </div>

      </div>

      {/* Subtle Origin of Atmospheric Waves in Lower Process Section flowing towards Contact */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 right-0 h-48 overflow-hidden pointer-events-none z-0 select-none"
      >
        {/* Soft Ambient Rose/Ivory Flow */}
        <div className="absolute -bottom-8 left-[15%] w-[480px] h-[200px] bg-[#E8AAB5]/18 rounded-full blur-3xl" />
        <div className="absolute -bottom-12 right-[10%] w-[520px] h-[240px] bg-[#FFF2F4]/70 rounded-full blur-2xl" />

        {/* Gentle organic wave curve initiating the flow into Contact */}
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
            <linearGradient id="processWaveGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.8" />
              <stop offset="40%" stopColor="#FFF4F6" stopOpacity="0.65" />
              <stop offset="75%" stopColor="#FDE3E8" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#F9CAD4" stopOpacity="0.35" />
            </linearGradient>
          </defs>
        </svg>

        {/* Soft edge fade into Contact section */}
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-b from-transparent to-[#FBFBFB]" />
      </div>
    </section>
  );
};
