import React from 'react';
import { motion } from 'framer-motion';
import { PORTFOLIO_DATA } from '../data/portfolioData';

const GROUPS = [
  {
    key: 'languages',
    label: 'Programming Languages',
    badge: 'bg-blue-100 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300 border-blue-200 dark:border-blue-800/60',
    titleColor: 'text-blue-700 dark:text-blue-400',
    dot: 'bg-blue-500',
  },
  {
    key: 'coreEngineering',
    label: 'Core Electronics & Quantum',
    badge: 'bg-violet-100 text-violet-700 dark:bg-violet-950/60 dark:text-violet-300 border-violet-200 dark:border-violet-800/60',
    titleColor: 'text-violet-700 dark:text-violet-400',
    dot: 'bg-violet-500',
  },
  {
    key: 'cloudAndWeb',
    label: 'Cloud & Software Systems',
    badge: 'bg-cyan-100 text-cyan-800 dark:bg-cyan-950/60 dark:text-cyan-300 border-cyan-200 dark:border-cyan-800/60',
    titleColor: 'text-cyan-700 dark:text-cyan-400',
    dot: 'bg-cyan-500',
  },
  {
    key: 'softSkills',
    label: 'Professional Competencies',
    badge: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800/60',
    titleColor: 'text-emerald-700 dark:text-emerald-400',
    dot: 'bg-emerald-500',
  },
];

export default function Skills() {
  const { skills } = PORTFOLIO_DATA;

  return (
    <section id="skills" className="py-16 border-b border-slate-200/80 dark:border-slate-800 scroll-mt-8">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45 }}
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-50 dark:bg-cyan-950/50 border border-cyan-200/80 dark:border-cyan-800/60 text-[11px] font-mono uppercase tracking-[0.12em] text-cyan-700 dark:text-cyan-300 mb-3 font-medium">
          <span className="font-semibold">06</span>
          <span className="w-3 h-px bg-cyan-400" />
          <span>Technical Skills</span>
        </div>

        <h2 className="font-editorial text-2xl sm:text-3xl font-medium text-slate-900 dark:text-white tracking-tight mb-2">
          Competency Matrix
        </h2>
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="h-[3px] w-14 origin-left rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 mb-8"
        />
      </motion.div>

      <div className="bg-white/95 dark:bg-[#0F172A]/95 border border-slate-200/80 dark:border-slate-800 rounded-2xl divide-y divide-slate-200/80 dark:divide-slate-800 overflow-hidden shadow-sm">
        {GROUPS.map((group, gIdx) => {
          const items = skills[group.key] || [];
          return (
            <motion.div
              key={group.key}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: gIdx * 0.06 }}
              className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 p-5 sm:p-6 hover:bg-slate-50/60 dark:hover:bg-slate-800/20 transition-colors"
            >
              <div className="md:col-span-4 flex items-start gap-2">
                <span className={`w-2 h-2 rounded-full mt-1 shrink-0 ${group.dot}`} />
                <h3 className={`text-xs font-mono uppercase tracking-wider font-semibold ${group.titleColor}`}>
                  {group.label}
                </h3>
              </div>

              <div className="md:col-span-8 space-y-3">
                {items.map((skill) => (
                  <div
                    key={skill.name}
                    className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1.5 pb-3 last:pb-0 border-b last:border-b-0 border-slate-100 dark:border-slate-800/80"
                  >
                    <div className="pr-4">
                      <span className="text-sm font-semibold text-slate-900 dark:text-white">
                        {skill.name}
                      </span>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 leading-relaxed">
                        {skill.desc}
                      </p>
                    </div>
                    {skill.level && (
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono font-semibold border w-fit shrink-0 ${group.badge}`}
                      >
                        {skill.level}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
