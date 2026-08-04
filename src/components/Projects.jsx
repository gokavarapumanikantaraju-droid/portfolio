import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Code, Zap, ChevronRight, ExternalLink } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

const categoryColors = {
  'Quantum Computing & Research': { border: 'border-royal/30', bg: 'from-royal/10', badge: 'bg-royal/20 text-royal border-royal/30' },
  'Embedded IoT & Assistive Hardware': { border: 'border-crimson/30', bg: 'from-crimson/10', badge: 'bg-crimson/20 text-crimson border-crimson/30' },
  'Digital Electronics & Embedded Logic': { border: 'border-gray-500/30', bg: 'from-gray-700/10', badge: 'bg-gray-500/20 text-gray-300 border-gray-500/30' },
};

export default function Projects() {
  const { projects } = PORTFOLIO_DATA;
  const [expanded, setExpanded] = useState(null);

  return (
    <section id="projects" className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-crimson/4 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-xs font-mono text-crimson mb-4">
            <Code className="w-3.5 h-3.5" />
            <span>ENGINEERING PROJECTS</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            HARDWARE TO <span className="text-gradient-crimson-blue">QUANTUM SOFTWARE</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-crimson to-royal rounded-full mt-4" />
          <p className="mt-4 text-gray-400 max-w-xl text-sm">
            A showcase of engineering projects spanning quantum computing, IoT embedded systems, and digital electronics.
          </p>
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => {
            const colors = categoryColors[project.category] || categoryColors['Digital Electronics & Embedded Logic'];
            const isExpanded = expanded === project.id;

            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`relative flex flex-col bg-[#0D0D11] border ${colors.border} rounded-3xl overflow-hidden group transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-black/60`}
              >
                {/* Project Image */}
                <div className="relative h-44 overflow-hidden bg-black/40">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 opacity-80"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                    }}
                  />
                  <div className={`absolute inset-0 bg-gradient-to-t ${colors.bg} via-transparent to-transparent opacity-60`} />

                  {/* Featured Badge */}
                  {project.featured && (
                    <div className="absolute top-3 left-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md border border-amber-400/40">
                      <Zap className="w-3 h-3 text-amber-400" />
                      <span className="text-[10px] font-mono font-bold text-amber-400">FEATURED</span>
                    </div>
                  )}
                </div>

                {/* Card Content */}
                <div className="flex flex-col flex-1 p-6">
                  {/* Category badge */}
                  <span className={`inline-flex items-center self-start px-2.5 py-0.5 rounded-full text-[10px] font-mono border mb-3 ${colors.badge}`}>
                    {project.category}
                  </span>

                  <h3 className="text-lg font-bold text-white mb-2 group-hover:text-white transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm text-gray-400 mb-4 flex-1">
                    {project.description}
                  </p>

                  {/* Tech Stack Pills */}
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.techStack.slice(0, 4).map((tech) => (
                      <span key={tech} className="px-2 py-0.5 rounded-full bg-white/[0.05] border border-white/10 text-[10px] font-mono text-gray-400">
                        {tech}
                      </span>
                    ))}
                    {project.techStack.length > 4 && (
                      <span className="px-2 py-0.5 rounded-full bg-white/[0.05] border border-white/10 text-[10px] font-mono text-gray-400">
                        +{project.techStack.length - 4} more
                      </span>
                    )}
                  </div>

                  {/* Expand toggle */}
                  <button
                    onClick={() => setExpanded(isExpanded ? null : project.id)}
                    className="flex items-center gap-1 text-xs font-mono text-gray-400 hover:text-white transition-colors"
                  >
                    <ChevronRight className={`w-4 h-4 transition-transform ${isExpanded ? 'rotate-90' : ''}`} />
                    {isExpanded ? 'Show Less' : 'View Details'}
                  </button>

                  {/* Expanded Details */}
                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <div className="pt-4 mt-4 border-t border-white/10 space-y-3">
                          <div>
                            <h5 className="text-xs font-mono text-gray-500 uppercase mb-1">Problem</h5>
                            <p className="text-xs text-gray-300">{project.problem}</p>
                          </div>
                          <div>
                            <h5 className="text-xs font-mono text-gray-500 uppercase mb-1">Solution</h5>
                            <p className="text-xs text-gray-300">{project.solution}</p>
                          </div>
                          <div>
                            <h5 className="text-xs font-mono text-gray-500 uppercase mb-2">Results</h5>
                            <ul className="space-y-1">
                              {project.results.map((r, i) => (
                                <li key={i} className="flex items-start gap-1.5 text-xs text-gray-300">
                                  <Zap className="w-3 h-3 text-crimson shrink-0 mt-0.5" />
                                  {r}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
