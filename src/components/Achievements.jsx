import React from 'react';
import { motion } from 'framer-motion';
import { Award, Calendar, ShieldCheck, Star, Trophy } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

const badgeColors = {
  'Government AQVH 2025 Runner-Up Award': 'from-accent-yellow/30 to-amber-400/20 border-accent-yellow/40 text-accent-yellow',
  'VLSI Design Certification': 'from-primary-blue/30 to-primary-blue/10 border-primary-blue/40 text-primary-blue',
  'Full Stack Certification': 'from-primary-cyan/30 to-primary-cyan/10 border-primary-cyan/40 text-primary-cyan',
  'Android Application Development': 'from-accent-teal/30 to-accent-teal/10 border-accent-teal/40 text-accent-teal',
  'Buds Manufacturing Quality Certification': 'from-accent-pink/30 to-accent-pink/10 border-accent-pink/40 text-accent-pink',
};

const carouselIcons = {
  'Government AQVH 2025 Runner-Up Award': Trophy,
  'VLSI Design Certification': ShieldCheck,
  'Full Stack Certification': ShieldCheck,
  'Android Application Development': ShieldCheck,
  'Buds Manufacturing Quality Certification': ShieldCheck,
};

export default function Achievements() {
  const { certifications } = PORTFOLIO_DATA;

  return (
    <section id="achievements" className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent-yellow/3 to-transparent pointer-events-none" />
      <div className="absolute top-1/3 -left-20 w-48 h-48 bg-accent-pink/5 rounded-full blur-[80px] pointer-events-none animate-float" />
      <div className="absolute bottom-1/3 -right-20 w-48 h-48 bg-primary-cyan/5 rounded-full blur-[80px] pointer-events-none animate-float" style={{ animationDelay: '3s' }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-xs font-mono text-accent-yellow mb-4">
            <Award className="w-3.5 h-3.5" />
            <span>ACHIEVEMENTS & CERTIFICATIONS</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight font-grotesk">
            VERIFIED <span className="text-gradient-electric">MILESTONES & AWARDS</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-accent-yellow to-accent-pink rounded-full mt-4" />
        </div>

        {/* AQVH 2025 Hero Award Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.95 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, type: "spring", stiffness: 60 }}
          className="relative overflow-hidden rounded-3xl mb-14"
        >
          <div className="absolute -inset-px rounded-3xl bg-gradient-to-r from-accent-yellow/60 via-amber-400/50 to-accent-yellow/60 blur-sm opacity-60" />
          <div className="relative bg-dark-card/90 backdrop-blur-sm rounded-3xl p-8 md:p-10 flex flex-col md:flex-row items-center gap-8 border border-accent-yellow/20">
            <div className="relative flex-shrink-0">
              <div className="absolute inset-0 bg-accent-yellow/20 blur-2xl rounded-full animate-glow-pulse" />
              <div className="relative w-24 h-24 rounded-full bg-gradient-to-br from-accent-yellow/40 to-amber-400/20 border border-accent-yellow/30 flex items-center justify-center animate-float">
                <Trophy className="w-12 h-12 text-accent-yellow" />
              </div>
            </div>

            <div className="flex-1 text-center md:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-yellow/15 border border-accent-yellow/30 text-xs font-mono text-accent-yellow mb-3">
                <Star className="w-3 h-3" />
                NATIONAL RECOGNITION · 2025
              </div>
              <h3 className="text-2xl md:text-3xl font-black text-white mb-2 font-grotesk">
                AQVH 2025 · SEMIFINAL 2nd PLACE (RUNNERS)
              </h3>
              <p className="text-gray-300 text-sm mb-4 max-w-2xl leading-relaxed">
                Competed as part of <strong className="text-accent-yellow font-mono">QUANTUM CHALLENGERS</strong> in the AQVH 2025 National Quantum Hardware Hackathon — secured 2nd Place in the Semifinals and advanced to the <strong className="text-white">AQVH 2025 National Finals</strong> with the Quantum State Visualizer project.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 rounded-full bg-accent-yellow/15 border border-accent-yellow/25 text-xs font-mono text-accent-yellow">Quantum Computing</span>
                <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-gray-400">QUANTUM CHALLENGERS Team</span>
                <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-gray-400">AQVH 2025 Finalist</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Certifications Carousel */}
        <div className="relative overflow-hidden rounded-3xl">
          <style>{`
            @keyframes marquee {
              0% { transform: translateX(0); }
              100% { transform: translateX(-50%); }
            }
            .animate-marquee {
              animation: marquee 35s linear infinite;
            }
            .animate-marquee:hover {
              animation-play-state: paused;
            }
          `}</style>
          <div className="flex overflow-hidden">
            <div className="flex gap-5 animate-marquee">
              {[...certifications, ...certifications].map((cert, index) => {
                const colorClass = badgeColors[cert.badge] || badgeColors['Full Stack Certification'];
                const Icon = carouselIcons[cert.title] || ShieldCheck;
                return (
                  <div
                    key={cert.title + index}
                    className="w-[300px] shrink-0"
                  >
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: (index % 5) * 0.1 }}
                      className="glass-card glass-panel-hover rounded-3xl p-6 border border-white/10 relative overflow-hidden group cursor-pointer h-full"
                    >
                      <div className="absolute inset-0 bg-gradient-to-br from-white/[0.02] to-transparent pointer-events-none" />
                      <div className={`absolute -top-8 -right-8 w-24 h-24 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br ${colorClass.split(' ')[0]}`} />

                      <div className="relative z-10">
                        <div className="flex items-start justify-between mb-4">
                          <div className="p-2.5 rounded-xl bg-white/[0.06] border border-white/10 group-hover:scale-110 group-hover:border-white/20 transition-all duration-300">
                            <Icon className="w-5 h-5 text-gray-300 group-hover:text-white transition-colors duration-300 animate-float" />
                          </div>
                          <span className={`px-2.5 py-1 rounded-full text-[10px] font-mono border bg-gradient-to-r ${colorClass}`}>
                            {cert.badge}
                          </span>
                        </div>

                        <h4 className="text-base font-bold text-white mb-1 font-grotesk group-hover:text-primary-cyan transition-colors duration-300">{cert.title}</h4>
                        <p className="text-xs font-mono text-gray-400 mb-3">{cert.issuer}</p>
                        <p className="text-xs text-gray-500 mb-4 leading-relaxed group-hover:text-gray-400 transition-colors duration-300">{cert.details}</p>

                        <div className="flex items-center gap-1.5 text-xs font-mono text-gray-500 pt-3 border-t border-white/10 group-hover:border-white/20 transition-colors duration-300">
                          <Calendar className="w-3.5 h-3.5" />
                          {cert.date}
                        </div>
                      </div>

                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 pointer-events-none" />
                    </motion.div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-dark-bg to-transparent pointer-events-none z-20" />
          <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-dark-bg to-transparent pointer-events-none z-20" />
        </div>
      </div>
    </section>
  );
}
