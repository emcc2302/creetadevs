import React, { useEffect, useRef } from 'react';
import { 
  Box, 
  FileCode2, 
  Users2, 
  Share2, 
  Code2, 
  ShoppingCart, 
  Home, 
  Cpu,
  ArrowRight 
} from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ServiceCard } from './ServiceCard';
import { Pearl } from './Pearl';

gsap.registerPlugin(ScrollTrigger);

const servicesData = [
  {
    id: 'blockchain',
    title: 'Blockchain Development',
    description: 'Secure and scalable blockchain solutions.',
    icon: <Box className="w-6 h-6 stroke-[1.75]" />,
  },
  {
    id: 'solidity',
    title: 'Solidity Smart Contracts',
    description: 'Reliable contracts built for real-world use.',
    icon: <FileCode2 className="w-6 h-6 stroke-[1.75]" />,
  },
  {
    id: 'mlm',
    title: 'MLM Platforms',
    description: 'Scalable referral and network management systems.',
    icon: <Users2 className="w-6 h-6 stroke-[1.75]" />,
  },
  {
    id: 'dapp',
    title: 'DApp Development',
    description: 'Modern decentralized applications with intuitive UX.',
    icon: <Share2 className="w-6 h-6 stroke-[1.75]" />,
  },
  {
    id: 'fullstack',
    title: 'Full Stack Development',
    description: 'Complete web applications from frontend to backend.',
    icon: <Code2 className="w-6 h-6 stroke-[1.75]" />,
  },
  {
    id: 'ecommerce',
    title: 'E-commerce Solutions',
    description: 'Fast, scalable online stores built for growth.',
    icon: <ShoppingCart className="w-6 h-6 stroke-[1.75]" />,
  },
  {
    id: 'realestate',
    title: 'Real Estate Platforms',
    description: 'Modern property and real estate management platforms.',
    icon: <Home className="w-6 h-6 stroke-[1.75]" />,
  },
  {
    id: 'custom-software',
    title: 'Custom Software',
    description: 'Bespoke software architecture tailored to your unique workflow.',
    icon: <Cpu className="w-6 h-6 stroke-[1.75]" />,
  },
];

export const Services: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // Header entrance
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
              trigger: sectionRef.current,
              start: 'top 90%',
              once: true,
            },
          }
        );
      }

      // Cards staggered reveal with safe fromTo and once: true
      if (gridRef.current) {
        const cards = gridRef.current.querySelectorAll('.service-card');
        gsap.fromTo(
          cards,
          { y: 35, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.07,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: gridRef.current,
              start: 'top 95%',
              once: true,
            },
          }
        );
      }
    }, sectionRef);

    // Refresh ScrollTrigger to ensure accurate positions after DOM layout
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
      id="services"
      ref={sectionRef}
      className="py-6 sm:py-12 md:py-16 relative bg-[#FBFBFB] overflow-hidden"
    >
      {/* 3D Atmospheric Pearl in Services background */}
      <div className="absolute top-10 -right-6 sm:-right-8 -z-10 pointer-events-none">
        <Pearl size={60} floatDelay={1.0} floatDuration={5.0} floatDistance={10} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div
          ref={headerRef}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 mb-8 sm:mb-14"
        >
          <div className="max-w-xl">
            {/* Eyebrow */}
            <div className="font-subheading inline-flex items-center px-3 py-1 rounded-full bg-[#FDF2F4] border border-[#8C2B32]/15 text-[#8C2B32] text-[11px] sm:text-xs font-bold tracking-wider uppercase mb-3 sm:mb-4">
              OUR SERVICES
            </div>

            {/* Headline */}
            <h2 className="font-heading text-2xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight leading-tight">
              Development Services<br />
              for <span className="text-[#8C2B32]">What’s Next</span>
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 max-w-md">
            <p className="font-subheading text-xs sm:text-sm text-slate-600 leading-relaxed">
              Tailored development solutions to help you launch faster, scale smarter and stay ahead.
            </p>
            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full text-xs font-semibold text-[#0F172A] bg-white border border-slate-200 hover:border-[#8C2B32]/30 hover:text-[#8C2B32] transition-colors whitespace-nowrap shadow-2xs self-start sm:self-auto"
            >
              <span>View All Services</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* 8 Services Grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6"
        >
          {servicesData.map((service) => (
            <ServiceCard
              key={service.id}
              id={service.id}
              title={service.title}
              description={service.description}
              icon={service.icon}
            />
          ))}
        </div>

      </div>
    </section>
  );
};
