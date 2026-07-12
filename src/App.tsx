import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import TechStack from './components/TechStack';
import Journey from './components/Journey';
import Beliefs from './components/Beliefs';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CommandPalette from './components/CommandPalette';
import Login from './components/Login';
import { useAuth } from './context/AuthContext';

export default function App() {
  const { user, loading, guestMode } = useAuth();
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
  const [activeProjectId, setActiveProjectId] = useState<string | null>(null);

  const handleScrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleScrollToContact = () => {
    handleScrollToSection('contact');
  };

  const handleScrollViewWork = () => {
    handleScrollToSection('projects');
  };

  if (loading) {
    return (
      <div className="min-h-screen w-full bg-black flex flex-col items-center justify-center text-white font-mono select-none">
        <div className="w-10 h-10 border-2 border-accent border-t-transparent rounded-full animate-spin mb-5" />
        <div className="text-[10px] uppercase tracking-[0.25em] text-white/50">INITIALIZING SECURE ACCESS NODE...</div>
      </div>
    );
  }

  if (!user && !guestMode) {
    return <Login />;
  }

  return (
    <div className="relative min-h-screen w-full bg-bg text-white selection:bg-primary/30 selection:text-white overflow-hidden">
      
      {/* Decorative radial highlights shared globally */}
      <div className="absolute top-[10vh] left-[5vw] w-[40vw] h-[40vw] rounded-full bg-primary/2 pointer-events-none blur-[140px]" />
      <div className="absolute top-[80vh] right-[10vw] w-[35vw] h-[35vw] rounded-full bg-secondary/2 pointer-events-none blur-[150px]" />
      
      {/* Sticky Premium Navbar */}
      <Navbar onOpenContact={handleScrollToContact} />

      {/* Main Sections flow */}
      <main>
        
        {/* Full-Screen Landing Hero */}
        <Hero 
          onViewWork={handleScrollViewWork} 
          onOpenContact={handleScrollToContact} 
          onOpenCommandPalette={() => setIsCommandPaletteOpen(true)}
        />

        {/* 3 Core Philosophy Cards */}
        <About />

        {/* Highlight Showcase Projects with slide-in details */}
        <Projects 
          activeProjectId={activeProjectId}
          onClearActiveProjectId={() => setActiveProjectId(null)}
        />

        {/* Interactive Wall of tech skills with detailed glows */}
        <TechStack />

        {/* Dynamic Story timeline from 2025 onwards */}
        <Journey />

        {/* Centered beliefs cards */}
        <Beliefs />

        {/* Complete proposal submission contact channel */}
        <Contact />

      </main>

      {/* Floating Command Palette (Press "/" to trigger) */}
      <CommandPalette 
        isOpen={isCommandPaletteOpen}
        onClose={() => setIsCommandPaletteOpen(false)}
        onSelectProject={(id) => {
          setActiveProjectId(id);
          handleScrollViewWork();
        }}
        onScrollToSection={handleScrollToSection}
      />

      {/* Footer containing global grid overlays and airplane animation */}
      <Footer />

    </div>
  );
}
