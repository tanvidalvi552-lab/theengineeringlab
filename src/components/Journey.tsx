import { Calendar, Compass, Terminal, Cpu, Landmark, Briefcase, Zap } from 'lucide-react';
import { motion } from 'motion/react';
import { JOURNEY } from '../data';

export default function Journey() {
  const getIcon = (index: number) => {
    switch (index) {
      case 0:
        return <Compass className="text-primary" size={16} />;
      case 1:
        return <Cpu className="text-secondary" size={16} />;
      case 2:
        return <Terminal className="text-accent" size={16} />;
      case 3:
        return <Zap className="text-primary" size={16} />;
      case 4:
        return <Landmark className="text-secondary" size={16} />;
      case 5:
        return <Briefcase className="text-accent" size={16} />;
      case 6:
        return <Calendar className="text-white" size={16} />;
      default:
        return <Compass className="text-primary" size={16} />;
    }
  };

  const getGradientLine = (idx: number) => {
    switch (idx % 3) {
      case 0: return 'from-primary via-secondary';
      case 1: return 'from-secondary via-accent';
      case 2: return 'from-accent via-primary';
      default: return 'from-white';
    }
  };

  return (
    <section id="journey" className="relative py-32 bg-bg px-6 overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-[20%] left-1/2 -translate-x-1/2 w-[1px] h-[75%] bg-gradient-to-b from-primary/20 via-secondary/10 to-transparent pointer-events-none hidden md:block" />

      <div className="max-w-5xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-24">
          <p className="text-[10px] tracking-[0.3em] font-heading font-semibold text-primary uppercase mb-3">
            Chronological Archive &bull; Milestones
          </p>
          <h2 className="font-heading font-bold text-3xl sm:text-5xl tracking-tight text-white uppercase">
            The Journey Storyline
          </h2>
          <p className="text-xs sm:text-sm text-muted font-light max-w-lg mx-auto mt-4">
            Rather than standard educational columns, this chronicles the tactical products built, failures overcome, and active agency deployments.
          </p>
          <div className="w-12 h-[2px] bg-gradient-to-r from-primary to-secondary mx-auto mt-6" />
        </div>

        {/* Narrative Timeline Stack */}
        <div className="space-y-16 md:space-y-0 relative">
          {JOURNEY.map((item, idx) => {
            const isLeft = idx % 2 === 0;
            return (
              <div 
                key={idx}
                id={`journey-node-${idx}`}
                className="flex flex-col md:flex-row items-center justify-between md:mb-12 relative"
              >
                {/* 1. Timeline Card block */}
                <div className={`w-full md:w-[45%] ${isLeft ? 'md:text-right md:order-first' : 'md:order-last'}`}>
                  <motion.div
                    initial={{ opacity: 0, x: isLeft ? -30 : 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: '-50px' }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    className="group relative rounded-xl glass-panel p-6 sm:p-8 hover:border-white/10 transition-colors hover-shine"
                  >
                    {/* Corner gradient background light overlay */}
                    <div className="absolute top-0 right-0 w-32 h-32 bg-white/[0.01] rounded-bl-full pointer-events-none group-hover:bg-white/[0.03] transition-colors" />

                    {/* Node Year Tag */}
                    <div className={`inline-flex items-center gap-2 mb-4 font-heading text-[10px] tracking-widest font-bold uppercase text-white/50 border border-white/5 bg-white/[0.02] px-3 py-1 rounded-full ${
                      isLeft ? 'md:flex-row-reverse' : ''
                    }`}>
                      <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                      {item.year}
                    </div>

                    <h3 className="font-heading font-bold text-base sm:text-lg text-white uppercase mb-3">
                      {item.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-muted leading-relaxed font-light">
                      {item.description}
                    </p>
                  </motion.div>
                </div>

                {/* 2. Timeline central node bubble (Visible only on desktop md+) */}
                <div className="absolute left-1/2 -translate-x-1/2 hidden md:flex w-10 h-10 rounded-full bg-bg border border-white/10 z-20 items-center justify-center shadow-lg group">
                  <div className="w-7 h-7 rounded-full bg-white/[0.03] flex items-center justify-center border border-white/5 transition-transform duration-300 group-hover:scale-110">
                    {getIcon(idx)}
                  </div>
                  {/* Subtle connector lights */}
                  <div className={`absolute top-10 bottom-0 left-1/2 -translate-x-1/2 w-[1px] bg-gradient-to-b ${getGradientLine(idx)} h-16 pointer-events-none`} />
                </div>

                {/* Left/Right spacer to push layout symmetrically */}
                <div className="hidden md:block w-[45%]" />

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
