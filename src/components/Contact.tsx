import { useState, useEffect, FormEvent } from 'react';
import { Mail, Github, Send, CheckCircle, ArrowRight, ShieldCheck, Lock, LogIn } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useAuth } from '../context/AuthContext';
import { db, collection, addDoc, serverTimestamp } from '../lib/firebase';

export default function Contact() {
  const { user, setGuestMode } = useAuth();
  
  const [formData, setFormData] = useState({ 
    name: user?.displayName || user?.email?.split('@')[0] || '', 
    email: user?.email || '', 
    message: '' 
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Synchronize form profile parameters with authenticated user state
  useEffect(() => {
    if (user) {
      setFormData(prev => ({
        ...prev,
        name: user.displayName || user.email?.split('@')[0] || 'User',
        email: user.email || ''
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        name: '',
        email: ''
      }));
    }
  }, [user]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    
    const nameToSubmit = user ? (user.displayName || user.email?.split('@')[0] || 'User') : formData.name;
    const emailToSubmit = user ? (user.email || '') : formData.email;
    
    if (!nameToSubmit || !emailToSubmit || !formData.message) {
      setErrorMessage("Please write a message to transmit.");
      return;
    }

    setIsSubmitting(true);
    setErrorMessage(null);

    const payload = {
      name: nameToSubmit,
      email: emailToSubmit,
      message: formData.message
    };

    try {
      // 1. Submit to API backend (for email delivery)
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        // 2. Persist in Firestore for historical records
        try {
          await addDoc(collection(db, "contacts"), {
            name: nameToSubmit,
            email: emailToSubmit,
            message: formData.message,
            timestamp: serverTimestamp(),
            uid: user ? user.uid : "guest"
          });
          console.log("[Firestore] Contact proposal archived");
        } catch (fsErr) {
          console.error("[Firestore] Failed to archive message:", fsErr);
        }

        setIsSuccess(true);
        setFormData(prev => ({ ...prev, message: '' }));
      } else {
        setErrorMessage(data.error || 'Failed to transmit your parameters.');
      }
    } catch (err: any) {
      console.error('Submission error:', err);
      setErrorMessage('A network transmission error occurred. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="relative py-32 bg-bg px-6 overflow-hidden border-t border-white/5">
      {/* Background soft ambient flares */}
      <div className="absolute top-[20%] right-[-10%] w-[450px] h-[450px] bg-primary/5 rounded-full blur-[110px] pointer-events-none animate-pulse" />
      <div className="absolute bottom-[10%] left-[-10%] w-[450px] h-[450px] bg-secondary/5 rounded-full blur-[110px] pointer-events-none animate-pulse" />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Left Column: Headlines & Links (5 Columns) */}
          <div className="lg:col-span-5 space-y-8 text-center lg:text-left">
            <div className="space-y-4">
              <span className="text-[10px] tracking-[0.3em] font-heading font-semibold text-primary uppercase block">
                Initiate Project &bull; Get in Touch
              </span>
              <h2 className="font-heading font-bold text-4xl sm:text-6xl text-white uppercase tracking-tight leading-[1.1]">
                Have an idea? <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-secondary to-accent">
                  Let's build something
                </span> <br />
                people won't forget.
              </h2>
            </div>

            <p className="text-xs sm:text-sm text-muted leading-relaxed font-light max-w-md mx-auto lg:mx-0">
              Drop a transmission with your project parameters, and let&rsquo;s engineer high-end digital products with modern startups.
            </p>

            {/* Social Channels / Direct Transmissions */}
            <div className="space-y-4 pt-6 border-t border-white/5 max-w-sm mx-auto lg:mx-0">
              <h3 className="text-[10px] uppercase tracking-widest text-white/40 font-heading">
                Direct Channels
              </h3>
              
              <div className="space-y-3">
                <a
                  href="mailto:tanvidalvi552@gmail.com"
                  className="flex items-center gap-3 p-3.5 rounded-xl bg-white/[0.02] border border-white/5 hover:border-primary/30 text-white/70 hover:text-white transition-all group"
                >
                  <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary group-hover:scale-105 transition-transform">
                    <Mail size={14} />
                  </div>
                  <div className="text-left">
                    <p className="text-[9px] uppercase tracking-widest text-white/40 font-mono">Secure Email</p>
                    <p className="text-xs font-mono font-medium">tanvidalvi552@gmail.com</p>
                  </div>
                </a>

                <a
                  href="https://github.com/tanvidalvi552-lab"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 p-3.5 rounded-xl bg-white/[0.02] border border-white/5 hover:border-accent/30 text-white/70 hover:text-white transition-all group"
                >
                  <div className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center text-accent group-hover:scale-105 transition-transform">
                    <Github size={14} />
                  </div>
                  <div className="text-left">
                    <p className="text-[9px] uppercase tracking-widest text-white/40 font-mono">Code Repository</p>
                    <p className="text-xs font-mono font-medium">github.com/tanvidalvi552-lab</p>
                  </div>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form (7 Columns) */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl glass-panel p-8 sm:p-10 relative">
              <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />

              <AnimatePresence mode="wait">
                {!user ? (
                  <motion.div
                    key="login-prompt"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="text-center py-8 space-y-6 flex flex-col items-center select-none"
                  >
                    <div className="w-12 h-12 rounded-xl bg-accent/5 border border-accent/15 flex items-center justify-center text-accent animate-pulse mb-1 shadow-[0_0_15px_rgba(34,211,238,0.05)]">
                      <Lock size={18} />
                    </div>
                    <div className="space-y-2">
                      <h3 className="font-heading font-bold text-sm text-white uppercase tracking-widest">
                        SECURE SESSION REQUIRED
                      </h3>
                      <p className="text-[10px] text-white/55 max-w-sm mx-auto leading-relaxed font-mono">
                        To submit proposal parameters or collaborate, please establish an authentication link. This secures communication channels and prevents spam.
                      </p>
                    </div>
                    <button
                      onClick={() => setGuestMode(false)}
                      className="px-6 py-3 rounded-lg bg-white hover:bg-accent text-black hover:text-black font-heading font-extrabold text-[10px] tracking-widest uppercase transition-all flex items-center gap-2 shadow-[0_4px_15px_rgba(255,255,255,0.05)]"
                    >
                      <LogIn size={13} />
                      CONNECT SECURE NODE
                    </button>
                  </motion.div>
                ) : !isSuccess ? (
                  <motion.form
                    key="contact-form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="space-y-6"
                  >
                    {/* Authenticated Account Badge */}
                    <div className="p-4 rounded-xl bg-white/[0.01] border border-white/5 flex items-center justify-between gap-4">
                      <div className="flex items-center gap-3">
                        {user.photoURL ? (
                          <img 
                            src={user.photoURL} 
                            alt={user.displayName || "User"} 
                            className="w-10 h-10 rounded-lg border border-white/10 shrink-0" 
                            referrerPolicy="no-referrer" 
                          />
                        ) : (
                          <div className="w-10 h-10 rounded-lg bg-accent/10 border border-accent/20 text-accent flex items-center justify-center font-mono font-bold text-sm shrink-0">
                            {(user.displayName || user.email || "?")[0].toUpperCase()}
                          </div>
                        )}
                        <div className="text-left">
                          <p className="text-xs font-mono font-bold text-white/90">
                            {user.displayName || user.email?.split("@")[0]}
                          </p>
                          <p className="text-[9px] font-mono text-white/40 mt-0.5">
                            {user.email}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[8px] font-mono uppercase tracking-widest">
                        <ShieldCheck size={11} className="animate-pulse" />
                        <span>VERIFIED SENDER</span>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-[9px] uppercase tracking-widest text-white/50 font-heading">
                        What is your name?
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full bg-white/[0.02] border border-white/5 focus:border-accent/40 focus:bg-white/[0.04] rounded-xl px-4 py-3.5 text-xs text-white outline-none font-sans transition-all placeholder-white/20"
                        placeholder="Your Name"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-[9px] uppercase tracking-widest text-white/50 font-heading">
                        Tell me about your product parameters
                      </label>
                      <textarea
                        required
                        rows={5}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="w-full bg-white/[0.02] border border-white/5 focus:border-primary/40 focus:bg-white/[0.04] rounded-xl px-4 py-3.5 text-xs text-white outline-none font-sans transition-all placeholder-white/20 resize-none"
                        placeholder="I want to design and build an engineering laboratory..."
                      />
                    </div>

                    {errorMessage && (
                      <div className="p-3 text-[10px] font-mono bg-red-500/10 border border-red-500/20 text-red-400 rounded-xl text-center">
                        {errorMessage}
                      </div>
                    )}

                    <button
                      id="submit-contact-btn"
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-4 rounded-xl bg-white text-black hover:bg-primary hover:text-white transition-all font-heading font-semibold text-xs tracking-widest uppercase flex items-center justify-center gap-2 shadow-lg hover-shine disabled:opacity-50"
                    >
                      {isSubmitting ? (
                        <>
                          <span className="w-4 h-4 rounded-full border-2 border-black/20 border-t-black animate-spin" />
                          Transmitting...
                        </>
                      ) : (
                        <>
                          Submit Proposal
                          <Send size={12} />
                        </>
                      )}
                    </button>
                  </motion.form>
                ) : (
                  <motion.div
                    key="success-card"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-12 space-y-6 flex flex-col items-center"
                  >
                    <div className="w-16 h-16 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center text-primary animate-bounce mb-2">
                      <CheckCircle size={32} />
                    </div>

                    <div className="space-y-2">
                      <h3 className="font-heading font-bold text-2xl text-white uppercase tracking-wide">
                        TRANSMISSION RECEIVED
                      </h3>
                      <p className="text-xs text-muted max-w-sm mx-auto leading-relaxed font-light">
                        Thank you for your proposal. Your parameters have been secured at our digital headquarters. I will review and reply within 12 hours.
                      </p>
                    </div>

                    <button
                      id="success-dismiss-btn"
                      onClick={() => setIsSuccess(false)}
                      className="px-6 py-2.5 rounded-full border border-white/10 hover:border-white/30 text-white font-heading font-semibold text-[10px] tracking-widest uppercase bg-white/[0.02] transition-colors flex items-center gap-2"
                    >
                      Send Another
                      <ArrowRight size={10} />
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
