import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Layers, Code2, Cpu, Cloud, Users, ChevronDown } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

const SKILL_CATEGORIES = [
  {
    key: 'languages',
    label: 'Programming Languages',
    icon: Code2,
    accent: 'crimson',
    iconClass: 'text-crimson',
    borderClass: 'border-crimson/20 hover:border-crimson/50',
    badgeClass: 'bg-crimson/15 text-crimson border-crimson/20',
    glowClass: 'hover:shadow-crimson/10',
  },
  {
    key: 'coreEngineering',
    label: 'Core Engineering',
    icon: Cpu,
    accent: 'royal',
    iconClass: 'text-royal',
    borderClass: 'border-royal/20 hover:border-royal/50',
    badgeClass: 'bg-royal/15 text-royal border-royal/20',
    glowClass: 'hover:shadow-royal/10',
  },
  {
    key: 'cloudAndWeb',
    label: 'Cloud, Web & Software',
    icon: Cloud,
    accent: 'accent-cyan',
    iconClass: 'text-accent-cyan',
    borderClass: 'border-accent-cyan/20 hover:border-accent-cyan/50',
    badgeClass: 'bg-accent-cyan/10 text-accent-cyan border-accent-cyan/20',
    glowClass: 'hover:shadow-accent-cyan/10',
  },
  {
    key: 'softSkills',
    label: 'Professional Soft Skills',
    icon: Users,
    accent: 'emerald',
    iconClass: 'text-emerald-400',
    borderClass: 'border-emerald-400/20 hover:border-emerald-400/50',
    badgeClass: 'bg-emerald-400/10 text-emerald-400 border-emerald-400/20',
    glowClass: 'hover:shadow-emerald-400/10',
  },
];

export default function Skills() {
  const { skills } = PORTFOLIO_DATA;
  const [activeTab, setActiveTab] = useState('languages');

  const active = SKILL_CATEGORIES.find((c) => c.key === activeTab);
  const currentSkills = skills[activeTab] || [];

  return (
    <section id="skills" className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent-purple/3 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-xs font-mono text-gray-300 mb-4">
            <Layers className="w-3.5 h-3.5" />
            <span>TECHNICAL SKILL MATRIX</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            TOOLS, LANGUAGES & <span className="text-gradient-crimson-blue">DISCIPLINES</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-crimson to-royal rounded-full mt-4" />
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {SKILL_CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            const isActive = activeTab === cat.key;
            return (
              <button
                key={cat.key}
                onClick={() => setActiveTab(cat.key)}
                className={`flex items-center gap-2 px-4 py-2 rounded-full border text-xs font-mono transition-all duration-200 ${
                  isActive
                    ? `bg-gradient-to-r from-crimson to-royal text-white border-transparent shadow-lg shadow-crimson/20`
                    : 'bg-white/[0.04] border-white/10 text-gray-400 hover:text-white hover:bg-white/[0.08]'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Skill Cards Grid */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {currentSkills.map((skill, i) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.07, duration: 0.4 }}
              className={`relative bg-[#0D0D11] border ${active.borderClass} rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${active.glowClass} overflow-hidden group`}
            >
              {/* Glow corner */}
              <div className="absolute -top-6 -right-6 w-20 h-20 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-crimson/10" />

              {/* Skill Name + Level Badge */}
              <div className="flex items-start justify-between mb-3">
                <h3 className="text-base font-bold text-white">{skill.name}</h3>
                {skill.level && (
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-mono border ${active.badgeClass}`}>
                    {skill.level}
                  </span>
                )}
              </div>

              {/* Description */}
              <p className="text-xs text-gray-400 leading-relaxed">{skill.desc}</p>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
