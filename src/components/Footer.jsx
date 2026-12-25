import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUp, FileText, Heart } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export default function Footer({ onOpenResume }) {
  const { personalInfo } = PORTFOLIO_DATA;
  const year = new Date().getFullYear();

  return (
    <footer className="pt-4 pb-12 no-print">
      {/* Thank You Closing Card */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5 }}
        className="relative p-[1.5px] rounded-2xl bg-gradient-to-r from-blue-500 via-violet-500 to-cyan-400 mb-8 shadow-md shadow-indigo-500/10"
      >
        <div className="rounded-[14.5px] bg-gradient-to-br from-white via-blue-50/40 to-indigo-50/40 dark:from-[#0F172A] dark:via-indigo-950/30 dark:to-[#0F172A] px-6 py-8 sm:py-10 text-center">
          <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-gradient-to-br from-blue-600 via-violet-600 to-cyan-500 text-white shadow-sm mb-3">
            <Heart className="w-4 h-4 fill-current" />
          </div>
          <h2 className="font-editorial text-2xl sm:text-3xl font-medium text-slate-900 dark:text-white tracking-tight">
            Thank you for visiting!
          </h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 max-w-md mx-auto leading-relaxed">
            I appreciate your time exploring my portfolio. Looking forward to connecting and contributing to meaningful engineering work.
          </p>
          <p className="mt-3 text-xs font-mono text-gradient-accent font-semibold">
            — {personalInfo.fullName}
          </p>
        </div>
      </motion.div>

      {/* Bottom Meta Row */}
      <div className="pt-6 border-t border-slate-200/80 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
        <p className="font-mono text-[11px] text-center sm:text-left">
          © {year} {personalInfo.fullName} · Graduate Engineering Portfolio
        </p>

        <div className="flex items-center gap-3">
          <button
            onClick={onOpenResume}
            className="inline-flex items-center gap-1.5 text-[11px] font-mono hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
          >
            <FileText className="w-3.5 h-3.5" />
            Resume (PDF)
          </button>
          <span className="text-slate-300 dark:text-slate-700">|</span>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex items-center gap-1 text-[11px] font-mono hover:text-slate-900 dark:hover:text-white transition-colors"
          >
            Top
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
