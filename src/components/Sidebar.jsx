import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FileText,
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Github,
  Sun,
  Moon,
  Menu,
  X,
} from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { useTheme } from '../lib/themeContext';

export const NAV_SECTIONS = [
  { id: 'profile', num: '01', label: 'Profile', dot: 'bg-blue-500' },
  { id: 'education', num: '02', label: 'Education', dot: 'bg-indigo-500' },
  { id: 'experience', num: '03', label: 'Experience', dot: 'bg-emerald-500' },
  { id: 'projects', num: '04', label: 'Projects', dot: 'bg-violet-500' },
  { id: 'publication', num: '05', label: 'Research Paper', dot: 'bg-fuchsia-500' },
  { id: 'skills', num: '06', label: 'Skills', dot: 'bg-cyan-500' },
  { id: 'credentials', num: '07', label: 'Honors & Certs', dot: 'bg-amber-500' },
  { id: 'contact', num: '08', label: 'Contact', dot: 'bg-teal-500' },
];

export default function Sidebar({ onOpenResume }) {
  const { personalInfo } = PORTFOLIO_DATA;
  const { theme, toggleTheme } = useTheme();
  const [activeSection, setActiveSection] = useState('profile');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + 140;
      let current = 'profile';
      for (const sec of NAV_SECTIONS) {
        const el = document.getElementById(sec.id);
        if (el && el.offsetTop <= scrollPos) {
          current = sec.id;
        }
      }
      setActiveSection(current);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Mobile / Tablet Compact Top Bar */}
      <header className="lg:hidden sticky top-0 z-40 bg-white/90 dark:bg-[#0F172A]/90 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800 no-print">
        <div className="px-4 h-14 flex items-center justify-between gap-3">
          <a href="#profile" className="flex items-center gap-2.5 min-w-0">
            <div className="p-[2px] rounded-full animate-gradient-border shrink-0">
              <img
                src={personalInfo.photoOriginal}
                alt={personalInfo.fullName}
                className="w-8 h-8 rounded-full object-cover object-top bg-white dark:bg-slate-900"
                onError={(e) => {
                  e.currentTarget.src = `${import.meta.env.BASE_URL || '/'}assets/profile_original.jpg`;
                }}
              />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-slate-900 dark:text-white truncate font-editorial leading-tight">
                Manikanta Raju
              </p>
              <p className="text-[10px] font-mono text-indigo-600 dark:text-indigo-400 truncate uppercase tracking-wider">
                B.Tech ECE · Portfolio
              </p>
            </div>
          </a>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              onClick={onOpenResume}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-xs font-medium shadow-sm hover:opacity-95 transition-opacity"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Resume</span>
            </button>
            <button
              onClick={toggleTheme}
              className="p-2 rounded-md border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              aria-label="Toggle color theme"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-indigo-600" />}
            </button>
            <button
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="p-2 rounded-md border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Animated Mobile Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.nav
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.22 }}
              className="overflow-hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F172A]"
            >
              <div className="px-4 py-3 space-y-1">
                {NAV_SECTIONS.map((sec) => {
                  const isActive = activeSection === sec.id;
                  return (
                    <a
                      key={sec.id}
                      href={`#${sec.id}`}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                        isActive
                          ? 'bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-950/60 dark:to-indigo-950/40 text-blue-700 dark:text-blue-300 font-semibold'
                          : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/50'
                      }`}
                    >
                      <span className={`w-1.5 h-1.5 rounded-full ${isActive ? sec.dot : 'bg-slate-300 dark:bg-slate-700'}`} />
                      <span className="font-mono text-[11px] text-slate-400 dark:text-slate-500 w-5">
                        {sec.num}
                      </span>
                      <span>{sec.label}</span>
                    </a>
                  );
                })}
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      {/* Desktop Sticky Left Identity Rail */}
      <motion.aside
        initial={{ opacity: 0, x: -18 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="hidden lg:flex lg:flex-col lg:justify-between lg:sticky lg:top-0 lg:h-screen lg:w-[304px] xl:w-[336px] shrink-0 bg-white/85 dark:bg-[#0F172A]/85 backdrop-blur-xl border-r border-slate-200/80 dark:border-slate-800 px-7 py-8 overflow-y-auto no-print"
      >
        <div>
          {/* Subtle Top Accent Ribbon */}
          <div className="h-1 w-14 rounded-full bg-gradient-to-r from-blue-600 via-violet-500 to-cyan-400 mb-6" />

          {/* Portrait & Identity */}
          <div className="mb-6">
            <motion.div
              whileHover={{ scale: 1.03 }}
              transition={{ type: 'spring', stiffness: 320, damping: 20 }}
              className="w-[104px] h-[104px] p-[2.5px] rounded-2xl animate-gradient-border shadow-md shadow-indigo-500/15 mb-5"
            >
              <div className="w-full h-full rounded-[13.5px] overflow-hidden bg-white dark:bg-slate-900">
                <img
                  src={personalInfo.photoOriginal}
                  alt={personalInfo.fullName}
                  className="w-full h-full object-cover object-top"
                  onError={(e) => {
                    e.currentTarget.src = `${import.meta.env.BASE_URL || '/'}assets/profile_original.jpg`;
                  }}
                />
              </div>
            </motion.div>

            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200/80 dark:border-emerald-800/60 text-[11px] font-mono font-medium text-emerald-700 dark:text-emerald-400 mb-3">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              Open to graduate roles
            </div>

            <h1 className="font-editorial text-[26px] font-semibold leading-[1.16] tracking-tight text-slate-900 dark:text-white">
              {personalInfo.fullName}
            </h1>

            <p className="mt-2 text-[13px] font-semibold text-gradient-accent">
              {personalInfo.title}
            </p>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              B.Tech ECE Candidate · BVC College of Engineering
            </p>
          </div>

          {/* Primary Metadata */}
          <div className="space-y-2 pb-6 mb-6 border-b border-slate-200/80 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-400">
            <div className="flex items-center gap-2.5">
              <MapPin className="w-3.5 h-3.5 text-amber-500 shrink-0" />
              <span>{personalInfo.location}</span>
            </div>
            <a
              href={`mailto:${personalInfo.email}`}
              className="flex items-center gap-2.5 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-blue-500 shrink-0" />
              <span className="truncate">{personalInfo.email}</span>
            </a>
            <a
              href={`tel:${personalInfo.phone}`}
              className="flex items-center gap-2.5 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
              <span>{personalInfo.phone}</span>
            </a>
          </div>

          {/* Numbered Dossier Index with Sliding Framer Motion Indicator */}
          <nav aria-label="Portfolio sections" className="space-y-1">
            <p className="text-[10px] font-mono uppercase tracking-[0.14em] text-slate-400 dark:text-slate-500 mb-2.5 px-2.5">
              Portfolio Contents
            </p>
            {NAV_SECTIONS.map((sec) => {
              const isActive = activeSection === sec.id;
              return (
                <a
                  key={sec.id}
                  href={`#${sec.id}`}
                  className={`relative flex items-center gap-3 px-3 py-2 rounded-lg text-[13px] transition-colors ${
                    isActive
                      ? 'text-slate-900 dark:text-white font-semibold'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavPill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-lg bg-gradient-to-r from-blue-50 via-indigo-50/80 to-cyan-50/50 dark:from-blue-950/70 dark:via-indigo-950/50 dark:to-cyan-950/30 border border-blue-200/70 dark:border-blue-800/50 -z-10"
                    />
                  )}
                  <span
                    className={`w-1.5 h-1.5 rounded-full transition-transform ${
                      isActive ? `${sec.dot} scale-125` : 'bg-slate-300 dark:bg-slate-700'
                    }`}
                  />
                  <span
                    className={`font-mono text-[11px] tabular-nums w-5 ${
                      isActive
                        ? 'text-indigo-600 dark:text-indigo-400 font-semibold'
                        : 'text-slate-400 dark:text-slate-500'
                    }`}
                  >
                    {sec.num}
                  </span>
                  <span>{sec.label}</span>
                </a>
              );
            })}
          </nav>
        </div>

        {/* Bottom Actions */}
        <div className="pt-6 mt-6 border-t border-slate-200/80 dark:border-slate-800 space-y-3">
          <motion.button
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.98 }}
            onClick={onOpenResume}
            className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 hover:brightness-110 text-white text-xs font-semibold tracking-wide shadow-md shadow-indigo-500/25 transition-all"
          >
            <FileText className="w-3.5 h-3.5" />
            View Resume (PDF)
          </motion.button>

          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 text-sky-600 dark:text-sky-400 hover:bg-sky-50 dark:hover:bg-sky-950/40 hover:border-sky-300 dark:hover:border-sky-700 transition-colors"
                title="LinkedIn"
                aria-label="LinkedIn Profile"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-violet-50 hover:text-violet-700 dark:hover:bg-violet-950/40 dark:hover:text-violet-400 hover:border-violet-300 dark:hover:border-violet-700 transition-colors"
                title="GitHub"
                aria-label="GitHub Profile"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${personalInfo.email}`}
                className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-950/40 hover:border-blue-300 dark:hover:border-blue-700 transition-colors"
                title="Email"
                aria-label="Send Email"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>

            <button
              onClick={toggleTheme}
              className="inline-flex items-center gap-1.5 px-2.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 text-[11px] font-mono transition-colors"
              aria-label="Toggle color theme"
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="w-3.5 h-3.5 text-amber-400" />
                  <span>Light</span>
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5 text-indigo-600" />
                  <span>Dark</span>
                </>
              )}
            </button>
          </div>
        </div>
      </motion.aside>
    </>
  );
}
