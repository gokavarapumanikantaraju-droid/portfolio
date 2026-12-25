import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, Trophy, Zap } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { useTheme } from '../lib/themeContext';
import BlochSphere3D from './BlochSphere3D';

export default function ResearchQuantum() {
  const quantum = PORTFOLIO_DATA.projects[0];
  const { theme } = useTheme();

  return (
    <section id="research" className="relative py-24 overflow-hidden bg-slate-50 dark:bg-slate-900 border-t border-slate-200/50 dark:border-slate-800/50 transition-colors duration-300">
      {/* Background Accent */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-500/2 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 dark:bg-blue-955/40 border border-blue-200 dark:border-blue-800/40 text-xs font-mono text-blue-650 dark:text-blue-400 mb-4 font-semibold">
            <Cpu className="w-3.5 h-3.5" />
            <span>QUANTUM RESEARCH & HACKATHONS</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight font-grotesk">
            National-Level <span className="text-blue-600 dark:text-blue-400">Quantum Innovation</span>
          </h2>
          <div className="w-12 h-1 bg-blue-600 rounded-full mt-4" />
        </motion.div>

        {/* AQVH 2025 Spotlight Feature Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700/80 rounded-2xl p-6 sm:p-10 lg:p-14 shadow-sm"
        >
          {/* Award badge */}
          <div className="absolute top-6 right-6 flex items-center gap-2 px-4 py-1.5 bg-amber-50 dark:bg-amber-955/20 border border-amber-200 dark:border-amber-800/40 rounded-full">
            <Trophy className="w-4 h-4 text-amber-605 dark:text-amber-400" />
            <span className="text-xs font-mono font-bold text-amber-700 dark:text-amber-400">AQVH 2025 · 2ND PLACE (RUNNERS)</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">

            {/* Left: Info */}
            <div>
              <div className="flex items-center gap-3 mb-5">
                <div className="p-3 rounded-2xl bg-blue-50 dark:bg-blue-950/40 text-blue-650 dark:text-blue-400">
                  <Cpu className="w-7 h-7" />
                </div>
                <div>
                  <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white font-grotesk">{quantum.title}</h3>
                  <p className="text-xs font-mono text-blue-650 dark:text-blue-400">{quantum.tagline}</p>
                </div>
              </div>

              <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-6 text-sm sm:text-base">{quantum.description}</p>

              <div className="mb-6">
                <h4 className="text-[10px] font-mono text-slate-450 dark:text-slate-500 uppercase tracking-widest mb-2 font-bold">PROBLEM SOLVED</h4>
                <p className="text-sm text-slate-700 dark:text-slate-300 pl-4 border-l-2 border-pink-500/50 dark:border-pink-550/40 leading-relaxed">{quantum.problem}</p>
              </div>

              <div className="mb-6">
                <h4 className="text-[10px] font-mono text-slate-450 dark:text-slate-500 uppercase tracking-widest mb-2 font-bold">SOLUTION ENGINEERED</h4>
                <p className="text-sm text-slate-700 dark:text-slate-300 pl-4 border-l-2 border-blue-500/50 dark:border-blue-550/40 leading-relaxed">{quantum.solution}</p>
              </div>

              <div className="mb-6">
                <h4 className="text-[10px] font-mono text-slate-450 dark:text-slate-500 uppercase tracking-widest mb-2 font-bold">RESULTS ACHIEVED</h4>
                <ul className="space-y-2.5">
                  {quantum.results.map((r, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300">
                      <Zap className="w-4 h-4 text-blue-600 dark:text-blue-405 shrink-0 mt-0.5" />
                      {r}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tech Stack Pills */}
              <div className="flex flex-wrap gap-2 pt-2">
                {quantum.techStack.map((tech) => (
                  <span key={tech} className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600/50 text-xs font-mono text-slate-650 dark:text-slate-300">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Right: Bloch Sphere Visual Illustration */}
            <div className="flex flex-col items-center justify-center">
              <BlochSphere3D />
              <p className="mt-6 text-xs font-mono text-slate-500 dark:text-slate-400 text-center">
                Interactive Bloch Sphere · Multi-Qubit State Vector Representation
              </p>
            </div>

          </div>
        </motion.div>

      </div>
    </section>
  );
}
