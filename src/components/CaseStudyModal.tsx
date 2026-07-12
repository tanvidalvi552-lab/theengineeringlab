import { useEffect } from 'react';
import { X, Github, ExternalLink, ArrowRight, ArrowLeft, Terminal, LayoutGrid, CheckCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { Project } from '../types';

interface CaseStudyModalProps {
  project: Project;
  onClose: () => void;
  onNextProject?: () => void;
}

export default function CaseStudyModal({ project, onClose, onNextProject }: CaseStudyModalProps) {
  // Prevent background scrolling when open
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  return (
    <motion.div
      id="case-study-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-bg overflow-y-auto"
    >
      {/* Background grid overlay */}
      <div className="absolute inset-0 grid-overlay opacity-50 pointer-events-none" />

      {/* Floating Header */}
      <div className="sticky top-0 z-50 bg-bg/75 backdrop-blur-md border-b border-white/5 py-4 px-6 sm:px-12 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <Terminal size={14} className="text-primary" />
          <span className="text-[10px] font-heading font-bold uppercase tracking-[0.25em] text-white/50">
            Case Study: {project.name}
          </span>
        </div>
        <button
          id="close-case-study-btn"
          onClick={onClose}
          className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 text-white/80 hover:text-white transition-all text-xs font-heading tracking-wider uppercase"
        >
          <X size={14} />
          Close
        </button>
      </div>

      {/* Hero Section */}
      <div className="relative min-h-[60vh] flex flex-col justify-end py-16 px-6 sm:px-12 lg:px-24 overflow-hidden border-b border-white/5">
        <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/40 to-transparent z-10" />
        {/* Full screen background display image */}
        <img
          src={project.image}
          alt={project.name}
          className="absolute inset-0 w-full h-full object-cover opacity-25"
          referrerPolicy="no-referrer"
        />

        <div className="relative z-20 max-w-5xl">
          <span className="inline-block px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[9px] font-heading uppercase tracking-widest text-accent mb-4">
            {project.category}
          </span>
          <h1 className="font-heading font-bold text-4xl sm:text-6xl md:text-7xl uppercase tracking-tight text-white mb-4">
            {project.name}
          </h1>
          <p className="font-heading text-lg sm:text-xl text-primary font-medium max-w-3xl mb-8">
            {project.tagline}
          </p>

          {/* Quick Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-8 border-t border-white/10">
            <div>
              <p className="text-[10px] uppercase tracking-widest text-white/40 mb-1">Role</p>
              <p className="text-sm font-semibold text-white">Lead Engineer & Designer</p>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-widest text-white/40 mb-1">Timeframe</p>
              <p className="text-sm font-semibold text-white">4 Weeks (2025)</p>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-widest text-white/40 mb-1">Codebase</p>
              <p className="text-sm font-semibold text-white">TypeScript / React</p>
            </div>
            <div className="flex gap-4">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-white/70 hover:text-white transition-colors"
                >
                  <Github size={18} />
                </a>
              )}
              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-white/70 hover:text-white transition-colors"
                >
                  <ExternalLink size={18} />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main Study Content */}
      <div className="max-w-7xl mx-auto px-6 sm:px-12 py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          
          {/* Sticky Left Info Sidebar */}
          <div className="lg:col-span-4 lg:sticky lg:top-24 h-fit space-y-8 order-last lg:order-first">
            <div className="rounded-2xl glass-panel p-6 space-y-6">
              <div className="flex items-center gap-2 pb-4 border-b border-white/5">
                <LayoutGrid size={16} className="text-primary" />
                <h3 className="font-heading font-bold text-sm uppercase tracking-wider text-white">
                  System Blueprint
                </h3>
              </div>

              <div>
                <h4 className="text-[10px] uppercase tracking-widest text-white/40 mb-2">Primary Core</h4>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs font-mono bg-white/[0.03] border border-white/5 px-2.5 py-1 rounded-md text-white/80"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-[10px] uppercase tracking-widest text-white/40 mb-2">Scope of delivery</h4>
                <ul className="space-y-2 text-xs text-muted font-light">
                  <li className="flex items-center gap-2">
                    <CheckCircle size={12} className="text-accent" />
                    High-Fidelity Visual Architecture
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle size={12} className="text-accent" />
                    State Pipeline Synchronization
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle size={12} className="text-accent" />
                    Micro-interaction Performance Tuner
                  </li>
                </ul>
              </div>

              <div className="pt-4 border-t border-white/5 space-y-3">
                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full flex items-center justify-between px-4 py-3 rounded-xl bg-primary hover:bg-primary/90 text-white font-heading font-semibold text-xs tracking-wider uppercase transition-colors"
                  >
                    Launch Live Platform
                    <ExternalLink size={14} />
                  </a>
                )}
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full flex items-center justify-between px-4 py-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 text-white font-heading font-semibold text-xs tracking-wider uppercase transition-colors"
                  >
                    Inspect Repository
                    <Github size={14} />
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* Right Chronological Breakdown Case Study */}
          <div className="lg:col-span-8 space-y-16">
            
            {/* Overview */}
            <section className="space-y-4">
              <h3 className="font-heading font-bold text-xs uppercase tracking-[0.25em] text-primary">
                01 / Project Overview
              </h3>
              <p className="text-base sm:text-lg text-white/90 leading-relaxed font-light">
                {project.caseStudy.overview}
              </p>
              <div className="p-6 rounded-xl bg-white/[0.02] border border-white/5 mt-6">
                <h4 className="font-heading font-bold text-xs uppercase tracking-widest text-white mb-2">
                  The Primary Goal
                </h4>
                <p className="text-xs sm:text-sm text-muted leading-relaxed font-light">
                  {project.longDescription}
                </p>
              </div>
            </section>

            {/* Problem Statement */}
            <section className="space-y-4">
              <h3 className="font-heading font-bold text-xs uppercase tracking-[0.25em] text-secondary">
                02 / The Core Problem
              </h3>
              <p className="text-sm sm:text-base text-muted leading-relaxed font-light">
                {project.caseStudy.problem}
              </p>
            </section>

            {/* Research */}
            <section className="space-y-4">
              <h3 className="font-heading font-bold text-xs uppercase tracking-[0.25em] text-accent">
                03 / Insight &amp; Research
              </h3>
              <p className="text-sm sm:text-base text-muted leading-relaxed font-light">
                {project.caseStudy.research}
              </p>
            </section>

            {/* Design Process */}
            <section className="space-y-4">
              <h3 className="font-heading font-bold text-xs uppercase tracking-[0.25em] text-white">
                04 / UI &amp; Design Process
              </h3>
              <p className="text-sm sm:text-base text-muted leading-relaxed font-light">
                {project.caseStudy.designProcess}
              </p>
              {/* Wireframe Showcase */}
              <div className="grid grid-cols-2 gap-4 pt-4">
                <div className="aspect-video bg-white/[0.02] border border-white/5 rounded-xl flex flex-col items-center justify-center p-4">
                  <span className="text-[10px] font-mono text-white/30 uppercase tracking-widest mb-1">
                    Layout Frame A
                  </span>
                  <span className="text-xs text-white/60 text-center font-heading">
                    Glass Content Cards
                  </span>
                </div>
                <div className="aspect-video bg-white/[0.02] border border-white/5 rounded-xl flex flex-col items-center justify-center p-4">
                  <span className="text-[10px] font-mono text-white/30 uppercase tracking-widest mb-1">
                    Layout Frame B
                  </span>
                  <span className="text-xs text-white/60 text-center font-heading">
                    Telemetry Grid Spans
                  </span>
                </div>
              </div>
            </section>

            {/* Development */}
            <section className="space-y-4">
              <h3 className="font-heading font-bold text-xs uppercase tracking-[0.25em] text-primary">
                05 / Production Engineering
              </h3>
              <p className="text-sm sm:text-base text-muted leading-relaxed font-light">
                {project.caseStudy.development}
              </p>
            </section>

            {/* Challenges */}
            <section className="space-y-4">
              <h3 className="font-heading font-bold text-xs uppercase tracking-[0.25em] text-secondary">
                06 / Engineering Challenges
              </h3>
              <p className="text-sm sm:text-base text-muted leading-relaxed font-light">
                {project.caseStudy.challenges}
              </p>
              <div className="p-5 rounded-xl bg-red-500/5 border border-red-500/10 text-xs text-red-200 leading-relaxed font-light">
                <strong className="text-red-300 font-semibold block mb-1">Bottleneck Overcome:</strong>
                {project.challenges}
              </div>
            </section>

            {/* Key Features */}
            <section className="space-y-6">
              <h3 className="font-heading font-bold text-xs uppercase tracking-[0.25em] text-accent">
                07 / Platform Capabilities
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {project.features.map((feat, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-xl bg-white/[0.02] border border-white/5 flex gap-3 items-start"
                  >
                    <span className="font-mono text-xs text-primary font-bold">0{idx + 1}</span>
                    <p className="text-xs sm:text-sm text-white/90 font-light">{feat}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Gallery */}
            <section className="space-y-4">
              <h3 className="font-heading font-bold text-xs uppercase tracking-[0.25em] text-white">
                08 / Production Gallery
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {project.images.map((img, idx) => (
                  <div key={idx} className="group relative rounded-xl overflow-hidden border border-white/5 aspect-video bg-surface">
                    <img
                      src={img}
                      alt={`Showcase ${idx + 1}`}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                ))}
              </div>
            </section>

            {/* What I Learned */}
            <section className="space-y-4">
              <h3 className="font-heading font-bold text-xs uppercase tracking-[0.25em] text-primary">
                09 / Takeaways &amp; Retrospective
              </h3>
              <p className="text-sm sm:text-base text-muted leading-relaxed font-light">
                {project.caseStudy.whatILearned}
              </p>
            </section>

            {/* Case Study Next Project Footer Trigger */}
            {onNextProject && (
              <div className="pt-12 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-6">
                <button
                  onClick={onClose}
                  className="flex items-center gap-2 text-white/60 hover:text-white transition-colors text-xs font-heading uppercase tracking-wider"
                >
                  <ArrowLeft size={14} />
                  Back to HQ
                </button>
                <button
                  onClick={onNextProject}
                  className="flex items-center gap-2 px-6 py-4 rounded-full bg-white text-black hover:bg-primary hover:text-white transition-all text-xs font-heading font-semibold uppercase tracking-widest hover-shine shadow-lg"
                >
                  Explore Next Project
                  <ArrowRight size={14} />
                </button>
              </div>
            )}

          </div>

        </div>
      </div>
    </motion.div>
  );
}
