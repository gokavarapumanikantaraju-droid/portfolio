import React from 'react';
import { motion } from 'framer-motion';
import { Award, Calendar, ShieldCheck, Star } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

const badgeColors = {
  'National Award': 'from-amber-500/30 to-yellow-400/20 border-amber-400/40 text-amber-400',
  'Core Engineering': 'from-royal/30 to-royal/10 border-royal/40 text-royal',
  'Software': 'from-accent-cyan/20 to-accent-cyan/5 border-accent-cyan/30 text-accent-cyan',
  'Mobile Dev': 'from-emerald-500/20 to-emerald-400/5 border-emerald-400/30 text-emerald-400',
  'Hardware QA': 'from-crimson/20 to-crimson/5 border-crimson/30 text-crimson',
};

export default function Achievements() {
  const { certifications } = PORTFOLIO_DATA;

  return (
    <section id="achievements" className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-amber-400/3 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-xs font-mono text-amber-400 mb-4">
            <Award className="w-3.5 h-3.5" />
            <span>ACHIEVEMENTS & CERTIFICATIONS</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            VERIFIED <span className="text-gradient-electric">MILESTONES & AWARDS</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-amber-400 to-crimson rounded-full mt-4" />
        </div>

        {/* AQVH 2025 Hero Award Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative overflow-hidden rounded-3xl mb-10"
        >
          <div className="absolute -inset-px rounded-3xl bg-gradient-to-r from-amber-500/60 via-yellow-400/50 to-amber-500/60 blur-sm opacity-60" />
          <div className="relative bg-[#0A0900]/90 backdrop-blur-sm rounded-3xl p-8 md:p-10 flex flex-col md:flex-row items-center gap-8">
            {/* Trophy Icon */}
            <div className="relative flex-shrink-0">
              <div className="absolute inset-0 bg-amber-400/20 blur-2xl rounded-full" />
              <div className="relative w-24 h-24 rounded-full bg-gradient-to-br from-amber-500/40 to-yellow-400/20 border border-amber-400/30 flex items-center justify-center">
                <Award className="w-12 h-12 text-amber-400" />
              </div>
            </div>

            {/* Info */}
            <div className="flex-1 text-center md:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/15 border border-amber-400/30 text-xs font-mono text-amber-400 mb-3">
                <Star className="w-3 h-3" />
                NATIONAL RECOGNITION · 2025
              </div>
              <h3 className="text-2xl md:text-3xl font-black text-white mb-2">
                AQVH 2025 · SEMIFINAL 2nd PLACE (RUNNERS)
              </h3>
              <p className="text-gray-300 text-sm mb-4 max-w-2xl">
                Competed as part of <strong className="text-amber-400 font-mono">QUANTUM CHALLENGERS</strong> in the AQVH 2025 National Quantum Hardware Hackathon — secured 2nd Place in the Semifinals and advanced to the <strong className="text-white">AQVH 2025 National Finals</strong> with the Quantum State Visualizer project.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 rounded-full bg-amber-400/15 border border-amber-400/25 text-xs font-mono text-amber-400">Quantum Computing</span>
                <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-gray-400">QUANTUM CHALLENGERS Team</span>
                <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-gray-400">AQVH 2025 Finalist</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {certifications.slice(1).map((cert, index) => {
            const colorClass = badgeColors[cert.badge] || badgeColors['Software'];
            return (
              <motion.div
                key={cert.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative bg-[#0D0D11] border border-white/10 rounded-3xl p-6 hover:border-white/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/60 group overflow-hidden"
              >
                <div className="absolute -top-8 -right-8 w-24 h-24 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-royal/15" />

                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="p-2.5 rounded-xl bg-white/[0.06] border border-white/10">
                    <ShieldCheck className="w-5 h-5 text-gray-300" />
                  </div>
                  <span className={`px-2.5 py-1 rounded-full text-[10px] font-mono border bg-gradient-to-r ${colorClass}`}>
                    {cert.badge}
                  </span>
                </div>

                {/* Title */}
                <h4 className="text-base font-bold text-white mb-1">{cert.title}</h4>
                <p className="text-xs font-mono text-gray-400 mb-3">{cert.issuer}</p>
                <p className="text-xs text-gray-500 mb-4 leading-relaxed">{cert.details}</p>

                {/* Footer */}
                <div className="flex items-center gap-1.5 text-xs font-mono text-gray-500 pt-3 border-t border-white/10">
                  <Calendar className="w-3.5 h-3.5" />
                  {cert.date}
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
