import React from 'react';
import { ArrowUp, FileText } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export default function Footer({ onOpenResume }) {
  const { personalInfo } = PORTFOLIO_DATA;
  const year = new Date().getFullYear();

  return (
    <footer className="pt-8 pb-12 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400 no-print">
      <p className="font-mono text-[11px] text-center sm:text-left">
        © {year} {personalInfo.fullName} · Graduate Engineering Portfolio
      </p>

      <div className="flex items-center gap-3">
        <button
          onClick={onOpenResume}
          className="inline-flex items-center gap-1.5 text-[11px] font-mono hover:text-[#1D4ED8] dark:hover:text-blue-400 transition-colors"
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
    </footer>
  );
}
