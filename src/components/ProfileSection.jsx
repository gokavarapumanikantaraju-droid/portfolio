import React from 'react';
import { motion } from 'framer-motion';
import { FileText, Mail, MapPin, Linkedin, Github, Cpu, Layers, ShieldCheck, Cloud, BookOpen, ArrowDownRight } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export default function ProfileSection({ onOpenResume }) {
  const { personalInfo } = PORTFOLIO_DATA;

  const highlights = [
    {
      label: 'National Recognition',
      value: '2nd Place',
      detail: 'AQVH 2025 Semifinals',
      accent: 'border-t-amber-500',
      valueColor: 'text-amber-700 dark:text-amber-400',
    },
    {
      label: 'Diploma ECE',
      value: '76.57%',
      detail: 'VSM College (2021–2024)',
      accent: 'border-t-blue-600',
      valueColor: 'text-blue-700 dark:text-blue-400',
    },
    {
      label: 'Industry Experience',
      value: '2 Internships',
      detail: 'MIVI & Premier Energies',
      accent: 'border-t-emerald-500',
      valueColor: 'text-emerald-700 dark:text-emerald-400',
    },
    {
      label: 'Credentials',
      value: '11 Verified',
      detail: 'IBM, MNIT, TCS, CSC, JNTUK',
      accent: 'border-t-violet-500',
      valueColor: 'text-violet-700 dark:text-violet-400',
    },
  ];

  const focusAreas = [
    {
      icon: Cpu,
      title: 'Quantum Circuit Simulation',
      desc: 'Multi-qubit state vector computation, partial trace operations, and 3D Bloch sphere visualization.',
      chip: 'bg-violet-100 text-violet-700 dark:bg-violet-950/60 dark:text-violet-300',
      hover: 'hover:border-violet-300 dark:hover:border-violet-700/70',
    },
    {
      icon: Layers,
      title: 'VLSI & Digital Logic',
      desc: 'Digital circuit synthesis, NAND logic gating, microcontroller C, and FPGA fundamentals (JNTUK Certified).',
      chip: 'bg-blue-100 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300',
      hover: 'hover:border-blue-300 dark:hover:border-blue-700/70',
    },
    {
      icon: ShieldCheck,
      title: 'Hardware QA & Manufacturing',
      desc: 'Acoustic device testing at MIVI and photovoltaic solar cell line inspection at Premier Energies.',
      chip: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300',
      hover: 'hover:border-emerald-300 dark:hover:border-emerald-700/70',
    },
    {
      icon: Cloud,
      title: 'AWS Cloud & Full-Stack',
      desc: 'Cloud deployment fundamentals, responsive web interfaces, and human-centered UI engineering.',
      chip: 'bg-cyan-100 text-cyan-700 dark:bg-cyan-950/60 dark:text-cyan-300',
      hover: 'hover:border-cyan-300 dark:hover:border-cyan-700/70',
    },
  ];

  return (
    <section id="profile" className="pb-16 border-b border-slate-200/80 dark:border-slate-800 scroll-mt-8">
      {/* Mobile-only Compact Identity Intro */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="lg:hidden mb-8 p-5 rounded-2xl bg-white/90 dark:bg-[#0F172A]/90 border border-slate-200 dark:border-slate-800 shadow-sm"
      >
        <div className="flex items-start gap-4">
          <div className="p-[2px] rounded-xl animate-gradient-border shrink-0">
            <img
              src={personalInfo.photoOriginal}
              alt={personalInfo.fullName}
              className="w-16 h-16 rounded-[10px] object-cover object-top bg-white dark:bg-slate-900"
              onError={(e) => {
                e.currentTarget.src = `${import.meta.env.BASE_URL || '/'}assets/profile_original.jpg`;
              }}
            />
          </div>
          <div className="min-w-0">
            <h1 className="font-editorial text-2xl font-semibold text-slate-900 dark:text-white leading-tight">
              {personalInfo.fullName}
            </h1>
            <p className="text-xs font-semibold text-gradient-accent mt-1">
              {personalInfo.title}
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 flex items-center gap-1">
              <MapPin className="w-3 h-3 text-amber-500" />
              {personalInfo.location}
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2 mt-4 pt-4 border-t border-slate-100 dark:border-slate-800">
          <button
            onClick={onOpenResume}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-xs font-semibold shadow-sm"
          >
            <FileText className="w-3.5 h-3.5" />
            Resume (PDF)
          </button>
          <a
            href={`mailto:${personalInfo.email}`}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-blue-200 dark:border-blue-800 text-blue-700 dark:text-blue-300 text-xs font-medium bg-blue-50/70 dark:bg-blue-950/30"
          >
            <Mail className="w-3.5 h-3.5" />
            Email
          </a>
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noreferrer"
            className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 text-sky-600 dark:text-sky-400"
            aria-label="LinkedIn"
          >
            <Linkedin className="w-3.5 h-3.5" />
          </a>
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noreferrer"
            className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300"
            aria-label="GitHub"
          >
            <Github className="w-3.5 h-3.5" />
          </a>
        </div>
      </motion.div>

      {/* Section Index Label */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/50 border border-blue-200/80 dark:border-blue-800/60 text-[11px] font-mono uppercase tracking-[0.12em] text-blue-700 dark:text-blue-300 mb-5 font-medium"
      >
        <span className="font-semibold">01</span>
        <span className="w-3 h-px bg-blue-400" />
        <span>Profile &amp; Summary</span>
      </motion.div>

      {/* Editorial Statement with Gradient Highlight */}
      <motion.h2
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        className="font-editorial text-3xl sm:text-[42px] font-medium text-slate-900 dark:text-white leading-[1.16] tracking-tight mb-5 max-w-3xl"
      >
        Electronics &amp; Communication Engineer focused on{' '}
        <span className="italic text-gradient-accent">
          quantum simulation, VLSI design, and reliable hardware systems.
        </span>
      </motion.h2>

      {/* Concise Bio */}
      <motion.p
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.16 }}
        className="text-[15px] leading-[1.72] text-slate-600 dark:text-slate-300 max-w-2xl mb-5"
      >
        {personalInfo.bio}
      </motion.p>

      {/* Highlighted Research Paper Callout Strip */}
      <motion.a
        href="#publication"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.2 }}
        whileHover={{ x: 3 }}
        className="inline-flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-gradient-to-r from-fuchsia-50 via-violet-50 to-indigo-50 dark:from-fuchsia-950/40 dark:via-violet-950/40 dark:to-indigo-950/30 border border-fuchsia-200/80 dark:border-fuchsia-800/60 text-xs text-slate-800 dark:text-slate-200 mb-8 shadow-sm hover:shadow-md transition-all max-w-2xl"
      >
        <span className="p-1.5 rounded-md bg-gradient-to-br from-fuchsia-600 to-indigo-600 text-white shrink-0">
          <BookOpen className="w-3.5 h-3.5" />
        </span>
        <span className="leading-snug">
          <strong className="font-mono uppercase text-[10px] tracking-wider text-fuchsia-700 dark:text-fuchsia-300 mr-1.5">
            Research Paper:
          </strong>
          <span className="font-medium">
            Quantum State Visualizer — Partial Trace &amp; Bloch Sphere Representation
          </span>
        </span>
        <ArrowDownRight className="w-3.5 h-3.5 text-violet-600 dark:text-violet-400 shrink-0" />
      </motion.a>

      {/* Colorful Dossier Summary Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 mb-10">
        {highlights.map((item, idx) => (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.22 + idx * 0.07 }}
            whileHover={{ y: -3 }}
            className={`p-4 rounded-xl bg-white/90 dark:bg-[#0F172A]/90 border border-slate-200/80 dark:border-slate-800 border-t-[3px] ${item.accent} shadow-sm hover:shadow-md transition-shadow`}
          >
            <p className="text-[10px] font-mono uppercase tracking-wider text-slate-400 dark:text-slate-500">
              {item.label}
            </p>
            <p className={`text-lg font-bold mt-1 tracking-tight ${item.valueColor}`}>
              {item.value}
            </p>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 leading-snug">
              {item.detail}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Technical Focus Areas */}
      <div>
        <h3 className="text-[11px] font-mono uppercase tracking-[0.12em] text-slate-500 dark:text-slate-400 mb-4">
          Core Engineering Focus
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {focusAreas.map((area, idx) => {
            const Icon = area.icon;
            return (
              <motion.div
                key={area.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.07 }}
                whileHover={{ y: -3 }}
                className={`flex items-start gap-3.5 p-4 rounded-xl bg-white/90 dark:bg-[#0F172A]/90 border border-slate-200/80 dark:border-slate-800 ${area.hover} shadow-sm hover:shadow-md transition-all`}
              >
                <div className={`p-2.5 rounded-lg shrink-0 mt-0.5 ${area.chip}`}>
                  <Icon className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-slate-900 dark:text-white">
                    {area.title}
                  </h4>
                  <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400 mt-1">
                    {area.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
