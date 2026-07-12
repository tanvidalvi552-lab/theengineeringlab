import { useState, useEffect, useRef } from 'react';
import { Search, Globe, Github, FileText, Mail, X, Command, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectProject: (id: string) => void;
  onScrollToSection: (id: string) => void;
}

export default function CommandPalette({ isOpen, onClose, onSelectProject, onScrollToSection }: CommandPaletteProps) {
  const [search, setSearch] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const items = [
    {
      id: 'atlasai',
      title: 'Show AtlasAI',
      category: 'Projects',
      subtitle: 'AI-powered travel planning companion',
      icon: Globe,
      action: () => {
        onSelectProject('atlasai');
        onClose();
      }
    },
    {
      id: 'ironpulse',
      title: 'Show IronPulse',
      category: 'Projects',
      subtitle: 'Premium gym brand landing page',
      icon: Sparkles,
      action: () => {
        onSelectProject('ironpulse');
        onClose();
      }
    },
    {
      id: 'cipherguard',
      title: 'Show CipherGuard Analyzer',
      category: 'Projects',
      subtitle: 'Cybersecurity password strength analyzer',
      icon: Command,
      action: () => {
        onSelectProject('cipherguard');
        onClose();
      }
    },
    {
      id: 'github',
      title: 'Open GitHub',
      category: 'External Links',
      subtitle: 'Explore active codebases & repos',
      icon: Github,
      action: () => {
        window.open('https://github.com/tanvidalvi552-lab', '_blank', 'noopener,noreferrer');
        onClose();
      }
    },
    {
      id: 'resume',
      title: 'Download Resume',
      category: 'Utilities',
      subtitle: 'PDF Curriculum Vitae (Simulated)',
      icon: FileText,
      action: () => {
        alert('Initializing Resume compilation... PDF assembled successfully!');
        onClose();
      }
    },
    {
      id: 'contact',
      title: 'Contact / Collaboration',
      category: 'Utilities',
      subtitle: 'Start a project, send an inquiry',
      icon: Mail,
      action: () => {
        onScrollToSection('contact');
        onClose();
      }
    }
  ];

  const filtered = items.filter(
    item =>
      item.title.toLowerCase().includes(search.toLowerCase()) ||
      item.subtitle.toLowerCase().includes(search.toLowerCase()) ||
      item.category.toLowerCase().includes(search.toLowerCase())
  );

  // Keyboard navigation
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex(prev => (prev + 1) % Math.max(1, filtered.length));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex(prev => (prev - 1 + filtered.length) % Math.max(1, filtered.length));
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (filtered[selectedIndex]) {
          filtered[selectedIndex].action();
        }
      } else if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, filtered, selectedIndex]);

  // Focus input on open
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
      setSelectedIndex(0);
      setSearch('');
    }
  }, [isOpen]);

  // Click outside listener
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-bg/85 backdrop-blur-md">
          <motion.div
            ref={containerRef}
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', duration: 0.4 }}
            className="w-full max-w-xl bg-[#0b0f19] border border-white/10 rounded-2xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.8)]"
          >
            {/* Header / Input */}
            <div className="flex items-center gap-3 px-4 py-4 border-b border-white/10 bg-white/[0.01]">
              <Search className="text-primary" size={20} />
              <input
                ref={inputRef}
                type="text"
                value={search}
                onChange={e => {
                  setSearch(e.target.value);
                  setSelectedIndex(0);
                }}
                placeholder="Type a command or search..."
                className="flex-1 bg-transparent border-none text-white text-sm outline-none placeholder-white/30"
              />
              <div className="flex items-center gap-1.5 bg-white/5 px-2 py-0.5 rounded text-[10px] font-mono text-white/40 border border-white/5">
                <span className="text-[9px]">ESC</span>
              </div>
              <button onClick={onClose} className="text-white/40 hover:text-white transition-colors">
                <X size={18} />
              </button>
            </div>

            {/* Results */}
            <div className="max-h-80 overflow-y-auto p-2">
              {filtered.length > 0 ? (
                <div>
                  {/* Group items by category */}
                  {Array.from(new Set(filtered.map(i => i.category))).map(category => (
                    <div key={category}>
                      <div className="text-[9px] font-heading font-semibold uppercase tracking-[0.2em] text-white/30 px-3 py-2">
                        {category}
                      </div>
                      {filtered
                        .filter(i => i.category === category)
                        .map((item, index) => {
                          const globalIndex = filtered.indexOf(item);
                          const isSelected = globalIndex === selectedIndex;
                          const IconComponent = item.icon;

                          return (
                            <button
                              key={item.id}
                              onClick={item.action}
                              className={`w-full text-left px-3 py-2.5 rounded-lg flex items-center justify-between transition-all ${
                                isSelected
                                  ? 'bg-primary/20 text-white shadow-premium-glow border-l-2 border-primary'
                                  : 'hover:bg-white/[0.02] text-white/70'
                              }`}
                            >
                              <div className="flex items-center gap-3">
                                <div className={`p-1.5 rounded-md ${isSelected ? 'bg-primary/20 text-accent' : 'bg-white/5 text-white/40'}`}>
                                  <IconComponent size={16} />
                                </div>
                                <div>
                                  <div className="text-xs font-semibold">{item.title}</div>
                                  <div className="text-[10px] text-white/40 mt-0.5">{item.subtitle}</div>
                                </div>
                              </div>
                              {isSelected && (
                                <div className="text-[10px] font-mono text-primary flex items-center gap-1">
                                  <span>SELECT</span>
                                  <span className="text-[8px] bg-primary/25 border border-primary/20 px-1 rounded">ENTER</span>
                                </div>
                              )}
                            </button>
                          );
                        })}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-white/30 text-xs font-heading">
                  No commands match "{search}"
                </div>
              )}
            </div>

            {/* Footer / Info bar */}
            <div className="px-4 py-2 bg-black/40 border-t border-white/5 flex items-center justify-between text-[9px] font-mono text-white/30">
              <div className="flex items-center gap-2">
                <span>↑↓ Navigate</span>
                <span>•</span>
                <span>Enter to trigger</span>
              </div>
              <div className="flex items-center gap-1">
                <span>THE ENGINEERING LAB</span>
                <span>v1.0.0</span>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
