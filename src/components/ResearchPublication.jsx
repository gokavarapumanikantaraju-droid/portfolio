import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Sparkles, ArrowUpRight, Cpu, Layers, Compass } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export default function ResearchPublication() {
  const { publications, personalInfo } = PORTFOLIO_DATA;
  if (!publications || publications.length === 0) return null;

  const keyTopics = [
    { label: 'Multi-Qubit State Vectors', icon: Layers },
    { label: 'Partial Trace Computation', icon: Cpu },
    { label: '3D Bloch Sphere Visualization', icon: Compass },
  ];

  return (
    <section id="publication" className="py-16 border-b border-slate-200/80 dark:border-slate-800 scroll-mt-8">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45 }}
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-fuchsia-50 dark:bg-fuchsia-950/50 border border-fuchsia-200/80 dark:border-fuchsia-800/60 text-[11px] font-mono uppercase tracking-[0.12em] text-fuchsia-700 dark:text-fuchsia-300 mb-3 font-medium">
          <span className="font-semibold">05</span>
          <span className="w-3 h-px bg-fuchsia-400" />
          <span>Research Publication</span>
        </div>

        <h2 className="font-editorial text-2xl sm:text-3xl font-medium text-slate-900 dark:text-white tracking-tight mb-2">
          Highlighted Research Paper
        </h2>
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="h-[3px] w-16 origin-left rounded-full bg-gradient-to-r from-fuchsia-500 via-violet-500 to-indigo-500 mb-8"
        />
      </motion.div>

      <div className="space-y-6">
        {publications.map((pub, idx) => (
          <motion.article
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5 }}
            whileHover={{ y: -3 }}
            className="relative p-[2px] rounded-2xl bg-gradient-to-br from-fuchsia-500 via-violet-600 to-indigo-600 shadow-lg shadow-violet-500/20"
          >
            <div className="relative rounded-[14px] bg-white dark:bg-[#0F172A] p-6 sm:p-8 overflow-hidden">
              {/* Soft decorative glow */}
              <div
                aria-hidden="true"
                className="absolute -top-16 -right-16 w-56 h-56 rounded-full bg-gradient-to-br from-fuchsia-400/20 via-violet-400/15 to-transparent blur-3xl pointer-events-none"
              />

              <div className="relative z-10">
                {/* Top Highlight Badges */}
                <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r from-fuchsia-600 via-violet-600 to-indigo-600 text-white text-[11px] font-mono font-semibold uppercase tracking-wider shadow-sm">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Featured Research Paper</span>
                  </div>

                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-violet-50 dark:bg-violet-950/60 border border-violet-200 dark:border-violet-800/60 text-[11px] font-mono font-medium text-violet-700 dark:text-violet-300">
                    <BookOpen className="w-3.5 h-3.5" />
                    Quantum Computing
                  </span>
                </div>

                {/* Editorial Paper Title */}
                <h3 className="font-editorial text-xl sm:text-[26px] font-semibold leading-[1.28] text-slate-900 dark:text-white tracking-tight mb-3">
                  “{pub.title}”
                </h3>

                {/* Author Line */}
                <p className="text-xs font-mono text-slate-500 dark:text-slate-400 mb-5 pb-5 border-b border-slate-100 dark:border-slate-800">
                  Author:{' '}
                  <span className="font-semibold text-slate-800 dark:text-slate-200">
                    {personalInfo.fullName}
                  </span>
                  <span className="mx-2 text-slate-300 dark:text-slate-700">|</span>
                  <span>BVC College of Engineering · AQVH 2025 Research Track</span>
                </p>

                {/* Abstract / Summary */}
                <div className="pl-4 border-l-[3px] border-fuchsia-500 mb-6">
                  <p className="text-[11px] font-mono uppercase tracking-wider text-fuchsia-600 dark:text-fuchsia-400 font-semibold mb-1">
                    Paper Overview
                  </p>
                  <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-relaxed">
                    {pub.description} Connects formal density-matrix partial trace reduction with real-time visual inspection of entangled and separable qubit states on the Bloch sphere.
                  </p>
                </div>

                {/* Key Technical Contributions */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
                  {keyTopics.map((topic) => {
                    const Icon = topic.icon;
                    return (
                      <div
                        key={topic.label}
                        className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-gradient-to-r from-fuchsia-50/70 to-indigo-50/70 dark:from-fuchsia-950/30 dark:to-indigo-950/30 border border-violet-200/70 dark:border-violet-800/50"
                      >
                        <Icon className="w-4 h-4 text-violet-600 dark:text-violet-400 shrink-0" />
                        <span className="text-xs font-medium text-slate-800 dark:text-slate-200 leading-snug">
                          {topic.label}
                        </span>
                      </div>
                    );
                  })}
                </div>

                {/* Actions */}
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href="#projects"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-gradient-to-r from-fuchsia-600 via-violet-600 to-indigo-600 hover:brightness-110 text-white text-xs font-semibold shadow-sm shadow-violet-500/25 transition-all"
                  >
                    <span>Explore Interactive Visualizer</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-violet-200 dark:border-violet-800 bg-white dark:bg-slate-900 text-violet-700 dark:text-violet-300 hover:bg-violet-50 dark:hover:bg-violet-950/40 text-xs font-medium transition-colors"
                  >
                    Request Paper Copy
                  </a>
                </div>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
