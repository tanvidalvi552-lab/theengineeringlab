import { useState } from 'react';
import { Atom, FileCode2, Layers, Sparkles, Zap, GitBranch, FileCode, Server, Database, CodeXml } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { TECH_STACK } from '../data';
import { Skill } from '../types';

export default function TechStack() {
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);
  const [filter, setFilter] = useState<'all' | 'frontend' | 'tools'>('all');

  const getIcon = (iconName: string, color: string) => {
    switch (iconName) {
      case 'Atom':
        return <Atom size={24} style={{ color }} />;
      case 'FileCode2':
        return <FileCode2 size={24} style={{ color }} />;
      case 'Layers':
        return <Layers size={24} style={{ color }} />;
      case 'Sparkles':
        return <Sparkles size={24} style={{ color }} />;
      case 'Zap':
        return <Zap size={24} style={{ color }} />;
      case 'GitBranch':
        return <GitBranch size={24} style={{ color }} />;
      case 'FileCode':
        return <FileCode size={24} style={{ color }} />;
      case 'Server':
        return <Server size={24} style={{ color }} />;
      case 'Database':
        return <Database size={24} style={{ color }} />;
      default:
        return <CodeXml size={24} style={{ color }} />;
    }
  };

  const filteredSkills = filter === 'all' 
    ? TECH_STACK 
    : TECH_STACK.filter(skill => skill.category === filter);

  return (
    <section id="stack" className="relative py-32 bg-bg px-6 overflow-hidden border-t border-b border-white/5">
      {/* Background soft lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70vw] h-[350px] bg-secondary/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-[10px] tracking-[0.3em] font-heading font-semibold text-secondary uppercase mb-3">
            Core Toolkit &bull; Capability Grid
          </p>
          <h2 className="font-heading font-bold text-3xl sm:text-5xl tracking-tight text-white uppercase">
            Interactive Tech Wall
          </h2>
          <p className="text-xs sm:text-sm text-muted font-light max-w-lg mx-auto mt-4">
            A premium matrix representing core framework proficiencies. Hover over each core node to read the system integration model.
          </p>
          <div className="w-12 h-[2px] bg-gradient-to-r from-secondary to-accent mx-auto mt-6" />
        </div>

        {/* Category Filters */}
        <div className="flex justify-center gap-3 mb-16">
          {(['all', 'frontend', 'tools'] as const).map((cat) => (
            <button
              key={cat}
              id={`filter-btn-${cat}`}
              onClick={() => setFilter(cat)}
              className={`text-[10px] uppercase font-heading tracking-widest px-5 py-2 rounded-full border transition-all ${
                filter === cat
                  ? 'bg-white text-black border-white'
                  : 'bg-white/[0.02] text-white/50 border-white/5 hover:text-white hover:border-white/25'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Dynamic Skill Cards Wall */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill: Skill) => {
              const isHovered = hoveredSkill === skill.name;
              return (
                <motion.div
                  key={skill.name}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  id={`skill-node-${skill.name.toLowerCase()}`}
                  onMouseEnter={() => setHoveredSkill(skill.name)}
                  onMouseLeave={() => setHoveredSkill(null)}
                  className="group relative rounded-xl glass-panel p-6 flex flex-col justify-between aspect-square cursor-pointer transition-all duration-300"
                  style={{
                    boxShadow: isHovered 
                      ? `0 0 40px -10px ${skill.color}30` 
                      : 'none',
                    borderColor: isHovered 
                      ? `${skill.color}40` 
                      : 'rgba(255, 255, 255, 0.04)'
                  }}
                >
                  {/* Subtle hover backlight */}
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-5 rounded-xl transition-opacity duration-300 pointer-events-none"
                    style={{ backgroundColor: skill.color }}
                  />

                  {/* Top: Icon and Category tag */}
                  <div className="flex justify-between items-start">
                    <div 
                      className="w-12 h-12 rounded-lg bg-white/[0.02] border border-white/5 flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
                      style={{
                        borderColor: isHovered ? `${skill.color}30` : 'rgba(255,255,255,0.05)'
                      }}
                    >
                      {getIcon(skill.icon, skill.color)}
                    </div>
                    <span className="text-[8px] font-mono uppercase tracking-wider text-white/30 bg-white/[0.02] border border-white/5 px-2 py-0.5 rounded">
                      {skill.category}
                    </span>
                  </div>

                  {/* Center/Bottom: Content */}
                  <div className="space-y-2 mt-4 relative z-10">
                    <h3 className="font-heading font-bold text-sm text-white uppercase tracking-wider">
                      {skill.name}
                    </h3>
                    
                    {/* Expandable descriptive card text */}
                    <div className="relative h-14 overflow-hidden">
                      <AnimatePresence initial={false}>
                        {isHovered ? (
                          <motion.p
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 5 }}
                            className="text-[10px] text-white/85 leading-relaxed font-light"
                          >
                            {skill.description}
                          </motion.p>
                        ) : (
                          <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="text-[10px] text-muted font-light"
                          >
                            Active production deployment node. Hover to inspect capabilities.
                          </motion.p>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>

                  {/* Corner neon dot */}
                  <div 
                    className="absolute bottom-4 right-4 w-1.5 h-1.5 rounded-full opacity-30 group-hover:opacity-100 transition-opacity duration-300"
                    style={{ backgroundColor: skill.color }}
                  />
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
