import React from 'react';
import { Linkedin, Mail, Phone, Heart, Cpu, ArrowUp, Github } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export default function Footer() {
  const { personalInfo } = PORTFOLIO_DATA;
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative pt-16 pb-8 border-t border-white/10 overflow-hidden">
      {/* Subtle top glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">

          {/* Brand & Bio */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-crimson to-royal p-[1px] shadow-lg">
                <div className="w-full h-full bg-[#0D0D11] rounded-[11px] flex items-center justify-center font-mono text-sm font-bold text-white">
                  MR
                </div>
              </div>
              <div>
                <p className="text-sm font-bold text-white">MANIKANTA RAJU</p>
                <p className="text-[10px] font-mono text-gray-400">ECE • QUANTUM HARDWARE</p>
              </div>
            </div>
            <p className="text-xs text-gray-500 leading-relaxed">
              Electronics & Communication Engineer specializing in Quantum Circuit Simulation, VLSI Design, and Embedded IoT Systems. AQVH 2025 2nd Place (Runners).
            </p>
          </div>

          {/* Quick Nav */}
          <div>
            <p className="text-xs font-mono text-gray-400 uppercase tracking-wider mb-4">QUICK NAVIGATION</p>
            <div className="grid grid-cols-2 gap-2">
              {['About', 'Research', 'Projects', 'Experience', 'Skills', 'Achievements', 'Education', 'Contact'].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="text-xs text-gray-400 hover:text-white transition-colors font-mono"
                >
                  / {item}
                </a>
              ))}
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <p className="text-xs font-mono text-gray-400 uppercase tracking-wider mb-4">CONTACT & SOCIAL</p>
            <div className="space-y-3">
              <a
                href={`mailto:${personalInfo.email}`}
                className="flex items-center gap-2.5 text-xs text-gray-400 hover:text-white transition-colors"
              >
                <Mail className="w-4 h-4 text-crimson" />
                {personalInfo.email}
              </a>
              <a
                href={`tel:${personalInfo.phone}`}
                className="flex items-center gap-2.5 text-xs text-gray-400 hover:text-white transition-colors"
              >
                <Phone className="w-4 h-4 text-royal" />
                {personalInfo.phone}
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2.5 text-xs text-gray-400 hover:text-white transition-colors"
              >
                <Linkedin className="w-4 h-4 text-royal" />
                {personalInfo.linkedinName}
              </a>
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2.5 text-xs text-gray-400 hover:text-white transition-colors"
              >
                <Github className="w-4 h-4 text-royal" />
                {personalInfo.githubName}
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between pt-6 border-t border-white/10 gap-4">
          <p className="text-xs font-mono text-gray-500 flex items-center gap-1.5">
            © {year} Gokavarapu S V S Manikanta Raju · Built with
            <Heart className="w-3 h-3 text-crimson inline" />
            and React + Vite
          </p>

          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 text-xs font-mono text-gray-500">
              <Cpu className="w-3.5 h-3.5 text-royal" />
              AQVH 2025 Runner-Up
            </span>

            <button
              onClick={scrollToTop}
              className="p-2 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 hover:border-white/20 transition-all text-gray-400 hover:text-white"
              aria-label="Scroll to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
