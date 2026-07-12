import { useState, FormEvent } from "react";
import { useAuth } from "../context/AuthContext";
import { 
  Lock, 
  User, 
  ArrowRight, 
  ShieldAlert, 
  Sparkles, 
  LogIn, 
  ChevronRight, 
  Eye, 
  EyeOff, 
  Sun,
  Github,
  Linkedin
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function Login() {
  const { signInWithGoogle, signInWithEmail, signUpWithEmail, setGuestMode } = useAuth();
  
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  
  const [loadingState, setLoadingState] = useState<"idle" | "submitting" | "success">("idle");
  const [error, setError] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const handleGoogleSignIn = async () => {
    setLoadingState("submitting");
    setError(null);
    try {
      await signInWithGoogle();
      setLoadingState("success");
    } catch (err: any) {
      setLoadingState("idle");
      setError(
        err.message?.includes("auth/popup-blocked")
          ? "The login popup was blocked by your browser. Please allow popups or use Email sign in below."
          : err.message || "Failed to authenticate with Google."
      );
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!email || !password || (isSignUp && !name)) {
      setError("Please fill in all required fields.");
      return;
    }
    
    setLoadingState("submitting");
    setError(null);
    
    try {
      if (isSignUp) {
        await signUpWithEmail(email, password, name);
      } else {
        await signInWithEmail(email, password);
      }
      setLoadingState("success");
    } catch (err: any) {
      setLoadingState("idle");
      let msg = err.message || "An authentication error occurred.";
      if (err.code === "auth/user-not-found" || err.code === "auth/wrong-password") {
        msg = "Invalid email or password combination.";
      } else if (err.code === "auth/email-already-in-use") {
        msg = "This email address is already registered.";
      } else if (err.code === "auth/weak-password") {
        msg = "Password must be at least 6 characters long.";
      } else if (err.code === "auth/invalid-email") {
        msg = "Please enter a valid email address.";
      }
      setError(msg);
    }
  };

  const handleSocialSimulate = (platform: string) => {
    setToastMessage(`${platform} OAuth integration is simulated. Please use Google SSO or Email Sign In.`);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  return (
    <div className="relative min-h-screen w-full bg-[#020617] text-white selection:bg-blue-500/30 overflow-x-hidden font-sans">
      
      {/* Toast Notification for Simulated Features */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div 
            initial={{ opacity: 0, y: -20, x: "-50%" }}
            animate={{ opacity: 1, y: 0, x: "-50%" }}
            exit={{ opacity: 0, y: -20, x: "-50%" }}
            className="fixed top-6 left-1/2 z-50 px-5 py-3.5 bg-blue-950/80 border border-blue-500/30 backdrop-blur-md rounded-xl text-xs font-mono text-blue-300 shadow-[0_0_20px_rgba(59,130,246,0.2)] flex items-center gap-2.5 max-w-sm text-center"
          >
            <Sparkles size={14} className="text-blue-400 shrink-0" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid grid-cols-1 lg:grid-cols-12 min-h-screen w-full">
        
        {/* LEFT SIDE: Brand & Hologram Graphic (col-span-5) */}
        <div className="lg:col-span-5 flex flex-col justify-between p-8 md:p-12 lg:p-16 bg-[#030712] border-r border-white/[0.03] relative overflow-hidden">
          {/* Subtle Ambient Glows */}
          <div className="absolute top-[20%] left-[-10%] w-[350px] h-[350px] rounded-full bg-blue-500/5 pointer-events-none blur-[100px]" />
          <div className="absolute bottom-[10%] right-[-10%] w-[300px] h-[300px] rounded-full bg-purple-500/5 pointer-events-none blur-[100px]" />
          
          {/* Logo / Header */}
          <div className="flex items-center gap-4 z-10 select-none">
            <div className="border border-white/10 w-12 h-12 rounded-xl flex items-center justify-center font-bold text-sm bg-white/[0.01] shadow-[0_4px_15px_rgba(255,255,255,0.01)] shrink-0">
              <span className="text-white tracking-tighter">TD</span>
            </div>
            <div className="text-left leading-none">
              <h2 className="font-heading font-extrabold text-[13px] tracking-[0.2em] text-white uppercase leading-none">
                THE ENGINEERING LAB
              </h2>
              <span className="text-[8px] tracking-[0.3em] text-white/40 uppercase font-mono mt-1 block">
                DESIGN • ENGINEER • BUILD
              </span>
            </div>
          </div>

          {/* Central Captions & Interactive 3D Hologram */}
          <div className="my-12 lg:my-auto flex flex-col justify-center relative z-10">
            {/* Tagline */}
            <div className="mb-4">
              <span className="text-[10px] tracking-[0.25em] font-bold text-blue-400 uppercase font-mono">
                — WELCOME BACK
              </span>
            </div>
            
            {/* Main Headline */}
            <h1 className="text-4xl md:text-5xl font-heading font-extrabold tracking-tight text-white leading-none">
              WELCOME TO
            </h1>
            <h1 className="text-4xl md:text-5xl font-heading font-extrabold tracking-tight mt-1.5 leading-none">
              <span className="bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-500 bg-clip-text text-transparent drop-shadow-[0_0_15px_rgba(99,102,241,0.2)]">
                THE LAB.
              </span>
            </h1>

            {/* Description */}
            <p className="text-white/50 text-[11px] leading-relaxed max-w-sm mt-5 font-sans">
              Access your workspace to manage projects, explore insights, and continue building exceptional digital experiences.
            </p>

            {/* Futuristic CSS Interactive 3D Hologram Grid Cube */}
            <div className="relative w-full h-[240px] md:h-[280px] flex items-center justify-center mt-8 select-none">
              
              {/* Radial Holographic scanning platform */}
              <div className="absolute w-[200px] h-[200px] rounded-full border border-blue-500/10 bg-blue-500/[0.01] transform rotateX-60 flex items-center justify-center">
                {/* Orbital track 1 */}
                <div className="absolute w-[160px] h-[160px] rounded-full border border-dashed border-indigo-500/20 animate-[spin_20s_linear_infinite]" />
                {/* Orbital track 2 */}
                <div className="absolute w-[110px] h-[110px] rounded-full border border-dotted border-blue-400/25 animate-[spin_10s_linear_infinite_reverse]" />
                {/* Radar sweep lines */}
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(59,130,246,0.03)_100%)] animate-pulse" />
              </div>

              {/* Holographic glowing wireframe base platform */}
              <div 
                className="absolute w-[240px] h-[100px] opacity-40"
                style={{
                  backgroundImage: `radial-gradient(rgba(37, 99, 235, 0.2) 1.5px, transparent 1.5px)`,
                  backgroundSize: '16px 16px',
                  transform: 'perspective(500px) rotateX(60deg) translateY(20px)',
                }}
              />

              {/* Floating interactive 3D Cube Container */}
              <div className="absolute animate-[bounce_5s_easeInOut_infinite] flex items-center justify-center">
                <div className="cube-wrapper">
                  <div className="cube">
                    <div className="cube-face front">
                      <div className="face-grid" />
                    </div>
                    <div className="cube-face back">
                      <div className="face-grid" />
                    </div>
                    <div className="cube-face right">
                      <div className="face-grid" />
                    </div>
                    <div className="cube-face left">
                      <div className="face-grid" />
                    </div>
                    <div className="cube-face top">
                      <div className="face-grid" />
                    </div>
                    <div className="cube-face bottom">
                      <div className="face-grid" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Technical floating telemetry bars & glows */}
              <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-ping" />
                <span className="text-[8px] font-mono text-blue-400/60 tracking-widest uppercase">SYS: ACTIVE</span>
              </div>
            </div>
          </div>

          {/* Bottom taglines */}
          <div className="z-10 select-none">
            <p className="text-[9px] font-mono tracking-[0.25em] text-white/30 uppercase">
              /// ENGINEERING IDEAS INTO IMPACT ///
            </p>
          </div>
        </div>

        {/* RIGHT SIDE: Authentication Form (col-span-7) */}
        <div className="lg:col-span-7 flex flex-col justify-between p-8 md:p-12 lg:p-16 relative bg-[#02050e]">
          {/* Subtle Dynamic Ambient Accents */}
          <div className="absolute top-[10%] right-[10%] w-[450px] h-[450px] rounded-full bg-indigo-500/[0.02] pointer-events-none blur-[150px]" />
          <div className="absolute bottom-[10%] left-[20%] w-[400px] h-[400px] rounded-full bg-blue-500/[0.02] pointer-events-none blur-[150px]" />
          
          {/* Top Header Controls */}
          <div className="flex justify-end items-center gap-4 z-10 select-none">
            <button 
              onClick={() => handleSocialSimulate("Light Mode")}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/5 bg-white/[0.01] hover:bg-white/[0.04] text-[9px] font-mono tracking-widest uppercase text-white/60 hover:text-white transition-all"
            >
              <Sun size={12} className="text-yellow-500 animate-spin-slow" />
              <span>Light Mode</span>
            </button>
          </div>

          {/* Center Card */}
          <div className="my-auto flex flex-col items-center justify-center z-10 w-full">
            <motion.div 
              layout
              className="w-full max-w-lg border border-white/[0.05] bg-gradient-to-b from-[#0b1329]/45 to-[#030712]/90 backdrop-blur-xl p-8 md:p-12 rounded-[28px] shadow-[0_24px_64px_rgba(0,0,0,0.8)] relative"
            >
              {/* Subtle visual gradient header glow line */}
              <div className="absolute top-0 inset-x-12 h-[1px] bg-gradient-to-r from-transparent via-blue-500/20 to-transparent" />

              {/* Form Title */}
              <div className="mb-8 text-center">
                <h1 className="text-xl md:text-2xl font-heading font-extrabold tracking-wider text-white select-none">
                  {isSignUp ? "CREATE YOUR ACCOUNT" : "LOGIN TO YOUR ACCOUNT"}
                </h1>
                <p className="text-[10px] font-mono text-white/40 tracking-wider uppercase mt-2 select-none">
                  {isSignUp 
                    ? "Provide details to establish a secure developer node" 
                    : "Enter your credentials to continue"
                  }
                </p>
              </div>

              {/* Error Alert Panel */}
              <AnimatePresence mode="wait">
                {error && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-[10px] font-mono flex items-start gap-3"
                  >
                    <ShieldAlert size={14} className="shrink-0 mt-0.5" />
                    <span>{error}</span>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Interactive Login/Sign-up Forms */}
              <form onSubmit={handleSubmit} className="space-y-5">
                
                {/* Sign-up Name Field */}
                {isSignUp && (
                  <div className="space-y-2">
                    <label className="text-[9px] uppercase tracking-widest text-white/50 font-mono font-bold block">
                      Full Name
                    </label>
                    <div className="relative">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30">
                        <User size={15} />
                      </span>
                      <input
                        type="text"
                        placeholder="What is your name?"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        disabled={loadingState === "submitting"}
                        className="w-full pl-12 pr-4 py-3.5 bg-[#030712] border border-white/10 focus:border-blue-500 focus:ring-1 focus:ring-blue-500/20 rounded-xl text-xs font-mono placeholder:text-white/20 text-white focus:outline-none transition-all"
                        required
                      />
                    </div>
                  </div>
                )}

                {/* Email Address Input */}
                <div className="space-y-2">
                  <label className="text-[9px] uppercase tracking-widest text-white/50 font-mono font-bold block">
                    Email Address
                  </label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30">
                      <User size={15} />
                    </span>
                    <input
                      type="email"
                      placeholder="you@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      disabled={loadingState === "submitting"}
                      className="w-full pl-12 pr-4 py-3.5 bg-[#030712] border border-white/10 focus:border-blue-500 focus:ring-1 focus:ring-blue-500/20 rounded-xl text-xs font-mono placeholder:text-white/20 text-white focus:outline-none transition-all"
                      required
                    />
                  </div>
                </div>

                {/* Password Input */}
                <div className="space-y-2">
                  <label className="text-[9px] uppercase tracking-widest text-white/50 font-mono font-bold block">
                    Password
                  </label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30">
                      <Lock size={15} />
                    </span>
                    <input
                      type={showPassword ? "text" : "password"}
                      placeholder="••••••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      disabled={loadingState === "submitting"}
                      className="w-full pl-12 pr-12 py-3.5 bg-[#030712] border border-white/10 focus:border-blue-500 focus:ring-1 focus:ring-blue-500/20 rounded-xl text-xs font-mono placeholder:text-white/20 text-white focus:outline-none transition-all"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/60 transition-colors"
                    >
                      {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                    </button>
                  </div>
                </div>

                {/* Remember Me & Forget Pass (only in Login Mode) */}
                {!isSignUp && (
                  <div className="flex items-center justify-between pt-1 select-none">
                    <label className="flex items-center gap-2 cursor-pointer group">
                      <input
                        type="checkbox"
                        checked={rememberMe}
                        onChange={(e) => setRememberMe(e.target.checked)}
                        className="sr-only"
                      />
                      <div className={`w-4 h-4 rounded border flex items-center justify-center transition-all ${
                        rememberMe 
                          ? "bg-blue-500 border-blue-500 text-white" 
                          : "border-white/10 bg-[#030712] group-hover:border-white/30"
                      }`}>
                        {rememberMe && (
                          <svg className="w-2.5 h-2.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={4}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                          </svg>
                        )}
                      </div>
                      <span className="text-[10px] font-mono text-white/50 hover:text-white/80 transition-colors">Remember me</span>
                    </label>

                    <button
                      type="button"
                      onClick={() => handleSocialSimulate("Password Recovery")}
                      className="text-[10px] font-mono text-blue-400 hover:text-white transition-colors"
                    >
                      Forgot password?
                    </button>
                  </div>
                )}

                {/* Primary Action Button */}
                <button
                  type="submit"
                  disabled={loadingState === "submitting"}
                  className="w-full bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:shadow-[0_0_30px_rgba(99,102,241,0.35)] hover:from-blue-500 hover:to-purple-500 text-white py-4 px-6 rounded-xl text-xs font-heading font-extrabold tracking-[0.2em] flex items-center justify-between transition-all duration-300 disabled:opacity-50 mt-6 relative overflow-hidden group"
                >
                  <span className="flex-1 text-center font-bold">
                    {loadingState === "submitting" ? "AUTHENTICATING..." : isSignUp ? "SIGN UP" : "LOGIN"}
                  </span>
                  <div className="absolute right-5 group-hover:translate-x-1.5 transition-transform duration-300">
                    <ArrowRight size={14} />
                  </div>
                </button>
              </form>

              {/* Federated Login Divider */}
              <div className="flex items-center my-8 select-none">
                <div className="flex-1 border-t border-white/[0.05]" />
                <span className="text-[8px] font-mono tracking-[0.25em] text-white/30 px-4 uppercase">
                  or continue with
                </span>
                <div className="flex-1 border-t border-white/[0.05]" />
              </div>

              {/* Federated Social Grid */}
              <div className="grid grid-cols-3 gap-3">
                {/* GitHub */}
                <button
                  onClick={() => handleSocialSimulate("GitHub")}
                  className="flex items-center justify-center gap-2 border border-white/5 bg-[#030712]/50 hover:bg-white/[0.03] text-white/80 hover:text-white py-3 px-3 rounded-xl text-[11px] font-medium font-sans transition-all group"
                >
                  <Github size={13} className="text-white/60 group-hover:text-white transition-colors" />
                  <span>GitHub</span>
                </button>

                {/* Google SSO */}
                <button
                  onClick={handleGoogleSignIn}
                  className="flex items-center justify-center gap-2 border border-white/5 bg-[#030712]/50 hover:bg-white/[0.03] text-white/80 hover:text-white py-3 px-3 rounded-xl text-[11px] font-medium font-sans transition-all"
                >
                  <svg className="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24">
                    <path
                      fill="#EA4335"
                      d="M12 5.04c1.66 0 3.2.57 4.38 1.69l3.27-3.27C17.67 1.49 14.98 1 12 1 7.35 1 3.37 3.67 1.39 7.56l3.85 2.99c.9-2.69 3.42-4.51 6.76-4.51z"
                    />
                    <path
                      fill="#4285F4"
                      d="M23.49 12.27c0-.81-.07-1.59-.2-2.36H12v4.51h6.46c-.29 1.48-1.14 2.73-2.4 3.58l3.76 2.91c2.2-2.03 3.67-5.01 3.67-8.64z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.24 14.51c-.24-.72-.38-1.5-.38-2.31s.14-1.59.38-2.31L1.39 6.9c-.9 1.8-1.39 3.84-1.39 5.99s.49 4.19 1.39 5.99l3.85-2.99z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 23c3.24 0 5.97-1.07 7.96-2.91l-3.76-2.91c-1.11.75-2.53 1.19-4.2 1.19-3.34 0-5.86-1.82-6.76-4.51L1.39 16.85C3.37 20.33 7.35 23 12 23z"
                    />
                  </svg>
                  <span>Google</span>
                </button>

                {/* LinkedIn */}
                <button
                  onClick={() => handleSocialSimulate("LinkedIn")}
                  className="flex items-center justify-center gap-2 border border-white/5 bg-[#030712]/50 hover:bg-white/[0.03] text-white/80 hover:text-white py-3 px-3 rounded-xl text-[11px] font-medium font-sans transition-all group"
                >
                  <Linkedin size={13} className="text-white/60 group-hover:text-blue-400 transition-colors" />
                  <span>LinkedIn</span>
                </button>
              </div>

              {/* Form Mode Toggle Footer */}
              <div className="mt-8 text-center">
                <button
                  type="button"
                  onClick={() => {
                    setIsSignUp(!isSignUp);
                    setError(null);
                  }}
                  disabled={loadingState === "submitting"}
                  className="group inline-flex items-center gap-1.5 text-[10px] font-mono text-white/40 hover:text-white tracking-widest uppercase transition-colors"
                >
                  <span>
                    {isSignUp 
                      ? "Already have an account?" 
                      : "Don't have an account?"
                    }
                  </span>
                  <span className="text-blue-400 font-bold group-hover:underline flex items-center gap-1">
                    {isSignUp ? "Sign in instead" : "Let's build one"}
                    <ArrowRight size={10} className="group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </button>
              </div>

            </motion.div>
          </div>

          {/* Bottom Guest Mode Footer */}
          <div className="text-center select-none z-10">
            <button
              onClick={() => setGuestMode(true)}
              className="group inline-flex items-center gap-1.5 text-[10px] font-mono tracking-widest text-blue-400 hover:text-white uppercase transition-all"
            >
              <span>Browse Headquarters as Guest</span>
              <ChevronRight size={13} className="group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>

        </div>

      </div>

      {/* Styled 3D Holographic Cube CSS Rules embedded */}
      <style>{`
        .cube-wrapper {
          width: 100px;
          height: 100px;
          perspective: 600px;
          perspective-origin: 50% -100px;
        }
        .cube {
          position: relative;
          width: 100%;
          height: 100%;
          transform-style: preserve-3d;
          animation: spin3D 16s linear infinite;
        }
        .cube-face {
          position: absolute;
          width: 100px;
          height: 100px;
          border: 1px solid rgba(59, 130, 246, 0.4);
          background: radial-gradient(circle, rgba(30, 58, 138, 0.1) 0%, rgba(30, 58, 138, 0.25) 100%);
          box-shadow: inset 0 0 15px rgba(59, 130, 246, 0.2);
          display: flex;
          align-items: center;
          justify-content: center;
        }
        /* Custom geometric crosshairs on cube faces for technical look */
        .face-grid {
          width: 100%;
          height: 100%;
          position: relative;
          opacity: 0.65;
        }
        .face-grid::before, .face-grid::after {
          content: '';
          position: absolute;
          background: rgba(59, 130, 246, 0.35);
        }
        .face-grid::before {
          left: 50%;
          top: 0;
          bottom: 0;
          width: 1px;
        }
        .face-grid::after {
          top: 50%;
          left: 0;
          right: 0;
          height: 1px;
        }
        .front  { transform: translateZ(50px); }
        .back   { transform: rotateY(180deg) translateZ(50px); }
        .right  { transform: rotateY(90deg) translateZ(50px); }
        .left   { transform: rotateY(-90deg) translateZ(50px); }
        .top    { transform: rotateX(90deg) translateZ(50px); }
        .bottom { transform: rotateX(-90deg) translateZ(50px); }

        @keyframes spin3D {
          0% { transform: rotateX(-20deg) rotateY(0deg); }
          100% { transform: rotateX(-20deg) rotateY(360deg); }
        }
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-12px); }
        }
        .animate-spin-slow {
          animation: spin 8s linear infinite;
        }
      `}</style>

    </div>
  );
}
