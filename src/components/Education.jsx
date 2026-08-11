import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Calendar, Award, BookOpen, Sparkles } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export default function Education() {
  const { education } = PORTFOLIO_DATA;

  return (
    <section id="education" className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary-purple/3 to-transparent pointer-events-none" />
      <div className="absolute top-20 -left-20 w-48 h-48 bg-primary-cyan/5 rounded-full blur-[80px] pointer-events-none animate-aurora" />
      <div className="absolute bottom-20 -right-20 w-48 h-48 bg-primary-purple/5 rounded-full blur-[80px] pointer-events-none animate-aurora" style={{ animationDelay: '3s' }} />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-xs font-mono text-primary-purple mb-4">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>ACADEMIC BACKGROUND</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight font-grotesk">
            EDUCATION & <span className="text-gradient-accent">ACADEMIC FOUNDATION</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary-cyan to-accent-pink rounded-full mt-4" />
        </div>

        <div className="space-y-8">
          {education.map((edu, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30, scale: 0.98 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, delay: index * 0.15, type: "spring", stiffness: 80 }}
              className="relative group"
            >
              {/* Animated glowing border */}
              <div className="absolute -inset-[1px] rounded-3xl bg-gradient-to-r from-primary-cyan via-primary-purple to-accent-pink opacity-0 group-hover:opacity-100 transition-opacity duration-700 animate-gradient-x" />

              <div className="relative overflow-hidden rounded-3xl bg-dark-card/80 backdrop-blur-xl border border-white/10 group-hover:border-white/20 transition-all duration-500 p-8">
                {/* Floating decorative elements */}
                <div className="absolute top-4 right-4 text-primary-cyan/20 animate-float">
                  <Sparkles className="w-6 h-6" />
                </div>
                <div className="absolute bottom-4 right-12 text-primary-purple/20 animate-float" style={{ animationDelay: '1.5s' }}>
                  <Sparkles className="w-4 h-4" />
                </div>
                <div className="absolute top-1/2 -left-4 text-accent-pink/10 animate-float" style={{ animationDelay: '2.5s' }}>
                  <Sparkles className="w-3 h-3" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start relative z-10">
                  <div className="flex flex-col items-start gap-4">
                    <motion.div
                      animate={{ y: [0, -6, 0] }}
                      transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                      className="p-4 rounded-2xl bg-gradient-to-br from-primary-cyan/20 to-primary-purple/20 border border-primary-cyan/30 shadow-lg shadow-primary-cyan/10"
                    >
                      <GraduationCap className="w-8 h-8 text-primary-cyan animate-glow-pulse" />
                    </motion.div>

                    <span className={`px-3 py-1 rounded-full text-xs font-mono font-bold ${
                      edu.status === 'Pursuing'
                        ? 'bg-accent-teal/15 text-accent-teal border border-accent-teal/30 shadow-lg shadow-accent-teal/10'
                        : 'bg-white/10 text-gray-300 border border-white/15'
                    }`}>
                      {edu.status}
                    </span>
                  </div>

                  <div className="md:col-span-2">
                    <h3 className="text-xl md:text-2xl font-black text-white mb-1 font-grotesk">{edu.institution}</h3>
                    <p className="text-sm font-semibold mb-3 text-gradient-cyan">
                      {edu.degree}
                    </p>

                    <div className="flex flex-wrap items-center gap-4 mb-4 text-xs font-mono text-gray-400">
                      <span className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-primary-cyan" />
                        {edu.period}
                      </span>
                      {edu.score && (
                        <span className="flex items-center gap-1.5">
                          <Award className="w-3.5 h-3.5 text-accent-yellow" />
                          <span className="text-accent-yellow font-bold">{edu.score}</span>
                        </span>
                      )}
                    </div>

                    <p className="text-sm text-gray-400 leading-relaxed flex items-start gap-3">
                      <BookOpen className="w-4 h-4 shrink-0 mt-0.5 text-gray-500" />
                      {edu.details}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
