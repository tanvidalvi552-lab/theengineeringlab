import { useState, useEffect } from 'react';
import { Github, ExternalLink, ArrowRight, Monitor, Cpu, Sparkles, Shield, Trophy } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Project } from '../types';
import { PROJECTS } from '../data';
import CaseStudyModal from './CaseStudyModal';

interface ProjectsProps {
  activeProjectId?: string | null;
  onClearActiveProjectId?: () => void;
}

export default function Projects({ activeProjectId, onClearActiveProjectId }: ProjectsProps) {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeImageIdx, setActiveImageIdx] = useState<{ [key: string]: number }>({
    atlasai: 0,
    ironpulse: 0,
    cipherguard: 0,
  });

  useEffect(() => {
    if (activeProjectId) {
      const match = PROJECTS.find((p) => p.id === activeProjectId);
      if (match) {
        setSelectedProject(match);
      }
      if (onClearActiveProjectId) {
        onClearActiveProjectId();
      }
    }
  }, [activeProjectId, onClearActiveProjectId]);

  const handleOpenCaseStudy = (project: Project) => {
    setSelectedProject(project);
  };

  const handleNextProject = () => {
    if (!selectedProject) return;
    const currentIdx = PROJECTS.findIndex((p) => p.id === selectedProject.id);
    const nextIdx = (currentIdx + 1) % PROJECTS.length;
    setSelectedProject(PROJECTS[nextIdx]);
  };

  return (
    <section id="projects" className="relative py-32 bg-bg px-6 overflow-hidden">
      {/* Background radial soft ambient glow */}
      <div className="absolute top-[30%] left-[10%] w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[10%] w-[500px] h-[500px] bg-secondary/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="mb-24 text-center sm:text-left">
          <p className="text-[10px] tracking-[0.3em] font-heading font-semibold text-accent uppercase mb-3">
            Case Files &bull; Selected Works
          </p>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <div>
              <h2 className="font-heading font-bold text-3xl sm:text-5xl tracking-tight text-white uppercase">
                Featured Projects
              </h2>
              <p className="text-xs sm:text-sm text-muted font-light max-w-xl mt-4">
                Explore a selected deck of digital products designed with rigorous layouts, high-fidelity responsive models, and thorough engineering.
              </p>
            </div>
            <div className="w-20 h-[1px] bg-white/10 hidden sm:block mb-4" />
          </div>
        </div>

        {/* Projects Display Stack */}
        <div className="space-y-36">
          
          {/* 1. ATLAS AI - FLAGSHIP (DOMINATES PAGE) */}
          <div id="project-atlasai" className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left: Laptop Mockup & Showcase (Dominates 7 Columns) */}
            <div className="lg:col-span-7 space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.8 }}
                className="relative rounded-2xl glass-panel p-2 shadow-2xl overflow-hidden group"
              >
                {/* Premium Laptop Mockup Frame */}
                <div className="rounded-xl overflow-hidden bg-[#0A0D1A] border border-white/5">
                  
                  {/* Laptop Screen Header bar */}
                  <div className="bg-[#101426] px-4 py-3 border-b border-white/5 flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <div className="w-2.5 h-2.5 rounded-full bg-[#EF4444]/60" />
                      <div className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]/60" />
                      <div className="w-2.5 h-2.5 rounded-full bg-[#10B981]/60" />
                    </div>
                    {/* Fake URL Bar */}
                    <div className="bg-bg/50 border border-white/5 rounded-md px-6 py-1 text-[9px] font-mono text-white/40 tracking-wider flex items-center gap-1.5">
                      <Monitor size={8} />
                      atlas-ai.theengineeringlab.dev
                    </div>
                    <div className="w-10" />
                  </div>

                  {/* Mockup Active Screenshot View */}
                  <div className="relative aspect-video overflow-hidden">
                    <img
                      src={PROJECTS[0].images[activeImageIdx['atlasai']]}
                      alt="AtlasAI Showcase"
                      className="w-full h-full object-cover transition-all duration-700 group-hover:scale-102"
                      referrerPolicy="no-referrer"
                    />
                    
                    {/* Glowing Tech Stack Badges on image overlay */}
                    <div className="absolute top-4 right-4 flex gap-1.5 z-10">
                      <span className="text-[8px] font-mono uppercase bg-black/75 border border-white/10 px-2 py-0.5 rounded text-primary flex items-center gap-1 font-semibold">
                        <Sparkles size={8} className="text-primary animate-pulse" />
                        FLAGSHIP
                      </span>
                    </div>

                    {/* Left corner Category bar */}
                    <div className="absolute bottom-4 left-4 bg-black/75 backdrop-blur-md border border-white/10 px-3 py-1 rounded-full text-[9px] font-mono tracking-widest text-white/70 uppercase">
                      AI ORCHESTRATOR
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Miniature Gallery Dots/Switches */}
              <div className="flex items-center justify-center lg:justify-start gap-3">
                {PROJECTS[0].images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImageIdx({ ...activeImageIdx, atlasai: idx })}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      activeImageIdx['atlasai'] === idx 
                        ? 'w-8 bg-primary' 
                        : 'w-2 bg-white/15 hover:bg-white/30'
                    }`}
                    title={`View slide ${idx + 1}`}
                  />
                ))}
              </div>
            </div>

            {/* Right: Flagship Description (5 Columns) */}
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Trophy size={14} className="text-primary" />
                  <span className="text-[10px] font-heading font-semibold uppercase tracking-[0.25em] text-primary">
                    Flagship Core Product
                  </span>
                </div>
                <h3 className="font-heading font-bold text-3xl sm:text-4xl text-white uppercase tracking-tight">
                  {PROJECTS[0].name}
                </h3>
                <p className="font-heading text-xs text-accent uppercase tracking-widest font-semibold">
                  {PROJECTS[0].tagline}
                </p>
              </div>

              <p className="text-xs sm:text-sm text-muted leading-relaxed font-light">
                {PROJECTS[0].description}
              </p>

              {/* Highlight Features list */}
              <div className="space-y-2.5 py-4 border-t border-b border-white/5">
                {PROJECTS[0].features.slice(0, 3).map((feat, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <span className="font-mono text-[10px] text-primary font-bold">0{idx+1}</span>
                    <span className="text-xs text-white/80 font-light">{feat}</span>
                  </div>
                ))}
              </div>

              {/* Technology Badges */}
              <div className="flex flex-wrap gap-1.5">
                {PROJECTS[0].techStack.map((tech) => (
                  <span
                    key={tech}
                    className="text-[10px] font-mono bg-white/[0.02] border border-white/5 px-2.5 py-1 rounded text-white/70"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* CTA Panel */}
              <div className="flex items-center gap-4 pt-4">
                <button
                  id="atlas-ai-case-study"
                  onClick={() => handleOpenCaseStudy(PROJECTS[0])}
                  className="px-6 py-3 rounded-full bg-white text-black font-heading font-semibold text-[10px] tracking-widest uppercase hover:bg-primary hover:text-white transition-all flex items-center gap-2 hover-shine shadow-md"
                >
                  View Case Study
                  <ArrowRight size={12} />
                </button>

                <div className="flex gap-2">
                  {PROJECTS[0].github && (
                    <a
                      href={PROJECTS[0].github}
                      target="_blank"
                      rel="noreferrer"
                      className="p-3 rounded-full bg-white/[0.03] border border-white/5 text-white/70 hover:text-white hover:bg-white/10 transition-all"
                      title="GitHub Repository"
                    >
                      <Github size={14} />
                    </a>
                  )}
                  {PROJECTS[0].live && (
                    <a
                      href={PROJECTS[0].live}
                      target="_blank"
                      rel="noreferrer"
                      className="p-3 rounded-full bg-white/[0.03] border border-white/5 text-white/70 hover:text-white hover:bg-white/10 transition-all"
                      title="Live Demonstration"
                    >
                      <ExternalLink size={14} />
                    </a>
                  )}
                </div>
              </div>
            </div>

          </div>

          {/* 2. IRONPULSE (LUXURY HEALTH PRODUCT) */}
          <div id="project-ironpulse" className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left: Description Content (5 Columns) */}
            <div className="lg:col-span-5 space-y-6 order-last lg:order-first">
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Cpu size={14} className="text-secondary" />
                  <span className="text-[10px] font-heading font-semibold uppercase tracking-[0.25em] text-secondary">
                    LUXURY HEALTH PLATFORM
                  </span>
                </div>
                <h3 className="font-heading font-bold text-3xl text-white uppercase tracking-tight">
                  {PROJECTS[1].name}
                </h3>
                <p className="font-heading text-xs text-[#FF4F8C] uppercase tracking-widest font-semibold">
                  {PROJECTS[1].tagline}
                </p>
              </div>

              <p className="text-xs sm:text-sm text-muted leading-relaxed font-light">
                {PROJECTS[1].description}
              </p>

              {/* Highlight Features list */}
              <div className="space-y-2.5 py-4 border-t border-b border-white/5">
                {PROJECTS[1].features.slice(0, 3).map((feat, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <span className="font-mono text-[10px] text-secondary font-bold">0{idx+1}</span>
                    <span className="text-xs text-white/80 font-light">{feat}</span>
                  </div>
                ))}
              </div>

              {/* Technology Badges */}
              <div className="flex flex-wrap gap-1.5">
                {PROJECTS[1].techStack.map((tech) => (
                  <span
                    key={tech}
                    className="text-[10px] font-mono bg-white/[0.02] border border-white/5 px-2.5 py-1 rounded text-white/70"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* CTA Panel */}
              <div className="flex items-center gap-4 pt-4">
                <button
                  id="ironpulse-case-study"
                  onClick={() => handleOpenCaseStudy(PROJECTS[1])}
                  className="px-6 py-3 rounded-full bg-white text-black font-heading font-semibold text-[10px] tracking-widest uppercase hover:bg-secondary hover:text-white transition-all flex items-center gap-2 hover-shine shadow-md"
                >
                  View Case Study
                  <ArrowRight size={12} />
                </button>

                <div className="flex gap-2">
                  {PROJECTS[1].github && (
                    <a
                      href={PROJECTS[1].github}
                      target="_blank"
                      rel="noreferrer"
                      className="p-3 rounded-full bg-white/[0.03] border border-white/5 text-white/70 hover:text-white hover:bg-white/10 transition-all"
                      title="GitHub Repository"
                    >
                      <Github size={14} />
                    </a>
                  )}
                  {PROJECTS[1].live && (
                    <a
                      href={PROJECTS[1].live}
                      target="_blank"
                      rel="noreferrer"
                      className="p-3 rounded-full bg-white/[0.03] border border-white/5 text-white/70 hover:text-white hover:bg-white/10 transition-all"
                      title="Live Demonstration"
                    >
                      <ExternalLink size={14} />
                    </a>
                  )}
                </div>
              </div>
            </div>

            {/* Right: Presentation Frame (7 Columns) */}
            <div className="lg:col-span-7">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.8 }}
                className="group relative rounded-2xl overflow-hidden aspect-video border border-white/5 bg-surface cursor-pointer shadow-xl hover-shine"
                onClick={() => handleOpenCaseStudy(PROJECTS[1])}
              >
                {/* Background image zoom on hover */}
                <img
                  src={PROJECTS[1].image}
                  alt="IronPulse Interface"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/20 to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-500" />
                
                {/* Visual Accent Box */}
                <div className="absolute bottom-6 left-6 right-6 p-5 rounded-xl bg-black/60 backdrop-blur-md border border-white/10 flex items-center justify-between">
                  <div>
                    <p className="text-[10px] font-mono uppercase text-secondary font-bold tracking-widest mb-1">
                      Athletic Tracking companion
                    </p>
                    <h4 className="font-heading font-bold text-sm text-white">
                      IronPulse Visual Suite
                    </h4>
                  </div>
                  <span className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/80 group-hover:bg-secondary group-hover:text-white transition-colors">
                    <ArrowRight size={14} />
                  </span>
                </div>
              </motion.div>
            </div>

          </div>

          {/* 3. CIPHERGUARD (CYBERSECURITY ANALYZER) */}
          <div id="project-cipherguard" className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left: Presentation Frame with dark neon details (7 Columns) */}
            <div className="lg:col-span-7 space-y-4">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.8 }}
                className="relative rounded-2xl glass-panel p-1 border-white/10 shadow-lg hover:shadow-[0_0_35px_rgba(34,211,238,0.15)] transition-shadow duration-500 overflow-hidden group cursor-pointer"
                onClick={() => handleOpenCaseStudy(PROJECTS[2])}
              >
                {/* Image panel with cyan/blue accents */}
                <div className="relative aspect-video rounded-xl overflow-hidden bg-bg">
                  <img
                    src={PROJECTS[2].image}
                    alt="CipherGuard Interface"
                    className="w-full h-full object-cover opacity-85 group-hover:scale-103 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Fake glowing cyber layout wires overlay */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-accent/15 via-transparent to-secondary/15 pointer-events-none" />
                  
                  {/* Top Header Grid */}
                  <div className="absolute top-4 left-4 right-4 flex justify-between items-center z-10">
                    <span className="text-[9px] font-mono tracking-widest bg-black/80 border border-[#22D3EE]/30 px-3 py-1 rounded text-[#22D3EE] font-semibold flex items-center gap-1.5 shadow-md">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#22D3EE] animate-ping" />
                      SECURE TERMINAL ACTIVE
                    </span>
                    <span className="text-[9px] font-mono text-white/55 bg-black/80 px-2.5 py-1 rounded border border-white/10">
                      PORT_GRID_ONLINE
                    </span>
                  </div>

                  {/* Bottom overlay statistics */}
                  <div className="absolute bottom-4 left-4 right-4 bg-black/80 backdrop-blur-md border border-white/10 p-4 rounded-lg flex justify-between items-center">
                    <div className="space-y-1">
                      <span className="text-[8px] font-mono text-white/40 uppercase tracking-widest block">Core Port Sensor</span>
                      <span className="text-xs text-white font-heading font-medium">Diagnostic Sequence Initiated</span>
                    </div>
                    <div className="flex gap-4">
                      <div className="text-right">
                        <span className="text-[8px] font-mono text-white/40 block">Threat Level</span>
                        <span className="text-xs text-[#EF4444] font-mono font-bold">CRITICAL_STAG</span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Right: Description Content (5 Columns) */}
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Shield size={14} className="text-accent" />
                  <span className="text-[10px] font-heading font-semibold uppercase tracking-[0.25em] text-accent">
                    CYBERSECURITY SYSTEM
                  </span>
                </div>
                <h3 className="font-heading font-bold text-3xl text-white uppercase tracking-tight">
                  {PROJECTS[2].name}
                </h3>
                <p className="font-heading text-xs text-primary uppercase tracking-widest font-semibold">
                  {PROJECTS[2].tagline}
                </p>
              </div>

              <p className="text-xs sm:text-sm text-muted leading-relaxed font-light">
                {PROJECTS[2].description}
              </p>

              {/* Highlight Features list */}
              <div className="space-y-2.5 py-4 border-t border-b border-white/5">
                {PROJECTS[2].features.slice(0, 3).map((feat, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <span className="font-mono text-[10px] text-accent font-bold">0{idx+1}</span>
                    <span className="text-xs text-white/80 font-light">{feat}</span>
                  </div>
                ))}
              </div>

              {/* Technology Badges */}
              <div className="flex flex-wrap gap-1.5">
                {PROJECTS[2].techStack.map((tech) => (
                  <span
                    key={tech}
                    className="text-[10px] font-mono bg-white/[0.02] border border-white/5 px-2.5 py-1 rounded text-white/70"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* CTA Panel */}
              <div className="flex items-center gap-4 pt-4">
                <button
                  id="cipherguard-case-study"
                  onClick={() => handleOpenCaseStudy(PROJECTS[2])}
                  className="px-6 py-3 rounded-full bg-white text-black font-heading font-semibold text-[10px] tracking-widest uppercase hover:bg-accent hover:text-white transition-all flex items-center gap-2 hover-shine shadow-md"
                >
                  View Case Study
                  <ArrowRight size={12} />
                </button>

                <div className="flex gap-2">
                  {PROJECTS[2].github && (
                    <a
                      href={PROJECTS[2].github}
                      target="_blank"
                      rel="noreferrer"
                      className="p-3 rounded-full bg-white/[0.03] border border-white/5 text-white/70 hover:text-white hover:bg-white/10 transition-all"
                      title="GitHub Repository"
                    >
                      <Github size={14} />
                    </a>
                  )}
                  {PROJECTS[2].live && (
                    <a
                      href={PROJECTS[2].live}
                      target="_blank"
                      rel="noreferrer"
                      className="p-3 rounded-full bg-white/[0.03] border border-white/5 text-white/70 hover:text-white hover:bg-white/10 transition-all"
                      title="Live Demonstration"
                    >
                      <ExternalLink size={14} />
                    </a>
                  )}
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>

      {/* Slide overlay for active Case Study details */}
      <AnimatePresence>
        {selectedProject && (
          <CaseStudyModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
            onNextProject={handleNextProject}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
