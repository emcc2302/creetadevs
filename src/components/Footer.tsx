import React, { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Box,
  FileCode2,
  Users2,
  Share2,
  Code2,
  ShoppingCart,
  Home,
  Cpu,
  Building2,
  Briefcase,
  Mail,
  MapPin,
  Sparkles,
  ShieldCheck,
  Workflow,
  Clock
} from 'lucide-react';

export const Footer: React.FC = () => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newsletterEmail)) {
      setSubscribed(true);
      setNewsletterEmail('');
    }
  };

  const servicesLinks = [
    { name: 'Blockchain', href: '#services', icon: <Box className="w-3.5 h-3.5" /> },
    { name: 'Solidity', href: '#services', icon: <FileCode2 className="w-3.5 h-3.5" /> },
    { name: 'MLM Platforms', href: '#services', icon: <Users2 className="w-3.5 h-3.5" /> },
    { name: 'DApp Development', href: '#services', icon: <Share2 className="w-3.5 h-3.5" /> },
    { name: 'Full Stack', href: '#services', icon: <Code2 className="w-3.5 h-3.5" /> },
    { name: 'E-commerce', href: '#services', icon: <ShoppingCart className="w-3.5 h-3.5" /> },
    { name: 'Real Estate', href: '#services', icon: <Home className="w-3.5 h-3.5" /> },
    { name: 'Custom Software', href: '#services', icon: <Cpu className="w-3.5 h-3.5" /> },
  ];

  const companyLinks = [
    { name: 'About Us', href: '#about', icon: <Building2 className="w-3.5 h-3.5" /> },
    { name: 'Why Creetadevs', href: '#why-us', icon: <Sparkles className="w-3.5 h-3.5" /> },
    { name: 'Our Work', href: '#work', icon: <Briefcase className="w-3.5 h-3.5" /> },
    { name: 'Development Process', href: '#process', icon: <Workflow className="w-3.5 h-3.5" /> },
    { name: 'Contact & Quote', href: '#contact', icon: <Mail className="w-3.5 h-3.5" /> },
  ];

  return (
    <footer className="bg-[#FAFBFD] pt-8 pb-8 sm:pt-12 sm:pb-12 text-[#0F172A] relative overflow-hidden">
      {/* Top subtle brand ambient glow */}
      <div className="absolute top-0 left-1/4 w-96 h-32 bg-[#8C2B32]/5 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-8 pb-8 sm:pb-12 border-b-2 border-slate-200">

          {/* Brand Info (Left Column) */}
          <div className="lg:col-span-4 flex flex-col items-start">
            <a 
              href="#hero" 
              className="flex items-center mb-3 sm:mb-4 group cursor-pointer" 
              aria-label="Creetadevs Home"
            >
              <img
                src="/logo.png"
                alt="Creetadevs Logo"
                className="h-12 sm:h-14 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
              />
            </a>

            <p className="font-subheading text-xs sm:text-sm text-slate-800 font-semibold mb-4 sm:mb-5 leading-relaxed max-w-sm">
              Build Today. A Smarter Tomorrow. We engineer next-generation blockchain, web applications, and enterprise software platforms.
            </p>

            {/* Quick Contact & Trust Badges */}
            <div className="flex flex-col gap-2 sm:gap-2.5 mb-5 sm:mb-6 w-full max-w-xs">
              <div className="flex items-center gap-2 sm:gap-2.5 text-[11px] sm:text-xs font-bold text-slate-800 bg-white px-2.5 py-1.5 sm:px-3 sm:py-2 rounded-xl border border-slate-200 shadow-2xs">
                <MapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#8C2B32] shrink-0" />
                <span>Kolkata, India • Global Remote Delivery</span>
              </div>
              <a
                href={`mailto:${import.meta.env.VITE_CONTACT_EMAIL || 'info@creetadevs.com'}`}
                className="flex items-center gap-2 sm:gap-2.5 text-[11px] sm:text-xs font-bold text-slate-800 hover:text-[#8C2B32] bg-white px-2.5 py-1.5 sm:px-3 sm:py-2 rounded-xl border border-slate-200 hover:border-[#8C2B32]/40 transition-colors shadow-2xs"
              >
                <Mail className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#8C2B32] shrink-0" />
                <span>{import.meta.env.VITE_CONTACT_EMAIL || 'info@creetadevs.com'}</span>
              </a>
              <div className="flex items-center gap-2 sm:gap-2.5 text-[11px] sm:text-xs font-semibold text-slate-700 bg-white px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-xl border border-slate-200 shadow-2xs">
                <Clock className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#8C2B32] shrink-0" />
                <span>24-48h Project Estimation & SLA</span>
              </div>
            </div>

            {/* Social Icons with high contrast */}
            <div className="flex items-center gap-2 sm:gap-2.5">
              {/* LinkedIn */}
              <a
                href="https://www.linkedin.com/company/creetadevs/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-white border-2 border-slate-300 hover:border-[#8C2B32] hover:bg-[#8C2B32] text-slate-800 hover:text-white flex items-center justify-center transition-all duration-300 shadow-2xs hover:scale-105"
              >
                <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2V10.9H6.46M7.83 6.64a1.64 1.64 0 1 0 0 3.28 1.64 1.64 0 0 0 0-3.28Z" />
                </svg>
              </a>

              {/* Facebook */}
              <a
                href="https://www.facebook.com/people/Creetadevs/61594645469924/"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-white border-2 border-slate-300 hover:border-[#8C2B32] hover:bg-[#8C2B32] text-slate-800 hover:text-white flex items-center justify-center transition-all duration-300 shadow-2xs hover:scale-105"
              >
                <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>

              {/* Instagram */}
              <a
                href="https://www.instagram.com/creetadevs/"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-white border-2 border-slate-300 hover:border-[#8C2B32] hover:bg-[#8C2B32] text-slate-800 hover:text-white flex items-center justify-center transition-all duration-300 shadow-2xs hover:scale-105"
              >
                <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Services Column with Micro Icon Chips */}
          <div className="lg:col-span-3">
            <h4 className="font-heading text-xs font-bold uppercase tracking-wider text-slate-900 mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#8C2B32]" />
              <span>Services</span>
            </h4>
            <ul className="space-y-2.5">
              {servicesLinks.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-800 font-semibold hover:text-[#8C2B32] transition-all group"
                  >
                    <span className="w-6 h-6 rounded-md bg-white border border-slate-200 group-hover:border-[#8C2B32]/40 group-hover:bg-[#8C2B32]/10 text-slate-600 group-hover:text-[#8C2B32] flex items-center justify-center shrink-0 transition-colors shadow-2xs">
                      {item.icon}
                    </span>
                    <span className="group-hover:translate-x-0.5 transition-transform">{item.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Column with Micro Icon Chips */}
          <div className="lg:col-span-2">
            <h4 className="font-heading text-xs font-bold uppercase tracking-wider text-slate-900 mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#8C2B32]" />
              <span>Company</span>
            </h4>
            <ul className="space-y-2.5">
              {companyLinks.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-800 font-semibold hover:text-[#8C2B32] transition-all group"
                  >
                    <span className="w-6 h-6 rounded-md bg-white border border-slate-200 group-hover:border-[#8C2B32]/40 group-hover:bg-[#8C2B32]/10 text-slate-600 group-hover:text-[#8C2B32] flex items-center justify-center shrink-0 transition-colors shadow-2xs">
                      {item.icon}
                    </span>
                    <span className="group-hover:translate-x-0.5 transition-transform">{item.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter Column */}
          <div className="lg:col-span-3">
            <h4 className="font-heading text-xs font-bold uppercase tracking-wider text-slate-900 mb-4 flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5 text-[#8C2B32]" />
              <span>Stay Updated</span>
            </h4>
            <p className="font-subheading text-xs sm:text-sm text-slate-800 font-medium mb-4 leading-relaxed">
              Get occasional engineering insights, Web3 architecture updates, and project releases.
            </p>

            {subscribed ? (
              <div className="flex items-center gap-2 text-xs font-bold text-emerald-800 bg-emerald-50 px-3.5 py-3 rounded-xl border border-emerald-300">
                <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600" />
                <span>Thank you for subscribing!</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-2.5">
                <div className="relative flex items-center">
                  <Mail className="w-4 h-4 text-slate-500 absolute left-3.5 pointer-events-none" />
                  <input
                    type="email"
                    required
                    placeholder="name@company.com"
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    className="w-full pl-10 pr-12 py-2.5 text-xs sm:text-sm rounded-xl bg-white border-2 border-slate-300 placeholder:text-slate-400 text-[#0F172A] font-semibold focus:outline-none focus:border-[#8C2B32] transition-colors shadow-2xs"
                  />
                  <button
                    type="submit"
                    aria-label="Subscribe to newsletter"
                    className="absolute right-1.5 w-8 h-8 rounded-lg bg-[#8C2B32] hover:bg-[#731F25] text-white flex items-center justify-center transition-colors shadow-xs hover:scale-105"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
                <div className="flex items-center gap-1.5 text-[11px] text-slate-600 font-medium">
                  <ShieldCheck className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                  <span>Zero spam. Unsubscribe at any time.</span>
                </div>
              </form>
            )}
          </div>

        </div>

        {/* Bottom Bar with High Contrast */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-semibold text-slate-700">
          <div>
            © 2026 <span className="text-[#0F172A] font-bold">Creetadevs</span>. All rights reserved.
          </div>

          <div className="flex items-center gap-6">
            <a href="#about" className="hover:text-[#8C2B32] transition-colors">Privacy Policy</a>
            <span className="w-1.5 h-1.5 rounded-full bg-slate-300" />
            <a href="#about" className="hover:text-[#8C2B32] transition-colors">Terms of Service</a>
          </div>

          <div className="text-[#8C2B32] font-extrabold flex items-center gap-1.5 tracking-wide">
            <span>Ideas</span>
            <span className="text-slate-400">•</span>
            <span>Code</span>
            <span className="text-slate-400">•</span>
            <span>Impact</span>
          </div>
        </div>

      </div>
    </footer>
  );
};

