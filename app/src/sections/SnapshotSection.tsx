import { useState, useRef, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import { executiveSnapshot } from '../data/portfolioData';

const disciplines = [
  "Structural Systems",
  "Intelligent SaaS",
  "Thermal Engineering",
  "UAV Dynamics",
  "EV Platforms",
];

function StratumLines() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let time = 0;
    const lines: { y: number; speed: number; width: number; delay: number }[] = [];

    const resize = () => {
      canvas.width = canvas.offsetWidth * window.devicePixelRatio;
      canvas.height = canvas.offsetHeight * window.devicePixelRatio;
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    };
    resize();
    window.addEventListener('resize', resize);

    // Generate lines
    for (let i = 0; i < 40; i++) {
      lines.push({
        y: Math.random() * canvas.offsetHeight,
        speed: 0.2 + Math.random() * 0.5,
        width: 50 + Math.random() * 300,
        delay: Math.random() * 100,
      });
    }

    const draw = () => {
      const w = canvas.offsetWidth;
      const h = canvas.offsetHeight;
      ctx.clearRect(0, 0, w, h);

      time += 0.5;

      lines.forEach((line, i) => {
        const progress = Math.min(1, Math.max(0, (time - line.delay) / 60));
        if (progress <= 0) return;

        const easedProgress = 1 - Math.pow(1 - progress, 3);
        const currentWidth = line.width * easedProgress;
        const startX = (w - currentWidth) / 2;

        // Drift
        line.y -= line.speed * 0.3;
        if (line.y < -10) line.y = h + 10;

        ctx.beginPath();
        ctx.moveTo(startX, line.y);
        ctx.lineTo(startX + currentWidth, line.y);
        ctx.strokeStyle = `rgba(3, 5, 8, ${0.06 + (i % 3) * 0.02})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      });

      animationRef.current = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener('resize', resize);
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'absolute',
        top: 0,
        right: 0,
        width: '50%',
        height: '100%',
        pointerEvents: 'none',
      }}
    />
  );
}

export default function SnapshotSection() {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  return (
    <section
      id="snapshot"
      ref={sectionRef}
      className="relative w-full min-h-screen bg-surface-pure py-24 lg:py-32 overflow-hidden"
    >
      <StratumLines />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Left Column - Quantum Registry */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <span className="font-mono-label text-[10px] tracking-[0.2em] uppercase text-surface-void/40 mb-8 block">
              01 / Executive Snapshot
            </span>

            <ul className="space-y-0">
              {disciplines.map((item, i) => (
                <li
                  key={i}
                  onMouseEnter={() => setHoveredIdx(i)}
                  onMouseLeave={() => setHoveredIdx(null)}
                  className={`border-b border-surface-void/10 cursor-pointer transition-all duration-500 ${
                    hoveredIdx === i ? 'py-6' : 'py-4'
                  }`}
                >
                  <span
                    className={`font-mono text-[11px] tracking-[0.1em] uppercase transition-all duration-500 ${
                      hoveredIdx === i
                        ? 'text-2xl lg:text-3xl font-light tracking-normal normal-case text-surface-void'
                        : 'text-surface-void/60'
                    }`}
                    style={{
                      background: hoveredIdx === i
                        ? 'linear-gradient(to right, #12161E 50%, #6366F1 50%)'
                        : 'none',
                      backgroundSize: '200% 100%',
                      backgroundPosition: hoveredIdx === i ? '0% 0' : '100% 0',
                      WebkitBackgroundClip: hoveredIdx === i ? 'text' : 'initial',
                      WebkitTextFillColor: hoveredIdx === i ? 'transparent' : 'inherit',
                      transition: 'background-position 0.6s cubic-bezier(0.76, 0, 0.24, 1), font-size 0.5s ease',
                    }}
                  >
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Right Column - Manifesto */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col justify-center"
          >
            <div className="prose prose-invert max-w-none">
              <p className="text-lg lg:text-xl leading-relaxed text-surface-void/80 mb-6">
                {executiveSnapshot.summary}
              </p>
              <p className="text-base leading-relaxed text-surface-void/60 border-l-2 border-accent-cyan pl-6">
                {executiveSnapshot.valueProposition}
              </p>
            </div>

            {/* Quick Stats */}
            <div className="mt-12 grid grid-cols-3 gap-6">
              {[
                { value: '10+', label: 'Years Experience' },
                { value: '2x', label: 'Founder Ventures' },
                { value: '6', label: 'Active Disciplines' },
              ].map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.4 + i * 0.1 }}
                  className="text-center"
                >
                  <div className="text-3xl lg:text-4xl font-light text-surface-void">
                    {stat.value}
                  </div>
                  <div className="mt-1 font-mono-label text-[9px] tracking-[0.15em] uppercase text-surface-void/40">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
