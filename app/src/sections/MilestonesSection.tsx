import { useState, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { ChevronDown, Trophy } from 'lucide-react';
import { milestones } from '../data/portfolioData';

export default function MilestonesSection() {
  const [expandedIdx, setExpandedIdx] = useState<number | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' });

  const toggleExpand = (idx: number) => {
    setExpandedIdx(expandedIdx === idx ? null : idx);
  };

  return (
    <section
      id="milestones"
      ref={sectionRef}
      className="relative w-full py-24 lg:py-32 bg-surface-void"
    >
      {/* Radial blur accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-accent-cyan/[0.02] blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-16 text-center"
        >
          <span className="font-mono-label text-[10px] tracking-[0.2em] uppercase text-text-secondary/50 mb-4 block">
            03 / Core Milestones
          </span>
          <h2 className="text-3xl lg:text-5xl font-medium tracking-tight text-text-primary">
            Impact First.
          </h2>
          <p className="mt-4 text-text-secondary max-w-xl mx-auto">
            Key achievements that define a career at the intersection of hardware mastery and software intelligence.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-4 lg:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-accent-cyan/30 via-text-primary/10 to-transparent" />

          {milestones.map((milestone, i) => (
            <motion.div
              key={milestone.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 * i }}
              className={`relative flex items-start gap-6 lg:gap-12 mb-12 ${
                i % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
              }`}
            >
              {/* Timeline Node */}
              <div className="absolute left-4 lg:left-1/2 -translate-x-1/2 z-10">
                <div className="w-3 h-3 rounded-full bg-accent-cyan border-2 border-surface-void shadow-[0_0_10px_rgba(6,182,212,0.4)]" />
              </div>

              {/* Content */}
              <div
                className={`ml-12 lg:ml-0 lg:w-[calc(50%-2rem)] ${
                  i % 2 === 0 ? 'lg:pr-0 lg:text-right' : 'lg:pl-0'
                }`}
              >
                <button
                  onClick={() => toggleExpand(i)}
                  className="group w-full text-left lg:text-inherit"
                >
                  {/* Period Badge */}
                  <span className="inline-block px-3 py-1 mb-3 font-mono text-[9px] tracking-[0.15em] uppercase bg-accent-cyan/10 text-accent-cyan border border-accent-cyan/20">
                    {milestone.period}
                  </span>

                  {/* Headline */}
                  <h3 className="text-lg lg:text-xl font-medium text-text-primary group-hover:text-accent-cyan transition-colors duration-300 leading-snug">
                    {milestone.headline}
                  </h3>

                  {/* Impact - Always Visible */}
                  <p className="mt-3 text-sm leading-relaxed text-text-secondary">
                    {milestone.impact}
                  </p>

                  {/* Expand Toggle */}
                  <div className={`mt-3 flex items-center gap-2 ${i % 2 === 0 ? 'lg:justify-end' : ''}`}>
                    <span className="font-mono text-[9px] tracking-[0.15em] uppercase text-text-secondary/50">
                      Technical Context
                    </span>
                    <ChevronDown
                      size={12}
                      className={`text-text-secondary/50 transition-transform duration-300 ${
                        expandedIdx === i ? 'rotate-180' : ''
                      }`}
                    />
                  </div>
                </button>

                {/* Expandable Technical Context */}
                <AnimatePresence>
                  {expandedIdx === i && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="mt-4 p-4 bg-surface-industrial/50 border border-text-primary/5">
                        <div className="flex items-center gap-2 mb-2">
                          <Trophy size={12} className="text-accent-indigo" />
                          <span className="font-mono text-[9px] tracking-[0.15em] uppercase text-accent-indigo">
                            Technical Depth
                          </span>
                        </div>
                        <p className="text-sm leading-relaxed text-text-secondary/80">
                          {milestone.context}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
