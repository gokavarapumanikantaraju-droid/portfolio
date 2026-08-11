import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Code, Zap, ChevronRight, ExternalLink, Github, Globe } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

const categoryColors = {
  'Quantum Computing & Research': {
    border: 'border-primary-cyan/30',
    bg: 'from-primary-cyan/10',
    badge: 'bg-primary-cyan/20 text-primary-cyan border-primary-cyan/30',
    glow: 'shadow-primary-cyan/20',
    gradient: 'from-primary-cyan via-primary-purple to-primary-blue'
  },
  'Embedded IoT & Assistive Hardware': {
    border: 'border-accent-pink/30',
    bg: 'from-accent-pink/10',
    badge: 'bg-accent-pink/20 text-accent-pink border-accent-pink/30',
    glow: 'shadow-accent-pink/20',
    gradient: 'from-accent-pink via-accent-teal to-accent-yellow'
  },
  'Digital Electronics & Embedded Logic': {
    border: 'border-primary-purple/30',
    bg: 'from-primary-purple/10',
    badge: 'bg-primary-purple/20 text-primary-purple border-primary-purple/30',
    glow: 'shadow-primary-purple/20',
    gradient: 'from-primary-purple via-primary-blue to-accent-yellow'
  },
};

export default function Projects() {
  const { projects } = PORTFOLIO_DATA;
  const [expanded, setExpanded] = useState(null);

  return (
    <section id="projects" className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary-cyan/5 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-xs font-mono text-primary-cyan mb-4">
            <Code className="w-3.5 h-3.5" />
            <span>ENGINEERING PROJECTS</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight font-grotesk">
            HARDWARE TO <span className="text-gradient-electric">QUANTUM SOFTWARE</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary-cyan via-primary-purple to-primary-blue rounded-full mt-4" />
          <p className="mt-4 text-gray-400 max-w-xl text-sm">
            A showcase of engineering projects spanning quantum computing, IoT embedded systems, and digital electronics.
          </p>
        </motion.div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          {projects.map((project, index) => {
            const colors = categoryColors[project.category] || categoryColors['Digital Electronics & Embedded Logic'];
            const isExpanded = expanded === project.id;

            return (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                colors={colors}
                isExpanded={isExpanded}
                onToggle={() => setExpanded(isExpanded ? null : project.id)}
              />
            );
          })}
        </div>

      </div>
    </section>
  );
}

function ProjectCard({ project, index, colors, isExpanded, onToggle }) {
  const cardRef = useRef(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [glare, setGlare] = useState({ x: 50, y: 50, opacity: 0 });

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -8;
    const rotateY = ((x - centerX) / centerX) * 8;
    setTilt({ x: rotateX, y: rotateY });
    setGlare({
      x: (x / rect.width) * 100,
      y: (y / rect.height) * 100,
      opacity: 0.08,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
    setGlare({ x: 50, y: 50, opacity: 0 });
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.7, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) scale3d(1, 1, 1)`,
        transition: tilt.x === 0 && tilt.y === 0 ? 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)' : 'transform 0.1s ease-out',
      }}
      className="group relative flex flex-col h-full"
    >
      {/* Animated gradient border wrapper */}
      <div className={`absolute -inset-[1px] rounded-[1.35rem] bg-gradient-to-r ${colors.gradient} opacity-70 blur-[1px] animate-pulse group-hover:opacity-100 transition-opacity duration-500`} />

      {/* Card body */}
      <div className="relative flex flex-col h-full bg-dark-card/90 backdrop-blur-xl rounded-[1.25rem] overflow-hidden border border-white/[0.06] shadow-2xl">
        
        {/* Glass glare overlay */}
        <div
          className="absolute inset-0 bg-white/[0.03] pointer-events-none transition-opacity duration-300 z-20"
          style={{
            background: `radial-gradient(circle at ${glare.x}% ${glare.y}%, rgba(255,255,255,${glare.opacity}) 0%, transparent 60%)`,
            opacity: glare.opacity > 0 ? 1 : 0,
          }}
        />

        {/* Project Image */}
        <div className="relative h-52 overflow-hidden bg-black/40">
          <motion.img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover object-center"
            whileHover={{ scale: 1.08 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            onError={(e) => {
              e.currentTarget.style.display = 'none';
            }}
          />
          <div className={`absolute inset-0 bg-gradient-to-t ${colors.bg} via-transparent to-transparent opacity-70`} />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-dark-card/90" />

          {/* Featured Badge */}
          {project.featured && (
            <div className="absolute top-4 left-4 flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-accent-yellow/40 z-10">
              <Zap className="w-3.5 h-3.5 text-accent-yellow" />
              <span className="text-[10px] font-mono font-bold text-accent-yellow">FEATURED</span>
            </div>
          )}

          {/* Category badge */}
          <div className="absolute bottom-4 left-4 z-10">
            <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-mono border ${colors.badge} backdrop-blur-sm`}>
              {project.category}
            </span>
          </div>
        </div>

        {/* Card Content */}
        <div className="flex flex-col flex-1 p-6 relative z-10">
          <h3 className="text-xl font-bold text-white mb-2 font-grotesk group-hover:text-primary-cyan transition-colors duration-300">
            {project.title}
          </h3>
          <p className="text-xs font-mono text-gray-500 mb-3 uppercase tracking-wider">{project.tagline}</p>
          <p className="text-sm text-gray-400 leading-relaxed mb-5 flex-1">
            {project.description}
          </p>

          {/* Tech Stack Pills */}
          <div className="flex flex-wrap gap-2 mb-5">
            {project.techStack.slice(0, 4).map((tech) => (
              <span key={tech} className="px-2.5 py-1 rounded-lg bg-white/[0.05] border border-white/10 text-[10px] font-mono text-gray-400 backdrop-blur-sm">
                {tech}
              </span>
            ))}
            {project.techStack.length > 4 && (
              <span className="px-2.5 py-1 rounded-lg bg-white/[0.05] border border-white/10 text-[10px] font-mono text-gray-400 backdrop-blur-sm">
                +{project.techStack.length - 4} more
              </span>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-3 mb-4">
            <a
              href="#"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/[0.06] border border-white/10 text-xs font-mono text-gray-300 hover:text-white hover:border-white/20 hover:bg-white/[0.1] transition-all duration-300"
            >
              <Github className="w-3.5 h-3.5" />
              <span>GitHub</span>
            </a>
            <a
              href="#"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-primary-cyan/20 to-primary-purple/20 border border-primary-cyan/30 text-xs font-mono text-primary-cyan hover:from-primary-cyan/30 hover:to-primary-purple/30 transition-all duration-300"
            >
              <Globe className="w-3.5 h-3.5" />
              <span>Live Demo</span>
            </a>
          </div>

          {/* Expand toggle */}
          <button
            onClick={onToggle}
            className="flex items-center gap-1.5 text-xs font-mono text-gray-500 hover:text-white transition-colors duration-300 w-fit"
          >
            <motion.div
              animate={{ rotate: isExpanded ? 90 : 0 }}
              transition={{ duration: 0.3 }}
            >
              <ChevronRight className="w-4 h-4" />
            </motion.div>
            {isExpanded ? 'Show Less' : 'View Details'}
          </button>

          {/* Expanded Details */}
          <AnimatePresence>
            {isExpanded && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="overflow-hidden"
              >
                <div className="pt-5 mt-5 border-t border-white/10 space-y-4">
                  <div>
                    <h5 className="text-[10px] font-mono text-gray-600 uppercase tracking-widest mb-1.5">Problem</h5>
                    <p className="text-sm text-gray-300 leading-relaxed">{project.problem}</p>
                  </div>
                  <div>
                    <h5 className="text-[10px] font-mono text-gray-600 uppercase tracking-widest mb-1.5">Solution</h5>
                    <p className="text-sm text-gray-300 leading-relaxed">{project.solution}</p>
                  </div>
                  <div>
                    <h5 className="text-[10px] font-mono text-gray-600 uppercase tracking-widest mb-2">Results</h5>
                    <ul className="space-y-2">
                      {project.results.map((r, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-gray-300">
                          <Zap className="w-3.5 h-3.5 text-primary-cyan shrink-0 mt-0.5" />
                          {r}
                        </li>
                      ))}
                    </ul>
                  </div>
                  {project.team && (
                    <div>
                      <h5 className="text-[10px] font-mono text-gray-600 uppercase tracking-widest mb-1.5">Team</h5>
                      <p className="text-sm text-gray-300">{project.team}</p>
                    </div>
                  )}
                  {project.timeline && (
                    <div>
                      <h5 className="text-[10px] font-mono text-gray-600 uppercase tracking-widest mb-1.5">Timeline</h5>
                      <p className="text-sm text-gray-300">{project.timeline}</p>
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}
