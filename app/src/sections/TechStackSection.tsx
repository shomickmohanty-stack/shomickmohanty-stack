import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Wrench, Code2, ShieldCheck } from 'lucide-react';
import { techStack } from '../data/portfolioData';

const categories = [
  {
    key: 'coreEngineering' as const,
    title: 'Core Engineering',
    icon: Wrench,
    description: 'Physical hardware systems & structural design',
  },
  {
    key: 'softwareAI' as const,
    title: 'Software & AI',
    icon: Code2,
    description: 'Frameworks, models, and intelligent systems',
  },
  {
    key: 'regulatory' as const,
    title: 'System Architecture & Safety',
    icon: ShieldCheck,
    description: 'Compliance, standards, and IP protection',
  },
];

export default function TechStackSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' });

  return (
    <section
      id="techstack"
      ref={sectionRef}
      className="relative w-full py-24 lg:py-32 bg-surface-void"
    >
      {/* Horizontal rule accent */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent-cyan/20 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-16 text-center"
        >
          <span className="font-mono-label text-[10px] tracking-[0.2em] uppercase text-text-secondary/50 mb-4 block">
            05 / Technical Arsenal
          </span>
          <h2 className="text-3xl lg:text-4xl font-medium tracking-tight text-text-primary">
            Engineering Stack
          </h2>
          <p className="mt-4 text-text-secondary max-w-lg mx-auto text-sm">
            Hover over any technical term to reveal its layman translation—designed for both technical recruiters and venture capitalists.
          </p>
        </motion.div>

        {/* Three Category Grids */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-6">
          {categories.map((cat, catIdx) => {
            const IconComponent = cat.icon;
            const items = techStack[cat.key];

            return (
              <motion.div
                key={cat.key}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: catIdx * 0.15 }}
                className="relative"
              >
                {/* Category Header */}
                <div className="flex items-center gap-3 mb-6 pb-4 border-b border-text-primary/10">
                  <div className="w-10 h-10 flex items-center justify-center border border-accent-cyan/20 bg-accent-cyan/5">
                    <IconComponent size={18} className="text-accent-cyan" strokeWidth={1.5} />
                  </div>
                  <div>
                    <h3 className="text-base font-medium text-text-primary">
                      {cat.title}
                    </h3>
                    <p className="font-mono text-[9px] tracking-[0.1em] uppercase text-text-secondary/50">
                      {cat.description}
                    </p>
                  </div>
                </div>

                {/* Tech Items */}
                <div className="space-y-2">
                  {items.map((item, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={isInView ? { opacity: 1, x: 0 } : {}}
                      transition={{ duration: 0.3, delay: catIdx * 0.15 + i * 0.05 }}
                      className="group relative"
                    >
                      <div className="flex items-center gap-2 py-2.5 px-3 border border-transparent hover:border-accent-cyan/20 hover:bg-surface-industrial/30 transition-all duration-300 cursor-default">
                        {/* Dot indicator */}
                        <div className="w-1 h-1 rounded-full bg-accent-cyan/40 group-hover:bg-accent-cyan group-hover:shadow-[0_0_6px_rgba(6,182,212,0.5)] transition-all duration-300" />

                        <div className="flex-1 min-w-0">
                          <span className="text-sm text-text-primary group-hover:text-accent-cyan transition-colors duration-300">
                            {item.skill}
                          </span>

                          {/* Layman translation - revealed on hover */}
                          <span className="block text-[10px] text-text-secondary/50 font-mono leading-tight mt-0.5 opacity-0 group-hover:opacity-100 max-h-0 group-hover:max-h-10 overflow-hidden transition-all duration-300">
                            ({item.layman})
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
