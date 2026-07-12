import { Eye, TrendingUp, Code } from 'lucide-react';
import { motion } from 'motion/react';
import { BELIEFS } from '../data';

export default function Beliefs() {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Eye':
        return <Eye size={20} className="text-primary" />;
      case 'TrendingUp':
        return <TrendingUp size={20} className="text-secondary" />;
      case 'Code':
        return <Code size={20} className="text-accent" />;
      default:
        return <Code size={20} className="text-primary" />;
    }
  };

  return (
    <section id="beliefs" className="relative py-32 bg-bg px-6 overflow-hidden">
      {/* Background radial highlight */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[60vw] h-[250px] bg-primary/5 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10 text-center">
        
        {/* Section Header */}
        <div className="mb-24">
          <p className="text-[10px] tracking-[0.3em] font-heading font-semibold text-accent uppercase mb-3">
            Core Creed &bull; Manifesto
          </p>
          <h2 className="font-heading font-bold text-3xl sm:text-5xl tracking-tight text-white uppercase">
            What I Believe
          </h2>
          <p className="text-xs sm:text-sm text-muted font-light max-w-lg mx-auto mt-4">
            A minimalist look at the software standards and engineering principles I defend in every codebase.
          </p>
          <div className="w-12 h-[2px] bg-gradient-to-r from-accent to-primary mx-auto mt-6" />
        </div>

        {/* 3 Grid Belief Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {BELIEFS.map((belief, idx) => (
            <motion.div
              key={idx}
              id={`belief-card-${idx}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className="group relative rounded-xl glass-panel p-8 sm:p-10 flex flex-col items-center text-center hover:border-white/10 transition-colors"
            >
              {/* Outer circle glow light */}
              <div className="w-12 h-12 rounded-full bg-white/[0.02] border border-white/5 flex items-center justify-center mb-6 group-hover:scale-105 group-hover:border-white/15 transition-transform duration-300">
                {getIcon(belief.icon)}
              </div>

              <span className="text-[9px] uppercase tracking-[0.2em] font-heading font-bold text-white/40 mb-2">
                {belief.subtitle}
              </span>
              
              <h3 className="font-heading font-bold text-base sm:text-lg text-white uppercase mb-4 tracking-wider">
                {belief.title}
              </h3>

              <p className="text-xs sm:text-sm text-muted leading-relaxed font-light">
                {belief.description}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
