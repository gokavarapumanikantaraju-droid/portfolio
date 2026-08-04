import React from 'react';
import { motion } from 'framer-motion';
import { User, GraduationCap, Award, MapPin, Cpu, BookOpen, Layers, CheckCircle2 } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export default function About() {
  const { personalInfo } = PORTFOLIO_DATA;

  return (
    <section id="about" className="relative py-24 bg-[#050505] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-xs font-mono text-crimson mb-4">
            <User className="w-3.5 h-3.5" />
            <span>BIOGRAPHY & BACKGROUND</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            ENGINEERING THE <span className="text-gradient-crimson-blue">FUTURE OF HARDWARE & QUANTUM</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-crimson to-royal rounded-full mt-4" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Biography Text Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 glass-panel p-8 rounded-3xl relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-crimson/10 rounded-bl-full blur-2xl pointer-events-none" />

            <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
              <span>About Gokavarapu Manikanta Raju</span>
            </h3>

            <p className="text-gray-300 leading-relaxed mb-6">
              I am an <strong className="text-white">Electronics and Communication Engineer</strong> currently pursuing my Bachelor of Technology at B V C College of Engineering, built upon a strong foundational Diploma in ECE from V S M College of Engineering (76.57%).
            </p>

            <p className="text-gray-300 leading-relaxed mb-6">
              My engineering focus bridges physical hardware systems and advanced computational software. In 2025, I competed in <strong className="text-white">AQVH 2025</strong> as part of <strong className="text-crimson font-mono">QUANTUM CHALLENGERS</strong>, developing a multi-qubit <strong className="text-white">Quantum State Visualizer</strong> that secured <strong className="text-emerald-400">2nd Place (Runners)</strong> in the national semifinals and advanced to the Finals.
            </p>

            <p className="text-gray-300 leading-relaxed mb-8">
              My hands-on industry experience spans solar photovoltaic cell manufacturing at <strong className="text-white">Premier Energies</strong> and acoustic hardware quality assurance at <strong className="text-white">Avishkaran Pvt Ltd (MIVI)</strong>. Furthermore, I hold certifications in VLSI Design and Full Stack engineering from JNTUK Vizianagaram.
            </p>

            {/* Core Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 border-t border-white/10">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-crimson mt-0.5 shrink-0" />
                <div>
                  <h4 className="text-sm font-semibold text-white">Quantum Circuit Simulation</h4>
                  <p className="text-xs text-gray-400">Bloch sphere 3D state visualization & matrix vector analysis</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-royal mt-0.5 shrink-0" />
                <div>
                  <h4 className="text-sm font-semibold text-white">VLSI & Microelectronics</h4>
                  <p className="text-xs text-gray-400">Digital logic gate synthesis & embedded microcontroller design</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-royal mt-0.5 shrink-0" />
                <div>
                  <h4 className="text-sm font-semibold text-white">Industrial QA & Manufacturing</h4>
                  <p className="text-xs text-gray-400">Solar PV cell production & acoustic hardware testing</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-crimson mt-0.5 shrink-0" />
                <div>
                  <h4 className="text-sm font-semibold text-white">AWS Cloud & Full-Stack</h4>
                  <p className="text-xs text-gray-400">Cloud deployment fundamentals & web application architecture</p>
                </div>
              </div>
            </div>

          </motion.div>

          {/* Quick Facts & Key Data Cards */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 flex flex-col gap-6"
          >
            {/* Quick Metrics Card */}
            <div className="glass-panel p-6 rounded-3xl border border-white/10">
              <h4 className="text-xs font-mono text-gray-400 tracking-wider uppercase mb-4 flex items-center gap-2">
                <Layers className="w-4 h-4 text-royal" />
                QUICK PROFILE SPECIFICATIONS
              </h4>

              <div className="space-y-4 text-sm">
                <div className="flex justify-between items-center pb-3 border-b border-white/10">
                  <span className="text-gray-400 font-mono">Full Name</span>
                  <span className="font-semibold text-white">Gokavarapu S V S Manikanta Raju</span>
                </div>

                <div className="flex justify-between items-center pb-3 border-b border-white/10">
                  <span className="text-gray-400 font-mono">Location</span>
                  <span className="font-semibold text-white flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-crimson" />
                    Andhra Pradesh, India
                  </span>
                </div>

                <div className="flex justify-between items-center pb-3 border-b border-white/10">
                  <span className="text-gray-400 font-mono">Degree</span>
                  <span className="font-semibold text-emerald-400">B.Tech ECE (Pursuing)</span>
                </div>

                <div className="flex justify-between items-center pb-3 border-b border-white/10">
                  <span className="text-gray-400 font-mono">Diploma Grade</span>
                  <span className="font-semibold text-white">76.57% (VSM College)</span>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-gray-400 font-mono">Award</span>
                  <span className="font-semibold text-crimson font-mono">AQVH 2025 2nd Runner Up</span>
                </div>
              </div>
            </div>

            {/* Entrepreneurship Card Highlight */}
            <div className="glass-card-crimson p-6 rounded-3xl">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 rounded-xl bg-crimson/20 text-crimson">
                  <Cpu className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-base font-bold text-white">Entrepreneurial Venture</h4>
                  <span className="text-xs text-crimson font-mono">HEALTH & NUTRITION STARTUP</span>
                </div>
              </div>
              <p className="text-xs text-gray-300 leading-relaxed">
                Founded and managed a health-focused enterprise offering fresh juices and nutritious meal boxes, overseeing product formulation, operations, and growth.
              </p>
            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
}
