import { useState, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { ExternalLink, Code2, Cpu, ChevronRight } from 'lucide-react';
import { projects } from '../data/portfolioData';

const filterTabs = ['All', 'Hardware', 'Software/AI'];

export default function ProjectsSection() {
  const [activeTab, setActiveTab] = useState('All');
  const [expandedProject, setExpandedProject] = useState<string | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' });

  const filteredProjects = projects.filter((p) => {
    if (activeTab === 'All') return true;
    return p.category === activeTab;
  });

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'Active Venture':
      case 'Active Build':
        return 'text-accent-cyan border-accent-cyan/30 bg-accent-cyan/5';
      case 'Past Venture':
        return 'text-accent-indigo border-accent-indigo/30 bg-accent-indigo/5';
      case 'Personal Build':
        return 'text-emerald-400 border-emerald-400/30 bg-emerald-400/5';
      default:
        return 'text-text-secondary border-text-primary/10';
    }
  };

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative w-full py-24 lg:py-32 bg-surface-void overflow-hidden"
    >
      {/* Subtle grid background */}
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, rgba(248, 250, 252, 0.3) 1px, transparent 0)`,
          backgroundSize: '40px 40px',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <span className="font-mono-label text-[10px] tracking-[0.2em] uppercase text-text-secondary/50 mb-4 block">
            04 / Key Projects
          </span>
          <h2 className="text-3xl lg:text-4xl font-medium tracking-tight text-text-primary mb-4">
            Engineering Deep-Dive
          </h2>

          {/* Filter Tabs */}
          <div className="flex gap-2 mt-6">
            {filterTabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 font-mono text-[10px] tracking-[0.15em] uppercase border transition-all duration-300 ${
                  activeTab === tab
                    ? 'border-accent-cyan text-accent-cyan bg-accent-cyan/10'
                    : 'border-text-primary/10 text-text-secondary hover:border-text-primary/30'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Project Grid */}
        <motion.div layout className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, i) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="group relative border border-text-primary/5 hover:border-accent-cyan/20 bg-surface-industrial/20 hover:bg-surface-industrial/40 transition-all duration-500 overflow-hidden"
              >
                {/* Image */}
                <div className="relative h-48 lg:h-56 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-surface-void via-surface-void/40 to-transparent" />

                  {/* Type Badge */}
                  <div className="absolute top-4 left-4">
                    <span
                      className={`px-3 py-1 font-mono text-[9px] tracking-[0.15em] uppercase border ${getTypeColor(
                        project.type
                      )}`}
                    >
                      {project.type}
                    </span>
                  </div>

                  {/* Category Icon */}
                  <div className="absolute top-4 right-4">
                    <div className="w-8 h-8 flex items-center justify-center bg-surface-void/60 backdrop-blur-sm border border-text-primary/10">
                      {project.category === 'Hardware' ? (
                        <Cpu size={14} className="text-accent-cyan" />
                      ) : (
                        <Code2 size={14} className="text-accent-indigo" />
                      )}
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5 lg:p-6">
                  <h3 className="text-lg font-medium text-text-primary group-hover:text-accent-cyan transition-colors duration-300 mb-2">
                    {project.name}
                  </h3>
                  <p className="text-sm leading-relaxed text-text-secondary mb-4">
                    {project.objective}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 font-mono text-[8px] tracking-[0.1em] uppercase bg-surface-void text-text-secondary/70 border border-text-primary/5"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Expand Tech Stack */}
                  <button
                    onClick={() =>
                      setExpandedProject(
                        expandedProject === project.id ? null : project.id
                      )
                    }
                    className="flex items-center gap-1.5 font-mono text-[9px] tracking-[0.15em] uppercase text-accent-cyan hover:text-accent-cyan/70 transition-colors"
                  >
                    <ExternalLink size={10} />
                    Tech Stack & Specs
                    <ChevronRight
                      size={10}
                      className={`transition-transform duration-300 ${
                        expandedProject === project.id ? 'rotate-90' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence>
                    {expandedProject === project.id && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <div className="mt-4 pt-4 border-t border-text-primary/5 space-y-3">
                          <div>
                            <span className="font-mono text-[9px] tracking-[0.15em] uppercase text-text-secondary/50 block mb-1">
                              Role
                            </span>
                            <p className="text-sm text-text-secondary">{project.role}</p>
                          </div>
                          <div>
                            <span className="font-mono text-[9px] tracking-[0.15em] uppercase text-text-secondary/50 block mb-1">
                              Status
                            </span>
                            <p className="text-sm text-text-secondary">{project.status}</p>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
