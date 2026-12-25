import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Rocket } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export default function Experience() {
  const { experience, startup } = PORTFOLIO_DATA;

  return (
    <section id="experience" className="py-16 border-b border-slate-200/80 dark:border-slate-800 scroll-mt-8">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45 }}
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200/80 dark:border-emerald-800/60 text-[11px] font-mono uppercase tracking-[0.12em] text-emerald-700 dark:text-emerald-300 mb-3 font-medium">
          <span className="font-semibold">03</span>
          <span className="w-3 h-px bg-emerald-400" />
          <span>Experience</span>
        </div>

        <h2 className="font-editorial text-2xl sm:text-3xl font-medium text-slate-900 dark:text-white tracking-tight mb-2">
          Industry Internships &amp; Leadership
        </h2>
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="h-[3px] w-14 origin-left rounded-full bg-gradient-to-r from-emerald-500 to-teal-400 mb-8"
        />
      </motion.div>

      {/* Clean Chronological Experience Stream */}
      <div className="relative space-y-6 before:hidden sm:before:block sm:before:absolute sm:before:left-[15px] sm:before:top-3 sm:before:bottom-3 sm:before:w-[2px] sm:before:bg-gradient-to-b sm:before:from-emerald-400 sm:before:via-teal-400 sm:before:to-cyan-400/60">
        {experience.map((exp, index) => (
          <motion.article
            key={index}
            initial={{ opacity: 0, x: -12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: index * 0.1 }}
            className="relative sm:pl-10"
          >
            <span className="hidden sm:flex absolute left-[8.5px] top-5 w-4 h-4 rounded-full bg-emerald-500 ring-4 ring-emerald-100 dark:ring-emerald-950/80 shadow-sm" />

            <motion.div
              whileHover={{ y: -2 }}
              className="bg-white/90 dark:bg-[#0F172A]/90 border border-slate-200/80 dark:border-slate-800 hover:border-emerald-300 dark:hover:border-emerald-700/70 rounded-xl p-5 sm:p-6 shadow-sm hover:shadow-md transition-all"
            >
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1.5 pb-3.5 mb-3.5 border-b border-slate-100 dark:border-slate-800">
                <div>
                  <h3 className="text-base font-semibold text-slate-900 dark:text-white flex items-center gap-2">
                    <Briefcase className="w-4 h-4 text-emerald-600 dark:text-emerald-400 sm:hidden" />
                    {exp.role}
                  </h3>
                  <p className="text-sm text-emerald-700 dark:text-emerald-400 font-semibold mt-0.5">
                    {exp.company}
                    <span className="text-slate-400 dark:text-slate-500 font-normal">
                      {' '}· {exp.department}
                    </span>
                  </p>
                </div>
                <div className="sm:text-right shrink-0 text-xs font-mono text-slate-500 dark:text-slate-400">
                  <p className="px-2 py-0.5 rounded bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border border-emerald-200/70 dark:border-emerald-800/50">
                    {exp.period}
                  </p>
                  <p className="text-[11px] text-slate-400 dark:text-slate-500 mt-1">
                    {exp.location}
                  </p>
                </div>
              </div>

              <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed list-disc pl-4 marker:text-emerald-500">
                {exp.highlights.map((point, i) => (
                  <li key={i}>{point}</li>
                ))}
              </ul>
            </motion.div>
          </motion.article>
        ))}

        {/* Entrepreneurial Venture */}
        <motion.article
          initial={{ opacity: 0, x: -12 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, delay: 0.2 }}
          className="relative sm:pl-10"
        >
          <span className="hidden sm:flex absolute left-[8.5px] top-5 w-4 h-4 rounded-full bg-teal-500 ring-4 ring-teal-100 dark:ring-teal-950/80 shadow-sm" />

          <motion.div
            whileHover={{ y: -2 }}
            className="bg-white/90 dark:bg-[#0F172A]/90 border border-slate-200/80 dark:border-slate-800 hover:border-teal-300 dark:hover:border-teal-700/70 rounded-xl p-5 sm:p-6 shadow-sm hover:shadow-md transition-all"
          >
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1.5 pb-3.5 mb-3.5 border-b border-slate-100 dark:border-slate-800">
              <div>
                <h3 className="text-base font-semibold text-slate-900 dark:text-white flex items-center gap-2">
                  <Rocket className="w-4 h-4 text-teal-600 dark:text-teal-400 sm:hidden" />
                  {startup.role}
                </h3>
                <p className="text-sm text-teal-700 dark:text-teal-400 font-semibold mt-0.5">
                  {startup.name}
                  <span className="text-slate-400 dark:text-slate-500 font-normal">
                    {' '}· Entrepreneurial Venture
                  </span>
                </p>
              </div>
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-medium bg-teal-50 dark:bg-teal-950/50 text-teal-700 dark:text-teal-300 border border-teal-200 dark:border-teal-800/60 w-fit shrink-0">
                Founder
              </span>
            </div>

            <p className="text-sm text-slate-600 dark:text-slate-300 mb-3 leading-relaxed">
              {startup.description}
            </p>

            <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed list-disc pl-4 marker:text-teal-500">
              {startup.responsibilities.map((point, i) => (
                <li key={i}>{point}</li>
              ))}
            </ul>
          </motion.div>
        </motion.article>
      </div>
    </section>
  );
}
