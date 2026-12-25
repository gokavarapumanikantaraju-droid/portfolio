import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download, Linkedin, Github, Mail } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import Tilt from './Tilt';


export default function Hero() {
  const { personalInfo } = PORTFOLIO_DATA;

  return (
    <section id="hero" className="relative min-h-screen pt-32 pb-20 flex items-center justify-center overflow-hidden bg-slate-50 dark:bg-slate-900 transition-colors duration-300">
      {/* Background Soft Blue Ambient Light */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[350px] bg-blue-600/5 dark:bg-blue-600/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Headline & Intro */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 flex flex-col text-left"
          >
            {/* Small greeting label */}
            <p className="text-slate-550 dark:text-slate-400 font-mono text-sm tracking-widest uppercase mb-3 font-semibold">Hello, I'm</p>

            {/* Name */}
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.1] text-slate-900 dark:text-white mb-4">
              Gokavarapu <br />
              <span className="text-blue-600 dark:text-blue-450">{personalInfo.fullName.split(' ').slice(1).join(' ')}</span>
            </h1>

            {/* Professional subtitle tag */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 dark:bg-blue-955/20 border border-blue-200 dark:border-blue-800/40 text-blue-600 dark:text-blue-400 font-mono text-[10px] sm:text-xs mb-6 w-fit font-bold tracking-wider">
              ECE STUDENT | ELECTRONICS ENGINEER | DEVELOPER
            </div>

            {/* Strong Professional Headline */}
            <h2 className="text-xl sm:text-2xl font-bold text-slate-800 dark:text-slate-100 mb-6 leading-snug">
              Electronics & Communication Engineering Student specializing in <span className="text-blue-600 dark:text-blue-400">Quantum Computing</span>, <span className="text-blue-600 dark:text-blue-400">VLSI</span>, and <span className="text-blue-600 dark:text-blue-400">Embedded Systems</span>.
            </h2>

            {/* Biography Brief */}
            <p className="text-base text-slate-650 dark:text-slate-350 leading-relaxed mb-8 max-w-2xl">
              {personalInfo.bio}
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 mb-10">
              <a
                href="#projects"
                className="px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold shadow-sm hover:shadow-md transition-all flex items-center gap-2"
              >
                <span>View Projects</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="/resume.pdf"
                target="_blank"
                rel="noreferrer"
                className="px-6 py-3.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-blue-500 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-250 text-sm font-semibold transition-all flex items-center gap-2"
              >
                <Download className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                <span>Download Resume</span>
              </a>

              <div className="h-8 w-px bg-slate-200 dark:bg-slate-700 mx-2 hidden sm:block" />

              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noreferrer"
                className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-blue-500 bg-white dark:bg-slate-800 text-slate-500 hover:text-blue-600 dark:text-slate-350 dark:hover:text-blue-400 transition-all shadow-sm"
                title="LinkedIn Profile"
              >
                <Linkedin className="w-5 h-5" />
              </a>

              <a
                href={personalInfo.github}
                target="_blank"
                rel="noreferrer"
                className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-blue-500 bg-white dark:bg-slate-800 text-slate-500 hover:text-blue-600 dark:text-slate-350 dark:hover:text-blue-400 transition-all shadow-sm"
                title="GitHub Profile"
              >
                <Github className="w-5 h-5" />
              </a>
            </div>

            {/* Quick Metrics Bar */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-slate-200 dark:border-slate-850">
              <div>
                <div className="text-2xl font-extrabold text-slate-900 dark:text-white flex items-baseline gap-1">
                  2nd <span className="text-xs text-blue-600 dark:text-blue-400 font-normal">PLACE</span>
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">AQVH 2025 Semifinals</div>
              </div>
              <div>
                <div className="text-2xl font-extrabold text-slate-900 dark:text-white">76.57%</div>
                <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">Diploma ECE Score</div>
              </div>
              <div>
                <div className="text-2xl font-extrabold text-slate-900 dark:text-white">2x</div>
                <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">QA Engineering Internships</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 80 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
            className="lg:col-span-5 flex flex-col items-center justify-center mt-12 lg:mt-0"
          >
            <div className="relative w-full max-w-[360px] sm:max-w-[410px] lg:max-w-[450px]">
              
              {/* Premium Tech Glowing Background Orb */}
              <div className="absolute inset-0 -m-8 bg-gradient-to-tr from-blue-500/20 via-indigo-500/10 to-transparent dark:from-blue-500/15 dark:via-indigo-500/5 dark:to-transparent rounded-full blur-3xl pointer-events-none animate-pulse-slow" />

              {/* Slowly Rotating Outer Orbit Rings (ECE / Quantum Theme) */}
              <div className="absolute -inset-4 rounded-[28px] border border-blue-500/25 dark:border-blue-400/20 pointer-events-none animate-spin-slow opacity-70" style={{ animationDuration: '24s' }} />
              <div className="absolute -inset-8 rounded-[36px] border border-dashed border-slate-200/80 dark:border-slate-800/60 pointer-events-none animate-spin-slow" style={{ animationDuration: '36s', animationDirection: 'reverse' }} />

              {/* Subtle Tech Accents behind image */}
              <div className="absolute -top-4 -left-4 w-12 h-12 border-t-2 border-l-2 border-blue-500/40 dark:border-blue-400/50 rounded-tl-xl pointer-events-none" />
              <div className="absolute -bottom-4 -right-4 w-12 h-12 border-b-2 border-r-2 border-blue-500/40 dark:border-blue-400/50 rounded-br-xl pointer-events-none" />

              {/* Decorative Tech Grid Dots */}
              <div className="absolute -top-10 -right-10 w-28 h-28 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-600/15 via-transparent to-transparent bg-[length:8px_8px] opacity-75 pointer-events-none" />

              {/* Profile Image Container */}
              <Tilt>
                <div className="relative rounded-2xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700/80 p-3.5 shadow-xl overflow-hidden transition-all duration-300">
                  <div className="relative aspect-square rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-850">
                    <img
                      src={personalInfo.photoOriginal}
                      alt={personalInfo.fullName}
                      className="w-full h-full object-cover object-center transition-all duration-500 hover:scale-102"
                      onError={(e) => {
                        e.currentTarget.src = "/assets/profile_original.jpg";
                      }}
                    />
                  </div>

                  {/* Caption Bar */}
                  <div className="mt-3.5 pt-3.5 border-t border-slate-150 dark:border-slate-700/80 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 font-mono">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-blue-650 dark:bg-blue-400 animate-pulse" />
                      <span>{personalInfo.title}</span>
                    </div>
                    <span className="font-semibold text-blue-650 dark:text-blue-400">AP, India</span>
                  </div>
                </div>
              </Tilt>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
