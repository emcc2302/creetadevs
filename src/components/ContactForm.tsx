import React, { useState, useRef, useEffect } from 'react';
import { 
  Send, 
  CheckCircle2, 
  AlertCircle, 
  Loader2,
  Box, 
  FileCode2, 
  Users2, 
  Share2, 
  Code2, 
  ShoppingCart, 
  Home, 
  Cpu, 
  Sparkles,
  ChevronDown,
  Check
} from 'lucide-react';

interface FormData {
  name: string;
  email: string;
  phone: string;
  projectType: string;
  message: string;
  honeypot: string;
}

interface ProjectOption {
  value: string;
  label: string;
  description: string;
  icon: React.ReactNode;
}

const projectOptions: ProjectOption[] = [
  {
    value: 'Blockchain',
    label: 'Blockchain Development',
    description: 'Layer 1/2 protocols, tokens & distributed systems',
    icon: <Box className="w-4 h-4" />,
  },
  {
    value: 'Solidity / Smart Contract',
    label: 'Solidity / Smart Contracts',
    description: 'Audited EVM contracts, security & gas optimization',
    icon: <FileCode2 className="w-4 h-4" />,
  },
  {
    value: 'MLM',
    label: 'MLM / Referral Platforms',
    description: 'High-throughput tree structures & commission engines',
    icon: <Users2 className="w-4 h-4" />,
  },
  {
    value: 'DApp',
    label: 'DApp Development',
    description: 'Web3 wallets, DEXs, DeFi & intuitive frontend UX',
    icon: <Share2 className="w-4 h-4" />,
  },
  {
    value: 'Full Stack',
    label: 'Full Stack Development',
    description: 'Scalable web apps with React, Node.js & modern APIs',
    icon: <Code2 className="w-4 h-4" />,
  },
  {
    value: 'E-commerce',
    label: 'E-commerce Solutions',
    description: 'Custom headless storefronts, checkout & inventory',
    icon: <ShoppingCart className="w-4 h-4" />,
  },
  {
    value: 'Real Estate',
    label: 'Real Estate Platforms',
    description: 'Modern listing marketplaces, MLS & property portals',
    icon: <Home className="w-4 h-4" />,
  },
  {
    value: 'Custom Software',
    label: 'Custom Software Solutions',
    description: 'Bespoke enterprise architecture & custom workflows',
    icon: <Cpu className="w-4 h-4" />,
  },
  {
    value: 'Other',
    label: 'Other / Consultations',
    description: 'Specialized advisory, system audits & tech consulting',
    icon: <Sparkles className="w-4 h-4" />,
  },
];

export const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    phone: '',
    projectType: '',
    message: '',
    honeypot: '',
  });

  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [loading, setLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // Click outside to close custom dropdown
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const validate = () => {
    const errors: Record<string, string> = {};
    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedPhone = formData.phone.trim();
    const trimmedMessage = formData.message.trim();

    if (!trimmedName || trimmedName.length < 2) {
      errors.name = 'Name must be at least 2 characters.';
    } else if (trimmedName.length > 100) {
      errors.name = 'Name must be 100 characters or fewer.';
    }

    if (!trimmedEmail) {
      errors.email = 'Please enter your email.';
    } else if (!/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(trimmedEmail)) {
      errors.email = 'Please enter a valid email address.';
    }

    if (!trimmedPhone) {
      errors.phone = 'Please enter your 10-digit phone number.';
    } else if (!/^\d{10}$/.test(trimmedPhone)) {
      errors.phone = 'Phone number must be exactly 10 digits.';
    }

    if (!formData.projectType) errors.projectType = 'Please select a project type.';

    if (!trimmedMessage || trimmedMessage.length < 10) {
      errors.message = 'Please provide a brief description (at least 10 characters).';
    } else if (trimmedMessage.length > 3000) {
      errors.message = 'Message is too long (maximum 3000 characters).';
    }
    return errors;
  };

  const errors = validate();

  const handleBlur = (field: string) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    if (name === 'phone') {
      const digitsOnly = value.replace(/\D/g, '').slice(0, 10);
      setFormData((prev) => ({ ...prev, phone: digitsOnly }));
      return;
    }
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const selectProjectOption = (val: string) => {
    setFormData((prev) => ({ ...prev, projectType: val }));
    setTouched((prev) => ({ ...prev, projectType: true }));
    setDropdownOpen(false);
  };

  const selectedOptionObj = projectOptions.find((opt) => opt.value === formData.projectType);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setTouched({
      name: true,
      email: true,
      phone: true,
      projectType: true,
      message: true,
    });

    if (Object.keys(errors).length > 0) {
      return;
    }

    setLoading(true);
    setStatusMessage(null);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          phone: `+91 ${formData.phone}`,
        }),
      });

      let data: { success?: boolean; message?: string; error?: string } = {};
      try {
        data = await response.json();
      } catch {
        // Non-JSON response
      }

      if (response.ok && data.success) {
        setStatusMessage({
          type: 'success',
          text: data.message || 'Thank you! Your project inquiry has been received. We will reply within 24 hours.',
        });
        setFormData({
          name: '',
          email: '',
          phone: '',
          projectType: '',
          message: '',
          honeypot: '',
        });
        setTouched({});
      } else {
        setStatusMessage({
          type: 'error',
          text: data.error || 'Failed to submit your message. Please try again.',
        });
      }
    } catch {
      setStatusMessage({
        type: 'error',
        text: `Network error connecting to the server. Please email us directly at ${import.meta.env.VITE_CONTACT_EMAIL || 'info@creetadevs.com'}.`,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full h-full flex flex-col bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-8 lg:p-10 border border-slate-200/80 shadow-[0_16px_40px_rgba(15,23,42,0.04)] relative">
      {/* Form Header */}
      <div className="mb-5 sm:mb-6 pb-4 sm:pb-5 border-b border-slate-100">
        <h3 className="font-heading text-xl sm:text-2xl font-extrabold text-[#0F172A] tracking-tight">
          Contact <span className="text-[#8C2B32]">Us</span>
        </h3>
        <p className="font-subheading text-xs sm:text-sm text-slate-500 mt-1">
          Fill out the form below and our team will get back to you shortly.
        </p>
      </div>

      {statusMessage && (
        <div
          className={`mb-4 sm:mb-6 p-3.5 sm:p-4 rounded-xl sm:rounded-2xl flex items-start gap-3 text-xs sm:text-sm ${
            statusMessage.type === 'success'
              ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
              : 'bg-rose-50 text-rose-800 border border-rose-200'
          }`}
          role="alert"
        >
          {statusMessage.type === 'success' ? (
            <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-600 shrink-0 mt-0.5" />
          ) : (
            <AlertCircle className="w-4 h-4 sm:w-5 sm:h-5 text-rose-600 shrink-0 mt-0.5" />
          )}
          <div className="flex-1">
            <p className="font-semibold">{statusMessage.type === 'success' ? 'Inquiry Sent' : 'Submission Notice'}</p>
            <p className="mt-0.5 text-xs">{statusMessage.text}</p>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="flex-1 flex flex-col gap-3.5 sm:gap-5">
        {/* Anti-spam Honeypot */}
        <div className="hidden" aria-hidden="true">
          <input
            type="text"
            name="honeypot"
            value={formData.honeypot}
            onChange={handleChange}
            tabIndex={-1}
            autoComplete="off"
          />
        </div>

        {/* Name & Email Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-5">
          {/* Name */}
          <div>
            <label htmlFor="name" className="block text-[11px] sm:text-xs font-bold text-[#0F172A] uppercase tracking-wider mb-1.5 sm:mb-2">
              Your Name <span className="text-[#8C2B32]">*</span>
            </label>
            <input
              id="name"
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              onBlur={() => handleBlur('name')}
              placeholder="John Doe"
              className={`w-full px-3.5 py-2.5 sm:px-4 sm:py-3 rounded-xl bg-slate-50 border text-xs sm:text-sm text-[#0F172A] placeholder:text-slate-400 focus:bg-white focus:outline-none transition-all ${
                touched.name && errors.name
                  ? 'border-rose-400 focus:ring-2 focus:ring-rose-200'
                  : 'border-slate-200 focus:border-[#8C2B32] focus:ring-2 focus:ring-[#8C2B32]/15'
              }`}
            />
            {touched.name && errors.name && (
              <p className="mt-1.5 text-xs text-rose-500">{errors.name}</p>
            )}
          </div>

          {/* Email */}
          <div>
            <label htmlFor="email" className="block text-[11px] sm:text-xs font-bold text-[#0F172A] uppercase tracking-wider mb-1.5 sm:mb-2">
              Your Email <span className="text-[#8C2B32]">*</span>
            </label>
            <input
              id="email"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              onBlur={() => handleBlur('email')}
              placeholder="you@example.com"
              className={`w-full px-3.5 py-2.5 sm:px-4 sm:py-3 rounded-xl bg-slate-50 border text-xs sm:text-sm text-[#0F172A] placeholder:text-slate-400 focus:bg-white focus:outline-none transition-all ${
                touched.email && errors.email
                  ? 'border-rose-400 focus:ring-2 focus:ring-rose-200'
                  : 'border-slate-200 focus:border-[#8C2B32] focus:ring-2 focus:ring-[#8C2B32]/15'
              }`}
            />
            {touched.email && errors.email && (
              <p className="mt-1.5 text-xs text-rose-500">{errors.email}</p>
            )}
          </div>
        </div>

        {/* Phone & Project Type Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-5">
          {/* Phone */}
          <div>
            <label htmlFor="phone" className="block text-[11px] sm:text-xs font-bold text-[#0F172A] uppercase tracking-wider mb-1.5 sm:mb-2">
              Phone Number <span className="text-[#8C2B32]">*</span>
            </label>
            <div className="flex items-stretch gap-2">
              {/* Locked Country Code Input (+91 India) */}
              <div className="flex items-center gap-1.5 px-2.5 sm:px-3 py-2.5 sm:py-3 rounded-xl bg-slate-100 border border-slate-200 shrink-0 select-none">
                <svg className="w-5 h-3.5 rounded-[2px] shrink-0 border border-slate-200/80" viewBox="0 0 24 16" aria-hidden="true">
                  <rect width="24" height="5.33" y="0" fill="#FF9933" />
                  <rect width="24" height="5.34" y="5.33" fill="#FFFFFF" />
                  <rect width="24" height="5.33" y="10.67" fill="#138808" />
                  <circle cx="12" cy="8" r="1.9" fill="none" stroke="#000080" strokeWidth="0.7" />
                  <circle cx="12" cy="8" r="0.45" fill="#000080" />
                </svg>
                <input
                  type="text"
                  value="+91"
                  readOnly
                  tabIndex={-1}
                  aria-label="Country code +91"
                  className="w-7 bg-transparent text-xs sm:text-sm font-bold text-[#0F172A] focus:outline-none cursor-default select-none pointer-events-none"
                />
              </div>

              {/* 10-Digit Number Input */}
              <input
                id="phone"
                type="tel"
                inputMode="numeric"
                pattern="[0-9]{10}"
                maxLength={10}
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                onBlur={() => handleBlur('phone')}
                placeholder="8328796973"
                className={`w-full min-w-0 px-3.5 py-2.5 sm:px-4 sm:py-3 rounded-xl bg-slate-50 border text-xs sm:text-sm text-[#0F172A] placeholder:text-slate-400 focus:bg-white focus:outline-none transition-all ${
                  touched.phone && errors.phone
                    ? 'border-rose-400 focus:ring-2 focus:ring-rose-200'
                    : 'border-slate-200 focus:border-[#8C2B32] focus:ring-2 focus:ring-[#8C2B32]/15'
                }`}
              />
            </div>
            {touched.phone && errors.phone && (
              <p className="mt-1.5 text-xs text-rose-500">{errors.phone}</p>
            )}
          </div>

          {/* Custom Professional Project Type Dropdown with Icons */}
          <div ref={dropdownRef} className="relative">
            <label className="block text-[11px] sm:text-xs font-bold text-[#0F172A] uppercase tracking-wider mb-1.5 sm:mb-2">
              Project Type <span className="text-[#8C2B32]">*</span>
            </label>

            {/* Custom Trigger Button */}
            <button
              type="button"
              onClick={() => setDropdownOpen(!dropdownOpen)}
              onBlur={() => handleBlur('projectType')}
              className={`w-full px-3.5 py-2.5 sm:px-4 sm:py-3 rounded-xl bg-slate-50 border text-left text-xs sm:text-sm flex items-center justify-between transition-all cursor-pointer ${
                dropdownOpen
                  ? 'border-[#8C2B32] bg-white ring-2 ring-[#8C2B32]/15 shadow-sm'
                  : touched.projectType && errors.projectType
                  ? 'border-rose-400 bg-white ring-2 ring-rose-200'
                  : 'border-slate-200 hover:border-slate-300 focus:border-[#8C2B32]'
              }`}
            >
              {selectedOptionObj ? (
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-6 h-6 rounded-lg bg-[#FDF2F4] text-[#8C2B32] flex items-center justify-center shrink-0">
                    {selectedOptionObj.icon}
                  </div>
                  <span className="font-semibold text-[#0F172A] truncate">
                    {selectedOptionObj.label}
                  </span>
                </div>
              ) : (
                <span className="text-slate-400">Select a service</span>
              )}

              <ChevronDown
                className={`w-4 h-4 text-slate-400 shrink-0 transition-transform duration-300 ${
                  dropdownOpen ? 'rotate-180 text-[#8C2B32]' : ''
                }`}
              />
            </button>

            {/* Dropdown Menu Popover with Icons */}
            {dropdownOpen && (
              <div className="absolute top-full left-0 right-0 mt-2 z-50 bg-white rounded-2xl border-2 border-slate-200/90 shadow-[0_20px_40px_rgba(15,23,42,0.14)] p-1.5 max-h-72 overflow-y-auto animate-in fade-in slide-in-from-top-2 duration-200">
                <div className="space-y-1">
                  {projectOptions.map((opt) => {
                    const isSelected = formData.projectType === opt.value;
                    return (
                      <div
                        key={opt.value}
                        onClick={() => selectProjectOption(opt.value)}
                        className={`flex items-center justify-between p-2.5 rounded-xl cursor-pointer transition-all group ${
                          isSelected
                            ? 'bg-[#FDF2F4] text-[#8C2B32]'
                            : 'hover:bg-slate-50 text-[#0F172A]'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div
                            className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-all ${
                              isSelected
                                ? 'bg-[#8C2B32] text-white'
                                : 'bg-[#FDF2F4] group-hover:bg-[#8C2B32] text-[#8C2B32] group-hover:text-white'
                            }`}
                          >
                            {opt.icon}
                          </div>
                          <div className="flex flex-col text-left">
                            <span className={`text-xs font-bold leading-tight ${isSelected ? 'text-[#8C2B32]' : 'group-hover:text-[#8C2B32]'}`}>
                              {opt.label}
                            </span>
                            <span className="text-[10px] text-slate-500 font-normal leading-tight mt-0.5">
                              {opt.description}
                            </span>
                          </div>
                        </div>

                        {isSelected && (
                          <div className="w-5 h-5 rounded-full bg-[#8C2B32] text-white flex items-center justify-center shrink-0 shadow-xs ml-2">
                            <Check className="w-3 h-3 stroke-[3]" />
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {touched.projectType && errors.projectType && (
              <p className="mt-1.5 text-xs text-rose-500">{errors.projectType}</p>
            )}
          </div>
        </div>

        {/* Message */}
        <div className="flex-1 flex flex-col">
          <label htmlFor="message" className="block text-[11px] sm:text-xs font-bold text-[#0F172A] uppercase tracking-wider mb-1.5 sm:mb-2">
            Your Message <span className="text-[#8C2B32]">*</span>
          </label>
          <textarea
            id="message"
            name="message"
            rows={4}
            value={formData.message}
            onChange={handleChange}
            onBlur={() => handleBlur('message')}
            placeholder="Tell us about your project, timeline, and goals..."
            className={`w-full flex-1 min-h-[120px] px-3.5 py-2.5 sm:px-4 sm:py-3 rounded-xl bg-slate-50 border text-xs sm:text-sm text-[#0F172A] placeholder:text-slate-400 focus:bg-white focus:outline-none transition-all resize-y ${
              touched.message && errors.message
                ? 'border-rose-400 focus:ring-2 focus:ring-rose-200'
                : 'border-slate-200 focus:border-[#8C2B32] focus:ring-2 focus:ring-[#8C2B32]/15'
            }`}
          />
          {touched.message && errors.message && (
            <p className="mt-1 text-xs text-rose-500">{errors.message}</p>
          )}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading}
          className="w-full flex items-center justify-center gap-2 py-3 sm:py-4 px-5 sm:px-6 rounded-xl sm:rounded-2xl text-xs sm:text-base font-semibold text-white bg-[#8C2B32] hover:bg-[#731F25] active:scale-[0.99] disabled:opacity-60 disabled:cursor-not-allowed shadow-[0_8px_20px_rgba(140,43,50,0.25)] hover:shadow-[0_12px_28px_rgba(140,43,50,0.35)] transition-all duration-300 group cursor-pointer"
        >
          {loading ? (
            <>
              <Loader2 className="w-4 h-4 sm:w-5 sm:h-5 animate-spin" />
              <span>Sending Inquiry...</span>
            </>
          ) : (
            <>
              <Send className="w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform duration-300 group-hover:translate-x-1" />
              <span>Send Message</span>
            </>
          )}
        </button>
      </form>
    </div>
  );
};
