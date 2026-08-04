import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, ArrowRight, Trophy, ExternalLink, Zap } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export default function ResearchQuantum() {
  const quantum = PORTFOLIO_DATA.projects[0];

  return (
    <section id="research" className="relative py-24 overflow-hidden">
      {/* Background accent */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-royal/5 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-xs font-mono text-royal mb-4">
            <Cpu className="w-3.5 h-3.5" />
            <span>QUANTUM RESEARCH & ACHIEVEMENTS</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            NATIONAL-LEVEL <span className="text-gradient-electric">QUANTUM INNOVATION</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-royal to-crimson rounded-full mt-4" />
        </div>

        {/* AQVH 2025 Spotlight Feature Card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative rounded-3xl overflow-hidden mb-12"
        >
          {/* Gradient border glow */}
          <div className="absolute -inset-px rounded-3xl bg-gradient-to-tr from-crimson/60 via-royal/60 to-accent-cyan/40 opacity-70 blur-sm" />
          <div className="relative bg-[#07070F] rounded-3xl p-8 md:p-12">

            {/* Award badge */}
            <div className="absolute top-6 right-6 flex items-center gap-2 px-3 py-1.5 bg-gradient-to-r from-amber-500/20 to-yellow-400/20 border border-amber-400/30 rounded-full backdrop-blur-sm">
              <Trophy className="w-4 h-4 text-amber-400" />
              <span className="text-xs font-mono font-bold text-amber-400">AQVH 2025 · 2ND PLACE (RUNNERS)</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

              {/* Left: Info */}
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-3 rounded-2xl bg-royal/20 border border-royal/30">
                    <Cpu className="w-7 h-7 text-royal" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-black text-white">{quantum.title}</h3>
                    <p className="text-xs font-mono text-royal">{quantum.tagline}</p>
                  </div>
                </div>

                <p className="text-gray-300 leading-relaxed mb-6">{quantum.description}</p>

                <div className="mb-6">
                  <h4 className="text-xs font-mono text-gray-400 uppercase tracking-wider mb-3">PROBLEM SOLVED</h4>
                  <p className="text-sm text-gray-300 pl-4 border-l-2 border-crimson/50">{quantum.problem}</p>
                </div>

                <div className="mb-6">
                  <h4 className="text-xs font-mono text-gray-400 uppercase tracking-wider mb-3">SOLUTION ENGINEERED</h4>
                  <p className="text-sm text-gray-300 pl-4 border-l-2 border-royal/50">{quantum.solution}</p>
                </div>

                <div className="mb-6">
                  <h4 className="text-xs font-mono text-gray-400 uppercase tracking-wider mb-3">RESULTS ACHIEVED</h4>
                  <ul className="space-y-2">
                    {quantum.results.map((r, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-gray-300">
                        <Zap className="w-4 h-4 text-crimson shrink-0 mt-0.5" />
                        {r}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech Stack Pills */}
                <div className="flex flex-wrap gap-2">
                  {quantum.techStack.map((tech) => (
                    <span key={tech} className="px-3 py-1 rounded-full bg-white/[0.06] border border-white/10 text-xs font-mono text-gray-300">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Right: Bloch Sphere Visual Illustration */}
              <div className="flex flex-col items-center justify-center">
                <BlochSphereVisualizer />
                <p className="mt-4 text-xs font-mono text-gray-400 text-center">
                  Interactive Bloch Sphere · Multi-Qubit State Vector Representation
                </p>
              </div>

            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}

function BlochSphereVisualizer() {
  return (
    <div className="relative w-56 h-56 flex items-center justify-center">
      {/* Outer glow ring */}
      <div className="absolute inset-0 rounded-full border border-royal/30 animate-spin-slow" />
      <div className="absolute inset-4 rounded-full border border-dashed border-crimson/20 animate-spin" style={{ animationDirection: 'reverse', animationDuration: '10s' }} />

      {/* Sphere base circle */}
      <div className="absolute inset-8 rounded-full bg-gradient-to-br from-royal/20 to-crimson/20 border border-white/10 shadow-inner shadow-royal/20 backdrop-blur-sm flex items-center justify-center">
        {/* Equator line */}
        <div className="absolute w-full h-px bg-white/15 top-1/2" />
        {/* Meridian line */}
        <div className="absolute h-full w-px bg-white/10 left-1/2" />

        {/* State vector arrow */}
        <div className="absolute w-1 h-1/2 bottom-1/2 left-1/2 -translate-x-1/2 origin-bottom">
          <div className="w-full h-full bg-gradient-to-t from-transparent to-crimson rounded-full opacity-80" />
          <div className="w-3 h-3 rounded-full bg-crimson absolute -top-1.5 -left-1 shadow-lg shadow-crimson/60 animate-pulse" />
        </div>
      </div>

      {/* State Labels */}
      <span className="absolute top-1 text-[9px] font-mono text-royal/80">|0⟩</span>
      <span className="absolute bottom-1 text-[9px] font-mono text-crimson/80">|1⟩</span>
      <span className="absolute left-1 text-[9px] font-mono text-gray-400">|+⟩</span>
      <span className="absolute right-1 text-[9px] font-mono text-gray-400">|-⟩</span>

      {/* Core label */}
      <div className="absolute text-[8px] font-mono text-white/30 tracking-widest">Q B I T</div>
    </div>
  );
}
