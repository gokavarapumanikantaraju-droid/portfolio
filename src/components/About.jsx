import React, { useRef, useEffect, useState } from 'react';
import { motion, useSpring, useInView } from 'framer-motion';
import {
  User, GraduationCap, Award, MapPin, Cpu, BookOpen, Layers, CheckCircle2,
  Rocket, Globe, Code2, Cloud, Star, Trophy, Briefcase
} from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { useTheme } from '../lib/themeContext';

const METRICS = [
  { label: 'Years of Study', value: 5, suffix: '+', icon: BookOpen },
  { label: 'Projects Built', value: 10, suffix: '+', icon: Code2 },
  { label: 'Certifications', value: 5, suffix: '', icon: Award },
  { label: 'Hackathons', value: 3, suffix: '+', icon: Trophy },
];

function AnimatedCounter({ value, suffix, isInView, isLight }) {
  const spring = useSpring(0, { stiffness: 80, damping: 25, mass: 0.8 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (isInView) {
      spring.set(value);
      const unsub = spring.on('change', (v) => setDisplay(Math.round(v)));
      return unsub;
    }
  }, [isInView, spring, value]);

  return (
    <span className={`font-grotesk font-bold text-3xl ${isLight ? 'text-dark-bg' : 'text-white'}`}>
      {display}{suffix}
    </span>
  );
}

function FloatingOrb({ delay, duration, size, color, left, top }) {
  return (
    <motion.div
      className={`absolute rounded-full blur-3xl ${color} pointer-events-none`}
      style={{ width: size, height: size, left, top }}
      animate={{ y: [0, -30, 0], x: [0, 15, -10, 0], scale: [1, 1.15, 1] }}
      transition={{ duration: duration || 8, delay: delay || 0, repeat: Infinity, ease: 'easeInOut' }}
    />
  );
}

function QuantumParticle({ index }) {
  return (
    <motion.div
      className="absolute w-1 h-1 rounded-full bg-primary-cyan/60 pointer-events-none"
      animate={{
        x: [Math.random() * 300, Math.random() * 300],
        y: [Math.random() * 300, Math.random() * 300],
        opacity: [0, 0.8, 0],
        scale: [0.5, 1.5, 0.5],
      }}
      transition={{
        duration: 6 + Math.random() * 4,
        repeat: Infinity,
        delay: Math.random() * 3,
        ease: 'easeInOut',
      }}
      style={{ left: `${Math.random() * 100}%`, top: `${Math.random() * 100}%` }}
    />
  );
}

export default function About() {
  const { personalInfo } = PORTFOLIO_DATA;
  const { theme } = useTheme();
  const isLight = theme === 'light';
  const counterRef = useRef(null);
  const timelineRef = useRef(null);
  const counterInView = useInView(counterRef, { once: true, margin: '-100px' });
  const timelineInView = useInView(timelineRef, { once: true, margin: '-80px' });

  const careerMilestones = [
    { year: '2021', title: 'Diploma Begins', desc: 'Started ECE Diploma at VSM College of Engineering', icon: GraduationCap },
    { year: '2023', title: 'Industry Exposure', desc: 'Quality Assurance Intern at MIVI Earbuds, Avishkaran Pvt Ltd', icon: Briefcase },
    { year: '2024', title: 'Solar Energy', desc: 'Manufacturing & Quality Intern at Premier Energies', icon: Cloud },
    { year: '2025', title: 'National Recognition', desc: 'AQVH 2025 Runner-Up with QUANTUM CHALLENGERS', icon: Trophy },
    { year: '2025', title: 'Certifications', desc: 'VLSI & Full Stack Certification from JNTUK Vizianagaram', icon: Award },
  ];

  return (
    <section id="about" className={`relative py-24 overflow-hidden ${isLight ? 'bg-light-bg' : 'bg-[#050505]'}`}>
      {/* Floating decorative orbs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <FloatingOrb delay={0} duration={10} size="400px" color="bg-primary-cyan/10" left="-10%" top="5%" />
        <FloatingOrb delay={2} duration={12} size="350px" color="bg-primary-purple/10" left="60%" top="40%" />
        <FloatingOrb delay={4} duration={14} size="300px" color="bg-accent-pink/10" left="20%" top="60%" />
        <FloatingOrb delay={1} duration={9} size="250px" color="bg-accent-teal/10" left="75%" top="10%" />
        {[...Array(20)].map((_, i) => (
          <QuantumParticle key={i} index={i} />
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-xs font-mono text-crimson mb-4">
            <User className="w-3.5 h-3.5" />
            <span>BIOGRAPHY & BACKGROUND</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            <span className={isLight ? 'text-dark-bg' : 'text-white'}>ENGINEERING THE </span>
            <span className="text-gradient-electric">FUTURE OF HARDWARE & QUANTUM</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-crimson to-royal rounded-full mt-4" />
        </motion.div>

        {/* Animated Counter Metrics */}
        <motion.div
          ref={counterRef}
          initial={{ opacity: 0, y: 30 }}
          animate={counterInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16"
        >
          {METRICS.map((metric, i) => {
            const Icon = metric.icon;
            return (
              <motion.div
                key={metric.label}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={counterInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="glass-panel rounded-3xl p-6 text-center relative overflow-hidden group hover:scale-105 transition-transform duration-300"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary-cyan/5 to-primary-purple/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className={`inline-flex items-center justify-center w-10 h-10 rounded-xl mb-3 ${isLight ? 'bg-dark-bg/10 text-dark-bg' : 'bg-white/5 text-white'} mx-auto`}>
                  <Icon className="w-5 h-5" />
                </div>
                <AnimatedCounter
                  value={metric.value}
                  suffix={metric.suffix}
                  isInView={counterInView}
                  isLight={isLight}
                />
                <p className={`text-xs font-mono mt-1 ${isLight ? 'text-gray-600' : 'text-gray-400'}`}>{metric.label}</p>
              </motion.div>
            );
          })}
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Biography Text Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className={`lg:col-span-7 glass-panel rounded-3xl relative overflow-hidden ${isLight ? 'bg-white/60 border-gray-200' : 'bg-dark-card/80 border-white/10'}`}
            style={{ backdropFilter: 'blur(24px)', WebkitBackdropFilter: 'blur(24px)' }}
          >
            <div className={`absolute top-0 right-0 w-32 h-32 rounded-bl-full blur-2xl pointer-events-none ${isLight ? 'bg-crimson/5' : 'bg-crimson/10'}`} />

            <div className="p-8">
              <h3 className="text-2xl font-bold mb-4 flex items-center gap-3">
                <span className={isLight ? 'text-dark-bg' : 'text-white'}>About Gokavarapu Manikanta Raju</span>
              </h3>

              <p className={`leading-relaxed mb-6 ${isLight ? 'text-gray-700' : 'text-gray-300'}`}>
                I am an <strong className={isLight ? 'text-dark-bg' : 'text-white'}>Electronics and Communication Engineer</strong> currently pursuing my Bachelor of Technology at B V C College of Engineering, built upon a strong foundational Diploma in ECE from V S M College of Engineering (76.57%).
              </p>

              <p className={`leading-relaxed mb-6 ${isLight ? 'text-gray-700' : 'text-gray-300'}`}>
                My engineering focus bridges physical hardware systems and advanced computational software. In 2025, I competed in <strong className={isLight ? 'text-dark-bg' : 'text-white'}>AQVH 2025</strong> as part of <strong className="text-crimson font-mono">QUANTUM CHALLENGERS</strong>, developing a multi-qubit <strong className={isLight ? 'text-dark-bg' : 'text-white'}>Quantum State Visualizer</strong> that secured <strong className="text-emerald-500">2nd Place (Runners)</strong> in the national semifinals and advanced to the Finals.
              </p>

              <p className={`leading-relaxed mb-8 ${isLight ? 'text-gray-700' : 'text-gray-300'}`}>
                My hands-on industry experience spans solar photovoltaic cell manufacturing at <strong className={isLight ? 'text-dark-bg' : 'text-white'}>Premier Energies</strong> and acoustic hardware quality assurance at <strong className={isLight ? 'text-dark-bg' : 'text-white'}>Avishkaran Pvt Ltd (MIVI)</strong>. Furthermore, I hold certifications in VLSI Design and Full Stack engineering from JNTUK Vizianagaram.
              </p>

              {/* Core Pillars */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 border-t border-white/10">
                {[
                  { icon: Cpu, title: 'Quantum Circuit Simulation', desc: 'Bloch sphere 3D state visualization & matrix vector analysis', color: 'text-crimson' },
                  { icon: Layers, title: 'VLSI & Microelectronics', desc: 'Digital logic gate synthesis & embedded microcontroller design', color: 'text-royal' },
                  { icon: Cloud, title: 'Industrial QA & Manufacturing', desc: 'Solar PV cell production & acoustic hardware testing', color: 'text-royal' },
                  { icon: Rocket, title: 'AWS Cloud & Full-Stack', desc: 'Cloud deployment fundamentals & web application architecture', color: 'text-crimson' },
                ].map((pillar, i) => {
                  const Icon = pillar.icon;
                  return (
                    <div key={i} className="flex items-start gap-3">
                      <Icon className={`w-5 h-5 ${pillar.color} mt-0.5 shrink-0`} />
                      <div>
                        <h4 className={`text-sm font-semibold ${isLight ? 'text-dark-bg' : 'text-white'}`}>{pillar.title}</h4>
                        <p className={`text-xs ${isLight ? 'text-gray-600' : 'text-gray-400'}`}>{pillar.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* Quick Facts & Entrepreneurship */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 flex flex-col gap-6"
          >
            {/* Quick Facts Card */}
            <div className={`glass-panel p-6 rounded-3xl ${isLight ? 'bg-white/60 border-gray-200' : 'bg-dark-card/80 border-white/10'}`}
                 style={{ backdropFilter: 'blur(24px)', WebkitBackdropFilter: 'blur(24px)' }}>
              <h4 className={`text-xs font-mono tracking-wider uppercase mb-4 flex items-center gap-2 ${isLight ? 'text-gray-600' : 'text-gray-400'}`}>
                <Layers className="w-4 h-4 text-royal" />
                QUICK PROFILE SPECIFICATIONS
              </h4>

              <div className="space-y-4 text-sm">
                {personalInfo.quickFacts.map((fact, i) => (
                  <div key={i} className={`flex justify-between items-center pb-3 ${i < personalInfo.quickFacts.length - 1 ? 'border-b border-white/10' : ''}`}>
                    <span className={`font-mono ${isLight ? 'text-gray-600' : 'text-gray-400'}`}>{fact.label}</span>
                    <span className={`font-semibold text-right max-w-[60%] ${isLight ? 'text-dark-bg' : 'text-white'}`}>{fact.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Entrepreneurship Card */}
            <div className={`glass-panel p-6 rounded-3xl relative overflow-hidden ${isLight ? 'bg-white/60 border-gray-200' : 'bg-dark-card/80 border-white/10'}`}
                 style={{ backdropFilter: 'blur(24px)', WebkitBackdropFilter: 'blur(24px)' }}>
              <div className="absolute -top-6 -right-6 w-24 h-24 rounded-full bg-crimson/10 blur-2xl pointer-events-none" />
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 rounded-xl bg-crimson/20 text-crimson">
                  <Rocket className="w-5 h-5" />
                </div>
                <div>
                  <h4 className={`text-base font-bold ${isLight ? 'text-dark-bg' : 'text-white'}`}>Entrepreneurial Venture</h4>
                  <span className="text-xs text-crimson font-mono">HEALTH & NUTRITION STARTUP</span>
                </div>
              </div>
              <p className={`text-xs leading-relaxed ${isLight ? 'text-gray-700' : 'text-gray-300'}`}>
                Founded and managed a health-focused enterprise offering fresh juices and nutritious meal boxes, overseeing product formulation, operations, and growth.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Career Timeline */}
        <motion.div
          ref={timelineRef}
          initial={{ opacity: 0, y: 40 }}
          animate={timelineInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mt-24"
        >
          <div className="flex flex-col items-center text-center mb-12">
            <div className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-xs font-mono mb-4 ${isLight ? 'text-gray-600' : 'text-gray-300'}`}>
              <Star className="w-3.5 h-3.5 text-accent-yellow" />
              <span>CAREER JOURNEY</span>
            </div>
            <h3 className={`text-2xl sm:text-3xl font-bold ${isLight ? 'text-dark-bg' : 'text-white'}`}>Milestones & <span className="text-gradient-accent">Achievements</span></h3>
            <div className="w-16 h-1 bg-gradient-to-r from-accent-teal to-accent-pink rounded-full mt-3" />
          </div>

          <div className="relative max-w-4xl mx-auto">
            {/* Vertical line */}
            <div className={`absolute left-6 md:left-1/2 top-0 bottom-0 w-px ${isLight ? 'bg-gray-300' : 'bg-gradient-to-b from-accent-teal/40 via-accent-pink/40 to-transparent'}`} />

            {careerMilestones.map((milestone, index) => {
              const Icon = milestone.icon;
              const isRight = index % 2 === 0;
              const accentColors = ['text-accent-teal', 'text-accent-pink', 'text-accent-yellow', 'text-crimson', 'text-royal'];
              const accent = accentColors[index % accentColors.length];

              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  animate={timelineInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.7, delay: index * 0.15 }}
                  className={`relative flex flex-col md:flex-row items-start gap-6 mb-12 ${isRight ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                >
                  {/* Dot */}
                  <div className={`absolute left-[22px] md:left-1/2 w-3.5 h-3.5 rounded-full ${accent === 'text-accent-teal' ? 'bg-accent-teal' : accent === 'text-accent-pink' ? 'bg-accent-pink' : accent === 'text-accent-yellow' ? 'bg-accent-yellow' : accent === 'text-crimson' ? 'bg-crimson' : 'bg-royal'} border-2 shadow-lg -translate-x-1/2 mt-2 ${isLight ? 'border-light-bg' : 'border-[#050505]'}`} />

                  {/* Spacer */}
                  <div className="hidden md:block md:w-1/2" />

                  {/* Card */}
                  <div className={`ml-12 md:ml-0 md:w-1/2 ${isRight ? 'md:pl-10' : 'md:pr-10'}`}>
                    <div className={`glass-panel p-6 rounded-3xl relative overflow-hidden group hover:scale-[1.02] transition-all duration-300 ${isLight ? 'bg-white/60 border-gray-200' : 'bg-dark-card/80 border-white/10'}`}
                         style={{ backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)' }}>
                      <div className={`absolute top-0 ${isRight ? 'right-0' : 'left-0'} w-24 h-24 rounded-full blur-2xl pointer-events-none ${accent === 'text-accent-teal' ? 'bg-accent-teal/10' : accent === 'text-accent-pink' ? 'bg-accent-pink/10' : accent === 'text-accent-yellow' ? 'bg-accent-yellow/10' : accent === 'text-crimson' ? 'bg-crimson/10' : 'bg-royal/10'}`} />
                      <div className="flex items-center gap-3 mb-2">
                        <span className={`font-mono text-xs ${accent}`}>{milestone.year}</span>
                        <span className={`w-1 h-1 rounded-full ${isLight ? 'bg-gray-400' : 'bg-white/30'}`} />
                        <span className={`font-mono text-xs ${isLight ? 'text-gray-600' : 'text-gray-400'}`}>{milestone.title}</span>
                      </div>
                      <div className="flex items-start gap-3">
                        <Icon className={`w-5 h-5 ${accent} mt-0.5 shrink-0`} />
                        <p className={`text-sm ${isLight ? 'text-gray-700' : 'text-gray-300'}`}>{milestone.desc}</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
