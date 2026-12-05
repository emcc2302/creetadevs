import React, { useState, useEffect, useRef } from 'react';
import { ArrowRightIcon, CloseIcon, MenuIcon } from './BrandIcons';
import gsap from 'gsap';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const navRef = useRef<HTMLElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);

  const navLinks = [
    { name: 'Home', href: '#hero' },
    { name: 'Services', href: '#services' },
    { name: 'Our Work', href: '#work' },
    { name: 'About', href: '#about' },
    { name: 'Contact', href: '#contact' },
  ];

  // Scroll listener for sticky navbar styling
  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY;
      if (scrollPos > 30) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Check current section
      const sections = ['hero', 'services', 'work', 'about', 'process', 'contact'];
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 200 && rect.bottom >= 150) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // GSAP animation for mobile menu open/close
  useEffect(() => {
    if (!mobileMenuRef.current) return;

    if (mobileMenuOpen) {
      gsap.to(mobileMenuRef.current, {
        duration: 0.4,
        opacity: 1,
        y: 0,
        pointerEvents: 'auto',
        ease: 'power3.out',
      });
      document.body.style.overflow = 'hidden';
    } else {
      gsap.to(mobileMenuRef.current, {
        duration: 0.3,
        opacity: 0,
        y: -20,
        pointerEvents: 'none',
        ease: 'power3.in',
      });
      document.body.style.overflow = '';
    }
  }, [mobileMenuOpen]);

  const [indicatorStyle, setIndicatorStyle] = useState<{ left: number; width: number; opacity: number }>({
    left: 0,
    width: 0,
    opacity: 0,
  });

  const handleMouseEnter = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const target = e.currentTarget;
    setIndicatorStyle({
      left: target.offsetLeft,
      width: target.offsetWidth,
      opacity: 1,
    });
  };

  const handleMouseLeave = () => {
    setIndicatorStyle((prev) => ({ ...prev, opacity: 0 }));
  };

  return (
    <>
      <header
        ref={navRef}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled
            ? 'bg-white/90 backdrop-blur-md border-b border-slate-200/80 shadow-[0_4px_20px_rgba(15,23,42,0.03)] py-3.5'
            : 'bg-transparent py-5'
          }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <a href="#hero" className="flex items-center gap-2 group outline-none" aria-label="Creetadevs Home">
            <img
              src="/logo.png"
              alt="Creetadevs Logo"
              className="h-12 sm:h-14 lg:h-16 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
            />
          </a>

          {/* Desktop Navigation Links with Animated Magnetic Gliding Pill */}
          <nav
            onMouseLeave={handleMouseLeave}
            className="relative hidden md:flex items-center gap-1 bg-white/80 backdrop-blur-md px-2.5 py-1.5 rounded-full border border-slate-200/80 shadow-xs hover:border-[#8C2B32]/30 hover:shadow-[0_4px_20px_rgba(140,43,50,0.08)] transition-all duration-300"
          >
            {/* Smooth Gliding Hover Background Pill */}
            <span
              className="absolute top-1.5 bottom-1.5 rounded-full bg-[#8C2B32]/10 border border-[#8C2B32]/15 transition-all duration-300 ease-out pointer-events-none"
              style={{
                left: `${indicatorStyle.left}px`,
                width: `${indicatorStyle.width}px`,
                opacity: indicatorStyle.opacity,
                transform: indicatorStyle.opacity ? 'scale(1)' : 'scale(0.9)',
              }}
            />

            {navLinks.map((link) => {
              const isActive =
                (link.href === '#hero' && activeSection === 'hero') ||
                (link.href === '#services' && activeSection === 'services') ||
                (link.href === '#work' && activeSection === 'work') ||
                (link.href === '#about' && activeSection === 'about') ||
                (link.href === '#contact' && activeSection === 'contact');

              return (
                <a
                  key={link.name}
                  href={link.href}
                  onMouseEnter={handleMouseEnter}
                  className={`group relative z-10 px-4 py-1.5 text-sm font-bold transition-all duration-200 rounded-full flex flex-col items-center select-none ${isActive
                      ? 'text-[#8C2B32]'
                      : 'text-[#0F172A]/80 hover:text-[#8C2B32]'
                    }`}
                >
                  <span className="transition-transform duration-200 group-hover:-translate-y-0.5 inline-block">
                    {link.name}
                  </span>

                  {/* Animated Active / Hover Underline Indicator */}
                  <span
                    className={`absolute bottom-0.5 h-[2.5px] rounded-full bg-[#8C2B32] transition-all duration-300 ease-out ${isActive
                        ? 'w-4 shadow-[0_2px_8px_rgba(140,43,50,0.5)] opacity-100'
                        : 'w-0 group-hover:w-4 opacity-0 group-hover:opacity-100'
                      }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Right CTA button */}
          <div className="hidden md:flex items-center">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-white bg-[#8C2B32] hover:bg-[#731F25] active:scale-95 shadow-[0_4px_16px_rgba(140,43,50,0.25)] hover:shadow-[0_6px_20px_rgba(140,43,50,0.35)] transition-all duration-300 group"
            >
              <span>Start a Project</span>
              <ArrowRightIcon className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </div>

          {/* Mobile Hamburger Button */}
          <div className="flex md:hidden items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl bg-white/80 border border-slate-200 text-[#0F172A] hover:text-[#8C2B32] transition-colors focus:outline-none"
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            >
              {mobileMenuOpen ? <CloseIcon className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Fullscreen Mobile Navigation Menu */}
      <div
        ref={mobileMenuRef}
        className="fixed inset-0 z-40 bg-[#FBFBFB]/98 backdrop-blur-xl flex flex-col justify-between pt-20 pb-8 sm:pt-24 sm:pb-10 px-5 sm:px-6 md:hidden opacity-0 pointer-events-none"
      >
        <div className="flex flex-col gap-3 sm:gap-4 mt-4 sm:mt-6">
          <span className="font-subheading text-[11px] sm:text-xs font-bold tracking-widest text-[#8C2B32] uppercase">Navigation</span>
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="group flex items-center justify-between text-lg sm:text-2xl font-bold text-[#0F172A] hover:text-[#8C2B32] py-2 sm:py-2.5 border-b border-slate-200/60 transition-all duration-200"
            >
              <span className="group-hover:translate-x-2 transition-transform duration-200">{link.name}</span>
              <ArrowRightIcon className="w-4 h-4 sm:w-5 sm:h-5 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 text-[#8C2B32]" />
            </a>
          ))}
        </div>

        <div className="flex flex-col gap-3 sm:gap-4 pt-5 sm:pt-6 border-t border-slate-200/60">
          <a
            href="#contact"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center justify-center gap-2 w-full py-3 sm:py-3.5 rounded-full text-sm sm:text-base font-semibold text-white bg-[#8C2B32] shadow-lg shadow-[#8C2B32]/30 active:scale-98"
          >
            <span>Start a Project</span>
            <ArrowRightIcon className="w-4 h-4" />
          </a>
          <p className="text-[11px] sm:text-xs text-center text-slate-500">
            {import.meta.env.VITE_CONTACT_EMAIL || 'info@creetadevs.com'} • Kolkata, India
          </p>
        </div>
      </div>
    </>
  );
};

