import { motion } from 'framer-motion';
import { ArrowDown, Zap } from 'lucide-react';
import AbyssalFlow from '../components/AbyssalFlow';
import { executiveSnapshot, metricPills } from '../data/portfolioData';

export default function HeroSection() {
  const handleScroll = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative w-full h-screen overflow-hidden">
      {/* WebGL Ocean Background */}
      <AbyssalFlow />

      {/* Content Overlay */}
      <div className="relative z-10 flex flex-col justify-center items-center h-full px-6">
        {/* Subtle top gradient for nav readability */}
        <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-surface-void/40 to-transparent pointer-events-none" />

        {/* Main Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-center max-w-5xl"
        >
          <h1
            className="text-[clamp(2rem,8vw,7rem)] font-normal leading-[0.9] tracking-[-0.02em] text-text-primary"
            style={{ textShadow: '0 4px 40px rgba(0,0,0,0.5)' }}
          >
            ENGINEERING<br />
            <span className="text-gradient-cyan">THE UNSEEN</span>
          </h1>
        </motion.div>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-6 text-base md:text-lg text-text-secondary max-w-2xl text-center leading-relaxed"
        >
          {executiveSnapshot.headline}
        </motion.p>

        {/* Metric Pills */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="mt-10 flex flex-wrap justify-center gap-3"
        >
          {metricPills.map((pill, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: 0.8 + i * 0.1 }}
              className="metric-pill px-5 py-2.5 rounded-sm flex items-center gap-2"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-accent-cyan animate-pulse" />
              <span className="font-mono text-[10px] tracking-[0.1em] uppercase text-accent-cyan">
                {pill.label}
              </span>
              <span className="text-text-secondary text-[10px] font-mono tracking-wider">
                | {pill.sublabel}
              </span>
            </motion.div>
          ))}
        </motion.div>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1 }}
          className="mt-12 flex flex-col sm:flex-row gap-4 items-center"
        >
          <button
            onClick={() => handleScroll('#contact')}
            className="group flex items-center gap-2 px-8 py-3.5 bg-accent-cyan text-surface-void font-mono text-[11px] tracking-[0.15em] uppercase rounded-full hover:bg-accent-cyan/80 transition-all duration-300 hover:shadow-[0_0_30px_rgba(6,182,212,0.3)]"
          >
            <Zap size={14} />
            Engage as CTO / Consultant
          </button>
          <button
            onClick={() => handleScroll('#projects')}
            className="group flex items-center gap-2 px-8 py-3.5 border border-text-primary/30 text-text-primary font-mono text-[11px] tracking-[0.15em] uppercase rounded-full hover:border-accent-cyan hover:text-accent-cyan transition-all duration-300"
          >
            Explore Engineering Portfolio
            <ArrowDown size={14} className="group-hover:translate-y-1 transition-transform" />
          </button>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="font-mono-label text-[9px] tracking-[0.2em] uppercase text-text-secondary">
            Scroll
          </span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-px h-8 bg-gradient-to-b from-accent-cyan/50 to-transparent"
          />
        </motion.div>
      </div>
    </section>
  );
}
