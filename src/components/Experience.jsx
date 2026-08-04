import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin, CheckCircle2 } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

const companyColors = [
  { dot: 'bg-royal', line: 'bg-royal/40', border: 'border-royal/30', badge: 'bg-royal/15 text-royal' },
  { dot: 'bg-crimson', line: 'bg-crimson/40', border: 'border-crimson/30', badge: 'bg-crimson/15 text-crimson' },
];

export default function Experience() {
  const { experience } = PORTFOLIO_DATA;

  return (
    <section id="experience" className="relative py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-xs font-mono text-royal mb-4">
            <Briefcase className="w-3.5 h-3.5" />
            <span>INDUSTRY EXPERIENCE</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            REAL INDUSTRY <span className="text-gradient-crimson-blue">ENGINEERING EXPOSURE</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-crimson to-royal rounded-full mt-4" />
        </div>

        {/* Timeline */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical timeline line */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-royal/40 via-crimson/40 to-transparent" />

          {experience.map((exp, index) => {
            const c = companyColors[index % companyColors.length];
            const isRight = index % 2 === 0;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: index * 0.15 }}
                className={`relative flex flex-col md:flex-row items-start gap-6 mb-14 ${
                  isRight ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Dot on timeline */}
                <div className={`absolute left-[22px] md:left-1/2 w-3.5 h-3.5 rounded-full ${c.dot} border-2 border-[#050505] shadow-lg -translate-x-1/2 mt-2`} />

                {/* Spacer for opposite side */}
                <div className="hidden md:block md:w-1/2" />

                {/* Card */}
                <div className={`ml-12 md:ml-0 md:w-1/2 ${isRight ? 'md:pl-10' : 'md:pr-10'}`}>
                  <div className={`glass-panel p-6 rounded-3xl border ${c.border} hover:shadow-xl transition-all duration-300 relative overflow-hidden`}>
                    <div className={`absolute top-0 ${isRight ? 'right-0' : 'left-0'} w-24 h-24 rounded-full blur-2xl pointer-events-none ${c.dot === 'bg-royal' ? 'bg-royal/10' : 'bg-crimson/10'}`} />

                    {/* Company & Role */}
                    <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                      <div>
                        <h3 className="text-lg font-bold text-white">{exp.company}</h3>
                        <span className={`inline-block mt-1 px-2.5 py-0.5 rounded-full text-xs font-mono ${c.badge}`}>
                          {exp.role}
                        </span>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center gap-1 text-xs font-mono text-gray-400">
                          <Calendar className="w-3.5 h-3.5" />
                          {exp.period}
                        </div>
                        <div className="flex items-center gap-1 mt-1 text-xs font-mono text-gray-500">
                          <MapPin className="w-3 h-3" />
                          {exp.location}
                        </div>
                      </div>
                    </div>

                    {/* Department label */}
                    <p className="text-xs font-mono text-gray-500 mb-4 pb-4 border-b border-white/10">
                      Department: {exp.department}
                    </p>

                    {/* Highlights */}
                    <ul className="space-y-2.5">
                      {exp.highlights.map((point, i) => (
                        <li key={i} className="flex items-start gap-2.5 text-sm text-gray-300">
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
