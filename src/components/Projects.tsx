import React, { useEffect, useRef, useState } from 'react';
import { ArrowRightIcon } from './BrandIcons';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ProjectCard } from './ProjectCard';

gsap.registerPlugin(ScrollTrigger);

interface ProjectItem {
  id: string;
  title: string;
  summary: string;
  highlight: string;
  category: string[];
  image: string;
  href?: string;
}

const projectsData: ProjectItem[] = [
  {
    id: 'defi',
    title: 'DeFi Analytics Platform',
    summary: 'Real-time multi-chain liquidity tracking, yield analytics, and protocol risk intelligence.',
    highlight: 'Real-Time On-Chain',
    category: ['Blockchain', 'Web 3'],
    image: '/projects/defi-analytics.jpg',
  },
  {
    id: 'mlm',
    title: 'MLM Management System',
    summary: 'Automated genealogy tree structures, instant commission calculations, and payout ledgers.',
    highlight: 'Automated Payouts',
    category: ['Web App', 'MLM'],
    image: '/projects/mlm-management.jpg',
  },
  {
    id: 'ecommerce',
    title: 'E-commerce Store',
    summary: 'High-conversion headless storefront with live inventory sync and frictionless checkout.',
    highlight: 'Headless Storefront',
    category: ['E-commerce', 'Full Stack'],
    image: '/projects/ecommerce-store.jpg',
  },
  {
    id: 'realestate',
    title: 'Real Estate Marketplace',
    summary: 'Royal Acre — architectural property discovery portal with verified listings, location filters, and direct representation.',
    highlight: 'Interactive Map Search',
    category: ['Real Estate', 'Web App'],
    image: '/projects/real-estate.jpg',
    href: 'https://royalacre.creetadevs.com/',
  },
];

export const Projects: React.FC = () => {
  const [activeId, setActiveId] = useState<string>(projectsData[0].id);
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

      // Cards stagger reveal
      if (gridRef.current) {
        const cards = gridRef.current.querySelectorAll('.project-card');
        gsap.fromTo(
          cards,
          { y: 35, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.1,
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
      id="work"
      ref={sectionRef}
      className="py-6 sm:py-12 md:py-16 bg-white relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div
          ref={headerRef}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 mb-8 sm:mb-14"
        >
          <div className="max-w-xl">
            <div className="font-subheading inline-flex items-center px-3 py-1 rounded-full bg-[#FDF2F4] border border-[#8C2B32]/15 text-[#8C2B32] text-[11px] sm:text-xs font-bold tracking-wider uppercase mb-3 sm:mb-4">
              SELECTED PROJECTS
            </div>

            <h2 className="font-heading text-2xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight leading-tight">
              Work That Solves Real<br />
              <span className="text-[#8C2B32]">Business Problems</span>
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 max-w-md">
            <p className="font-subheading text-xs sm:text-sm text-slate-600 leading-relaxed">
              Explore our recent blockchain protocols, custom platforms, and web applications built for scale.
            </p>
            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full text-xs font-semibold text-[#0F172A] bg-[#FBFBFB] border border-slate-200 hover:border-[#8C2B32]/30 hover:text-[#8C2B32] transition-colors whitespace-nowrap shadow-2xs self-start sm:self-auto"
            >
              <span>View All Work</span>
              <ArrowRightIcon className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Smooth Expandable Accordion Deck */}
        <div
          ref={gridRef}
          className="flex flex-col lg:flex-row gap-3.5 sm:gap-4 lg:h-[430px]"
        >
          {projectsData.map((project) => (
            <ProjectCard
              key={project.id}
              id={project.id}
              title={project.title}
              summary={project.summary}
              highlight={project.highlight}
              category={project.category}
              image={project.image}
              href={project.href}
              isActive={activeId === project.id}
              onActivate={() => setActiveId(project.id)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
