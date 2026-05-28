import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Linkedin, Github, FileText, Mail, MapPin, Send } from 'lucide-react';
import { profileData } from '../data/portfolioData';

export default function FooterSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' });
  const [formData, setFormData] = useState({
    scope: '',
    organization: '',
    email: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = `Consultation Request from ${formData.organization || 'Portfolio'}`;
    const body = `Project Scope: ${formData.scope}\n\nOrganization: ${formData.organization}\n\nEmail: ${formData.email}`;
    window.location.href = `mailto:${profileData.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative w-full py-24 lg:py-32 overflow-hidden"
    >
      {/* Background - blurred ocean gradient */}
      <div className="absolute inset-0 bg-surface-void">
        <div
          className="absolute inset-0 opacity-30"
          style={{
            background: 'radial-gradient(ellipse at 50% 100%, rgba(6, 182, 212, 0.08) 0%, transparent 60%)',
          }}
        />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <span className="font-mono-label text-[10px] tracking-[0.2em] uppercase text-text-secondary/50 mb-4 block">
            07 / Executive Contact
          </span>
          <h2 className="text-3xl lg:text-5xl font-medium tracking-tight text-text-primary mb-4">
            Initialize Contact
          </h2>
          <p className="text-text-secondary max-w-md mx-auto text-sm">
            Available for fractional CTO engagements, technical advisory, and systems architecture consulting.
          </p>
        </motion.div>

        {/* Contact Form */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="liquid-glass rounded-lg p-6 lg:p-10"
        >
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block font-mono text-[9px] tracking-[0.15em] uppercase text-text-secondary/50 mb-2">
                  Organization Name
                </label>
                <input
                  type="text"
                  value={formData.organization}
                  onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                  className="w-full px-4 py-3 bg-surface-void/60 border border-text-primary/10 text-text-primary text-sm font-mono focus:border-accent-cyan focus:outline-none transition-colors placeholder:text-text-secondary/30"
                  placeholder="Acme Corp"
                />
              </div>
              <div>
                <label className="block font-mono text-[9px] tracking-[0.15em] uppercase text-text-secondary/50 mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 bg-surface-void/60 border border-text-primary/10 text-text-primary text-sm font-mono focus:border-accent-cyan focus:outline-none transition-colors placeholder:text-text-secondary/30"
                  placeholder="exec@company.com"
                />
              </div>
            </div>

            <div>
              <label className="block font-mono text-[9px] tracking-[0.15em] uppercase text-text-secondary/50 mb-2">
                Project Scope
              </label>
              <textarea
                value={formData.scope}
                onChange={(e) => setFormData({ ...formData, scope: e.target.value })}
                rows={4}
                className="w-full px-4 py-3 bg-surface-void/60 border border-text-primary/10 text-text-primary text-sm font-mono focus:border-accent-cyan focus:outline-none transition-colors resize-none placeholder:text-text-secondary/30"
                placeholder="Describe your engineering challenge..."
              />
            </div>

            <button
              type="submit"
              className="w-full md:w-auto flex items-center justify-center gap-2 px-8 py-3.5 bg-accent-cyan text-surface-void font-mono text-[11px] tracking-[0.15em] uppercase hover:bg-accent-cyan/80 transition-all duration-300 hover:shadow-[0_0_30px_rgba(6,182,212,0.25)]"
            >
              <Send size={14} />
              Transmit Inquiry
            </button>
          </form>
        </motion.div>

        {/* Links & Coordinates */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-16 pt-8 border-t border-text-primary/5"
        >
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            {/* Coordinates */}
            <div className="flex items-center gap-2 text-text-secondary/50">
              <MapPin size={12} />
              <span className="font-mono text-[10px] tracking-[0.1em]">
                Mumbai / 19.0760° N, 72.8777° E
              </span>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-4">
              <a
                href={profileData.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 border border-text-primary/10 text-text-secondary hover:border-accent-cyan hover:text-accent-cyan transition-all duration-300"
              >
                <Linkedin size={14} />
                <span className="font-mono text-[9px] tracking-[0.1em] uppercase">LinkedIn</span>
              </a>
              <a
                href={profileData.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 border border-text-primary/10 text-text-secondary hover:border-accent-cyan hover:text-accent-cyan transition-all duration-300"
              >
                <Github size={14} />
                <span className="font-mono text-[9px] tracking-[0.1em] uppercase">GitHub</span>
              </a>
              <a
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  alert('Executive Dossier download coming soon');
                }}
                className="flex items-center gap-2 px-4 py-2 border border-text-primary/10 text-text-secondary hover:border-accent-cyan hover:text-accent-cyan transition-all duration-300"
              >
                <FileText size={14} />
                <span className="font-mono text-[9px] tracking-[0.1em] uppercase">Dossier</span>
              </a>
            </div>
          </div>

          {/* Email */}
          <div className="mt-6 text-center">
            <a
              href={`mailto:${profileData.email}`}
              className="inline-flex items-center gap-2 text-accent-cyan hover:text-accent-cyan/70 transition-colors"
            >
              <Mail size={14} />
              <span className="font-mono text-xs tracking-wider">{profileData.email}</span>
            </a>
          </div>
        </motion.div>

        {/* Footer Note */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="mt-12 text-center"
        >
          <p className="font-mono text-[9px] tracking-[0.15em] uppercase text-text-secondary/30">
            &copy; 2026 Shomick Mohanty. Engineered for high-stakes execution across hardware & software.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
