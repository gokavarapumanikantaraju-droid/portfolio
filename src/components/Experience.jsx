import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin, CheckCircle2 } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

const themeColors = [
  {
    dot: 'bg-primary-cyan',
    line: 'from-primary-cyan to-primary-purple',
    border: 'border-primary-cyan/30',
    badge: 'bg-primary-cyan/15 text-primary-cyan border-primary-cyan/20',
    cardGradient: 'from-primary-cyan/5 to-primary-purple/5',
    glowColor: 'rgba(0,229,255,0.4)'
  },
  {
    dot: 'bg-primary-purple',
    line: 'from-primary-purple to-primary-blue',
    border: 'border-primary-purple/30',
    badge: 'bg-primary-purple/15 text-primary-purple border-primary-purple/20',
    cardGradient: 'from-primary-purple/5 to-primary-blue/5',
    glowColor: 'rgba(124,79,255,0.4)'
  }
];

export default function Experience() {
  const { experience } = PORTFOLIO_DATA;

  return (
    <section id="experience" className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary-cyan/3 to-transparent pointer-events-none" />
      <div className="absolute top-1/4 -left-32 w-64 h-64 bg-primary-cyan/5 rounded-full blur-[100px] pointer-events-none animate-aurora" />
      <div className="absolute bottom-1/4 -right-32 w-64 h-64 bg-primary-purple/5 rounded-full blur-[100px] pointer-events-none animate-aurora" style={{ animationDelay: '2s' }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-xs font-mono text-primary-cyan mb-4">
            <Briefcase className="w-3.5 h-3.5" />
            <span>INDUSTRY EXPERIENCE</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight font-grotesk">
            REAL INDUSTRY <span className="text-gradient-cyan">ENGINEERING EXPOSURE</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary-cyan to-primary-purple rounded-full mt-4" />
        </div>

        <div className="relative max-w-5xl mx-auto">
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-cyan via-primary-purple to-transparent opacity-60" />

          {experience.map((exp, index) => {
            const c = themeColors[index % themeColors.length];
            const isRight = index % 2 === 0;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40, rotateX: -10 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: index * 0.2, type: "spring", stiffness: 80 }}
                className="relative flex flex-col md:flex-row items-start gap-6 mb-16 md:mb-20"
                style={{ perspective: 1200 }}
              >
                <motion.div
                  className={`absolute left-[22px] md:left-1/2 w-4 h-4 rounded-full ${c.dot} border-2 border-dark-bg -translate-x-1/2 mt-3 z-10`}
                  animate={{
                    boxShadow: [
                      `0 0 10px ${c.glowColor}, 0 0 20px ${c.glowColor}`,
                      `0 0 20px ${c.glowColor}, 0 0 40px ${c.glowColor}`,
                      `0 0 10px ${c.glowColor}, 0 0 20px ${c.glowColor}`
                    ]
                  }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                />

                <div className="hidden md:block md:w-1/2" />

                <motion.div
                  className={`ml-12 md:ml-0 md:w-1/2 ${isRight ? 'md:pl-10' : 'md:pr-10'}`}
                  whileHover={{ rotateY: isRight ? 4 : -4, rotateX: -2, scale: 1.02, z: 20 }}
                  transition={{ type: "spring", stiffness: 200, damping: 20 }}
                  style={{ transformStyle: "preserve-3d" }}
                >
                  <div className={`glass-panel glass-panel-hover p-6 md:p-8 rounded-3xl border ${c.border} relative overflow-hidden group`}>
                    <div className={`absolute -top-16 -right-16 w-48 h-48 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 bg-gradient-to-br ${c.cardGradient} pointer-events-none`} />
                    <div className={`absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r ${c.line} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

                    <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                      <div>
                        <h3 className="text-lg md:text-xl font-bold text-white font-grotesk">{exp.company}</h3>
                        <span className={`inline-block mt-1.5 px-3 py-1 rounded-full text-xs font-mono border ${c.badge}`}>
                          {exp.role}
                        </span>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center gap-1.5 text-xs font-mono text-gray-400">
                          <Calendar className="w-3.5 h-3.5 text-primary-cyan" />
                          {exp.period}
                        </div>
                        <div className="flex items-center gap-1.5 mt-1 text-xs font-mono text-gray-500">
                          <MapPin className="w-3 h-3 text-primary-purple" />
                          {exp.location}
                        </div>
                      </div>
                    </div>

                    <p className="text-xs font-mono text-gray-500 mb-4 pb-4 border-b border-white/10">
                      Department: <span className="text-gray-300">{exp.department}</span>
                    </p>

                    <ul className="space-y-3">
                      {exp.highlights.map((point, i) => (
                        <li key={i} className="flex items-start gap-3 text-sm text-gray-300 leading-relaxed">
                          <CheckCircle2 className="w-4 h-4 text-accent-teal shrink-0 mt-0.5" />
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
