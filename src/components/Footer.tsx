import { useState } from 'react';
import { Mail, Github, Send, Plane, Code, ArrowUp } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Footer() {
  const [airplaneTriggered, setAirplaneTriggered] = useState(false);

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const triggerAirplane = () => {
    if (airplaneTriggered) return;
    setAirplaneTriggered(true);
    setTimeout(() => {
      setAirplaneTriggered(false);
    }, 2500); // match animation length
  };

  return (
    <footer id="footer" className="relative py-20 bg-bg px-6 border-t border-white/5 overflow-hidden select-none">
      
      {/* Background decoration (Watermark / Stars Overlay) */}
      <div className="absolute inset-0 stars-overlay opacity-25 pointer-events-none" />
      
      {/* Stylized World Map Network Watermark SVG */}
      <div className="absolute inset-x-0 bottom-0 top-0 opacity-10 pointer-events-none flex items-center justify-center">
        <svg 
          className="w-full max-w-4xl h-full" 
          viewBox="0 0 1000 400" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Symmetrical Network Grid Waves representing a stylized globe */}
          <path d="M50 200 C 250 100, 750 100, 950 200" stroke="rgba(255,255,255,0.3)" strokeWidth="1" strokeDasharray="5 5" />
          <path d="M50 200 C 250 300, 750 300, 950 200" stroke="rgba(255,255,255,0.3)" strokeWidth="1" strokeDasharray="5 5" />
          <path d="M50 200 C 250 150, 750 150, 950 200" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
          <path d="M50 200 C 250 250, 750 250, 950 200" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
          
          {/* Latitudes */}
          <line x1="500" y1="50" x2="500" y2="350" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
          <line x1="300" y1="80" x2="300" y2="320" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
          <line x1="700" y1="80" x2="700" y2="320" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />

          {/* Node pulse stars on coordinates */}
          <circle cx="300" cy="140" r="3" fill="#4F8CFF" className="animate-ping" style={{ transformOrigin: '300px 140px' }} />
          <circle cx="300" cy="140" r="2" fill="#4F8CFF" />
          
          <circle cx="700" cy="260" r="3" fill="#7C3AED" className="animate-ping" style={{ transformOrigin: '700px 260px' }} />
          <circle cx="700" cy="260" r="2" fill="#7C3AED" />

          <circle cx="500" cy="200" r="4" fill="#22D3EE" />
        </svg>
      </div>

      {/* Tiny Animated Airplane Flight Path Sweep */}
      <AnimatePresence>
        {airplaneTriggered && (
          <motion.div
            id="airplane-flight"
            initial={{ x: -100, y: 150, rotate: 15, opacity: 0 }}
            animate={{ 
              x: [null, 450, 1100], 
              y: [null, 60, -50], 
              rotate: [null, -10, -45],
              opacity: [0, 1, 1, 0] 
            }}
            transition={{ duration: 2.5, ease: 'easeInOut' }}
            className="absolute z-20 pointer-events-none text-accent"
          >
            <div className="flex items-center gap-1">
              <Plane size={18} className="fill-current" />
              <div className="w-16 h-[1px] bg-gradient-to-l from-accent to-transparent stroke-dasharray opacity-40" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="max-w-7xl mx-auto relative z-10 flex flex-col md:flex-row items-center justify-between gap-12 border-t border-white/5 pt-12">
        
        {/* Left: Branding & interactive flight launch trigger */}
        <div className="flex flex-col items-center md:items-start gap-4 text-center md:text-left">
          <div 
            onClick={triggerAirplane} 
            className="flex items-center gap-3 cursor-pointer group select-none"
            title="Launch Mission Flight Path"
          >
            <div className="border border-white/20 w-9 h-9 flex items-center justify-center font-mono font-bold text-xs tracking-tighter text-white rounded-md bg-white/[0.02] group-hover:border-accent group-hover:bg-accent/5 transition-all">
              TD
            </div>
            <div className="flex flex-col text-left">
              <span className="font-heading font-extrabold text-xs tracking-[0.18em] text-white uppercase leading-none group-hover:text-accent transition-colors">
                THE ENGINEERING LAB
              </span>
              <span className="text-[7.5px] tracking-[0.25em] font-mono text-white/40 uppercase mt-1 leading-none">
                DESIGN • ENGINEER • SHIP
              </span>
            </div>
          </div>
          <p className="text-[10px] text-white/40 max-w-xs font-light leading-relaxed">
            Premium digital headquarters. Built for startups needing fast interfaces, precise motion, and secure codebases.
          </p>
        </div>

        {/* Center: Social links and flight trigger button */}
        <div className="flex flex-col items-center gap-4">
          <div className="flex gap-4">
            <a
              href="mailto:tanvidalvi552@gmail.com"
              className="p-3 rounded-full bg-white/[0.02] border border-white/5 text-white/50 hover:text-white hover:border-primary/45 transition-colors"
              title="Secure Email Transmission"
            >
              <Mail size={14} />
            </a>
            <a
              href="https://github.com/tanvidalvi552-lab"
              target="_blank"
              rel="noreferrer"
              className="p-3 rounded-full bg-white/[0.02] border border-white/5 text-white/50 hover:text-white hover:border-accent/45 transition-colors"
              title="GitHub Node"
            >
              <Github size={14} />
            </a>
          </div>

          <button
            id="airplane-trigger-btn"
            onClick={triggerAirplane}
            className="text-[9px] uppercase font-heading tracking-[0.2em] text-white/50 hover:text-white bg-white/5 hover:bg-white/10 px-4 py-2 rounded-full transition-all flex items-center gap-2 border border-white/5"
          >
            <Plane size={10} className="animate-bounce" />
            Launch Air Transmission
          </button>
        </div>

        {/* Right: Copyright & scroll upward */}
        <div className="flex flex-col items-center md:items-end gap-4 text-center md:text-right">
          <button
            id="scroll-to-top-btn"
            onClick={handleScrollTop}
            className="p-3 rounded-xl bg-white/[0.02] border border-white/5 text-white/40 hover:text-white hover:bg-white/[0.06] hover:border-white/20 transition-all flex items-center justify-center gap-2"
            title="Return to Headquarters Top"
          >
            <span className="text-[9px] uppercase font-heading tracking-widest font-semibold">Back to Top</span>
            <ArrowUp size={12} />
          </button>

          <p className="text-[9px] font-mono text-white/30">
            &copy; {new Date().getFullYear()} The Engineering Lab. Secure and persisted under UTC local keys.
          </p>
        </div>

      </div>

    </footer>
  );
}
