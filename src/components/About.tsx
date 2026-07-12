import { Sparkles, Zap, Cpu } from 'lucide-react';
import { motion } from 'motion/react';
import { ABOUT_CARDS } from '../data';

export default function About() {
  const getIcon = (name: string) => {
    switch (name) {
      case 'Sparkles':
        return <Sparkles className="text-primary" size={24} />;
      case 'Zap':
        return <Zap className="text-secondary" size={24} />;
      case 'Cpu':
        return <Cpu className="text-accent" size={24} />;
      default:
        return <Sparkles className="text-primary" size={24} />;
    }
  };

  const getBorderColor = (index: number) => {
    switch (index) {
      case 0: return 'hover:border-primary/20';
      case 1: return 'hover:border-secondary/20';
      case 2: return 'hover:border-accent/20';
      default: return 'hover:border-white/25';
    }
  };

  const getGlowBg = (index: number) => {
    switch (index) {
      case 0: return 'group-hover:bg-primary/5';
      case 1: return 'group-hover:bg-secondary/5';
      case 2: return 'group-hover:bg-accent/5';
      default: return 'group-hover:bg-white/5';
    }
  };

  return (
    <section id="about" className="relative py-32 bg-bg px-6 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[1px] bg-gradient-to-r from-transparent via-white/5 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-24">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: '-100px' }}
            className="text-[10px] tracking-[0.3em] font-heading font-semibold text-primary uppercase mb-3"
          >
            Design Philosophy
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="font-heading font-bold text-3xl sm:text-5xl tracking-tight text-white uppercase"
          >
            How I Approach Craft
          </motion.h2>
          <div className="w-12 h-[2px] bg-gradient-to-r from-primary to-secondary mx-auto mt-6" />
        </div>

        {/* 3 Grid Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {ABOUT_CARDS.map((card, idx) => (
            <motion.div
              key={idx}
              id={`about-card-${idx}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className={`group relative rounded-2xl glass-panel p-8 sm:p-10 flex flex-col justify-between transition-all duration-500 overflow-hidden ${getBorderColor(idx)} hover:-translate-y-1.5`}
            >
              {/* Card top gradient glow */}
              <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none ${getGlowBg(idx)}`} />
              
              {/* Micro border lighting effect */}
              <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent group-hover:via-white/20 transition-all duration-500" />

              <div>
                {/* Icon display circle */}
                <div className="w-12 h-12 rounded-xl bg-white/[0.03] border border-white/5 flex items-center justify-center mb-8 group-hover:scale-110 group-hover:border-white/10 transition-transform duration-300">
                  {getIcon(card.icon)}
                </div>

                <h3 className="font-heading font-bold text-lg sm:text-xl text-white uppercase tracking-wider mb-2">
                  {card.title}
                </h3>
                
                <p className="font-heading text-sm text-transparent bg-clip-text bg-gradient-to-r from-white to-white/70 font-semibold mb-6">
                  &ldquo;{card.highlight}&rdquo;
                </p>
              </div>

              <p className="text-xs sm:text-sm text-muted leading-relaxed font-light relative z-10">
                {card.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
