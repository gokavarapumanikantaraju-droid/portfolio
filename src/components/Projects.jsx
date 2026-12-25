import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Github, ChevronDown, Trophy, Cpu, CheckCircle2, BarChart3 } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import BlochSphere3D from './BlochSphere3D';

export default function Projects() {
  const { projects, personalInfo } = PORTFOLIO_DATA;
  const [expandedId, setExpandedId] = useState(null);
  const [showBlochDemo, setShowBlochDemo] = useState(false);

  const featured = projects.find((p) => p.id === 'quantum-visualizer');
  const others = projects.filter((p) => p.id !== 'quantum-visualizer');

  return (
    <section id="projects" className="py-16 border-b border-slate-200/80 dark:border-slate-800 scroll-mt-8">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45 }}
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-50 dark:bg-violet-950/50 border border-violet-200/80 dark:border-violet-800/60 text-[11px] font-mono uppercase tracking-[0.12em] text-violet-700 dark:text-violet-300 mb-3 font-medium">
          <span className="font-semibold">04</span>
          <span className="w-3 h-px bg-violet-400" />
          <span>Selected Projects</span>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-2">
          <h2 className="font-editorial text-2xl sm:text-3xl font-medium text-slate-900 dark:text-white tracking-tight">
            Engineering &amp; Research Work
          </h2>
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-mono text-violet-600 dark:text-violet-400 hover:underline transition-colors"
          >
            <Github className="w-3.5 h-3.5" />
            View GitHub Profile
          </a>
        </div>
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="h-[3px] w-14 origin-left rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-400 mb-8"
        />
      </motion.div>

      {/* Featured Case Study */}
      {featured && (
        <motion.article
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5 }}
          className="group bg-white/95 dark:bg-[#0F172A]/95 border border-violet-200/80 dark:border-violet-900/60 rounded-2xl overflow-hidden mb-6 shadow-sm hover:shadow-lg hover:shadow-violet-500/10 transition-all"
        >
          <div className="grid grid-cols-1 md:grid-cols-12">
            <div className="md:col-span-5 relative min-h-[220px] bg-slate-100 dark:bg-slate-900 overflow-hidden border-b md:border-b-0 md:border-r border-slate-200 dark:border-slate-800">
              <img
                src={featured.image}
                alt={featured.title}
                className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
              />
              <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-gradient-to-r from-amber-400 to-orange-400 text-slate-950 text-[10px] font-mono font-bold shadow-md">
                <Trophy className="w-3 h-3" />
                AQVH 2025 · 2nd Place
              </span>
            </div>

            <div className="md:col-span-7 p-5 sm:p-6 flex flex-col justify-between">
              <div>
                <p className="text-[11px] font-mono uppercase tracking-wider text-violet-600 dark:text-violet-400 font-semibold mb-1">
                  Featured Project · {featured.category}
                </p>
                <h3 className="text-xl font-semibold text-slate-900 dark:text-white tracking-tight">
                  {featured.title}
                </h3>
                <p className="text-xs font-mono text-slate-500 dark:text-slate-400 mt-1 mb-3">
                  {featured.team} · {featured.timeline}
                </p>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                  {featured.description}
                </p>

                <div className="space-y-2.5 text-xs leading-relaxed mb-5">
                  <div className="pl-3 border-l-2 border-fuchsia-400 dark:border-fuchsia-500">
                    <span className="font-semibold text-slate-900 dark:text-white">Problem: </span>
                    <span className="text-slate-600 dark:text-slate-300">{featured.problem}</span>
                  </div>
                  <div className="pl-3 border-l-2 border-violet-600 dark:border-violet-400">
                    <span className="font-semibold text-slate-900 dark:text-white">Solution: </span>
                    <span className="text-slate-600 dark:text-slate-300">{featured.solution}</span>
                  </div>
                </div>

                <ul className="space-y-1.5 mb-5">
                  {featured.results.map((r, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-300"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {featured.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-0.5 rounded-full bg-violet-50 dark:bg-violet-950/50 border border-violet-200/80 dark:border-violet-800/50 text-[11px] font-mono text-violet-700 dark:text-violet-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-2.5 pt-4 border-t border-slate-100 dark:border-slate-800">
                  <a
                    href={personalInfo.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-300 hover:border-violet-400 hover:text-violet-700 dark:hover:text-violet-300 transition-colors"
                  >
                    <Github className="w-3.5 h-3.5" />
                    Source / GitHub
                  </a>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="button"
                    onClick={() => setShowBlochDemo((v) => !v)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-gradient-to-r from-violet-600 to-indigo-600 hover:brightness-110 text-white text-xs font-semibold shadow-sm shadow-violet-500/25 transition-all"
                  >
                    <Cpu className="w-3.5 h-3.5" />
                    {showBlochDemo ? 'Hide Bloch Sphere Demo' : 'Launch Bloch Sphere Demo'}
                  </motion.button>
                </div>
              </div>
            </div>
          </div>

          {/* Animated Inline Interactive Demo */}
          <AnimatePresence>
            {showBlochDemo && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden border-t border-violet-200/70 dark:border-slate-800 bg-gradient-to-b from-violet-50/70 to-indigo-50/40 dark:from-slate-900/90 dark:to-indigo-950/30"
              >
                <div className="p-6 flex flex-col items-center">
                  <p className="text-xs font-mono text-violet-700 dark:text-violet-300 mb-4 text-center">
                    Interactive 3D Bloch Sphere Simulation — drag to inspect state vector projections
                  </p>
                  <BlochSphere3D />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.article>
      )}

      {/* Secondary Engineering Projects */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {others.map((project, idx) => {
          const isExpanded = expandedId === project.id;
          return (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              whileHover={{ y: -3 }}
              className="group bg-white/95 dark:bg-[#0F172A]/95 border border-slate-200/80 dark:border-slate-800 hover:border-violet-300 dark:hover:border-violet-700/70 rounded-2xl overflow-hidden flex flex-col shadow-sm hover:shadow-md transition-all"
            >
              <div className="h-40 relative bg-slate-100 dark:bg-slate-900 overflow-hidden border-b border-slate-200 dark:border-slate-800">
                {project.image ? (
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                    }}
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-indigo-700 via-violet-700 to-cyan-600 text-white px-4 text-center">
                    <BarChart3 className="w-8 h-8 text-cyan-200 mb-2" />
                    <p className="text-sm font-bold tracking-tight">
                      {project.metric || project.category}
                    </p>
                    <p className="text-[10px] font-mono text-indigo-100/90 uppercase tracking-wider mt-0.5">
                      Python · Pandas · Excel · Power BI
                    </p>
                  </div>
                )}
                <span className="absolute bottom-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-white/95 dark:bg-slate-900/95 border border-slate-200 dark:border-slate-700 text-[10px] font-mono font-medium text-slate-700 dark:text-slate-300 shadow-sm">
                  {project.timeline}
                </span>
              </div>

              <div className="p-5 flex flex-col flex-1">
                <p className="text-[10px] font-mono uppercase tracking-wider text-violet-600 dark:text-violet-400 font-semibold mb-1">
                  {project.category}
                </p>
                <h3 className="text-base font-semibold text-slate-900 dark:text-white leading-snug">
                  {project.title}
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mt-2 mb-4 flex-1">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-1.5 mb-4">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 text-[10px] font-mono text-slate-600 dark:text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-3.5 border-t border-slate-100 dark:border-slate-800">
                  <a
                    href={personalInfo.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 dark:text-slate-400 hover:text-violet-600 dark:hover:text-violet-400 transition-colors"
                  >
                    <Github className="w-3.5 h-3.5" />
                    GitHub
                  </a>
                  <button
                    type="button"
                    onClick={() => setExpandedId(isExpanded ? null : project.id)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-violet-600 dark:text-violet-400 hover:underline"
                  >
                    <span>{isExpanded ? 'Hide Details' : 'Technical Notes'}</span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`}
                    />
                  </button>
                </div>

                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28 }}
                      className="overflow-hidden"
                    >
                      <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800 space-y-2.5 text-xs leading-relaxed">
                        <div>
                          <span className="font-semibold text-slate-900 dark:text-white">Problem: </span>
                          <span className="text-slate-600 dark:text-slate-300">{project.problem}</span>
                        </div>
                        <div>
                          <span className="font-semibold text-slate-900 dark:text-white">Approach: </span>
                          <span className="text-slate-600 dark:text-slate-300">{project.solution}</span>
                        </div>
                        <div>
                          <span className="font-semibold text-slate-900 dark:text-white block mb-1">
                            Outcome:
                          </span>
                          <ul className="space-y-1 text-slate-600 dark:text-slate-300 list-disc pl-4 marker:text-violet-500">
                            {project.results.map((r, i) => (
                              <li key={i}>{r}</li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
