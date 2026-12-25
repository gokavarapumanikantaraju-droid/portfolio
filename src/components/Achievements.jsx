import React from 'react';
import { motion } from 'framer-motion';
import { Award, Trophy, Star, Shield, Zap } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export default function Achievements() {
  const { startup } = PORTFOLIO_DATA;

  return (
    <section id="achievements" className="relative py-24 overflow-hidden bg-slate-50 dark:bg-slate-900 border-t border-slate-200/50 dark:border-slate-800/50 transition-colors duration-300">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-500/2 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-800/40 text-xs font-mono text-blue-650 dark:text-blue-405 mb-4 font-semibold">
            <Award className="w-3.5 h-3.5" />
            <span>ACHIEVEMENTS & HONORS</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight font-grotesk">
            Verified <span className="text-blue-600 dark:text-blue-400">Milestones & Awards</span>
          </h2>
          <div className="w-12 h-1 bg-blue-600 rounded-full mt-4" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left: AQVH 2025 National Runners Up Banner */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700/80 rounded-2xl p-8 flex flex-col justify-between shadow-sm relative overflow-hidden group"
          >
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/40 border border-blue-200/50 dark:border-blue-800/40 text-xs font-mono text-blue-600 dark:text-blue-400 mb-5 font-bold">
                <Star className="w-3 h-3 fill-current" />
                NATIONAL RECOGNITION · 2025
              </div>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-3 leading-snug">
                AQVH 2025 · National Semifinal 2nd Place Winner (Runners)
              </h3>
              <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed mb-6">
                Competed as part of the <strong className="text-blue-655 dark:text-blue-400 font-mono">QUANTUM CHALLENGERS</strong> team in the AQVH 2025 Quantum Computing Hackathon. Co-engineered a multi-qubit Quantum State Visualizer rendering 3D state projections on Bloch spheres, advancing directly to the National Finals.
              </p>
            </div>

            <div className="flex flex-wrap gap-2 pt-4 border-t border-slate-100 dark:border-slate-700/60">
              <span className="px-3 py-1 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700/80 text-xs font-mono text-slate-500 dark:text-slate-400">Quantum Computing</span>
              <span className="px-3 py-1 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700/80 text-xs font-mono text-slate-500 dark:text-slate-400 font-semibold text-blue-600 dark:text-blue-400 flex items-center gap-1">
                <Trophy className="w-3.5 h-3.5" /> 2nd Place Semifinals
              </span>
            </div>
          </motion.div>

          {/* Right: Startup Founder Achievement */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700/80 rounded-2xl p-8 flex flex-col justify-between shadow-sm relative overflow-hidden group"
          >
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/40 border border-blue-200/50 dark:border-blue-800/40 text-xs font-mono text-blue-600 dark:text-blue-450 mb-5 font-bold">
                <Shield className="w-3.5 h-3.5" />
                ENTREPRENEURIAL MILESTONE
              </div>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-3 leading-snug">
                {startup.name}
              </h3>
              <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed mb-6">
                Founded and scaled a food operations venture, delivering nutritious boxes and fresh cold-pressed juices. Formulated recipes, managed local vendor networks, and oversaw supply chain operations.
              </p>
            </div>

            <div className="space-y-2 pt-4 border-t border-slate-100 dark:border-slate-700/60 text-xs text-slate-550 dark:text-slate-350">
              {startup.responsibilities.slice(0, 2).map((item, index) => (
                <div key={index} className="flex items-start gap-2.5">
                  <Zap className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
