import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Award, ExternalLink } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

const BADGE_STYLES = {
  'Generative AI': 'bg-violet-100 text-violet-700 border-violet-200 dark:bg-violet-950/60 dark:text-violet-300 dark:border-violet-800/60',
  'Quantum Computing': 'bg-cyan-100 text-cyan-800 border-cyan-200 dark:bg-cyan-950/60 dark:text-cyan-300 dark:border-cyan-800/60',
  Entrepreneurship: 'bg-emerald-100 text-emerald-700 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800/60',
  'Soft Skills': 'bg-rose-100 text-rose-700 border-rose-200 dark:bg-rose-950/60 dark:text-rose-300 dark:border-rose-800/60',
  Software: 'bg-blue-100 text-blue-700 border-blue-200 dark:bg-blue-950/60 dark:text-blue-300 dark:border-blue-800/60',
  'Core Engineering': 'bg-indigo-100 text-indigo-700 border-indigo-200 dark:bg-indigo-950/60 dark:text-indigo-300 dark:border-indigo-800/60',
  'VLSI / Hardware': 'bg-indigo-100 text-indigo-700 border-indigo-200 dark:bg-indigo-950/60 dark:text-indigo-300 dark:border-indigo-800/60',
  'Mobile Dev': 'bg-teal-100 text-teal-700 border-teal-200 dark:bg-teal-950/60 dark:text-teal-300 dark:border-teal-800/60',
  'Hardware QA': 'bg-amber-100 text-amber-800 border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800/60',
};

export default function Credentials() {
  const { certifications } = PORTFOLIO_DATA;
  const award = certifications.find((c) => c.badge === 'National Award');
  const creds = certifications.filter((c) => c.badge !== 'National Award');

  return (
    <section id="credentials" className="py-16 border-b border-slate-200/80 dark:border-slate-800 scroll-mt-8">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45 }}
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 dark:bg-amber-950/50 border border-amber-200/80 dark:border-amber-800/60 text-[11px] font-mono uppercase tracking-[0.12em] text-amber-700 dark:text-amber-300 mb-3 font-medium">
          <span className="font-semibold">07</span>
          <span className="w-3 h-px bg-amber-400" />
          <span>Honors &amp; Certifications</span>
        </div>

        <h2 className="font-editorial text-2xl sm:text-3xl font-medium text-slate-900 dark:text-white tracking-tight mb-2">
          Verified Awards &amp; Credentials
        </h2>
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="h-[3px] w-14 origin-left rounded-full bg-gradient-to-r from-amber-500 to-orange-400 mb-8"
        />
      </motion.div>

      {/* National Honor Spotlight */}
      {award && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          whileHover={{ y: -2 }}
          className="bg-gradient-to-r from-amber-50 via-yellow-50/70 to-orange-50/60 dark:from-amber-950/35 dark:via-[#0F172A] dark:to-orange-950/25 border border-amber-300/80 dark:border-amber-700/60 rounded-2xl p-5 sm:p-6 mb-6 flex items-start gap-4 shadow-sm"
        >
          <div className="p-3 rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 text-white shrink-0 shadow-md shadow-amber-500/25">
            <Trophy className="w-5 h-5" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 mb-1">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                {award.title}
              </h3>
              <span className="px-2.5 py-0.5 rounded-full bg-amber-200/70 dark:bg-amber-900/50 text-[11px] font-mono text-amber-900 dark:text-amber-300 font-semibold w-fit shrink-0">
                {award.date} · {award.badge}
              </span>
            </div>
            <p className="text-xs font-mono text-amber-800/80 dark:text-amber-300/80 mb-2">
              {award.issuer}
            </p>
            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              {award.details}
            </p>
          </div>
        </motion.div>
      )}

      {/* Structured Certifications Ledger */}
      <div className="bg-white/95 dark:bg-[#0F172A]/95 border border-slate-200/80 dark:border-slate-800 rounded-2xl overflow-hidden shadow-sm">
        <div className="px-5 py-3 bg-gradient-to-r from-slate-50 via-blue-50/40 to-indigo-50/40 dark:from-slate-800/70 dark:via-slate-800/50 dark:to-indigo-950/30 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2 text-[10px] font-mono uppercase tracking-wider text-slate-600 dark:text-slate-300">
          <span className="flex items-center gap-2 font-semibold">
            <Award className="w-3.5 h-3.5 text-amber-500" />
            Technical Certifications &amp; Programs
          </span>
          <span className="px-2 py-0.5 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
            {creds.length} Listed
          </span>
        </div>

        <ul className="divide-y divide-slate-200/80 dark:divide-slate-800">
          {creds.map((cert, index) => {
            const badgeClass =
              BADGE_STYLES[cert.badge] ||
              'bg-slate-100 text-slate-600 border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700';

            return (
              <motion.li
                key={cert.title + index}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: Math.min(index * 0.04, 0.25) }}
                className="p-5 flex flex-col sm:flex-row sm:items-start justify-between gap-3 sm:gap-6 hover:bg-slate-50/70 dark:hover:bg-slate-800/25 transition-colors"
              >
                <div className="min-w-0 flex-1">
                  <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                    {cert.title}
                  </h3>
                  <p className="text-xs font-medium text-indigo-600 dark:text-indigo-400 mt-0.5">
                    {cert.issuer}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                    {cert.details}
                  </p>
                  {cert.credentialId && (
                    <p className="text-[11px] font-mono text-slate-400 dark:text-slate-500 mt-1.5">
                      ID: {cert.credentialId}
                    </p>
                  )}
                </div>

                <div className="sm:text-right shrink-0 flex flex-wrap sm:flex-col items-center sm:items-end gap-2 sm:gap-1.5">
                  <span className="text-xs font-mono text-slate-500 dark:text-slate-400 whitespace-nowrap">
                    {cert.date}
                  </span>
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono font-semibold border whitespace-nowrap ${badgeClass}`}
                  >
                    {cert.badge}
                  </span>
                  {cert.link && (
                    <motion.a
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                      href={cert.link}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 mt-0.5 px-2.5 py-1 rounded-md bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-[11px] font-medium shadow-sm hover:brightness-110 transition-all whitespace-nowrap"
                    >
                      <span>View Certificate</span>
                      <ExternalLink className="w-3 h-3" />
                    </motion.a>
                  )}
                </div>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
