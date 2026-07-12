import { useState, FormEvent } from 'react';
import { Mail, Github, Send, CheckCircle, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { db, collection, addDoc, serverTimestamp } from '../lib/firebase';

export default function Contact() {
  const [formData, setFormData] = useState({ 
    name: '', 
    email: '', 
    phone: '',
    message: '' 
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    
    const nameToSubmit = formData.name.trim();
    const emailToSubmit = formData.email.trim();
    const phoneToSubmit = formData.phone.trim();
    const messageToSubmit = formData.message.trim();
    
    if (!nameToSubmit || !emailToSubmit || !messageToSubmit) {
      setErrorMessage("Name, email, and message parameters are required.");
      return;
    }

    setIsSubmitting(true);
    setErrorMessage(null);

    const payload = {
      name: nameToSubmit,
      email: emailToSubmit,
      phone: phoneToSubmit,
      message: messageToSubmit
    };

    let isSavedToFirestore = false;
    let isEmailed = false;
    let apiErrorMsg = "";

    // 1. Attempt to persist directly to client-side Firestore
    try {
      await addDoc(collection(db, "contacts"), {
        name: nameToSubmit,
        email: emailToSubmit,
        phone: phoneToSubmit,
        message: messageToSubmit,
        timestamp: serverTimestamp(),
        uid: "guest"
      });
      console.log("[Firestore] Contact proposal archived successfully");
      isSavedToFirestore = true;
    } catch (fsErr) {
      console.error("[Firestore] Failed to archive message:", fsErr);
    }

    // 2. Attempt to notify via backend dynamic SMTP server
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        const data = await response.json();
        if (data.success) {
          isEmailed = true;
          console.log("[API Endpoint] Email notification dispatched successfully");
        } else {
          apiErrorMsg = data.error || "Failed API transmission";
        }
      } else {
        apiErrorMsg = `HTTP Error ${response.status}`;
      }
    } catch (apiErr) {
      console.warn("[API Endpoint] Backend API notification bypassed/offline on static host:", apiErr);
      apiErrorMsg = "API server offline or unreachable";
    }

    // 3. Resolve status: as long as either channel succeeds, the submission is a success!
    if (isSavedToFirestore || isEmailed) {
      setIsSuccess(true);
      setFormData({ name: '', email: '', phone: '', message: '' });
    } else {
      // Both channels failed (e.g., complete network outage)
      setErrorMessage(apiErrorMsg || "A network transmission error occurred. Please try again.");
    }

    setIsSubmitting(false);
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
                {!isSuccess ? (
                  <motion.form
                    key="contact-form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="space-y-6"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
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
                          Where can I reply? (Email)
                        </label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full bg-white/[0.02] border border-white/5 focus:border-accent/40 focus:bg-white/[0.04] rounded-xl px-4 py-3.5 text-xs text-white outline-none font-sans transition-all placeholder-white/20"
                          placeholder="your.email@example.com"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-[9px] uppercase tracking-widest text-white/50 font-heading">
                        Your Contact Number (Optional)
                      </label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full bg-white/[0.02] border border-white/5 focus:border-accent/40 focus:bg-white/[0.04] rounded-xl px-4 py-3.5 text-xs text-white outline-none font-sans transition-all placeholder-white/20"
                        placeholder="Contact Number / Phone"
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
