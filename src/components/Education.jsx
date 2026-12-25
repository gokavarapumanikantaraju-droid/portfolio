import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export default function Education() {
  const { education } = PORTFOLIO_DATA;

  return (
    <section id="education" className="py-16 border-b border-slate-200/80 dark:border-slate-800 scroll-mt-8">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45 }}
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/50 border border-indigo-200/80 dark:border-indigo-800/60 text-[11px] font-mono uppercase tracking-[0.12em] text-indigo-700 dark:text-indigo-300 mb-3 font-medium">
          <span className="font-semibold">02</span>
          <span className="w-3 h-px bg-indigo-400" />
          <span>Education</span>
        </div>

        <h2 className="font-editorial text-2xl sm:text-3xl font-medium text-slate-900 dark:text-white tracking-tight mb-2">
          Academic Background
        </h2>
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="h-[3px] w-14 origin-left rounded-full bg-gradient-to-r from-indigo-600 to-blue-400 mb-8"
        />
      </motion.div>

      <div className="space-y-5">
        {education.map((edu, index) => (
          <motion.article
            key={index}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: index * 0.1 }}
            whileHover={{ y: -2 }}
            className="bg-white/90 dark:bg-[#0F172A]/90 border border-slate-200/80 dark:border-slate-800 border-l-4 border-l-indigo-500 rounded-xl p-5 sm:p-6 shadow-sm hover:shadow-md hover:border-indigo-300 dark:hover:border-indigo-700/70 transition-all"
          >
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-2.5">
              <div className="flex items-start gap-3">
                <div className="p-2.5 rounded-lg bg-indigo-100 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 shrink-0 mt-0.5">
                  <GraduationCap className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-slate-900 dark:text-white leading-snug">
                    {edu.degree}
                  </h3>
                  <p className="text-sm text-indigo-600 dark:text-indigo-400 font-medium mt-0.5">
                    {edu.institution}
                  </p>
                </div>
              </div>

              <div className="sm:text-right pl-12 sm:pl-0 shrink-0">
                <p className="text-xs font-mono text-slate-500 dark:text-slate-400">
                  {edu.period}
                </p>
                <div className="flex sm:justify-end items-center gap-2 mt-1.5">
                  {edu.score && (
                    <span className="px-2 py-0.5 rounded-md text-[11px] font-mono font-semibold bg-amber-50 dark:bg-amber-950/50 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-800/60">
                      Score: {edu.score}
                    </span>
                  )}
                  <span
                    className={`px-2 py-0.5 rounded-md text-[11px] font-mono font-medium border ${
                      edu.status === 'Pursuing'
                        ? 'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800/60'
                        : 'bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300 border-indigo-200 dark:border-indigo-800/60'
                    }`}
                  >
                    {edu.status}
                  </span>
                </div>
              </div>
            </div>

            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed pl-12">
              {edu.details}
            </p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
