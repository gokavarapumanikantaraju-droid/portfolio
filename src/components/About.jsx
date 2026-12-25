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
    <section id="about" className="relative py-24 overflow-hidden bg-slate-50 dark:bg-slate-900 border-t border-slate-200/50 dark:border-slate-800/50 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-800/40 text-xs font-mono text-blue-600 dark:text-blue-400 mb-4 font-semibold">
            <User className="w-3.5 h-3.5" />
            <span>ABOUT ME</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Who I Am & <span className="text-blue-600 dark:text-blue-400">My Engineering Focus</span>
          </h2>
          <div className="w-12 h-1 bg-blue-600 rounded-full mt-4" />
        </motion.div>

        {/* Animated Counter Metrics */}
        <motion.div
          ref={counterRef}
          initial={{ opacity: 0, y: 20 }}
          animate={counterInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16"
        >
          {METRICS.map((metric, i) => {
            const Icon = metric.icon;
            return (
              <motion.div
                key={metric.label}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={counterInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: i * 0.1, duration: 0.4 }}
                className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700/80 rounded-2xl p-6 text-center shadow-sm hover:border-blue-500/50 dark:hover:border-blue-500/50 transition-all duration-300"
              >
                <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl mb-3 bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 mx-auto">
                  <Icon className="w-5 h-5" />
                </div>
                <div className="block">
                  <AnimatedCounter
                    value={metric.value}
                    suffix={metric.suffix}
                    isInView={counterInView}
                    isLight={isLight}
                  />
                </div>
                <p className="text-xs font-mono mt-1 text-slate-500 dark:text-slate-405">{metric.label}</p>
              </motion.div>
            );
          })}
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Biography Text Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700/80 rounded-2xl shadow-sm p-8"
          >
            <h3 className="text-xl font-bold mb-4 text-slate-900 dark:text-white">
              About Gokavarapu S V S Manikanta Raju
            </h3>

            <p className="leading-relaxed mb-6 text-slate-600 dark:text-slate-300 text-sm md:text-base">
              I am an <strong>Electronics and Communication Engineer</strong> currently pursuing my Bachelor of Technology at B V C College of Engineering, built upon a strong foundational Diploma in ECE from V S M College of Engineering (76.57%).
            </p>

            <p className="leading-relaxed mb-6 text-slate-600 dark:text-slate-300 text-sm md:text-base">
              My engineering focus bridges physical hardware systems and advanced computational software. In 2025, I competed in <strong>AQVH 2025</strong> as part of <strong>QUANTUM CHALLENGERS</strong>, developing a multi-qubit <strong>Quantum State Visualizer</strong> that secured <strong>2nd Place (Runners)</strong> in the national semifinals and advanced to the Finals.
            </p>

            <p className="leading-relaxed mb-8 text-slate-600 dark:text-slate-300 text-sm md:text-base">
              My hands-on industry experience spans solar photovoltaic cell manufacturing at <strong>Premier Energies</strong> and acoustic hardware quality assurance at <strong>Avishkaran Pvt Ltd (MIVI)</strong>. Furthermore, I hold certifications in VLSI Design and Full Stack engineering from JNTUK Vizianagaram.
            </p>

            {/* Core Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-slate-100 dark:border-slate-700">
              {[
                { icon: Cpu, title: 'Quantum Circuit Simulation', desc: 'Bloch sphere 3D state visualization & matrix vector analysis', color: 'text-blue-600 dark:text-blue-400' },
                { icon: Layers, title: 'VLSI & Microelectronics', desc: 'Digital logic gate synthesis & embedded microcontroller design', color: 'text-blue-600 dark:text-blue-400' },
                { icon: Cloud, title: 'Industrial QA & Manufacturing', desc: 'Solar PV cell production & acoustic hardware testing', color: 'text-blue-600 dark:text-blue-400' },
                { icon: Rocket, title: 'AWS Cloud & Full-Stack', desc: 'Cloud deployment fundamentals & web application architecture', color: 'text-blue-600 dark:text-blue-400' },
              ].map((pillar, i) => {
                const Icon = pillar.icon;
                return (
                  <div key={i} className="flex items-start gap-3">
                    <Icon className={`w-5 h-5 ${pillar.color} mt-0.5 shrink-0`} />
                    <div>
                      <h4 className="text-sm font-semibold text-slate-900 dark:text-white">{pillar.title}</h4>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{pillar.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Quick Facts & Entrepreneurship */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 flex flex-col gap-6"
          >
            {/* Quick Facts Card */}
            <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700/80 p-6 rounded-2xl shadow-sm">
              <h4 className="text-xs font-mono tracking-wider uppercase mb-4 flex items-center gap-2 text-slate-500 dark:text-slate-400">
                <Layers className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                QUICK PROFILE SPECIFICATIONS
              </h4>

              <div className="space-y-4 text-sm">
                {personalInfo.quickFacts.map((fact, i) => (
                  <div key={i} className={`flex justify-between items-center pb-3 ${i < personalInfo.quickFacts.length - 1 ? 'border-b border-slate-100 dark:border-slate-700/60' : ''}`}>
                    <span className="font-mono text-xs text-slate-500 dark:text-slate-400">{fact.label}</span>
                    <span className="font-semibold text-right max-w-[60%] text-slate-900 dark:text-slate-100">{fact.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Entrepreneurship Card */}
            <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700/80 p-6 rounded-2xl shadow-sm relative overflow-hidden">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 rounded-xl bg-blue-50 dark:bg-blue-955/20 text-blue-600 dark:text-blue-400">
                  <Rocket className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-base font-bold text-slate-900 dark:text-white">Entrepreneurial Venture</h4>
                  <span className="text-xs text-blue-650 dark:text-blue-400 font-mono">HEALTH & NUTRITION STARTUP</span>
                </div>
              </div>
              <p className="text-xs leading-relaxed text-slate-555 dark:text-slate-350">
                Founded and managed an innovative health-focused entrepreneurial venture delivering fresh, nutritious meal boxes and cold-pressed juices to health-conscious consumers. Managed formulation, business logistics, and operations.
              </p>
            </div>

            {/* Interactive ECE Logic Simulator Card */}
            <EceLogicSimulator />
          </motion.div>
        </div>

        {/* Career Timeline */}
        <motion.div
          ref={timelineRef}
          initial={{ opacity: 0, y: 30 }}
          animate={timelineInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mt-24"
        >
          <div className="flex flex-col items-center text-center mb-12">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-800/40 text-xs font-mono mb-4 text-blue-600 dark:text-blue-400 font-semibold">
              <Star className="w-3.5 h-3.5" />
              <span>CAREER JOURNEY</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">Milestones & Career Journey</h3>
            <div className="w-12 h-1 bg-blue-600 rounded-full mt-3" />
          </div>

          <div className="relative max-w-4xl mx-auto">
            {/* Vertical line */}
            <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-slate-200 dark:bg-slate-700/80" />

            {careerMilestones.map((milestone, index) => {
              const Icon = milestone.icon;
              const isRight = index % 2 === 0;

              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={timelineInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className={`relative flex flex-col md:flex-row items-start gap-6 mb-12 ${isRight ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                >
                  {/* Dot */}
                  <div className="absolute left-[22px] md:left-1/2 w-4 h-4 rounded-full bg-blue-650 dark:bg-blue-400 border-4 border-slate-50 dark:border-slate-900 shadow-md -translate-x-1/2 mt-1.5 z-10" />

                  {/* Spacer */}
                  <div className="hidden md:block md:w-1/2" />

                  {/* Card */}
                  <div className={`ml-12 md:ml-0 md:w-1/2 ${isRight ? 'md:pl-10' : 'md:pr-10'}`}>
                    <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700/80 p-6 rounded-2xl shadow-sm hover:border-blue-500/50 transition-all duration-300">
                      <div className="flex items-center gap-3 mb-2 flex-wrap">
                        <span className="font-mono text-xs font-bold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/40 px-2 py-0.5 rounded">
                          {milestone.year}
                        </span>
                        <span className="w-1.5 h-1.5 rounded-full bg-slate-300 dark:bg-slate-600" />
                        <span className="font-semibold text-xs text-slate-800 dark:text-slate-200">{milestone.title}</span>
                      </div>
                      <div className="flex items-start gap-3">
                        <Icon className="w-5 h-5 text-blue-600 dark:text-blue-400 mt-0.5 shrink-0" />
                        <p className="text-sm text-slate-600 dark:text-slate-350">{milestone.desc}</p>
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

function EceLogicSimulator() {
  const [inputA, setInputA] = useState(false);
  const [inputB, setInputB] = useState(false);
  const [pulse, setPulse] = useState(0);

  const handleToggleA = () => {
    setInputA(!inputA);
    setPulse(prev => prev + 1);
  };

  const handleToggleB = () => {
    setInputB(!inputB);
    setPulse(prev => prev + 1);
  };

  const isNandOutputActive = !(inputA && inputB);

  return (
    <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700/80 p-6 rounded-2xl shadow-sm relative overflow-hidden">
      <h4 className="text-xs font-mono tracking-wider uppercase mb-3 flex items-center gap-2 text-slate-500 dark:text-slate-400 font-bold">
        <Cpu className="w-4 h-4 text-blue-600 dark:text-blue-400" />
        ECE INTERACTIVE LOGIC BOARD
      </h4>

      <p className="text-[11px] text-slate-500 dark:text-slate-405 mb-4 leading-relaxed">
        Click inputs to pulse signal balls through the <strong>NAND gate</strong> logic circuit (simulating the Smart Blind Stick gate routing).
      </p>

      <div className="flex flex-col sm:flex-row items-center justify-between gap-6 bg-slate-50 dark:bg-slate-900/60 p-4 rounded-xl border border-slate-100 dark:border-slate-800">
        {/* Input Controls */}
        <div className="flex sm:flex-col gap-3">
          <button
            onClick={handleToggleA}
            className={`px-3 py-1.5 rounded-lg font-mono text-xs font-bold transition-all border ${
              inputA
                ? 'bg-blue-600 text-white border-transparent shadow-sm'
                : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
            }`}
          >
            In A: {inputA ? '1' : '0'}
          </button>
          <button
            onClick={handleToggleB}
            className={`px-3 py-1.5 rounded-lg font-mono text-xs font-bold transition-all border ${
              inputB
                ? 'bg-blue-600 text-white border-transparent shadow-sm'
                : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
            }`}
          >
            In B: {inputB ? '1' : '0'}
          </button>
        </div>

        {/* SVG Circuit Canvas */}
        <div className="relative w-[180px] h-[100px]">
          <svg viewBox="0 0 180 100" className="w-full h-full">
            {/* Connection Lines (Background) */}
            <path d="M 30 25 L 90 45" className="stroke-slate-200 dark:stroke-slate-700" strokeWidth="2" fill="none" />
            <path d="M 30 75 L 90 55" className="stroke-slate-200 dark:stroke-slate-700" strokeWidth="2" fill="none" />
            <path d="M 120 50 L 150 50" className="stroke-slate-200 dark:stroke-slate-700" strokeWidth="2" fill="none" />

            {/* Glowing signal lines when inputs are high */}
            {inputA && (
              <path d="M 30 25 L 90 45" className="stroke-blue-500/40 dark:stroke-blue-400/30" strokeWidth="4" fill="none" />
            )}
            {inputB && (
              <path d="M 30 75 L 90 55" className="stroke-blue-500/40 dark:stroke-blue-400/30" strokeWidth="4" fill="none" />
            )}
            {isNandOutputActive && (
              <path d="M 120 50 L 150 50" className="stroke-blue-500/40 dark:stroke-blue-400/30" strokeWidth="4" fill="none" />
            )}

            {/* NAND Gate outline */}
            <g transform="translate(85, 35)">
              <rect width="30" height="30" rx="4" className="fill-slate-100 dark:fill-slate-800 stroke-slate-300 dark:stroke-slate-600" strokeWidth="2" />
              <text x="15" y="19" textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 font-mono text-[9px] font-bold">NAND</text>
            </g>

            {/* Rolling Signal Balls (Keyframe animations triggered by pulse counter) */}
            {pulse > 0 && (
              <>
                <motion.circle
                  key={`ballA-${pulse}`}
                  r="4"
                  fill="#2563EB"
                  className="shadow-glow"
                  animate={{
                    cx: [30, 90],
                    cy: [25, 45],
                    opacity: [0, 1, 1, 0]
                  }}
                  transition={{ duration: 0.8, ease: "easeInOut" }}
                />
                <motion.circle
                  key={`ballB-${pulse}`}
                  r="4"
                  fill="#2563EB"
                  className="shadow-glow"
                  animate={{
                    cx: [30, 90],
                    cy: [75, 55],
                    opacity: [0, 1, 1, 0]
                  }}
                  transition={{ duration: 0.8, ease: "easeInOut" }}
                />
                <motion.circle
                  key={`ballOut-${pulse}`}
                  r="4"
                  fill={isNandOutputActive ? "#3B82F6" : "#EF4444"}
                  animate={{
                    cx: [120, 150],
                    cy: [50, 50],
                    opacity: [0, 0, 1, 1, 0]
                  }}
                  transition={{ duration: 1.2, ease: "easeInOut", delay: 0.2 }}
                />
              </>
            )}

            {/* Input Nodes */}
            <circle cx="30" cy="25" r="4.5" className={inputA ? 'fill-blue-600' : 'fill-slate-300 dark:fill-slate-650'} />
            <circle cx="30" cy="75" r="4.5" className={inputB ? 'fill-blue-600' : 'fill-slate-300 dark:fill-slate-650'} />

            {/* Output Node (LED) */}
            <circle cx="150" cy="50" r="6" className={isNandOutputActive ? 'fill-blue-600 animate-pulse-slow' : 'fill-slate-350 dark:fill-slate-700'} />
          </svg>
        </div>
      </div>

      <div className="mt-3 flex items-center justify-between text-[10px] font-mono">
        <span className="text-slate-500">Output Signal State:</span>
        <span className={isNandOutputActive ? 'text-blue-600 dark:text-blue-400 font-bold' : 'text-slate-405'}>
          {isNandOutputActive ? 'ACTIVE (1)' : 'INACTIVE (0)'}
        </span>
      </div>
    </div>
  );
}
