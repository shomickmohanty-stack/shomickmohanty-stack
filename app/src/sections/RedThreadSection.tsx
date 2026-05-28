import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Route, Heart, Rocket, Mountain } from 'lucide-react';
import { redThread } from '../data/portfolioData';

const iconMap: Record<string, React.ComponentType<{ size?: number; className?: string; strokeWidth?: number }>> = {
  Route,
  Heart,
  Rocket,
  Mountain,
};

export default function RedThreadSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' });

  return (
    <section
      id="redthread"
      ref={sectionRef}
      className="relative w-full py-24 lg:py-32 bg-surface-void"
    >
      {/* Subtle cyan radial blur */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] rounded-full bg-accent-indigo/[0.03] blur-[100px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <span className="font-mono-label text-[10px] tracking-[0.2em] uppercase text-text-secondary/50 mb-4 block">
            06 / The Red Thread
          </span>
          <h2 className="text-3xl lg:text-4xl font-medium tracking-tight text-text-primary mb-4">
            Operational Execution<br />
            <span className="text-text-secondary">Outside the Office</span>
          </h2>
          <p className="text-text-secondary max-w-xl text-sm leading-relaxed">
            Elite parallel bandwidth and transferable logistics skills demonstrated through community leadership, philanthropic operations, and disciplined personal systems.
          </p>
        </motion.div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6">
          {redThread.map((item, i) => {
            const IconComponent = iconMap[item.icon];
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.1 * i }}
                className="group relative p-6 lg:p-8 border border-text-primary/5 bg-surface-industrial/20 hover:bg-surface-industrial/40 hover:border-accent-indigo/20 transition-all duration-500"
              >
                {/* Top accent line */}
                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent-indigo/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div className="flex items-start gap-4">
                  {/* Icon */}
                  <div className="flex-shrink-0 w-10 h-10 flex items-center justify-center border border-accent-indigo/20 bg-accent-indigo/5 group-hover:bg-accent-indigo/10 transition-colors duration-300">
                    {IconComponent && (
                      <IconComponent
                        size={18}
                        className="text-accent-indigo/70 group-hover:text-accent-indigo transition-colors duration-300"
                        strokeWidth={1.5}
                      />
                    )}
                  </div>

                  <div className="flex-1">
                    <h3 className="text-base lg:text-lg font-medium text-text-primary group-hover:text-accent-indigo transition-colors duration-300 mb-1">
                      {item.title}
                    </h3>
                    <span className="font-mono text-[9px] tracking-[0.1em] uppercase text-text-secondary/50 block mb-3">
                      {item.subtitle}
                    </span>

                    <p className="text-sm leading-relaxed text-text-secondary mb-4">
                      {item.details}
                    </p>

                    {/* Transferable Skills Tags */}
                    <div className="flex flex-wrap gap-2">
                      {item.skills.map((skill) => (
                        <span
                          key={skill}
                          className="px-2.5 py-1 border border-accent-indigo/10 font-mono text-[8px] tracking-[0.1em] uppercase text-accent-indigo/60 group-hover:border-accent-indigo/20 group-hover:text-accent-indigo transition-all duration-300"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
