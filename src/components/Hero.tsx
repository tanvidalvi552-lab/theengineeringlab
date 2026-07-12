import { useEffect, useState, useRef } from 'react';
import { ArrowUpRight, Folder, Code2, Layers, Coffee, Terminal, Sparkles, Sliders } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import HoloGlobe from './HoloGlobe';

interface HeroProps {
  onViewWork: () => void;
  onOpenContact: () => void;
  onOpenCommandPalette?: () => void;
}

export default function Hero({ onViewWork, onOpenContact, onOpenCommandPalette }: HeroProps) {
  const [terminalLogs, setTerminalLogs] = useState<string[]>([]);
  const [currentLineIndex, setCurrentLineIndex] = useState(0);
  const [showPromptCursor, setShowPromptCursor] = useState(true);
  const terminalContainerRef = useRef<HTMLDivElement>(null);

  const logsSequence = [
    'Initializing Portfolio...',
    'Loading Projects...',
    'Fetching Experiences...',
    'Building Interface...',
    'Ready.'
  ];

  // Typewriter effect for terminal
  useEffect(() => {
    if (currentLineIndex < logsSequence.length) {
      const timer = setTimeout(() => {
        setTerminalLogs(prev => [...prev, `> ${logsSequence[currentLineIndex]}`]);
        setCurrentLineIndex(prev => prev + 1);
      }, 450);
      return () => clearTimeout(timer);
    }
  }, [currentLineIndex]);

  // Terminal blinking cursor
  useEffect(() => {
    const interval = setInterval(() => {
      setShowPromptCursor(prev => !prev);
    }, 500);
    return () => clearInterval(interval);
  }, []);

  // Auto-scroll terminal to bottom
  useEffect(() => {
    if (terminalContainerRef.current) {
      terminalContainerRef.current.scrollTop = terminalContainerRef.current.scrollHeight;
    }
  }, [terminalLogs]);

  // Handle global `/` keypress to open palette
  useEffect(() => {
    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      if (e.key === '/' && onOpenCommandPalette) {
        // Prevent opening if user is already typing in an input
        const activeEl = document.activeElement;
        if (activeEl && (activeEl.tagName === 'INPUT' || activeEl.tagName === 'TEXTAREA')) {
          return;
        }
        e.preventDefault();
        onOpenCommandPalette();
      }
    };
    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => window.removeEventListener('keydown', handleGlobalKeyDown);
  }, [onOpenCommandPalette]);

  return (
    <section
      id="hero"
      className="relative min-h-screen w-full bg-bg flex flex-col justify-center overflow-hidden pt-24 pb-12 px-6 sm:px-12 md:px-16"
    >
      {/* Background soft grids & radial glows matching mockup */}
      <div className="absolute inset-0 grid-overlay pointer-events-none" />
      <div className="absolute inset-0 stars-overlay pointer-events-none opacity-20" />
      
      {/* Glowing atmospheric halos */}
      <div className="absolute top-[20%] right-[15%] w-[45vw] h-[45vw] rounded-full bg-secondary/5 blur-[150px] pointer-events-none" />
      <div className="absolute bottom-[10%] left-[10%] w-[35vw] h-[35vw] rounded-full bg-primary/5 blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        
        {/* LEFT RAIL Navigation Indicators (Mockup Left Margin Accent) */}
        <div className="hidden xl:flex fixed left-8 top-1/2 -translate-y-1/2 flex-col items-center gap-6 z-20">
          <div className="flex flex-col gap-3">
            {[0, 1, 2, 3, 4, 5].map((idx) => (
              <div key={idx} className="relative group cursor-pointer">
                <div className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                  idx === 0 ? 'bg-accent ring-4 ring-accent/30 scale-125' : 'bg-white/20 group-hover:bg-white/50'
                }`} />
              </div>
            ))}
          </div>
          <div className="w-px h-16 bg-white/10" />
          <div className="rotate-90 origin-left translate-x-1 whitespace-nowrap text-[9px] uppercase tracking-[0.25em] font-heading text-white/30 flex items-center gap-2">
            <span>Scroll to Explore</span>
            <span className="animate-bounce font-sans">&darr;</span>
          </div>
        </div>

        {/* COLUMN 1: primary copywriting & actions (Col: 7/12) */}
        <div className="lg:col-span-7 flex flex-col items-start text-left select-none">
          
          {/* Blue HQ Subtitle Indicator */}
          <div className="flex items-center gap-2.5 mb-6">
            <div className="w-5 h-[1.5px] bg-accent" />
            <span className="text-[10px] font-heading font-bold uppercase tracking-[0.3em] text-accent">
              WELCOME TO MY DIGITAL HEADQUARTERS
            </span>
          </div>

          {/* Majestic Hero Typographic Statement (solid, gradient, outline pairings) */}
          <h1 
            id="hero-title"
            className="font-heading font-black text-4xl sm:text-6xl md:text-[5.2rem] leading-[1.05] tracking-tight text-white mb-6 uppercase flex flex-col gap-1.5"
          >
            <span className="text-white">I DESIGN</span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">I ENGINEER</span>
            <span className="text-white">I BUILD PRODUCTS</span>
            <span 
              className="text-transparent block"
              style={{ WebkitTextStroke: '1.5px rgba(255, 255, 255, 0.25)' }}
            >
              PEOPLE REMEMBER.
            </span>
          </h1>

          {/* Subtitle statement representing the brand philosophy change */}
          <div className="border-l-2 border-accent/40 pl-4 py-1 mb-10 max-w-xl">
            <p className="text-sm uppercase tracking-widest font-heading font-medium text-accent/90 mb-1.5">
              "Design with intention. Build with precision."
            </p>
            <p className="text-xs sm:text-sm text-muted leading-relaxed font-light">
              Frontend Engineer crafting premium web experiences with React, modern UI systems, and thoughtful user experiences.
            </p>
          </div>

          {/* Interactive CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <button
              id="hero-btn-work"
              onClick={onViewWork}
              className="px-8 py-3.5 rounded-lg bg-white text-black font-heading font-semibold text-xs tracking-widest uppercase hover:bg-accent hover:text-black transition-all duration-300 shadow-[0_4px_20px_rgba(255,255,255,0.08)] flex items-center justify-center gap-2 group cursor-pointer hover-shine"
            >
              Explore My Work
              <ArrowUpRight size={15} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>
            
            <button
              id="hero-btn-contact"
              onClick={onOpenContact}
              className="px-8 py-3.5 rounded-lg border border-white/10 text-white font-heading font-semibold text-xs tracking-widest uppercase bg-white/[0.02] hover:bg-white/[0.08] backdrop-blur-sm transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer hover-shine"
            >
              Open Collaboration
            </button>
          </div>
        </div>

        {/* COLUMN 2: Holographic Earth Globe, Statistics Dashboard, & Terminal (Col: 5/12) */}
        <div className="lg:col-span-5 flex flex-col gap-6 relative">
          
          {/* Hologram sphere & stats panel side-by-side */}
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
            
            {/* Globe Visualizer */}
            <div className="sm:col-span-8 relative">
              <HoloGlobe />
            </div>

            {/* Far Right Statistics Widgets (Project Control Center) */}
            <div className="sm:col-span-4 flex flex-col gap-3">
              {[
                { label: 'Projects Completed', value: '03+', icon: Folder, color: 'text-primary' },
                { label: 'Years of Learning', value: '2+', icon: Code2, color: 'text-secondary' },
                { label: 'Tech Mastered', value: '10+', icon: Layers, color: 'text-accent' },
                { label: 'Coffees Drank', value: '∞', icon: Coffee, color: 'text-amber-500' },
              ].map((stat, sIdx) => {
                const IconComponent = stat.icon;
                return (
                  <motion.div
                    key={sIdx}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 + sIdx * 0.1 }}
                    className="p-3 bg-white/[0.02] border border-white/5 rounded-xl flex items-center gap-3 backdrop-blur-sm hover:border-white/15 transition-all group"
                  >
                    <div className={`p-2 rounded-lg bg-white/5 ${stat.color} group-hover:scale-110 transition-transform`}>
                      <IconComponent size={14} />
                    </div>
                    <div>
                      <div className="text-[8px] uppercase tracking-wider text-white/40 leading-none mb-1">
                        {stat.label}
                      </div>
                      <div className="text-sm font-bold font-numbers text-white leading-none">
                        {stat.value}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Interactive LAB TERMINAL Widget */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="w-full bg-[#070b13]/90 border border-white/10 rounded-xl overflow-hidden shadow-[0_15px_30px_rgba(0,0,0,0.5)] backdrop-blur-sm"
          >
            {/* Terminal Header */}
            <div className="flex items-center justify-between px-4 py-2 border-b border-white/5 bg-black/30">
              <div className="flex items-center gap-2">
                <Terminal size={12} className="text-accent" />
                <span className="text-[10px] uppercase tracking-[0.2em] font-heading font-semibold text-white/70">
                  Lab Terminal
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span className="w-1.5 h-1.5 rounded-full bg-white/10" />
              </div>
            </div>

            {/* Terminal Screen lines */}
            <div 
              ref={terminalContainerRef}
              className="p-4 h-36 overflow-y-auto font-mono text-[10px] leading-relaxed text-emerald-400/90 flex flex-col gap-1 select-text scrollbar-thin"
            >
              {terminalLogs.map((line, lIdx) => (
                <div key={lIdx} className="whitespace-nowrap">
                  {line}
                </div>
              ))}
              
              {/* Active line block */}
              <div className="flex items-center gap-1">
                <span className="text-white/40">&gt;</span>
                <span className="w-1.5 h-3.5 bg-emerald-400 inline-block animate-pulse" style={{ opacity: showPromptCursor ? 1 : 0 }} />
              </div>
            </div>

            {/* Command Palette Hotkey badge inside terminal bottom */}
            <div 
              onClick={onOpenCommandPalette}
              className="px-4 py-2 bg-black/40 border-t border-white/5 flex items-center justify-between text-[9px] text-white/30 font-mono hover:bg-white/[0.02] cursor-pointer group transition-all"
            >
              <span className="group-hover:text-white transition-colors">Press "/" to trigger command palette</span>
              <div className="flex items-center gap-1 bg-white/5 border border-white/10 px-1.5 py-0.5 rounded text-[9px] font-mono text-white/60">
                /
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
