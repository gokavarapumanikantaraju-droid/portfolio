import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, Trophy, Zap } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export default function ResearchQuantum() {
  const quantum = PORTFOLIO_DATA.projects[0];

  return (
    <section id="research" className="relative py-24 overflow-hidden">
      {/* Background accent */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary-blue/5 to-transparent pointer-events-none" />

      {/* Floating quantum particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 rounded-full bg-primary-cyan/60"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -40, 0],
              x: [0, Math.random() * 20 - 10, 0],
              opacity: [0.2, 0.8, 0.2],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: 3 + Math.random() * 4,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-xs font-mono text-primary-blue mb-4">
            <Cpu className="w-3.5 h-3.5" />
            <span>QUANTUM RESEARCH & ACHIEVEMENTS</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight font-grotesk">
            NATIONAL-LEVEL <span className="text-gradient-electric">QUANTUM INNOVATION</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary-blue via-primary-purple to-accent-pink rounded-full mt-4" />
        </motion.div>

        {/* AQVH 2025 Spotlight Feature Card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative rounded-[1.5rem] overflow-hidden"
        >
          {/* Rotating gradient border */}
          <div className="absolute -inset-[2px] rounded-[1.55rem] bg-gradient-to-r from-primary-cyan via-primary-purple via-accent-pink to-accent-teal animate-spin-slow opacity-80 blur-[2px]" />

          {/* Premium glass card */}
          <div className="relative bg-dark-card/80 backdrop-blur-2xl rounded-[1.4rem] p-6 sm:p-10 lg:p-14">
            
            {/* Award badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="absolute top-6 right-6 flex items-center gap-2 px-3.5 py-2 bg-gradient-to-r from-accent-yellow/20 to-accent-pink/20 border border-accent-yellow/30 rounded-full backdrop-blur-sm"
            >
              <Trophy className="w-4 h-4 text-accent-yellow" />
              <span className="text-xs font-mono font-bold text-accent-yellow">AQVH 2025 · 2ND PLACE (RUNNERS)</span>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">

              {/* Left: Info */}
              <div>
                <div className="flex items-center gap-3 mb-5">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                    className="p-3 rounded-2xl bg-primary-blue/15 border border-primary-blue/30"
                  >
                    <Cpu className="w-7 h-7 text-primary-blue" />
                  </motion.div>
                  <div>
                    <h3 className="text-2xl sm:text-3xl font-black text-white font-grotesk">{quantum.title}</h3>
                    <p className="text-xs font-mono text-primary-cyan">{quantum.tagline}</p>
                  </div>
                </div>

                <p className="text-gray-300 leading-relaxed mb-6 text-sm sm:text-base">{quantum.description}</p>

                <div className="mb-6">
                  <h4 className="text-[10px] font-mono text-gray-500 uppercase tracking-widest mb-3">PROBLEM SOLVED</h4>
                  <p className="text-sm text-gray-300 pl-4 border-l-2 border-accent-pink/50 leading-relaxed">{quantum.problem}</p>
                </div>

                <div className="mb-6">
                  <h4 className="text-[10px] font-mono text-gray-500 uppercase tracking-widest mb-3">SOLUTION ENGINEERED</h4>
                  <p className="text-sm text-gray-300 pl-4 border-l-2 border-primary-blue/50 leading-relaxed">{quantum.solution}</p>
                </div>

                <div className="mb-6">
                  <h4 className="text-[10px] font-mono text-gray-500 uppercase tracking-widest mb-3">RESULTS ACHIEVED</h4>
                  <ul className="space-y-2.5">
                    {quantum.results.map((r, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-sm text-gray-300">
                        <Zap className="w-4 h-4 text-primary-cyan shrink-0 mt-0.5" />
                        {r}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech Stack Pills */}
                <div className="flex flex-wrap gap-2">
                  {quantum.techStack.map((tech) => (
                    <span key={tech} className="px-3 py-1.5 rounded-full bg-white/[0.06] border border-white/10 text-xs font-mono text-gray-300 backdrop-blur-sm">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Right: Bloch Sphere Visual Illustration */}
              <div className="flex flex-col items-center justify-center">
                <BlochSphereVisualizer />
                <p className="mt-6 text-xs font-mono text-gray-500 text-center">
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
    <div className="relative w-64 h-64 sm:w-72 sm:h-72 flex items-center justify-center">
      {/* Outer glow ring */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
        className="absolute inset-0 rounded-full border border-primary-cyan/20"
      />
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 35, repeat: Infinity, ease: 'linear' }}
        className="absolute inset-3 rounded-full border border-dashed border-accent-pink/15"
      />

      {/* Orbit lines */}
      <div className="absolute inset-6 rounded-full border border-white/[0.06] animate-spin-slow" style={{ transformStyle: 'preserve-3d' }} />
      <div className="absolute inset-10 rounded-full border border-primary-blue/10 animate-spin-slow" style={{ animationDirection: 'reverse', animationDuration: '18s' }} />
      <div className="absolute inset-14 rounded-full border border-dashed border-primary-purple/10 animate-spin-slow" style={{ animationDuration: '22s' }} />

      {/* Sphere base circle */}
      <motion.div
        animate={{ rotateY: 360, rotateX: 15 }}
        transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
        className="absolute inset-8 rounded-full bg-gradient-to-br from-primary-blue/15 via-primary-purple/10 to-accent-pink/10 border border-white/10 shadow-inner shadow-primary-blue/20 backdrop-blur-sm flex items-center justify-center"
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* Equator line */}
        <div className="absolute w-full h-px bg-gradient-to-r from-transparent via-white/15 to-transparent top-1/2" />
        {/* Meridian line */}
        <div className="absolute h-full w-px bg-gradient-to-b from-transparent via-white/10 to-transparent left-1/2" />
        {/* Vertical axis */}
        <div className="absolute h-full w-px bg-gradient-to-b from-transparent via-primary-cyan/10 to-transparent left-1/2 -translate-x-1/2" />

        {/* State vector arrow */}
        <motion.div
          animate={{ rotate: [0, 360] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
          className="absolute w-1.5 h-1/2 bottom-1/2 left-1/2 -translate-x-1/2 origin-bottom"
          style={{ transformStyle: 'preserve-3d' }}
        >
          <div className="w-full h-full bg-gradient-to-t from-transparent via-primary-cyan/60 to-accent-teal rounded-full opacity-80" />
          <motion.div
            animate={{ scale: [1, 1.3, 1], opacity: [0.8, 1, 0.8] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="w-4 h-4 rounded-full bg-accent-teal absolute -top-2 -left-1 shadow-lg shadow-accent-teal/60"
          />
        </motion.div>

        {/* Secondary state vector */}
        <motion.div
          animate={{ rotate: [0, -360] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
          className="absolute w-1 h-1/2 bottom-1/2 left-1/2 -translate-x-1/2 origin-bottom"
          style={{ transformStyle: 'preserve-3d', rotate: '60deg' }}
        >
          <div className="w-full h-full bg-gradient-to-t from-transparent via-accent-pink/40 to-primary-purple/50 rounded-full opacity-60" />
          <motion.div
            animate={{ scale: [1, 1.2, 1], opacity: [0.6, 0.9, 0.6] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
            className="w-3 h-3 rounded-full bg-accent-pink absolute -top-1.5 -left-1 shadow-lg shadow-accent-pink/50"
          />
        </motion.div>
      </motion.div>

      {/* State Labels */}
      <motion.span
        animate={{ opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-2 text-[10px] font-mono text-primary-cyan"
      >
        |0⟩
      </motion.span>
      <motion.span
        animate={{ opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        className="absolute -bottom-2 text-[10px] font-mono text-accent-pink"
      >
        |1⟩
      </motion.span>
      <motion.span
        animate={{ opacity: [0.4, 0.8, 0.4] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
        className="absolute -left-2 text-[10px] font-mono text-primary-purple"
      >
        |+⟩
      </motion.span>
      <motion.span
        animate={{ opacity: [0.4, 0.8, 0.4] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
        className="absolute -right-2 text-[10px] font-mono text-primary-purple"
      >
        |-⟩
      </motion.span>

      {/* Core label */}
      <div className="absolute text-[9px] font-mono text-white/20 tracking-[0.3em] animate-pulse-slow">
        QUBIT
      </div>

      {/* Floating particles around sphere */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 rounded-full bg-primary-cyan/40"
          style={{
            left: `${50 + Math.cos((i / 8) * Math.PI * 2) * 35}%`,
            top: `${50 + Math.sin((i / 8) * Math.PI * 2) * 35}%`,
          }}
          animate={{
            scale: [0.5, 1.2, 0.5],
            opacity: [0.2, 0.7, 0.2],
          }}
          transition={{
            duration: 2 + (i % 3),
            repeat: Infinity,
            ease: 'easeInOut',
            delay: i * 0.2,
          }}
        />
      ))}
    </div>
  );
}
