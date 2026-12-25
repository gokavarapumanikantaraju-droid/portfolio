import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export default function OpeningIntro({ onComplete }) {
  const { personalInfo } = PORTFOLIO_DATA;

  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete();
    }, 1550);

    const handleKey = (e) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        clearTimeout(timer);
        onComplete();
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('keydown', handleKey);
    };
  }, [onComplete]);

  return (
    <motion.div
      key="opening-intro"
      initial={{ y: 0 }}
      exit={{ y: '-100%' }}
      transition={{ duration: 0.72, ease: [0.76, 0, 0.24, 1] }}
      onClick={onComplete}
      role="presentation"
      aria-label="Portfolio opening animation"
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#070C18] text-white overflow-hidden cursor-pointer select-none no-print"
    >
      {/* Subtle Ambient Color Glow */}
      <motion.div
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9, ease: 'easeOut' }}
        aria-hidden="true"
        className="absolute w-[480px] h-[480px] rounded-full bg-gradient-to-tr from-blue-600/25 via-violet-600/20 to-cyan-500/20 blur-[110px] pointer-events-none"
      />

      {/* Centered Identity Mark */}
      <div className="relative z-10 flex flex-col items-center text-center px-6">
        {/* Animated Monogram Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.7, rotate: -8 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="relative p-[2.5px] rounded-2xl animate-gradient-border shadow-xl shadow-indigo-500/25 mb-6"
        >
          <div className="w-16 h-16 sm:w-[72px] sm:h-[72px] rounded-[13.5px] bg-[#0B1224] flex items-center justify-center">
            <span className="font-editorial text-2xl font-semibold tracking-wider text-white">
              MR
            </span>
          </div>
        </motion.div>

        {/* Name Reveal */}
        <div className="overflow-hidden">
          <motion.h1
            initial={{ y: '100%', opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.55, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="font-editorial text-3xl sm:text-5xl font-medium tracking-tight text-white leading-tight"
          >
            {personalInfo.fullName}
          </motion.h1>
        </div>

        {/* Subtitle Reveal */}
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.42 }}
          className="mt-3 text-[11px] sm:text-xs font-mono uppercase tracking-[0.22em] text-blue-200/80"
        >
          Graduate ECE Portfolio · Quantum · VLSI · Embedded
        </motion.p>

        {/* Sleek Progress Sweep Line */}
        <div className="mt-7 w-44 sm:w-56 h-[2px] rounded-full bg-white/10 overflow-hidden">
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.15, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="h-full origin-left bg-gradient-to-r from-blue-500 via-violet-400 to-cyan-400"
          />
        </div>
      </div>

      {/* Subtle Bottom Hint */}
      <motion.span
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.45 }}
        transition={{ delay: 0.6, duration: 0.4 }}
        className="absolute bottom-7 text-[10px] font-mono uppercase tracking-[0.18em] text-slate-300"
      >
        Click anywhere to skip
      </motion.span>
    </motion.div>
  );
}
