import React, { useState, useRef, useEffect } from 'react';
import { motion, useInView, useSpring } from 'framer-motion';
import {
  Layers, Code2, Cpu, Cloud, Users, ChevronDown,
  CheckCircle2, Star, Zap, Globe, Server, Smartphone,
  Monitor, Terminal, Container, Database, Wifi, Shield,
  Atom, BookOpen, Briefcase
} from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { useTheme } from '../lib/themeContext';

const SKILL_CATEGORIES = [
  {
    key: 'languages',
    label: 'Programming Languages',
    icon: Code2,
    accent: 'crimson',
    iconClass: 'text-crimson',
    borderClass: 'border-crimson/20 hover:border-crimson/50',
    badgeClass: 'bg-crimson/15 text-crimson border-crimson/20',
    glowClass: 'hover:shadow-crimson/20',
  },
  {
    key: 'coreEngineering',
    label: 'Core Engineering',
    icon: Cpu,
    accent: 'royal',
    iconClass: 'text-royal',
    borderClass: 'border-royal/20 hover:border-royal/50',
    badgeClass: 'bg-royal/15 text-royal border-royal/20',
    glowClass: 'hover:shadow-royal/20',
  },
  {
    key: 'cloudAndWeb',
    label: 'Cloud, Web & Software',
    icon: Cloud,
    accent: 'accent-cyan',
    iconClass: 'text-accent-cyan',
    borderClass: 'border-accent-cyan/20 hover:border-accent-cyan/50',
    badgeClass: 'bg-accent-cyan/10 text-accent-cyan border-accent-cyan/20',
    glowClass: 'hover:shadow-accent-cyan/20',
  },
  {
    key: 'softSkills',
    label: 'Professional Soft Skills',
    icon: Users,
    accent: 'emerald',
    iconClass: 'text-emerald-400',
    borderClass: 'border-emerald-400/20 hover:border-emerald-400/50',
    badgeClass: 'bg-emerald-400/10 text-emerald-400 border-emerald-400/20',
    glowClass: 'hover:shadow-emerald-400/20',
  },
];

const SKILL_ICONS = {
  'C': Terminal,
  'Python': Code2,
  'Java': Smartphone,
  'VLSI Design': Cpu,
  'Embedded Systems': Server,
  'Quantum Computing': Atom,
  'AWS Cloud': Globe,
  'UI/UX Design': Monitor,
  'Full Stack': Container,
  'Active Listening': Users,
  'Team Work': Users,
  'Self-Learning': BookOpen,
};

const PROFICIENCY_MAP = {
  'Advanced': 0.9,
  'Certified': 0.85,
  'Award-Winning': 0.95,
  'Proficient': 0.8,
};

function ProficiencyBar({ level, isLight }) {
  const progress = PROFICIENCY_MAP[level] || 0.75;
  const spring = useSpring(0, { stiffness: 60, damping: 20, mass: 0.6 });
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-50px' });

  useEffect(() => {
    if (inView) {
      spring.set(progress * 100);
    }
  }, [inView, spring, progress]);

  const color = level === 'Advanced' || level === 'Award-Winning'
    ? 'from-accent-teal to-accent-pink'
    : level === 'Certified'
    ? 'from-royal to-accent-cyan'
    : 'from-accent-cyan to-primary-blue';

  return (
    <div ref={ref} className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
      <motion.div
        className={`h-full bg-gradient-to-r ${color} rounded-full`}
        style={{ width: `${spring.get()}%` }}
      />
    </div>
  );
}

function Hexagon({ children, size = 80, delay = 0, isLight, ...props }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.6, rotate: -10 }}
      whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay, type: 'spring', stiffness: 100 }}
      whileHover={{ scale: 1.1, y: -4 }}
      className="relative group cursor-pointer"
      style={{
        width: size,
        height: size * 1.15,
        clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)',
      }}
      {...props}
    >
      <div className={`absolute inset-0 transition-all duration-300 group-hover:scale-110 ${isLight ? 'bg-white/80' : 'bg-dark-card/90'}`}
           style={{ clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)' }} />
      <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${isLight ? 'bg-accent-cyan/10' : 'bg-primary-cyan/10'}`}
           style={{ clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)' }} />
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-2">
        {children}
      </div>
    </motion.div>
  );
}

function OrbitSkill({ skill, index, radius, angle, accentColor, isLight }) {
  const Icon = SKILL_ICONS[skill.name] || Star;

  return (
    <motion.div
      className="absolute"
      style={{
        left: '50%',
        top: '50%',
        marginLeft: -28,
        marginTop: -28,
      }}
      animate={{
        rotate: angle + (index * 120),
      }}
      transition={{
        duration: 20 + index * 5,
        repeat: Infinity,
        ease: 'linear',
      }}
    >
      <motion.div
        className="relative"
        style={{
          transform: `rotate(${-angle - (index * 120)}deg)`,
        }}
        animate={{
          y: [0, -radius, 0],
        }}
        transition={{
          duration: 8 + index * 2,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      >
        <motion.div
          whileHover={{ scale: 1.2, zIndex: 20 }}
          className={`relative w-14 h-14 rounded-2xl flex items-center justify-center cursor-pointer transition-all duration-300 ${isLight ? 'bg-white/90 border border-gray-200 shadow-lg' : 'glass-panel border border-white/10'}`}
          style={{ backdropFilter: 'blur(12px)' }}
        >
          <div className={`absolute -inset-2 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${accentColor}`} style={{ filter: 'blur(8px)' }} />
          <Icon className={`w-6 h-6 relative z-10 ${isLight ? 'text-dark-bg' : 'text-white'}`} />
          <motion.div
            className="absolute -bottom-1 -right-1 w-3 h-3 rounded-full"
            style={{ backgroundColor: accentColor.includes('crimson') ? '#FF0055' : accentColor.includes('royal') ? '#0066FF' : accentColor.includes('accent-cyan') ? '#00E5FF' : accentColor.includes('emerald') ? '#10B981' : '#7C4FFD' }}
          />
        </motion.div>
        <span className={`absolute -bottom-6 left-1/2 -translate-x-1/2 text-[10px] font-mono whitespace-nowrap ${isLight ? 'text-gray-700' : 'text-gray-400'}`}>
          {skill.name}
        </span>
      </motion.div>
    </motion.div>
  );
}

function HexagonGrid({ skills, category, isLight }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6 place-items-center py-8">
      {skills.map((skill, i) => {
        const Icon = SKILL_ICONS[skill.name] || Star;
        return (
          <div key={skill.name} className="flex flex-col items-center gap-3">
            <Hexagon size={90} delay={i * 0.08} isLight={isLight}>
              <Icon className={`w-6 h-6 ${isLight ? 'text-dark-bg' : 'text-white'} mb-1`} />
              <span className={`text-[10px] font-mono font-bold ${isLight ? 'text-dark-bg' : 'text-white'}`}>{skill.name}</span>
            </Hexagon>
            {skill.level && (
              <div className="w-20">
                <p className={`text-[10px] font-mono text-center mb-1 ${isLight ? 'text-gray-600' : 'text-gray-400'}`}>{skill.level}</p>
                <ProficiencyBar level={skill.level} isLight={isLight} />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

export default function Skills() {
  const { skills } = PORTFOLIO_DATA;
  const [activeTab, setActiveTab] = useState('languages');
  const { theme } = useTheme();
  const isLight = theme === 'light';
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, margin: '-100px' });

  const active = SKILL_CATEGORIES.find((c) => c.key === activeTab);
  const currentSkills = skills[activeTab] || [];

  return (
    <section id="skills" className={`relative py-24 overflow-hidden ${isLight ? 'bg-light-bg' : 'bg-[#050505]'}`}>
      <div className={`absolute inset-0 pointer-events-none ${isLight ? 'bg-gradient-to-b from-transparent via-accent-purple/3 to-transparent' : 'bg-gradient-to-b from-transparent via-accent-purple/3 to-transparent'}`} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center text-center mb-12"
        >
          <div className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-xs font-mono mb-4 ${isLight ? 'text-gray-600' : 'text-gray-300'}`}>
            <Layers className="w-3.5 h-3.5" />
            <span>TECHNICAL SKILL MATRIX</span>
          </div>
          <h2 className={`text-3xl sm:text-5xl font-extrabold tracking-tight ${isLight ? 'text-dark-bg' : 'text-white'}`}>
            TOOLS, LANGUAGES & <span className="text-gradient-electric">DISCIPLINES</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-crimson to-royal rounded-full mt-4" />
        </motion.div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {SKILL_CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            const isActive = activeTab === cat.key;
            return (
              <button
                key={cat.key}
                onClick={() => setActiveTab(cat.key)}
                className={`flex items-center gap-2 px-4 py-2 rounded-full border text-xs font-mono transition-all duration-300 ${
                  isActive
                    ? `bg-gradient-to-r from-crimson to-royal text-white border-transparent shadow-lg shadow-crimson/20 scale-105`
                    : `${isLight ? 'bg-white/60 border-gray-200 text-gray-600 hover:text-dark-bg' : 'bg-white/[0.04] border-white/10 text-gray-400 hover:text-white hover:bg-white/[0.08]'}`
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Skills Display Area */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          {/* Orbital Animation for Core Engineering */}
          {activeTab === 'coreEngineering' && (
            <div className="relative w-full min-h-[500px] flex items-center justify-center mb-12">
              {/* Glowing core */}
              <motion.div
                animate={{ scale: [1, 1.1, 1], rotate: [0, 180, 360] }}
                transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
                className="absolute w-24 h-24 rounded-full bg-gradient-to-br from-royal to-crimson shadow-2xl flex items-center justify-center z-10"
                style={{ boxShadow: '0 0 60px rgba(0, 102, 255, 0.5), 0 0 120px rgba(255, 0, 85, 0.3)' }}
              >
                <Cpu className="w-10 h-10 text-white" />
              </motion.div>

              {/* Orbital rings */}
              {[120, 200, 280].map((radius, ringIdx) => (
                <motion.div
                  key={ringIdx}
                  className={`absolute rounded-full border ${isLight ? 'border-gray-300' : 'border-white/10'}`}
                  style={{ width: radius * 2, height: radius * 2 }}
                  animate={{ rotate: ringIdx % 2 === 0 ? 360 : -360 }}
                  transition={{ duration: 20 + ringIdx * 10, repeat: Infinity, ease: 'linear' }}
                />
              ))}

              {/* Skills orbiting */}
              {currentSkills.map((skill, i) => (
                <OrbitSkill
                  key={skill.name}
                  skill={skill}
                  index={i}
                  radius={120 + (i % 3) * 80}
                  angle={i * 45}
                  accentColor={active.accent}
                  isLight={isLight}
                />
              ))}
            </div>
          )}

          {/* Hexagon Grid for Languages, Cloud/Web, Soft Skills */}
          {(activeTab === 'languages' || activeTab === 'cloudAndWeb' || activeTab === 'softSkills') && (
            <div className={`relative rounded-3xl p-8 border ${isLight ? 'bg-white/40 border-gray-200' : 'bg-dark-card/60 border-white/10'}`}
                 style={{ backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)' }}>
              <HexagonGrid skills={currentSkills} category={activeTab} isLight={isLight} />
            </div>
          )}

          {/* Fallback grid for core engineering (if orbit is disabled) */}
          {activeTab === 'coreEngineering' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {currentSkills.map((skill, i) => {
                const Icon = SKILL_ICONS[skill.name] || Star;
                return (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.07, duration: 0.4 }}
                    className={`relative ${isLight ? 'bg-white/70 border-gray-200' : 'bg-[#0D0D11] border-white/10'} border rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${active.glowClass} overflow-hidden group`}
                  >
                    <div className={`absolute -top-6 -right-6 w-20 h-20 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${active.accent === 'royal' ? 'bg-royal/10' : 'bg-crimson/10'}`} />
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-xl ${isLight ? 'bg-dark-bg/10' : 'bg-white/5'} ${active.iconClass}`}>
                          <Icon className="w-5 h-5" />
                        </div>
                        <h3 className={`text-base font-bold ${isLight ? 'text-dark-bg' : 'text-white'}`}>{skill.name}</h3>
                      </div>
                      {skill.level && (
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-mono border ${active.badgeClass}`}>
                          {skill.level}
                        </span>
                      )}
                    </div>
                    <p className={`text-xs leading-relaxed mb-4 ${isLight ? 'text-gray-600' : 'text-gray-400'}`}>{skill.desc}</p>
                    {skill.level && <ProficiencyBar level={skill.level} isLight={isLight} />}
                  </motion.div>
                );
              })}
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
