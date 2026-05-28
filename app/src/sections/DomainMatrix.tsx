import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Plane, BatteryCharging, Cpu, Terminal } from 'lucide-react';
import { domains } from '../data/portfolioData';

const iconMap: Record<string, React.ComponentType<{ size?: number; className?: string; strokeWidth?: number }>> = {
  Plane,
  BatteryCharging,
  Cpu,
  Terminal,
};

export default function DomainMatrix() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' });

  return (
    <section
      id="domains"
      ref={sectionRef}
      className="relative w-full py-24 lg:py-32 bg-surface-void"
    >
      {/* Engineering Grid Background */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(6, 182, 212, 0.3) 1px, transparent 1px),
            linear-gradient(90deg, rgba(6, 182, 212, 0.3) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <span className="font-mono-label text-[10px] tracking-[0.2em] uppercase text-text-secondary/50 mb-4 block">
            02 / Core Domains
          </span>
          <h2 className="text-3xl lg:text-4xl font-medium tracking-tight text-text-primary">
            Engineering Disciplines
          </h2>
        </motion.div>

        {/* 2x2 Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6">
          {domains.map((domain, i) => {
            const IconComponent = iconMap[domain.icon];
            return (
              <motion.div
                key={domain.id}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.15 * i }}
                className="group relative p-6 lg:p-8 border border-text-primary/5 bg-surface-industrial/30 hover:bg-surface-industrial/60 hover:border-accent-cyan/20 transition-all duration-500"
              >
                {/* Corner accent */}
                <div className="absolute top-0 left-0 w-8 h-px bg-accent-cyan/30 group-hover:w-16 group-hover:bg-accent-cyan transition-all duration-500" />
                <div className="absolute top-0 left-0 w-px h-8 bg-accent-cyan/30 group-hover:h-16 group-hover:bg-accent-cyan transition-all duration-500" />

                <div className="flex items-start gap-4 lg:gap-6">
                  {/* Icon */}
                  <div className="flex-shrink-0 w-12 h-12 lg:w-14 lg:h-14 flex items-center justify-center border border-accent-cyan/20 group-hover:border-accent-cyan/50 group-hover:bg-accent-cyan/5 transition-all duration-500">
                    {IconComponent && (
                      <IconComponent
                        size={24}
                        className="text-accent-cyan/60 group-hover:text-accent-cyan transition-colors duration-300"
                        strokeWidth={1.5}
                      />
                    )}
                  </div>

                  <div className="flex-1">
                    <h3 className="text-lg lg:text-xl font-medium text-text-primary mb-2 group-hover:text-accent-cyan transition-colors duration-300">
                      {domain.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-text-secondary mb-4">
                      {domain.description}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2">
                      {domain.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 border border-text-primary/5 bg-surface-void/50 font-mono text-[9px] tracking-[0.1em] uppercase text-text-secondary/70"
                        >
                          {tag}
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
