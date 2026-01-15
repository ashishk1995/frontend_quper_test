import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, AlertTriangle, CheckCircle, Zap, Activity, RefreshCw, Eye, Bell, Server, MessageSquare, Database, Cpu, Menu, X, ChevronDown, BarChart3, ShieldCheck, Search, Sparkles, Coins, Tag, BarChart4, AlertOctagon, HardDrive, LayoutDashboard, PieChart, TrendingUp, Wallet, ArrowUpRight, Layers, Twitter, Linkedin, Github } from 'lucide-react';

// --- NAVBAR ---
const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [platformOpen, setPlatformOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const linkClass = isScrolled
    ? 'text-slate-300 hover:text-white'
    : 'text-slate-600 hover:text-slate-900';

  const logoTextClass = isScrolled ? 'text-white' : 'text-slate-900';
  const iconBtnClass = isScrolled ? 'text-white' : 'text-slate-900';

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#0B0F19]/80 backdrop-blur-md border-b border-slate-800/50 py-4'
            : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* LOGO */}
          <div className="flex items-center gap-2 cursor-pointer">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-emerald-500 rounded-lg flex items-center justify-center">
              <Zap className="text-white fill-white" size={18} />
            </div>
            <span className={`text-2xl font-bold tracking-tight ${logoTextClass}`}>Quper</span>
          </div>

          {/* DESKTOP NAV */}
          <div className="hidden md:flex items-center gap-8">
            <div
              className="relative group"
              onMouseEnter={() => setPlatformOpen(true)}
              onMouseLeave={() => setPlatformOpen(false)}
            >
              <button className={`flex items-center gap-1 ${linkClass} font-medium transition-colors py-2`}>
                Platform{' '}
                <ChevronDown
                  size={16}
                  className={`transition-transform duration-200 ${platformOpen ? 'rotate-180' : ''}`}
                />
              </button>

              <AnimatePresence>
                {platformOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.2 }}
                    className="absolute top-full left-1/2 -translate-x-1/2 w-64 bg-[#0F1623] border border-slate-800 rounded-xl shadow-2xl p-2 mt-2"
                  >
                    <div className="space-y-1">
                      <DropdownItem icon={<Activity />} title="Observability" desc="Deep cost tracking" />
                      <DropdownItem icon={<BarChart3 />} title="FinOps AI" desc="Auto-detect anomalies" />
                      <DropdownItem icon={<ShieldCheck />} title="Governance" desc="Policy & Alerts" />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <NavLink text="Pricing" className={linkClass} />
            <NavLink text="Blog" className={linkClass} />
            <NavLink text="About Us" className={linkClass} />
          </div>

          {/* ACTIONS */}
          <div className="hidden md:flex items-center gap-4">
            <button className={`font-semibold transition-colors ${linkClass}`}>Sign in</button>
            <button className="bg-emerald-500 hover:bg-emerald-600 text-white px-5 py-2.5 rounded-lg font-bold transition-all shadow-[0_0_20px_rgba(16,185,129,0.3)] hover:shadow-[0_0_25px_rgba(16,185,129,0.5)]">
              Book a demo
            </button>
          </div>

          {/* MOBILE BTN */}
          <div className="md:hidden">
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className={iconBtnClass}>
              {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </nav>

      {/* MOBILE DRAWER */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="fixed top-[70px] left-0 right-0 bg-[#0B0F19] border-b border-slate-800 z-40 md:hidden overflow-hidden"
          >
            <div className="p-6 space-y-6 flex flex-col">
              <a href="#" className="text-lg font-semibold text-slate-300">Platform</a>
              <a href="#" className="text-lg font-semibold text-slate-300">Pricing</a>
              <a href="#" className="text-lg font-semibold text-slate-300">Blog</a>
              <a href="#" className="text-lg font-semibold text-slate-300">About Us</a>
              <hr className="border-slate-800" />
              <button className="text-lg font-semibold text-white">Sign in</button>
              <button className="bg-emerald-500 text-white py-3 rounded-lg font-bold">Book a demo</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

// Navbar helpers
const NavLink = ({ text, className }) => (
  <a href="#" className={`${className} font-medium transition-colors relative group`}>
    {text}
    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-emerald-500 transition-all group-hover:w-full" />
  </a>
);

const DropdownItem = ({ icon, title, desc }) => (
  <a href="#" className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-800/50 transition-colors group">
    <div className="text-slate-400 group-hover:text-emerald-400 transition-colors">
      {React.cloneElement(icon, { size: 20 })}
    </div>
    <div>
      <p className="text-sm font-bold text-slate-200 group-hover:text-white">{title}</p>
      <p className="text-xs text-slate-500">{desc}</p>
    </div>
  </a>
);

// Types "text" letter-by-letter, waits, deletes, and repeats forever.
const TypewriterLoop = ({ text = 'Data FinOps', typeMs = 70, pauseMs = 1000 }) => {
  const [i, setI] = useState(0);
  const [dir, setDir] = useState(1); // 1 = typing, -1 = deleting

  useEffect(() => {
    let t;

    // Pause at the end (fully typed)
    if (dir === 1 && i === text.length) {
      t = setTimeout(() => setDir(-1), pauseMs);
      return () => clearTimeout(t);
    }

    // Pause at the start (fully deleted)
    if (dir === -1 && i === 0) {
      t = setTimeout(() => setDir(1), pauseMs);
      return () => clearTimeout(t);
    }

    t = setTimeout(() => {
      setI((prev) => prev + dir);
    }, typeMs);

    return () => clearTimeout(t);
  }, [i, dir, text, typeMs, pauseMs]);

  return (
    <span className="inline-flex items-center">
      <span>{text.slice(0, i)}</span>
      <motion.span
        aria-hidden
        className="ml-1 inline-block h-[1.05em] w-[2px] rounded bg-current"
        animate={{ opacity: [1, 0, 1] }}
        transition={{ duration: 0.9, repeat: Infinity, ease: 'easeInOut' }}
      />
    </span>
  );
};

// Placeholder logos (replace with real <img> tags if needed)
const trustedLogos = [
  { name: "Ocrolus", font: "font-serif" },
  { name: "ThoughtSpot", font: "font-sans" },
  { name: "Databricks", font: "font-mono" },
  { name: "Snowflake", font: "font-sans" },
  { name: "Fivetran", font: "font-bold" },
  { name: "dbt Labs", font: "font-mono" },
  { name: "Monte Carlo", font: "font-serif" },
  { name: "Starburst", font: "font-sans" },
];

const TrustedBySection = () => {
  return (
    <div className="bg-[#0B0F19] py-12 border-y border-slate-800/50 overflow-hidden relative z-20">
      <div className="max-w-7xl mx-auto px-6 mb-8 text-center">
        <h3 className="text-sm md:text-base font-bold tracking-[0.2em] text-emerald-400 uppercase">
          Trusted by enterprises and leading startups worldwide
        </h3>
      </div>

      <div className="relative flex overflow-hidden">
        <div className="absolute top-0 left-0 w-24 h-full bg-gradient-to-r from-[#0B0F19] to-transparent z-10" />
        <div className="absolute top-0 right-0 w-24 h-full bg-gradient-to-l from-[#0B0F19] to-transparent z-10" />

        <motion.div
          className="flex items-center gap-16 md:gap-24 whitespace-nowrap"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ ease: "linear", duration: 30, repeat: Infinity }}
        >
          {[...trustedLogos, ...trustedLogos].map((logo, index) => (
            <div
              key={index}
              className="flex items-center justify-center grayscale hover:grayscale-0 opacity-50 hover:opacity-100 transition-all duration-300 cursor-pointer"
            >
              <span className={`text-2xl md:text-3xl font-bold text-white ${logo.font}`}>
                {logo.name}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}

// --- AI QUERY ANALYSIS (Quper AI) ---
const AIQueryAnalysis = () => {
  // FLOW: 'idle' -> 'typing' -> 'analyzing' -> 'results' -> 'action' -> 'success'
  const [status, setStatus] = useState('idle');
  const [typedText, setTypedText] = useState('');

  const targetText = "How do I find long running queries?";

  // --- AUTOMATED SEQUENCE ---
  useEffect(() => {
    if (status !== 'idle') return;
  
    const t = setTimeout(() => {
      setTypedText('');
      setStatus('typing');
    }, 400);
  
    return () => clearTimeout(t);
  }, [status]);

  // Typing Effect Logic
  useEffect(() => {
    if (status === 'typing') {
      if (typedText.length < targetText.length) {
        const timer = setTimeout(() => {
          setTypedText(targetText.slice(0, typedText.length + 1));
        }, 30); // Typing speed
        return () => clearTimeout(timer);
      } else {
        // Typing done, move to analyzing
        setTimeout(() => setStatus('analyzing'), 400);
      }
    }
  }, [status, typedText]);

  // Analyzing to Results (loop forever)
  useEffect(() => {
    const timers = [];

    if (status === 'analyzing') {
      timers.push(setTimeout(() => setStatus('results'), 1200));
    }

    if (status === 'action') {
      timers.push(setTimeout(() => setStatus('success'), 900));
    }

    // Loop back after success
    if (status === 'success') {
      // let the toast sit briefly, then reset to idle
      timers.push(
        setTimeout(() => {
          setStatus('idle');
          setTypedText('');
        }, 1600)
      );
    }

    return () => timers.forEach(clearTimeout);
  }, [status]);

  return (
    <div className="min-h-screen bg-[#0B0F19] flex items-center justify-center p-6 md:p-12 relative overflow-hidden font-sans">
      {/* Background Ambience */}
      <div className="absolute inset-0 bg-[#0B0F19]">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] bg-purple-600/10 rounded-full blur-[120px] pointer-events-none" />
      </div>

      <div className="max-w-5xl w-full flex flex-col items-center text-center z-10">
        {/* TOP: Centered Text */}
        <div className="space-y-6 max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-xs font-bold text-purple-400 uppercase tracking-widest"
          >
            <Sparkles size={12} /> Quper AI
          </motion.div>

          <h2 className="text-4xl md:text-6xl font-bold leading-tight text-white">
            Ask Questions. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">
              Get Answers.
            </span>
          </h2>

          <p className="text-slate-400 text-lg leading-relaxed">
            Stop writing complex SQL to audit your logs. Quper's AI understands your intent and surfaces critical cost anomalies instantly.
          </p>
        </div>

        {/* BOTTOM: Centered Chat + Dashboard */}
        <div className="relative mt-8 md:mt-10 w-full flex items-center justify-center">
          <div className="relative h-[460px] md:h-[500px] w-full max-w-3xl flex items-center justify-center perspective-1000">
            <AnimatePresence mode="wait">
              {/* --- STATE 1 & 2: SEARCH BAR (Morphs into Card) --- */}
              {(status === 'idle' || status === 'typing' || status === 'analyzing') && (
                <motion.div
                  layoutId="main-card"
                  className="w-full max-w-xl bg-white rounded-2xl shadow-2xl overflow-hidden relative z-20"
                  initial={{ borderRadius: 24, height: 64 }}
                  animate={{
                    borderRadius: status === 'analyzing' ? 16 : 50,
                    height: status === 'analyzing' ? 120 : 64,
                    width: '100%'
                  }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="absolute inset-0 flex items-center px-6">
                    {status === 'analyzing' ? (
                      <div className="flex flex-col items-center justify-center w-full gap-3 py-6">
                        <div className="w-6 h-6 border-2 border-purple-600 border-t-transparent rounded-full animate-spin" />
                        <span className="text-sm font-medium text-slate-500">Scanning Redshift Query Logs...</span>
                      </div>
                    ) : (
                      <div className="flex items-center w-full gap-4">
                        <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center text-purple-600 shrink-0">
                          <Search size={16} />
                        </div>
                        <span className="text-lg text-slate-700 font-medium truncate text-left">
                          {typedText}
                          <span className="animate-pulse text-purple-400">|</span>
                        </span>
                      </div>
                    )}
                  </div>
                </motion.div>
              )}

              {/* --- STATE 3: RESULTS DASHBOARD (Morphed from Search) --- */}
              {(status === 'results' || status === 'action' || status === 'success') && (
                <motion.div
                  layoutId="main-card"
                  className="w-full max-w-3xl bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col relative z-20"
                  initial={{ opacity: 0, y: -18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                  style={{ height: 400 }}
                >
                  <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/80">
                    <div className="flex items-center gap-2">
                      <Database size={14} className="text-slate-400" />
                      <span className="font-bold text-sm text-slate-700">Redshift Health / Long Running</span>
                    </div>
                    <div className="text-xs font-mono text-slate-400">prod-warehouse-01</div>
                  </div>

                  <div className="p-4 space-y-2">
                    <div className="grid grid-cols-12 text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2 px-3">
                      <div className="col-span-3">Query ID</div>
                      <div className="col-span-3">Status</div>
                      <div className="col-span-3">Duration</div>
                      <div className="col-span-3 text-right">Action</div>
                    </div>

                    <motion.div
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.2 }}
                      className={`grid grid-cols-12 items-center p-3 rounded-lg border transition-colors relative overflow-hidden ${
                        status === 'action' || status === 'success'
                          ? 'bg-red-50 border-red-200'
                          : 'bg-white border-slate-100 hover:border-red-200'
                      }`}
                    >
                      <div className="col-span-3 text-xs font-mono font-bold text-slate-700">16634475</div>
                      <div className="col-span-3">
                        <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-red-100 text-red-700 text-[10px] font-bold">
                          <div className="w-1.5 h-1.5 rounded-full bg-red-600 animate-pulse" /> Running
                        </div>
                      </div>
                      <div className="col-span-3 text-xs font-bold text-red-600">81h 24m</div>
                      <div className="col-span-3 flex justify-end">
                        {status === 'success' ? (
                          <span className="text-[10px] font-bold text-green-600 flex items-center gap-1">
                            <CheckCircle size={12} /> Alerted
                          </span>
                        ) : (
                          <button
                            onClick={() => setStatus('action')}
                            className="bg-slate-900 text-white text-[10px] font-bold px-3 py-1.5 rounded hover:bg-slate-700 transition-colors"
                          >
                            Alert Team
                          </button>
                        )}
                      </div>

                      {status === 'results' && (
                        <motion.div
                          initial={{ top: '150%', left: '150%' }}
                          animate={{ top: '50%', left: '85%' }}
                          transition={{ duration: 1.2, delay: 0.4, ease: 'easeInOut' }}
                          onAnimationComplete={() => setStatus('action')}
                          className="absolute z-50 pointer-events-none drop-shadow-lg"
                        >
                          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                            <path d="M5.65376 12.3673H5.46026L5.31717 12.4976L0.500002 16.8829L0.500002 1.19177L20.0004 17.4192L22.9918 21.3673H17.4192L22.2913 17.8829L5.65376 12.3673Z" fill="black" stroke="white" strokeWidth="2"/>
                          </svg>
                        </motion.div>
                      )}
                    </motion.div>

                    <motion.div
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.3 }}
                      className="grid grid-cols-12 items-center p-3 rounded-lg border border-slate-50 opacity-50"
                    >
                      <div className="col-span-3 text-xs font-mono text-slate-500">16659243</div>
                      <div className="col-span-3"><span className="text-[10px] text-slate-400">Running</span></div>
                      <div className="col-span-3 text-xs text-slate-400">2h 10m</div>
                      <div className="col-span-3" />
                    </motion.div>
                  </div>

                  <AnimatePresence>
                    {status === 'success' && (
                      <motion.div
                        initial={{ y: 50, opacity: 0, scale: 0.9 }}
                        animate={{ y: 0, opacity: 1, scale: 1 }}
                        exit={{ y: 20, opacity: 0 }}
                        className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-slate-900 text-white px-6 py-3 rounded-xl shadow-2xl flex items-center gap-3 z-30 whitespace-nowrap"
                      >
                        <div className="w-6 h-6 rounded-full bg-green-500 flex items-center justify-center text-black">
                          <CheckCircle size={14} />
                        </div>
                        <div className="text-sm">
                          <span className="font-bold">Alert Sent!</span> Team notified on Slack.
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- PLATFORM PILLARS (Engineering Reality x Financial Control) ---
const PlatformPillars = () => {
  return (
    <div className="bg-[#0B0F19] py-24 relative overflow-hidden border-t border-slate-800/50">
      {/* Background Ambience */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(30,41,59,0.2)_1px,transparent_1px),linear-gradient(to_bottom,rgba(30,41,59,0.2)_1px,transparent_1px)] bg-[size:60px_60px] pointer-events-none" />
      <div className="absolute right-0 top-0 w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-20 max-w-3xl mx-auto">
          <h2 className="text-sm font-bold tracking-[0.2em] text-emerald-400 uppercase mb-4">
            The Quper Platform
          </h2>
          <h3 className="text-4xl md:text-5xl font-bold text-white leading-tight mb-6">
            Bridging the gap between <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">
              Engineering Reality
            </span>{' '}
            &{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-400">
              Financial Control
            </span>
          </h3>
          <p className="text-slate-400 text-lg">
            Stop treating Cloud and Finance as separate silos. We unify Core Usage metrics with FinOps governance in one intelligent layer.
          </p>
        </div>

        {/* 2x2 grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <PlatformPillarCard
            title="Core Usage Pillars"
            subtitle="The Engineering Truth"
            desc="Granular visibility into every resource consumption point."
            icon={<Layers />}
            color="blue"
            tags={[
              { label: 'Compute', icon: <Server size={14} /> },
              { label: 'Storage', icon: <HardDrive size={14} /> },
              { label: 'Performance', icon: <Zap size={14} /> },
              { label: 'Usage', icon: <LayoutDashboard size={14} /> },
            ]}
          />

          <PlatformPillarCard
            title="Core FinOps Pillars"
            subtitle="The Financial Control"
            desc="Guardrails to ensure you never overspend again."
            icon={<Wallet />}
            color="emerald"
            tags={[
              { label: 'Budget', icon: <PieChart size={14} /> },
              { label: 'Burn Rate', icon: <TrendingUp size={14} /> },
              { label: 'Forecast', icon: <ArrowUpRight size={14} /> },
            ]}
          />

          <PlatformPillarCard
            title="Value Added Intelligence"
            subtitle="The AI Advantage"
            desc="Automated recommendations to reduce unit costs."
            icon={<Zap />}
            color="amber"
            tags={[
              { label: 'Anomaly Detection', icon: <Activity size={14} /> },
              { label: 'Unit Economics', icon: <TrendingUp size={14} /> },
              { label: 'Optimization', icon: <Zap size={14} /> },
            ]}
          />

          <PlatformPillarCard
            title="Governance & Control"
            subtitle="The Execution Layer"
            desc="Enforce policies and automate chargebacks."
            icon={<ShieldCheck />}
            color="rose"
            tags={[
              { label: 'Showback', icon: <LayoutDashboard size={14} /> },
              { label: 'Policies', icon: <ShieldCheck size={14} /> },
              { label: 'Remediation', icon: <CheckCircle size={14} /> },
            ]}
          />
        </div>
      </div>
    </div>
  );
};

const platformPillarSubtitleClass = {
  blue: 'text-blue-400',
  emerald: 'text-emerald-400',
  amber: 'text-amber-400',
  rose: 'text-rose-400',
};

const platformPillarHoverClass = {
  blue: 'hover:border-blue-500/50 hover:shadow-blue-900/20',
  emerald: 'hover:border-emerald-500/50 hover:shadow-emerald-900/20',
  amber: 'hover:border-amber-500/50 hover:shadow-amber-900/20',
  rose: 'hover:border-rose-500/50 hover:shadow-rose-900/20',
};

const platformTagStyles = {
  blue: 'bg-blue-500/10 text-blue-300 border-blue-500/20',
  emerald: 'bg-emerald-500/10 text-emerald-300 border-emerald-500/20',
  amber: 'bg-amber-500/10 text-amber-300 border-amber-500/20',
  rose: 'bg-rose-500/10 text-rose-300 border-rose-500/20',
};

const platformPillarIconColor = {
  blue: 'text-blue-400',
  emerald: 'text-emerald-400',
  amber: 'text-amber-400',
  rose: 'text-rose-400',
};

// Sub-component for PlatformPillars cards (Tailwind-safe)
const PlatformPillarCard = ({ title, subtitle, desc, icon, color, tags }) => {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      className={`bg-[#0f172a] border border-slate-800 rounded-3xl p-8 transition-all duration-300 shadow-xl ${platformPillarHoverClass[color] || ''}`}
    >
      <div className="flex items-start justify-between mb-6">
        <div>
          <p className={`text-xs font-bold uppercase tracking-wider mb-2 ${platformPillarSubtitleClass[color] || 'text-slate-400'}`}>{subtitle}</p>
          <h4 className="text-2xl font-bold text-white">{title}</h4>
        </div>
        <div className={`p-3 rounded-xl bg-slate-800/50 border border-slate-700 ${platformPillarIconColor[color] || 'text-slate-400'}`}>
          {React.cloneElement(icon, { className: platformPillarIconColor[color] || 'text-slate-400' })}
        </div>
      </div>

      <p className="text-slate-400 mb-8 h-12">{desc}</p>

      <div className="flex flex-wrap gap-3">
        {tags.map((tag, i) => (
          <div
            key={i}
            className={`flex items-center gap-2 px-3 py-2 rounded-lg border text-sm font-semibold ${platformTagStyles[color] || 'bg-slate-800/50 text-slate-300 border-slate-700/50'}`}
          >
            {tag.icon}
            <span>{tag.label}</span>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

// --- QUPER PILLARS (4 modules) ---
const quperPillarsData = [
  {
    title: 'Spend Intelligence',
    icon: <Coins size={28} />,
    color: 'blue',
    question: 'Where is the money going?',
    metrics: ['Total Spend Trends', 'Cost Drivers', 'Forecasts'],
    desc: 'Gain absolute clarity on daily burn rates and historical trends. Understand exactly what is driving your cloud bill changes.',
  },
  {
    title: 'Usage Economics',
    icon: <BarChart4 size={28} />,
    color: 'emerald',
    question: 'Are we using resources efficiently?',
    metrics: ['Unit Cost Analysis', 'Idle Spend', 'Effective Rate'],
    desc: 'Translate raw usage into unit economics. Identify idle clusters and map cost growth directly to business usage growth.',
  },
  {
    title: 'Allocation Readiness',
    icon: <Tag size={28} />,
    color: 'purple',
    question: 'Who owns this cost?',
    metrics: ['Confidence Score', 'Unallocated Spend', 'Tag Health'],
    desc: "Achieve 100% chargeback. Our AI assigns an 'Allocation Confidence Score' to every dollar, fixing missing tags automatically.",
  },
  {
    title: 'Cost Signals',
    icon: <AlertOctagon size={28} />,
    color: 'rose',
    question: 'Is there a risk right now?',
    metrics: ['Anomaly Detection', 'Usage Mismatch', 'Spike Alerts'],
    desc: 'Surface early warning indicators before they become budget overruns. Detect usage-cost mismatches in real-time.',
  },
];

const quperPillarColorText = {
  blue: 'text-blue-400',
  emerald: 'text-emerald-400',
  purple: 'text-purple-400',
  rose: 'text-rose-400',
};

const quperPillarChip = {
  blue: 'bg-blue-500/10 border-blue-500/20 text-blue-400',
  emerald: 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400',
  purple: 'bg-purple-500/10 border-purple-500/20 text-purple-400',
  rose: 'bg-rose-500/10 border-rose-500/20 text-rose-400',
};

const quperPillarHoverGlow = {
  blue: 'bg-gradient-to-br from-blue-500/5 to-transparent',
  emerald: 'bg-gradient-to-br from-emerald-500/5 to-transparent',
  purple: 'bg-gradient-to-br from-purple-500/5 to-transparent',
  rose: 'bg-gradient-to-br from-rose-500/5 to-transparent',
};

const QuperPillars = () => {
  return (
    <div className="bg-[#050A14] py-24 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-blue-900/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-20 space-y-4">
          <h2 className="text-sm font-bold tracking-[0.2em] text-blue-400 uppercase">The Quper Framework</h2>
          <h3 className="text-4xl md:text-5xl font-bold text-white leading-tight">
            Complete Financial <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">
              Observability & Control
            </span>
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {quperPillarsData.map((pillar, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="group relative p-8 rounded-3xl bg-[#0B1221] border border-slate-800/60 hover:border-slate-700 transition-all overflow-hidden"
            >
              <div className={`absolute inset-0 ${quperPillarHoverGlow[pillar.color] || 'bg-transparent'} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

              <div className="relative z-10 flex flex-col h-full">
                <div className="flex justify-between items-start mb-6">
                  <div className={`w-14 h-14 rounded-2xl bg-[#0f172a] border border-slate-700 flex items-center justify-center ${quperPillarColorText[pillar.color] || 'text-slate-400'} group-hover:scale-110 transition-transform duration-300`}>
                    {pillar.icon}
                  </div>
                  <div className={`px-3 py-1 rounded-full border text-xs font-bold uppercase tracking-wide ${quperPillarChip[pillar.color] || 'bg-slate-800/50 border-slate-700/50 text-slate-300'}`}>
                    Module {index + 1}
                  </div>
                </div>

                <h4 className="text-2xl font-bold text-white mb-2">{pillar.title}</h4>
                <p className="text-sm font-medium text-slate-400 italic mb-4">"{pillar.question}"</p>
                <p className="text-slate-400 leading-relaxed mb-8 border-b border-slate-800 pb-8">{pillar.desc}</p>

                <div className="mt-auto">
                  <p className="text-xs font-bold text-slate-500 uppercase mb-3">Key Signals</p>
                  <div className="flex flex-wrap gap-2">
                    {pillar.metrics.map((m, i) => (
                      <span key={i} className="px-2.5 py-1 rounded-md bg-slate-800/50 text-slate-300 text-xs font-medium border border-slate-700/50">
                        {m}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

// --- CONNECTORS (Integrations strip) ---
const connectors = [
  'Databricks',
  'Snowflake',
  'AWS',
  'BigQuery',
  'Redshift',
  'Slack',
  'Jira',
  'PagerDuty',
  'MS Teams',
  'Okta',
];

const Connectors = () => {
  return (
    <div className="bg-[#0B0F19] border-t border-slate-800 py-12 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center gap-12">
        <div className="shrink-0 text-center md:text-left">
          <h4 className="text-white font-bold text-lg">Seamless Integrations</h4>
          <p className="text-slate-500 text-xs uppercase tracking-wider font-bold mt-1">Works with your stack</p>
        </div>

        <div className="flex-1 relative overflow-hidden w-full">
          <div className="absolute top-0 left-0 w-16 h-full bg-gradient-to-r from-[#0B0F19] to-transparent z-10" />
          <div className="absolute top-0 right-0 w-16 h-full bg-gradient-to-l from-[#0B0F19] to-transparent z-10" />

          <motion.div
            className="flex gap-12 whitespace-nowrap"
            animate={{ x: ['0%', '-50%'] }}
            transition={{ ease: 'linear', duration: 25, repeat: Infinity }}
          >
            {[...connectors, ...connectors].map((item, i) => (
              <div key={i} className="flex items-center gap-3 opacity-50 hover:opacity-100 transition-opacity cursor-default">
                <div className="w-2 h-2 rounded-full bg-slate-600" />
                <span className="text-xl font-semibold text-slate-300">{item}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

// --- FOOTER ---
const Footer = () => {
  return (
    <footer className="bg-[#050A14] border-t border-slate-800 text-slate-400 font-sans">
      {/* CTA */}
      <div className="border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-6 py-16 flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">Ready to control your cloud spend?</h3>
            <p className="text-slate-400">Join forward-thinking engineering teams today.</p>
          </div>
          <div className="flex gap-4">
            <button className="px-6 py-3 rounded-lg bg-slate-800 text-white font-bold hover:bg-slate-700 transition-colors border border-slate-700">
              Read Documentation
            </button>
            <button className="px-6 py-3 rounded-lg bg-emerald-500 text-white font-bold hover:bg-emerald-600 transition-colors shadow-lg shadow-emerald-500/20">
              Book a Demo
            </button>
          </div>
        </div>
      </div>

      {/* Links */}
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-2 md:grid-cols-4 gap-8">
        <div className="col-span-2 md:col-span-1">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-6 h-6 bg-gradient-to-br from-blue-500 to-emerald-500 rounded-md flex items-center justify-center">
              <Zap size={14} className="text-white fill-white" />
            </div>
            <span className="text-xl font-bold text-white">Quper</span>
          </div>
          <p className="text-sm leading-relaxed mb-6">
            The automated FinOps engine for modern data teams. Predict, control, and optimize your cloud infrastructure.
          </p>
          <div className="flex gap-4">
            <SocialIcon icon={<Twitter size={18} />} />
            <SocialIcon icon={<Linkedin size={18} />} />
            <SocialIcon icon={<Github size={18} />} />
          </div>
        </div>

        <div>
          <h4 className="text-white font-bold mb-4">Platform</h4>
          <ul className="space-y-2 text-sm">
            <FooterLink text="Observability" />
            <FooterLink text="FinOps AI" />
            <FooterLink text="Cost Governance" />
            <FooterLink text="Integrations" />
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-4">Company</h4>
          <ul className="space-y-2 text-sm">
            <FooterLink text="About Us" />
            <FooterLink text="Careers" />
            <FooterLink text="Blog" />
            <FooterLink text="Contact" />
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-4">Legal</h4>
          <ul className="space-y-2 text-sm">
            <FooterLink text="Privacy Policy" />
            <FooterLink text="Terms of Service" />
            <FooterLink text="Security" />
          </ul>
        </div>
      </div>

      {/* Copyright */}
      <div className="max-w-7xl mx-auto px-6 py-6 border-t border-slate-800 text-xs text-center md:text-left flex flex-col md:flex-row justify-between items-center">
        <p>© 2026 Quper Inc. All rights reserved.</p>
        <div className="flex items-center gap-2 mt-2 md:mt-0">
          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span>All Systems Operational</span>
        </div>
      </div>
    </footer>
  );
};

const FooterLink = ({ text }) => (
  <li>
    <a href="#" className="hover:text-emerald-400 transition-colors">
      {text}
    </a>
  </li>
);

const SocialIcon = ({ icon }) => (
  <a
    href="#"
    className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center hover:bg-emerald-500 hover:text-white transition-all"
  >
    {icon}
  </a>
);

const HeroSectionFastScan = () => {
  const [isQuperActive, setIsQuperActive] = useState(false);
  
  useEffect(() => {
    let t1, t2, loop;

    const run = () => {
      // prevent stacking timers across loops
      if (t1) clearTimeout(t1);
      if (t2) clearTimeout(t2);

      // reset first (show red)
      setIsQuperActive(false);

      // after short delay, run fix (show optimized + scan)
      t1 = setTimeout(() => setIsQuperActive(true), 700);

      // keep optimized visible for a bit, then reset (back to red)
      t2 = setTimeout(() => setIsQuperActive(false), 4200);
    };

    run();
    loop = setInterval(run, 5200);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearInterval(loop);
    };
  }, []);

  return (
    <div className="w-full">
      <Navbar />
      {/* HERO SECTION (Fast Scan) */}
      <div className="min-h-screen bg-slate-50 text-slate-900 flex items-center justify-center p-4 md:p-10 font-sans overflow-hidden">
        <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* --- LEFT SIDE (Unchanged) --- */}
          <div className="space-y-8 z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-block px-3 py-1 mb-4 text-xs font-semibold tracking-wider text-blue-600 uppercase bg-blue-100 rounded-full">
                Automated FinOps Engine
              </div>
              <h1 className="text-5xl md:text-7xl font-bold leading-tight text-slate-900">
                Master <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-teal-500">
                  <TypewriterLoop text="Data FinOps" />
                </span>
              </h1>
              <p className="text-slate-500 text-lg mt-6 max-w-lg">
                Stop guessing, start optimizing costs with automated governance.
              </p>
              <div className="flex gap-4 mt-8">
                <button className="px-6 py-3 bg-blue-600 text-white rounded-lg font-bold hover:bg-blue-700 transition-all flex items-center gap-2 shadow-lg shadow-blue-600/20">
                  Get Started <ArrowRight size={18} />
                </button>
                <button className="px-6 py-3 text-slate-600 font-semibold hover:bg-slate-100 rounded-lg transition-all">
                  Learn More
                </button>
              </div>
            </motion.div>
          </div>

          {/* --- RIGHT SIDE: THE FAST SCANNER BOX --- */}
          <div className="relative h-[450px] w-full max-w-md mx-auto">
            {/* Main Card Container */}
            <div className="relative w-full h-full rounded-2xl overflow-hidden shadow-2xl border border-slate-200 bg-white">
              {/* === LAYER 1: PROBLEM (Background) === */}
              <div className="absolute inset-0 p-8 flex flex-col justify-between bg-white z-0">
                {/* Header */}
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-red-600 font-bold text-lg flex items-center gap-2">
                      <AlertTriangle size={20} /> HIGH COST ALERT
                    </h3>
                    <p className="text-xs text-red-400 mt-1">Infrastructure drift detected</p>
                  </div>
                  <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                </div>

                {/* Problem Content */}
                <div className="space-y-4">
                  <div className="p-4 bg-red-50 border-l-4 border-red-500 rounded-r-lg">
                    <p className="font-bold text-slate-800 flex items-center gap-2">⚠️ System Showing Heavy Cost</p>
                    <p className="text-xs text-red-500/80 pl-6 mt-1">Cloud bills exceeding forecast</p>
                  </div>
                  <div className="p-4 bg-red-50 border-l-4 border-red-500 rounded-r-lg">
                    <p className="font-bold text-slate-800 flex items-center gap-2">⚠️ Unidentified Hidden Charges</p>
                    <p className="text-xs text-red-500/80 pl-6 mt-1">Idle resources not tracked</p>
                  </div>
                  <div className="p-4 bg-red-50 border-l-4 border-red-500 rounded-r-lg">
                    <p className="font-bold text-slate-800 flex items-center gap-2">⚠️ Maintenance Overload</p>
                    <p className="text-xs text-red-500/80 pl-6 mt-1">Manual optimization failed</p>
                  </div>
                </div>

                {/* Footer */}
                <div className="pt-4 border-t border-slate-100">
                  <p className="text-sm text-slate-400">
                    Status: <span className="text-red-500 font-bold">Critical</span>
                  </p>
                </div>
              </div>

              {/* === LAYER 2: SOLUTION (Foreground reveal) === */}
              <motion.div
                className="absolute inset-0 p-8 flex flex-col justify-between bg-[#0f172a] text-white z-10"
                initial={{ clipPath: 'inset(0 0 100% 0)' }}
                animate={{ clipPath: isQuperActive ? 'inset(0 0 0% 0)' : 'inset(0 0 100% 0)' }}
                transition={{ duration: 0.7, ease: 'easeInOut' }}
              >
                {/* Header */}
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-emerald-400 font-bold text-lg flex items-center gap-2">
                      <CheckCircle size={20} /> QUPER OPTIMIZED
                    </h3>
                    <p className="text-xs text-emerald-500/70 mt-1">Infrastructure stabilized</p>
                  </div>
                  <div className="px-2 py-1 bg-emerald-500/20 text-emerald-400 text-[10px] font-bold rounded uppercase border border-emerald-500/30">
                    Active
                  </div>
                </div>

                {/* Solution Content */}
                <div className="space-y-4">
                  <div className="p-4 bg-emerald-500/10 border-l-4 border-emerald-500 rounded-r-lg">
                    <p className="font-bold text-emerald-50 flex items-center gap-2">✅ Cost Saved Successfully</p>
                    <p className="text-xs text-emerald-400/70 pl-6 mt-1">Resources rightsized automatically</p>
                  </div>
                  <div className="p-4 bg-emerald-500/10 border-l-4 border-emerald-500 rounded-r-lg">
                    <p className="font-bold text-emerald-50 flex items-center gap-2">✅ Hidden Costs Exposed</p>
                    <p className="text-xs text-emerald-400/70 pl-6 mt-1">100% visibility achieved</p>
                  </div>
                  <div className="p-4 bg-emerald-500/10 border-l-4 border-emerald-500 rounded-r-lg">
                    <p className="font-bold text-emerald-50 flex items-center gap-2">✅ 24/7 Smart Monitoring</p>
                    <p className="text-xs text-emerald-400/70 pl-6 mt-1">Real-time alerts active</p>
                  </div>
                </div>

                {/* Success Footer */}
                <div className="pt-4 border-t border-slate-700/50 flex justify-between items-center">
                  <p className="text-sm text-emerald-400/80 flex items-center gap-2">
                    <Activity size={14} /> Optimization Complete
                  </p>
                  <span className="text-emerald-500 font-mono text-xs">ERR_COUNT: 0</span>
                </div>
              </motion.div>

              {/* === FAST SCANNER LINE === */}
              <motion.div
                className="absolute left-0 right-0 h-[3px] bg-emerald-400 shadow-[0_0_25px_#34d399] z-20"
                initial={{ top: '100%', opacity: 0 }}
                animate={
                  isQuperActive
                    ? { top: ['100%', '-5%'], opacity: [1, 0] }
                    : { top: '100%', opacity: 0 }
                }
                transition={{ duration: 0.7, ease: 'linear' }}
              />
            </div>

            {/* Trigger Button */}
            <div className="absolute -bottom-6 left-0 right-0 flex justify-center z-30">
              <button
                onClick={() => setIsQuperActive(!isQuperActive)}
                className={`group relative px-8 py-4 rounded-xl font-bold text-white shadow-xl transition-all transform hover:scale-105 active:scale-95 ${
                  isQuperActive ? 'bg-slate-800' : 'bg-gradient-to-r from-indigo-600 to-blue-600'
                }`}
              >
                <div className="flex items-center gap-3">
                  {isQuperActive ? (
                    <>
                      <RefreshCw size={20} className="text-emerald-400" />
                      <span>Reset Simulation</span>
                    </>
                  ) : (
                    <>
                      <div className="p-1 rounded-full bg-white/20">
                        <Zap size={20} className="fill-yellow-300 text-yellow-300" />
                      </div>
                      <span>Run Quper Fix</span>
                    </>
                  )}
                </div>
                <div
                  className={`absolute inset-0 -z-10 blur-lg opacity-40 transition-colors ${
                    isQuperActive ? 'bg-emerald-500' : 'bg-blue-600'
                  }`}
                />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 2) TRUSTED BY */}
      <TrustedBySection />

      {/* 3) QUPER AI */}
      <AIQueryAnalysis />

      {/* 4) PLATFORM PILLARS */}
      <PlatformPillars />

      {/* 5) QUPER PILLARS */}
      <QuperPillars />

      {/* 6) CONNECTORS */}
      <Connectors />

      {/* 7) WORKFLOW ARCHITECTURE */}
      <WorkflowArchitecture />

      {/* 8) FOOTER */}
      <Footer />
    </div>
  );
};

// --- DATA CONTENT ---
const steps = [
  {
    id: 'ingest',
    title: 'Ingest & Observe',
    desc: 'Connect your cloud data warehouse. Ingest metadata, query logs, and job metrics from Databricks, Snowflake, BigQuery, and more.',
    icon: Database,
    color: 'blue',
    agents: [
      { name: 'Databricks', icon: <Database size={18} />, color: 'bg-blue-600' },
      { name: 'Snowflake', icon: <Server size={18} />, color: 'bg-sky-400' },
      { name: 'BigQuery', icon: <Cpu size={18} />, color: 'bg-amber-500' },
    ],
  },
  {
    id: 'analyze',
    title: 'Analyze & Detect',
    desc: 'Run deep analytics to profile costs, usage, and anomalies. Quper AI detects drift, idle resources, and spikes in real time.',
    icon: Activity,
    color: 'amber',
    agents: [
      { name: 'Cost Analyzer', icon: <Activity size={18} />, color: 'bg-amber-500' },
      { name: 'Drift AI', icon: <Zap size={18} />, color: 'bg-yellow-400' },
    ],
  },
  {
    id: 'alert',
    title: 'Alert & Fix',
    desc: 'Trigger actionable alerts with root-cause & automated fixes. Route to Slack, Jira, or PagerDuty. Quper can rightsize resources instantly.',
    icon: Bell,
    color: 'rose',
    agents: [
      { name: 'Slack', icon: <MessageSquare size={18} />, color: 'bg-rose-500' },
      { name: 'Jira', icon: <CheckCircle size={18} />, color: 'bg-indigo-500' },
    ],
  },
];

const colorTextClass = {
  blue: 'text-blue-400',
  amber: 'text-amber-400',
  rose: 'text-rose-400',
};
const colorBorderClass = {
  blue: 'border-blue-500',
  amber: 'border-amber-500',
  rose: 'border-rose-500',
};
const chipClass = {
  blue: 'bg-blue-500/10 text-blue-400 border-blue-500/30',
  amber: 'bg-amber-500/10 text-amber-400 border-amber-500/30',
  rose: 'bg-rose-500/10 text-rose-400 border-rose-500/30',
};

function AgentCard({ agent }) {
  return (
    <div
      className={`flex items-center gap-2 px-3 py-1 rounded-full border text-xs font-bold ${agent.color} bg-white/5 border-white/10 shadow`}
    >
      {agent.icon}
      <span>{agent.name}</span>
    </div>
  );
}

function SourceNode() {
  return (
    <div className="flex flex-col items-center gap-2">
      <div className="w-12 h-12 rounded-xl bg-slate-800 border-2 border-blue-500 flex items-center justify-center">
        <Server size={24} className="text-blue-400" />
      </div>
      <span className="text-xs text-blue-400 font-bold">Sources</span>
    </div>
  );
}

function OutputNode() {
  return (
    <div className="flex flex-col items-center gap-2">
      <div className="w-12 h-12 rounded-xl bg-slate-800 border-2 border-emerald-500 flex items-center justify-center">
        <CheckCircle size={24} className="text-emerald-400" />
      </div>
      <span className="text-xs text-emerald-400 font-bold">Optimized</span>
    </div>
  );
}

function WorkflowArchitecture() {
  const [activeStep, setActiveStep] = useState(0);

  // Animate step every 3s
  useEffect(() => {
    const t = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % steps.length);
    }, 3000);
    return () => clearInterval(t);
  }, []);

  const current = steps[activeStep];

  return (
    <div className="min-h-[90vh] bg-[#10172A] text-white flex items-center justify-center py-16 px-4 font-sans relative overflow-hidden">
      {/* BG GRID */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />
      <div className="max-w-7xl w-full grid grid-cols-1 md:grid-cols-2 gap-16 items-center z-10">
        {/* LEFT: Steps List */}
        <div>
          <h2 className="text-sm font-bold tracking-widest text-blue-500 uppercase mb-2">Workflow Architecture</h2>
          <h3 className="text-4xl md:text-5xl font-bold leading-tight mb-8">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">How Quper Automates FinOps</span>
          </h3>
          <div className="space-y-8">
            {steps.map((step, idx) => (
              <div
                key={step.id}
                className={`flex gap-5 items-start cursor-pointer group transition-all duration-500 ${
                  idx === activeStep ? 'opacity-100' : 'opacity-40 hover:opacity-70'
                }`}
                onClick={() => setActiveStep(idx)}
              >
                <div
                  className={`w-14 h-14 rounded-full flex items-center justify-center border-2 transition-all duration-500 shadow ${
                    colorBorderClass[step.color]
                  } ${colorTextClass[step.color]} ${
                    idx === activeStep ? 'scale-110 shadow-[0_0_20px]' : ''
                  }`}
                >
                  <step.icon size={28} />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h4
                      className={`text-xl font-bold mb-1 transition-colors ${
                        idx === activeStep ? 'text-white' : 'text-slate-400'
                      }`}
                    >
                      {step.title}
                    </h4>
                  </div>
                  <p className="text-slate-400 text-sm">{step.desc}</p>
                  <div className="flex gap-2 mt-2 flex-wrap">
                    {step.agents.map((agent, i) => (
                      <AgentCard key={i} agent={agent} />
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        {/* RIGHT: Pipeline Visualization */}
        <div className="relative h-[500px] w-full bg-slate-900/60 rounded-3xl border border-slate-800 p-8 shadow-2xl overflow-hidden flex flex-col items-center justify-center">
          {/* Glow */}
          <motion.div
            animate={{
              background:
                activeStep === 0
                  ? 'radial-gradient(circle at 20% 60%, rgba(59,130,246,0.18) 0%, transparent 70%)'
                  : activeStep === 1
                  ? 'radial-gradient(circle at 50% 40%, rgba(245,158,11,0.15) 0%, transparent 70%)'
                  : 'radial-gradient(circle at 80% 60%, rgba(244,63,94,0.13) 0%, transparent 70%)',
            }}
            className="absolute inset-0 transition-colors duration-1000"
          />
          {/* Pipeline SVG */}
          <svg
            className="absolute top-1/2 left-0 w-full -translate-y-1/2 overflow-visible px-10"
            height="120"
          >
            {/* Base Grey Path */}
            <path
              d="M0,60 Q120,20 240,60 Q360,100 480,60 Q600,20 720,60"
              stroke="#334155"
              strokeWidth="6"
              fill="none"
              opacity="0.7"
            />
            {/* Animated Path */}
            <motion.path
              d="M0,60 Q120,20 240,60 Q360,100 480,60 Q600,20 720,60"
              stroke={
                activeStep === 0
                  ? '#3b82f6'
                  : activeStep === 1
                  ? '#f59e0b'
                  : '#f43f5e'
              }
              strokeWidth="6"
              fill="none"
              strokeDasharray="820"
              strokeDashoffset="820"
              animate={{
                strokeDashoffset:
                  activeStep === 0 ? 600 : activeStep === 1 ? 320 : 0,
              }}
              transition={{ duration: 1.5, ease: 'easeInOut' }}
            />
          </svg>
          {/* Nodes */}
          <div className="absolute w-full left-0 top-1/2 -translate-y-1/2 flex justify-between px-8 z-10">
            <SourceNode />
            <div className="flex flex-col items-center gap-2">
              <div
                className={`w-16 h-16 rounded-xl border-2 bg-slate-800 flex items-center justify-center transition-all duration-500 ${
                  activeStep === 0
                    ? 'border-blue-500'
                    : 'border-slate-700'
                }`}
              >
                <Database
                  size={28}
                  className={
                    activeStep === 0
                      ? 'text-blue-400'
                      : 'text-slate-500'
                  }
                />
              </div>
              <span className="text-xs text-blue-400 font-bold">Ingest</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div
                className={`w-16 h-16 rounded-xl border-2 bg-slate-800 flex items-center justify-center transition-all duration-500 ${
                  activeStep === 1
                    ? 'border-amber-500'
                    : 'border-slate-700'
                }`}
              >
                <Activity
                  size={28}
                  className={
                    activeStep === 1
                      ? 'text-amber-400'
                      : 'text-slate-500'
                  }
                />
              </div>
              <span className="text-xs text-amber-400 font-bold">Analyze</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div
                className={`w-16 h-16 rounded-xl border-2 bg-slate-800 flex items-center justify-center transition-all duration-500 ${
                  activeStep === 2
                    ? 'border-rose-500'
                    : 'border-slate-700'
                }`}
              >
                <Bell
                  size={28}
                  className={
                    activeStep === 2
                      ? 'text-rose-400'
                      : 'text-slate-500'
                  }
                />
              </div>
              <span className="text-xs text-rose-400 font-bold">Alert</span>
            </div>
            <OutputNode />
          </div>
          {/* Moving Particle */}
          <motion.div
            className="absolute top-1/2 w-5 h-5 rounded-full shadow-[0_0_15px_currentColor] z-20"
            animate={{
              left:
                activeStep === 0
                  ? '15%'
                  : activeStep === 1
                  ? '48%'
                  : '81%',
              backgroundColor:
                activeStep === 0
                  ? '#3b82f6'
                  : activeStep === 1
                  ? '#f59e0b'
                  : '#f43f5e',
              scale: [1, 1.4, 1],
            }}
            transition={{ duration: 1.1, type: 'spring' }}
            style={{ transform: 'translate(-50%, -50%)' }}
          />
        </div>
      </div>
    </div>
  );
}

export default HeroSectionFastScan;
