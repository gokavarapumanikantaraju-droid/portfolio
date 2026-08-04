import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Calendar, Award, BookOpen } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export default function Education() {
  const { education } = PORTFOLIO_DATA;

  return (
    <section id="education" className="relative py-24 overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-xs font-mono text-royal mb-4">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>ACADEMIC BACKGROUND</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            EDUCATION & <span className="text-gradient-crimson-blue">ACADEMIC FOUNDATION</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-royal to-crimson rounded-full mt-4" />
        </div>

        {/* Education Cards */}
        <div className="space-y-8">
          {education.map((edu, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className={`relative overflow-hidden rounded-3xl ${
                index === 0
                  ? 'bg-gradient-to-r from-royal/10 to-[#0D0D11] border border-royal/30'
                  : 'bg-[#0D0D11] border border-white/10 hover:border-white/20'
              } p-8 transition-all duration-300`}
            >
              {/* Glow accents */}
              <div className={`absolute -top-10 -right-10 w-32 h-32 rounded-full blur-3xl pointer-events-none ${index === 0 ? 'bg-royal/20' : 'bg-crimson/10'}`} />

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">

                {/* Icon + Status Badge */}
                <div className="flex flex-col items-start gap-3">
                  <div className={`p-4 rounded-2xl ${index === 0 ? 'bg-royal/20 border border-royal/30' : 'bg-crimson/15 border border-crimson/25'}`}>
                    <GraduationCap className={`w-8 h-8 ${index === 0 ? 'text-royal' : 'text-crimson'}`} />
                  </div>

                  <span className={`px-3 py-1 rounded-full text-xs font-mono font-bold ${
                    edu.status === 'Pursuing'
                      ? 'bg-emerald-400/15 text-emerald-400 border border-emerald-400/30'
                      : 'bg-white/10 text-gray-300 border border-white/15'
                  }`}>
                    {edu.status}
                  </span>
                </div>

                {/* Main Info */}
                <div className="md:col-span-2">
                  <h3 className="text-xl font-black text-white mb-1">{edu.institution}</h3>
                  <p className={`text-sm font-semibold mb-3 ${index === 0 ? 'text-royal' : 'text-crimson'}`}>
                    {edu.degree}
                  </p>

                  <div className="flex flex-wrap items-center gap-4 mb-4 text-xs font-mono text-gray-400">
                    <span className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5" />
                      {edu.period}
                    </span>
                    {edu.score && (
                      <span className="flex items-center gap-1.5">
                        <Award className="w-3.5 h-3.5 text-amber-400" />
                        <span className="text-amber-400 font-bold">{edu.score}</span>
                      </span>
                    )}
                  </div>

                  <p className="text-sm text-gray-400 leading-relaxed flex items-start gap-2">
                    <BookOpen className="w-4 h-4 shrink-0 mt-0.5 text-gray-500" />
                    {edu.details}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
