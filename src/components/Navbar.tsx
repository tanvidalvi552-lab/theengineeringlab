import { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight, LogOut, LogIn, User } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useAuth } from '../context/AuthContext';


interface NavbarProps {
  onOpenContact: () => void;
}

export default function Navbar({ onOpenContact }: NavbarProps) {
  const { user, logout } = useAuth();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      // Simple active section detector
      const sections = ['hero', 'about', 'projects', 'stack', 'journey', 'beliefs'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const menuItems = [
    { label: 'HOME', id: 'hero', num: '01' },
    { label: 'PHILOSOPHY', id: 'about', num: '02' },
    { label: 'PROJECTS', id: 'projects', num: '03' },
    { label: 'TECH STACK', id: 'stack', num: '04' },
    { label: 'JOURNEY', id: 'journey', num: '05' },
    { label: 'BELIEFS', id: 'beliefs', num: '06' },
  ];

  return (
    <>
      <header
        id="navbar-header"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'py-4 bg-bg/80 backdrop-blur-md border-b border-white/5'
            : 'py-6 bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <div 
            onClick={() => scrollToSection('hero')} 
            className="flex items-center gap-3 cursor-pointer group select-none"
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

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-4">
            <div className="flex items-center gap-5 bg-white/[0.02] border border-white/5 px-5 py-2 rounded-full backdrop-blur-md">
              {menuItems.map((item) => (
                <button
                  key={item.id}
                  id={`nav-link-${item.id}`}
                  onClick={() => scrollToSection(item.id)}
                  className={`text-[10px] uppercase font-heading tracking-[0.15em] transition-all relative py-1 flex items-center gap-1.5 ${
                    activeSection === item.id
                      ? 'text-accent font-bold'
                      : 'text-white/50 hover:text-white'
                  }`}
                >
                  <span className="text-[8px] font-mono text-white/30">{item.num}</span>
                  <span>{item.label}</span>
                  {activeSection === item.id && (
                    <motion.span
                      layoutId="activeNavIndicator"
                      className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-accent rounded-full"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>
              ))}
            </div>

            {user ? (
              <div className="flex items-center gap-2.5 bg-white/[0.02] border border-white/5 px-3 py-1.5 rounded-lg backdrop-blur-md hover:border-accent/20 transition-all">
                {user.photoURL ? (
                  <img 
                    src={user.photoURL} 
                    alt={user.displayName || "User"} 
                    className="w-6 h-6 rounded-md border border-white/10" 
                    referrerPolicy="no-referrer" 
                  />
                ) : (
                  <div className="w-6 h-6 rounded-md bg-accent/10 border border-accent/20 text-accent flex items-center justify-center font-mono text-[10px] font-bold">
                    {(user.displayName || user.email || "?")[0].toUpperCase()}
                  </div>
                )}
                <div className="flex flex-col text-left max-w-[85px]">
                  <span className="text-[9px] font-mono font-bold truncate leading-none text-white/90">
                    {user.displayName || user.email?.split("@")[0]}
                  </span>
                  <span className="text-[6.5px] font-mono text-accent tracking-widest leading-none mt-1 uppercase">AUTH NODE</span>
                </div>
                <button
                  onClick={logout}
                  title="Disconnect access node"
                  className="p-1 text-white/30 hover:text-red-400 transition-colors ml-1.5"
                >
                  <LogOut size={12} />
                </button>
              </div>
            ) : (
              <button
                onClick={logout}
                title="Log in to authenticate"
                className="flex items-center gap-1.5 text-[9px] uppercase font-mono tracking-widest text-accent border border-accent/20 hover:border-accent hover:bg-accent/5 px-3 py-2 rounded-lg transition-all"
              >
                <LogIn size={11} />
                <span>Sign In</span>
              </button>
            )}

            <button
              id="nav-cta-desktop"
              onClick={onOpenContact}
              className="text-[10px] uppercase font-heading tracking-widest text-black bg-white hover:bg-accent hover:text-black px-5 py-3 rounded-lg font-semibold transition-all duration-300 flex items-center gap-2 hover-shine shadow-[0_4px_20px_rgba(34,211,238,0.15)]"
            >
              Let's Build Together
              <ArrowUpRight size={14} />
            </button>
          </nav>

          {/* Mobile Menu Btn */}
          <div className="lg:hidden flex items-center gap-4">
            <button
              id="mobile-nav-cta"
              onClick={onOpenContact}
              className="text-[10px] uppercase font-heading tracking-widest text-black bg-white px-3.5 py-2 rounded-full font-semibold"
            >
              Contact
            </button>
            <button
              id="mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-1 text-white/80 hover:text-white transition-colors"
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Nav Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-menu-overlay"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 lg:hidden bg-bg/95 backdrop-blur-lg pt-28 px-6 flex flex-col justify-between pb-12 border-b border-white/5"
          >
            <div className="flex flex-col gap-6">
              {menuItems.map((item, idx) => (
                <motion.button
                  key={item.id}
                  id={`mobile-nav-link-${item.id}`}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  onClick={() => scrollToSection(item.id)}
                  className={`text-left text-2xl font-heading tracking-wide uppercase py-2 border-b border-white/5 flex items-center justify-between ${
                    activeSection === item.id ? 'text-accent font-bold' : 'text-white/70'
                  }`}
                >
                  <span>{item.label}</span>
                  <span className="text-xs text-white/30 font-mono">0{idx + 1}</span>
                </motion.button>
              ))}

              {user && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-3 bg-white/[0.02] border border-white/5 p-4 rounded-xl mt-4"
                >
                  {user.photoURL ? (
                    <img 
                      src={user.photoURL} 
                      alt={user.displayName || "User"} 
                      className="w-9 h-9 rounded-md border border-white/10" 
                      referrerPolicy="no-referrer" 
                    />
                  ) : (
                    <div className="w-9 h-9 rounded-md bg-accent/10 border border-accent/20 text-accent flex items-center justify-center font-mono font-bold text-sm">
                      {(user.displayName || user.email || "?")[0].toUpperCase()}
                    </div>
                  )}
                  <div className="flex-1 text-left">
                    <p className="text-xs font-mono font-bold text-white">{user.displayName || user.email?.split("@")[0]}</p>
                    <p className="text-[10px] font-mono text-white/40">{user.email}</p>
                  </div>
                  <button
                    onClick={logout}
                    className="px-3 py-1.5 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-[10px] font-mono uppercase tracking-widest font-semibold"
                  >
                    Disconnect
                  </button>
                </motion.div>
              )}
            </div>

            <div className="flex flex-col gap-4">
              <button
                id="mobile-menu-cta"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenContact();
                }}
                className="w-full text-center text-xs uppercase font-heading tracking-widest text-black bg-white py-4 rounded-full font-semibold transition-all hover:bg-accent hover:text-black"
              >
                Let's Build Together
              </button>
              <p className="text-center text-[10px] text-white/30 tracking-[0.2em] font-heading uppercase">
                THE ENGINEERING LAB HQ
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
