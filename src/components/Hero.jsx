import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Award, ArrowRight, Download, Cpu, Sparkles, ShieldCheck, Linkedin, Mail, ExternalLink, Bot, Zap, Github } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export default function Hero() {
  const { personalInfo } = PORTFOLIO_DATA;
  const [photoMode, setPhotoMode] = useState('styled'); // 'styled' or 'original'

  return (
    <section id="hero" className="relative min-h-screen pt-36 pb-20 flex items-center justify-center overflow-hidden">
      {/* Background Deep Space Auroras */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-to-r from-cyan-500/15 via-purple-600/20 to-pink-500/15 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Headline & Intro */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col text-left"
          >
            {/* Status Pill Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 backdrop-blur-md mb-6 w-fit">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-400"></span>
              </span>
              <span className="text-xs font-mono text-cyan-300 tracking-wider">
                AQVH 2025 SEMIFINAL RUNNER-UP • QUANTUM CHALLENGERS
              </span>
            </div>

            {/* Name */}
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-[1.08] text-white mb-4 font-space">
              GOKAVARAPU <br />
              <span className="text-gradient-cyan">S V S MANIKANTA RAJU</span>
            </h1>

            {/* Title / Role Subtitle */}
            <h2 className="text-lg sm:text-xl font-semibold text-cyan-400 mb-6 font-sora flex flex-wrap items-center gap-2">
              <span>Electronics & Communication Engineer</span>
              <span className="text-gray-600">•</span>
              <span className="text-purple-300">Quantum Hardware & Systems Prototyper</span>
            </h2>

            {/* Biography Brief */}
            <p className="text-base text-slate-300 leading-relaxed mb-8 max-w-2xl font-normal">
              Specializing in <strong className="text-white">Quantum Circuit Visualizers</strong>, <strong className="text-white">VLSI Systems</strong>, and <strong className="text-white">IoT Embedded Hardware</strong>. Recognized 2nd Place Runner-Up in AQVH 2025 for engineering a multi-qubit Quantum State Visualizer with Bloch sphere vector projections.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 mb-10">
              <a
                href="#projects"
                className="group relative px-7 py-4 rounded-2xl bg-gradient-to-r from-cyan-500 to-purple-600 text-white text-sm font-bold shadow-xl shadow-cyan-500/25 hover:shadow-cyan-500/45 transition-all flex items-center gap-2 overflow-hidden"
              >
                <span>Explore Projects</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href="#contact"
                className="px-7 py-4 rounded-2xl bg-slate-900/80 hover:bg-slate-800/80 border border-cyan-500/30 text-white text-sm font-bold backdrop-blur-md transition-all flex items-center gap-2"
              >
                <Mail className="w-4 h-4 text-cyan-400" />
                <span>Contact Me</span>
              </a>

              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noreferrer"
                className="p-4 rounded-2xl bg-slate-900/80 hover:bg-slate-800/80 border border-cyan-500/30 text-slate-300 hover:text-white transition-all"
                title="LinkedIn Profile"
              >
                <Linkedin className="w-5 h-5" />
              </a>

              <a
                href={personalInfo.github}
                target="_blank"
                rel="noreferrer"
                className="p-4 rounded-2xl bg-slate-900/80 hover:bg-slate-800/80 border border-cyan-500/30 text-slate-300 hover:text-white transition-all"
                title="GitHub Profile"
              >
                <Github className="w-5 h-5" />
              </a>
            </div>

            {/* Quick Metrics Bar */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-cyan-500/20">
              <div>
                <div className="text-2xl font-extrabold font-mono text-white flex items-center gap-1">
                  2<sup className="text-xs text-cyan-400">nd</sup> <span className="text-xs text-cyan-400 font-sans">PLACE</span>
                </div>
                <div className="text-xs text-slate-400 font-mono">AQVH 2025 Semifinals</div>
              </div>
              <div>
                <div className="text-2xl font-extrabold font-mono text-white">76.57%</div>
                <div className="text-xs text-slate-400 font-mono">Diploma ECE Score</div>
              </div>
              <div>
                <div className="text-2xl font-extrabold font-mono text-white">2x</div>
                <div className="text-xs text-slate-400 font-mono">Industry QA Internships</div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Hero Profile Image Frame with AI Robot Companion Overlay */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            className="lg:col-span-5 flex flex-col items-center"
          >
            <div className="relative group w-full max-w-sm sm:max-w-md">
              
              {/* Floating HUD Panels */}
              <div className="absolute -top-5 -left-6 z-20 px-3.5 py-1.5 rounded-xl bg-slate-900/90 border border-cyan-500/40 text-[10px] font-mono text-cyan-400 shadow-xl backdrop-blur-md">
                ⚡ QUANTUM CORE ACTIVE
              </div>
              <div className="absolute -bottom-5 -right-6 z-20 px-3.5 py-1.5 rounded-xl bg-slate-900/90 border border-emerald-500/40 text-[10px] font-mono text-emerald-400 shadow-xl backdrop-blur-md">
                🌐 TELEMETRY: 100% ONLINE
              </div>

              {/* Main Container Card */}
              <div className="relative rounded-3xl bg-slate-900/90 border border-cyan-500/30 p-4 backdrop-blur-2xl shadow-2xl overflow-hidden">
                
                {/* Photo Mode Selector Header */}
                <div className="flex items-center justify-between px-3 py-2 mb-3 bg-slate-800/50 rounded-2xl border border-cyan-500/20">
                  <span className="text-[11px] font-mono text-slate-400 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                    PROFILE VIEW MODE
                  </span>
                  
                  <div className="flex items-center gap-1 bg-black/40 p-1 rounded-xl">
                    <button
                      onClick={() => setPhotoMode('styled')}
                      className={`px-2.5 py-1 rounded-lg text-[10px] font-mono transition-all ${
                        photoMode === 'styled'
                          ? 'bg-gradient-to-r from-cyan-500 to-purple-600 text-white font-bold shadow-md'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      UI CYBERNETIC
                    </button>
                    <button
                      onClick={() => setPhotoMode('original')}
                      className={`px-2.5 py-1 rounded-lg text-[10px] font-mono transition-all ${
                        photoMode === 'original'
                          ? 'bg-gradient-to-r from-cyan-500 to-purple-600 text-white font-bold shadow-md'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      ORIGINAL
                    </button>
                  </div>
                </div>

                {/* Profile Picture Display */}
                <div className="relative aspect-square rounded-2xl overflow-hidden bg-black/60 border border-cyan-500/20">
                  <img
                    src={photoMode === 'styled' ? personalInfo.photoUiStyled : personalInfo.photoOriginal}
                    alt={personalInfo.fullName}
                    className="w-full h-full object-cover object-center transition-all duration-500 transform group-hover:scale-105"
                    onError={(e) => {
                      e.currentTarget.src = photoMode === 'styled' 
                        ? '/assets/profile_ui_styled.jpg' 
                        : '/assets/profile_original.jpg';
                    }}
                  />

                  {/* AI Robot Companion Overlay Badge */}
                  <div className="absolute bottom-3 left-3 right-3 p-2.5 rounded-xl bg-slate-950/80 backdrop-blur-md border border-cyan-500/30 flex items-center justify-between text-xs font-mono">
                    <div className="flex items-center gap-2">
                      <Bot className="w-4 h-4 text-cyan-400 animate-pulse" />
                      <span className="text-white text-[11px]">AI ROBOT ONLINE</span>
                    </div>
                    <span className="text-cyan-400 text-[10px]">B.Tech ECE</span>
                  </div>
                </div>

                {/* Footer Tag */}
                <div className="mt-4 pt-3 border-t border-cyan-500/20 flex items-center justify-between text-xs font-mono text-slate-400">
                  <div className="flex items-center gap-2">
                    <Cpu className="w-4 h-4 text-cyan-400" />
                    <span>B.Tech ECE • BVC College</span>
                  </div>
                  <span className="text-purple-400 font-semibold">AP, India</span>
                </div>

              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
