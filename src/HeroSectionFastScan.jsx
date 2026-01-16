import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, AlertTriangle, CheckCircle, Zap, Activity, RefreshCw, Eye, Bell, Server, MessageSquare, Database, Cpu, Menu, X, ChevronDown, BarChart3, ShieldCheck, Search, Sparkles, Coins, Tag, BarChart4, AlertOctagon, HardDrive, LayoutDashboard, PieChart, TrendingUp, Wallet, ArrowUpRight, ArrowDownRight, MoreHorizontal, Cloud, Layers, Twitter, Linkedin, Github, BookOpen, Clock } from 'lucide-react';
// --- BLOG POSTS (CTA SCROLLER) ---
const blogPosts = [
  {
    id: 1,
    category: 'FinOps Strategy',
    title: 'Stop Burning Money on Idle Databricks Clusters',
    desc: "Why auto-termination isn't enough. Learn how to implement predictive scheduling for 40% savings.",
    date: 'Oct 12, 2025',
    readTime: '5 min read',
    color: 'blue',
    image: 'bg-gradient-to-br from-blue-900 to-slate-900',
  },
  {
    id: 2,
    category: 'Performance',
    title: 'Detecting Long-Running Queries Before They Kill Your Budget',
    desc: 'A deep dive into setting up real-time kill switches for runaway SQL queries in Snowflake.',
    date: 'Nov 08, 2025',
    readTime: '7 min read',
    color: 'rose',
    image: 'bg-gradient-to-br from-rose-900 to-slate-900',
  },
  {
    id: 3,
    category: 'Quper Case Study',
    title: 'How a Fintech Unicorn Cut Cloud Bills by 35% with Quper',
    desc: 'See how the engineering team at PayScale achieved 100% cost attribution in 3 weeks.',
    date: 'Dec 15, 2025',
    readTime: '4 min read',
    color: 'emerald',
    image: 'bg-gradient-to-br from-emerald-900 to-slate-900',
  },
  {
    id: 4,
    category: 'Data Engineering',
    title: 'The Hidden Cost of Unoptimized Storage Tiers',
    desc: 'Moving from Hot to Cold storage: When to automate the lifecycle policies.',
    date: 'Jan 10, 2026',
    readTime: '6 min read',
    color: 'amber',
    image: 'bg-gradient-to-br from-amber-900 to-slate-900',
  },
];

const BlogCard = ({ post }) => {
  const colorMap = {
    blue: 'text-blue-400 bg-blue-500/10 border-blue-500/20',
    rose: 'text-rose-400 bg-rose-500/10 border-rose-500/20',
    emerald: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
    amber: 'text-amber-400 bg-amber-500/10 border-amber-500/20',
  };

  return (
    <div className="w-[340px] md:w-[400px] bg-slate-900/50 border border-slate-800 rounded-2xl overflow-hidden hover:border-slate-700 transition-all hover:-translate-y-2 group cursor-pointer shrink-0">
      <div className={`h-44 md:h-48 w-full ${post.image} relative p-6 flex flex-col justify-between`}>
        <div className={`self-start px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border backdrop-blur-md ${colorMap[post.color]}`}>
          {post.category}
        </div>
        <div className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-2 group-hover:translate-y-0">
          <ArrowRight size={18} />
        </div>
      </div>

      <div className="p-6">
        <div className="flex items-center gap-4 text-xs text-slate-500 mb-3">
          <div className="flex items-center gap-1">
            <Clock size={12} /> {post.date}
          </div>
          <div className="flex items-center gap-1">
            <BookOpen size={12} /> {post.readTime}
          </div>
        </div>
        <h3 className="text-lg md:text-xl font-bold text-white mb-2 leading-snug group-hover:text-emerald-400 transition-colors">
          {post.title}
        </h3>
        <p className="text-sm text-slate-400 line-clamp-2">{post.desc}</p>
      </div>
    </div>
  );
};
// --- FOOTER ---

// --- NAVBAR (Mega Menu) ---
const menuColorIconWrap = {
  blue: 'bg-blue-500/10 text-blue-400 group-hover:bg-blue-500 group-hover:text-white',
  emerald: 'bg-emerald-500/10 text-emerald-400 group-hover:bg-emerald-500 group-hover:text-white',
  purple: 'bg-purple-500/10 text-purple-400 group-hover:bg-purple-500 group-hover:text-white',
  rose: 'bg-rose-500/10 text-rose-400 group-hover:bg-rose-500 group-hover:text-white',
  amber: 'bg-amber-500/10 text-amber-400 group-hover:bg-amber-500 group-hover:text-white',
  cyan: 'bg-cyan-500/10 text-cyan-400 group-hover:bg-cyan-500 group-hover:text-white',
  indigo: 'bg-indigo-500/10 text-indigo-400 group-hover:bg-indigo-500 group-hover:text-white',
  red: 'bg-red-500/10 text-red-400 group-hover:bg-red-500 group-hover:text-white',
};

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null); // 'finops' | 'performance' | null

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const linkClass = isScrolled
    ? 'text-slate-300 hover:text-white'
    : 'text-slate-600 hover:text-slate-900';
  const logoTextClass = isScrolled ? 'text-white' : 'text-slate-900';

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 font-sans ${
          isScrolled
            ? 'bg-[#0B0F19]/90 backdrop-blur-md border-b border-slate-800/50 py-4'
            : 'bg-transparent py-6'
        }`}
        onMouseLeave={() => setActiveDropdown(null)}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* LOGO */}
          <div className="flex items-center gap-2 cursor-pointer z-20">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-teal-400 rounded-lg flex items-center justify-center">
              <Zap className="text-white fill-white" size={18} />
            </div>
            <span className={`text-2xl font-bold tracking-tight ${logoTextClass}`}>Quper</span>
          </div>

          {/* DESKTOP NAV */}
          <div className="hidden md:flex items-center gap-8 h-full">
            {/* FinOps */}
            <div
              className="relative h-full flex items-center"
              onMouseEnter={() => setActiveDropdown('finops')}
            >
              <button className={`flex items-center gap-1 ${linkClass} font-medium transition-colors py-2`}>
                FinOps{' '}
                <ChevronDown
                  size={14}
                  className={`transition-transform duration-200 ${activeDropdown === 'finops' ? 'rotate-180' : ''}`}
                />
              </button>
            </div>

            {/* Performance */}
            <div
              className="relative h-full flex items-center"
              onMouseEnter={() => setActiveDropdown('performance')}
            >
              <button className={`flex items-center gap-1 ${linkClass} font-medium transition-colors py-2`}>
                Performance{' '}
                <ChevronDown
                  size={14}
                  className={`transition-transform duration-200 ${activeDropdown === 'performance' ? 'rotate-180' : ''}`}
                />
              </button>
            </div>

            <a href="#" className={`font-medium transition-colors ${linkClass}`}>
              Pricing
            </a>
            <a href="#" className={`font-medium transition-colors ${linkClass}`}>
              Blog
            </a>
          </div>

          {/* ACTIONS */}
          <div className="hidden md:flex items-center gap-4 z-20">
            <button className={`font-semibold transition-colors ${linkClass}`}>Sign in</button>
            <button className="bg-emerald-500 hover:bg-emerald-600 text-white px-5 py-2.5 rounded-lg font-bold transition-all shadow-[0_0_20px_rgba(16,185,129,0.3)] hover:shadow-[0_0_25px_rgba(16,185,129,0.5)]">
              Book a demo
            </button>
          </div>

          {/* MOBILE BTN */}
          <div className="md:hidden z-20">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={isScrolled ? 'text-white' : 'text-slate-900'}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>

        {/* MEGA MENU */}
        <AnimatePresence>
          {activeDropdown && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="absolute top-full left-0 right-0 bg-[#0F1623] border-b border-slate-800 shadow-2xl pt-6 pb-8 z-10"
              onMouseEnter={() => setActiveDropdown(activeDropdown)}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <div className="max-w-7xl mx-auto px-6">
                {activeDropdown === 'finops' && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    <MenuCard icon={<Coins />} color="blue" title="Spend Intelligence" desc="Track daily burn rates & forecast spend." />
                    <MenuCard icon={<BarChart3 />} color="emerald" title="Usage Economics" desc="Measure unit cost efficiency & idle resources." />
                    <MenuCard icon={<Tag />} color="purple" title="Allocation Readiness" desc="Fix untagged costs & attribution gaps." />
                    <MenuCard icon={<AlertOctagon />} color="rose" title="Cost Signals" desc="Detect anomalies before budget breaches." />
                  </div>
                )}

                {activeDropdown === 'performance' && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    <MenuCard icon={<Activity />} color="amber" title="Workload Intelligence" desc="Analyze query execution & wait times." />
                    <MenuCard icon={<Cpu />} color="cyan" title="Resource Utilization" desc="Optimize compute capacity & memory pressure." />
                    <MenuCard icon={<Database />} color="indigo" title="Data Access Patterns" desc="Identify hot tables & optimize storage tiers." />
                    <MenuCard icon={<Zap />} color="red" title="Performance Signals" desc="Real-time alerts on degradation & spills." />
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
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
              <a href="#" className="text-lg font-semibold text-slate-300">FinOps</a>
              <a href="#" className="text-lg font-semibold text-slate-300">Performance</a>
              <a href="#" className="text-lg font-semibold text-slate-300">Pricing</a>
              <a href="#" className="text-lg font-semibold text-slate-300">Blog</a>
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

const MenuCard = ({ icon, color, title, desc }) => (
  <a
    href="#"
    className="group p-4 rounded-xl hover:bg-slate-800/50 transition-all border border-transparent hover:border-slate-700/50"
  >
    <div
      className={`w-10 h-10 rounded-lg flex items-center justify-center mb-3 transition-colors ${
        menuColorIconWrap[color] || 'bg-slate-700/30 text-slate-200 group-hover:bg-slate-700 group-hover:text-white'
      }`}
    >
      {React.cloneElement(icon, { size: 20 })}
    </div>
    <h4 className="text-white font-bold text-sm mb-1 group-hover:text-blue-400 transition-colors">{title}</h4>
    <p className="text-slate-400 text-xs leading-relaxed">{desc}</p>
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

// --- HERO RIGHT: TRANSFORMATION STREAM ---
const issues = [
  {
    id: 1,
    problem: 'Untagged EC2 Spend',
    pSub: '$4,200 unallocated/mo',
    solution: 'Auto-Tagging Applied',
    sSub: '100% Attribution Score',
    icon: <Tag size={18} />,
    color: 'purple',
  },
  {
    id: 2,
    problem: 'Idle Redshift Cluster',
    pSub: '0% usage for 12h',
    solution: 'Cluster Paused',
    sSub: 'Saved $120/day',
    icon: <Server size={18} />,
    color: 'rose',
  },
  {
    id: 3,
    problem: 'Long Running Query',
    pSub: 'Duration > 6h',
    solution: 'Query Optimized',
    sSub: 'Reduced to 45m',
    icon: <Activity size={18} />,
    color: 'amber',
  },
  {
    id: 4,
    problem: 'Forecast Breach',
    pSub: 'Trending +40% MoM',
    solution: 'Budget Guardrail',
    sSub: 'Alert Sent to Slack',
    icon: <AlertOctagon size={18} />,
    color: 'blue',
  },
];

const HeroTransformationStream = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % issues.length);
    }, 3500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-full max-w-md mx-auto h-[500px] perspective-1000">
      <div className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-3xl overflow-hidden shadow-2xl">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:20px_20px] opacity-20" />

        {/* Central Processing Zone */}
        <div className="absolute top-1/2 left-0 right-0 h-[140px] -translate-y-1/2 z-10">
          <div className="absolute top-0 left-4 right-4 h-[1px] bg-gradient-to-r from-transparent via-emerald-500/50 to-transparent" />
          <div className="absolute bottom-0 left-4 right-4 h-[1px] bg-gradient-to-r from-transparent via-emerald-500/50 to-transparent" />
          <div className="absolute inset-0 bg-emerald-500/5 blur-xl" />
        </div>

        <div className="relative w-full h-full flex flex-col items-center justify-center">
          <AnimatePresence mode="popLayout">
            {issues.map((item, index) => {
              const offset = (index - activeIndex + issues.length) % issues.length;
              if (offset !== 0 && offset !== 1 && offset !== issues.length - 1) return null;

              const isMain = offset === 0;
              const isEntering = offset === 1;

              return (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ y: 150, opacity: 0, scale: 0.8 }}
                  animate={{
                    y: isMain ? 0 : isEntering ? 140 : -140,
                    opacity: isMain ? 1 : 0.4,
                    scale: isMain ? 1 : 0.9,
                    zIndex: isMain ? 20 : 10,
                  }}
                  exit={{ y: -200, opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.8, ease: 'easeInOut' }}
                  className="absolute w-[90%]"
                >
                  <StreamCard item={item} isActive={isMain} />
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

const StreamCard = ({ item, isActive }) => {
  return (
    <div
      className={`relative overflow-hidden rounded-xl border shadow-lg transition-all duration-500 ${
        isActive ? 'bg-[#0f172a] border-slate-700' : 'bg-slate-800 border-slate-800 grayscale'
      }`}
    >
      {/* Problem */}
      <div className="p-4 border-b border-slate-700/50 flex justify-between items-center bg-red-500/5 relative">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-red-500/10 flex items-center justify-center text-red-500">
            <AlertTriangle size={16} />
          </div>
          <div>
            <p className="text-xs font-bold text-red-400 uppercase tracking-wider">Issue Detected</p>
            <p className="text-slate-200 font-semibold text-sm">{item.problem}</p>
          </div>
        </div>
        <span className="text-xs text-red-400 font-mono bg-red-500/10 px-2 py-1 rounded">{item.pSub}</span>
      </div>

      {/* Processing */}
      <AnimatePresence>
        {isActive && (
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: 'auto' }}
            exit={{ height: 0 }}
            className="overflow-hidden"
          >
            <div className="h-1 w-full bg-slate-800 relative">
              <motion.div
                className="absolute left-0 top-0 bottom-0 bg-emerald-500 shadow-[0_0_10px_#10b981]"
                initial={{ width: '0%' }}
                animate={{ width: '100%' }}
                transition={{ duration: 1.5, ease: 'linear', delay: 0.2 }}
              />
            </div>
            <div className="bg-emerald-950/30 py-1 flex justify-center items-center gap-2">
              <RefreshCw size={10} className="text-emerald-500 animate-spin" />
              <span className="text-[10px] text-emerald-500 font-mono uppercase tracking-widest">
                Quper AI Resolving...
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Solution */}
      <motion.div className={`p-4 bg-emerald-500/5 transition-opacity duration-500 ${isActive ? 'opacity-100' : 'opacity-30'}`}>
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-400">
              <CheckCircle size={16} />
            </div>
            <div>
              <p className="text-xs font-bold text-emerald-400 uppercase tracking-wider">Resolved</p>
              <p className="text-white font-bold text-sm">{item.solution}</p>
            </div>
          </div>
          {isActive && (
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 1.5, type: 'spring' }}
              className="text-xs text-emerald-300 font-mono bg-emerald-500/20 px-2 py-1 rounded border border-emerald-500/30"
            >
              {item.sSub}
            </motion.span>
          )}
        </div>
      </motion.div>
    </div>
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

    if (status === 'results') {
      // auto-advance (replaces the cursor/scan animation)
      timers.push(setTimeout(() => setStatus('action'), 900));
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
                        <span className="text-sm font-medium text-slate-500">Analyzing query logs…</span>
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

// --- FINOPS FEATURES (Quper Framework: interactive) ---
const finOpsFeaturesData = [
  {
    id: 0,
    title: 'Spend Intelligence',
    subtitle: 'Total Visibility',
    desc: 'See exactly where every dollar goes across AWS, Snowflake, and Databricks.',
    color: 'blue',
    icon: <Coins size={24} />,
  },
  {
    id: 1,
    title: 'Usage Economics',
    subtitle: 'Unit Cost Efficiency',
    desc: 'Map cloud spend to business metrics. Are you paying more for the same traffic?',
    color: 'emerald',
    icon: <BarChart3 size={24} />,
  },
  {
    id: 2,
    title: 'Allocation Readiness',
    subtitle: '100% Chargeback',
    desc: 'Fix untagged resources automatically. Assign every cent to a team or product.',
    color: 'purple',
    icon: <Tag size={24} />,
  },
  {
    id: 3,
    title: 'Cost Signals',
    subtitle: 'Real-time Anomalies',
    desc: 'Catch budget spikes instantly. Get alerted before the invoice arrives.',
    color: 'rose',
    icon: <AlertOctagon size={24} />,
  },
];

// Tailwind-safe color maps (avoid bg-${color} etc.)
const finOpsActiveBorder = {
  blue: 'border-blue-500/50',
  emerald: 'border-emerald-500/50',
  purple: 'border-purple-500/50',
  rose: 'border-rose-500/50',
};

const finOpsIconActive = {
  blue: 'bg-blue-500/20 text-blue-400',
  emerald: 'bg-emerald-500/20 text-emerald-400',
  purple: 'bg-purple-500/20 text-purple-400',
  rose: 'bg-rose-500/20 text-rose-400',
};

const FinOpsFeatures = () => {
  const [activeTab, setActiveTab] = useState(0);

  // More realistic sample data (daily spend in $k)
  const spendTrend = useMemo(
    () => [10.8, 11.4, 10.9, 10.2, 9.8, 10.1, 9.6, 9.4, 9.1, 9.7, 9.3, 9.0],
    []
  );

  const spendTrendMax = useMemo(() => Math.max(...spendTrend), [spendTrend]);
  const spendTrendAvg = useMemo(
    () => Math.round((spendTrend.reduce((a, b) => a + b, 0) / spendTrend.length) * 10) / 10,
    [spendTrend]
  );

  // Infinite loop
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTab((prev) => (prev + 1) % finOpsFeaturesData.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-[#0B0F19] py-24 relative overflow-hidden">
      {/* Background ambience */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-600/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-20 max-w-3xl mx-auto space-y-4">
          <h2 className="text-sm font-bold tracking-[0.2em] text-emerald-400 uppercase">
            The Quper Framework
          </h2>
          <h3 className="text-4xl md:text-5xl font-bold text-white leading-tight">
            Complete Financial <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">
              Observability &amp; Control
            </span>
          </h3>
          <p className="text-slate-400 text-lg leading-relaxed">
            A single system to track spend, measure unit economics, fix allocation gaps, and detect anomalies — across your entire data stack.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          {/* LEFT: Menu list */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            {finOpsFeaturesData.map((feature, index) => {
              const isActive = activeTab === index;
              const activeBorder = finOpsActiveBorder[feature.color] || 'border-slate-700/50';
              const iconActive = finOpsIconActive[feature.color] || 'bg-slate-800 text-slate-300';

              return (
                <div
                  key={feature.id}
                  onClick={() => setActiveTab(index)}
                  className={`group relative p-6 rounded-2xl cursor-pointer border transition-all duration-500 ${
                    isActive
                      ? `bg-[#0f172a] ${activeBorder} shadow-2xl`
                      : 'bg-transparent border-transparent hover:bg-white/5 opacity-60 hover:opacity-100'
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div
                      className={`p-3 rounded-xl transition-colors ${
                        isActive ? iconActive : 'bg-slate-800 text-slate-500'
                      }`}
                    >
                      {feature.icon}
                    </div>
                    <div>
                      <h4
                        className={`text-lg font-bold mb-1 transition-colors ${
                          isActive ? 'text-white' : 'text-slate-400'
                        }`}
                      >
                        {feature.title}
                      </h4>
                      <p className="text-slate-400 text-sm leading-relaxed">{feature.desc}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* RIGHT: Interactive dashboard */}
          <div className="lg:col-span-7 h-[480px] relative perspective-1000">
            <div className="absolute inset-0 bg-[#0F1623] rounded-3xl border border-slate-800 shadow-[0_0_50px_-10px_rgba(0,0,0,0.5)] overflow-hidden flex flex-col">
              {/* Fake browser header */}
              <div className="h-12 bg-slate-900 border-b border-slate-800 flex items-center px-4 justify-between">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/50" />
                  <div className="w-3 h-3 rounded-full bg-amber-500/20 border border-amber-500/50" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500/20 border border-emerald-500/50" />
                </div>
                <div className="text-[10px] text-slate-500 font-mono flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" /> dashboard.quper.io
                </div>
              </div>

              {/* Dynamic content */}
              <div className="flex-1 relative p-8">
                <AnimatePresence mode="wait">
                  {/* 1) Spend Intelligence */}
                  {activeTab === 0 && (
                    <motion.div
                      key="spend"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 1.05 }}
                      transition={{ duration: 0.4 }}
                      className="h-full flex flex-col"
                    >
                      {/* KPI Row */}
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                        <div className="bg-slate-900 border border-slate-700/50 p-4 rounded-xl">
                          <div className="flex justify-between items-start mb-2">
                            <Cloud size={16} className="text-slate-400" />
                            <span className="text-xs text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">-8% WoW</span>
                          </div>
                          <p className="text-slate-400 text-xs uppercase">Total Cloud Spend (7d)</p>
                          <p className="text-2xl font-bold text-white mt-1">$128,940</p>
                          <p className="text-[11px] text-slate-500 mt-1">Prev 7d: $140,270</p>
                        </div>

                        <div className="bg-slate-900 border border-slate-700/50 p-4 rounded-xl">
                          <div className="flex justify-between items-start mb-2">
                            <ArrowDownRight size={16} className="text-emerald-400" />
                            <span className="text-xs text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">On Track</span>
                          </div>
                          <p className="text-slate-400 text-xs uppercase">Monthly Forecast</p>
                          <p className="text-2xl font-bold text-white mt-1">$512,300</p>
                          <p className="text-[11px] text-slate-500 mt-1">Budget: $540,000</p>
                        </div>

                        <div className="bg-slate-900 border border-slate-700/50 p-4 rounded-xl">
                          <div className="flex justify-between items-start mb-2">
                            <BarChart3 size={16} className="text-slate-400" />
                            <span className="text-xs text-rose-400 bg-rose-500/10 px-2 py-0.5 rounded border border-rose-500/20">+14% MoM</span>
                          </div>
                          <p className="text-slate-400 text-xs uppercase">Top Driver</p>
                          <p className="text-2xl font-bold text-white mt-1">Compute</p>
                          <p className="text-[11px] text-slate-500 mt-1">EC2 + Warehouse scaling</p>
                        </div>
                      </div>

                      {/* Spend Trend + Breakdown */}
                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 flex-1">
                        {/* Trend */}
                        <div className="lg:col-span-7 bg-slate-900/50 rounded-xl border border-slate-800 p-6 flex flex-col">
                          <div className="flex items-center justify-between mb-4">
                            <div>
                              <p className="text-white font-bold">Spend Trend</p>
                              <p className="text-slate-500 text-xs">Daily spend (last 12 days)</p>
                            </div>
                            <div className="text-xs text-slate-400 font-mono">Updated 2m ago</div>
                          </div>
                          <div className="flex items-center justify-between mb-3">
                            <div className="text-[11px] text-slate-500">
                              Avg: <span className="text-slate-300 font-semibold">${spendTrendAvg}k/day</span>
                            </div>
                            <div className="text-[11px] text-slate-500 font-mono">Range: ${spendTrend[spendTrend.length - 1]}k → ${spendTrendMax}k</div>
                          </div>

                          <div className="relative flex-1 min-h-[240px] mt-2">
                            {/* Grid lines */}
                            <div className="absolute inset-0 flex flex-col justify-between pointer-events-none">
                              {[1, 2, 3, 4].map((k) => (
                                <div key={k} className="w-full border-t border-slate-800/70 border-dashed" />
                              ))}
                            </div>

                            {/* Bars */}
                            <div className="relative h-full flex items-end gap-3">
                              {spendTrend.map((v, i) => {
                                const pct = Math.max(6, Math.round((v / spendTrendMax) * 100));
                                return (
                                  <div key={i} className="flex-1 flex flex-col items-center gap-2 group">
                                    <div className="w-full h-full rounded-xl bg-slate-800/40 overflow-hidden flex items-end relative">
                                      <motion.div
                                        initial={{ height: 0 }}
                                        animate={{ height: `${pct}%` }}
                                        transition={{ delay: i * 0.03, duration: 0.45 }}
                                        className="w-full bg-blue-500/80 group-hover:bg-blue-400 transition-colors"
                                      />

                                      {/* Tooltip */}
                                      <div className="absolute -top-9 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <div className="text-[10px] text-white bg-slate-900 px-2 py-1 rounded border border-slate-700 shadow">
                                          ${v.toFixed(1)}k
                                        </div>
                                      </div>
                                    </div>
                                    <div className="text-[10px] text-slate-600">D{i + 1}</div>
                                  </div>
                                );
                              })}
                            </div>

                            {/* Baseline */}
                            <div className="absolute bottom-0 left-0 right-0 h-px bg-slate-800/80" />
                          </div>
                        </div>

                        {/* Breakdown */}
                        <div className="lg:col-span-5 bg-slate-900/50 rounded-xl border border-slate-800 p-6">
                          <div className="flex items-center justify-between mb-4">
                            <div>
                              <p className="text-white font-bold">Top Cost Drivers</p>
                              <p className="text-slate-500 text-xs">Last 7d by service</p>
                            </div>
                            <MoreHorizontal size={16} className="text-slate-500" />
                          </div>

                          <div className="space-y-3">
                            {[
                              { name: 'AWS EC2', cost: '$46,210', delta: '+9%' },
                              { name: 'Snowflake Warehouse', cost: '$31,540', delta: '+4%' },
                              { name: 'Databricks DBUs', cost: '$24,880', delta: '-6%' },
                              { name: 'S3 + Storage', cost: '$13,760', delta: '+2%' },
                            ].map((row, idx) => (
                              <div key={idx} className="flex items-center justify-between p-3 rounded-lg bg-slate-900 border border-slate-800">
                                <div className="flex flex-col">
                                  <span className="text-sm font-semibold text-slate-200">{row.name}</span>
                                  <span className="text-[11px] text-slate-500">Allocation confidence: {idx === 0 ? '92%' : idx === 1 ? '88%' : idx === 2 ? '85%' : '79%'}</span>
                                </div>
                                <div className="text-right">
                                  <div className="text-sm font-bold text-white">{row.cost}</div>
                                  <div className={`text-[11px] ${row.delta.startsWith('-') ? 'text-emerald-400' : 'text-rose-400'}`}>{row.delta}</div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {/* 2) Usage Economics */}
                  {activeTab === 1 && (
                    <motion.div
                      key="usage"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.4 }}
                      className="h-full flex flex-col"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
                        <div>
                          <h4 className="text-white font-bold text-lg">Unit Economics</h4>
                          <p className="text-slate-400 text-xs">Cost per 1k queries vs throughput</p>
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                          <div className="px-3 py-2 rounded-lg bg-slate-900 border border-slate-800">
                            <p className="text-[10px] text-slate-500 uppercase">Cost / 1k Queries</p>
                            <p className="text-lg font-bold text-emerald-400">$3.84</p>
                          </div>
                          <div className="px-3 py-2 rounded-lg bg-slate-900 border border-slate-800">
                            <p className="text-[10px] text-slate-500 uppercase">Throughput</p>
                            <p className="text-lg font-bold text-blue-400">28.6k/hr</p>
                          </div>
                        </div>
                      </div>

                      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-4">
                        <div className="lg:col-span-8 bg-slate-900/50 rounded-xl border border-slate-800 p-6 relative overflow-hidden">
                          <div className="flex items-center justify-between mb-4">
                            <p className="text-white font-bold">Efficiency Trend</p>
                            <span className="text-xs text-slate-400 font-mono">p95 runtime: 1.8s</span>
                          </div>

                          {/* Grid lines */}
                          <div className="absolute inset-6 flex flex-col justify-between pointer-events-none">
                            {[1, 2, 3, 4].map((i) => (
                              <div key={i} className="w-full border-t border-slate-800 border-dashed" />
                            ))}
                          </div>

                          <svg className="w-full h-full" viewBox="0 0 500 220" preserveAspectRatio="none">
                            {/* Cost line (down) */}
                            <motion.path
                              d="M0,70 C120,30 210,110 320,140 C390,160 440,150 500,165"
                              fill="none"
                              stroke="#10b981"
                              strokeWidth="3"
                              initial={{ pathLength: 0 }}
                              animate={{ pathLength: 1 }}
                              transition={{ duration: 1.6, ease: 'easeInOut' }}
                            />
                            {/* Throughput (up) */}
                            <motion.path
                              d="M0,170 C140,160 220,120 320,90 C400,70 450,55 500,45"
                              fill="none"
                              stroke="#3b82f6"
                              strokeWidth="3"
                              strokeDasharray="6,6"
                              initial={{ pathLength: 0 }}
                              animate={{ pathLength: 1 }}
                              transition={{ duration: 1.6, ease: 'easeInOut' }}
                            />
                          </svg>

                          <div className="absolute top-6 right-6 text-xs text-blue-400 font-bold bg-slate-900 px-2 py-1 rounded border border-blue-500/30">
                            Throughput ↑
                          </div>
                          <div className="absolute bottom-6 right-6 text-xs text-emerald-400 font-bold bg-slate-900 px-2 py-1 rounded border border-emerald-500/30">
                            Unit Cost ↓
                          </div>
                        </div>

                        <div className="lg:col-span-4 bg-slate-900/50 rounded-xl border border-slate-800 p-6">
                          <p className="text-white font-bold mb-3">Breakdown</p>
                          <div className="space-y-3">
                            {[
                              { k: 'Snowflake Credits', v: '9,840', note: '+3% WoW' },
                              { k: 'Databricks DBUs', v: '6,210', note: '-5% WoW' },
                              { k: 'Redshift CPU hrs', v: '1,980', note: '+2% WoW' },
                              { k: 'Cache Hit Rate', v: '86%', note: '+4 pts' },
                            ].map((r, idx) => (
                              <div key={idx} className="flex items-center justify-between p-3 rounded-lg bg-slate-900 border border-slate-800">
                                <div className="text-sm text-slate-200 font-semibold">{r.k}</div>
                                <div className="text-right">
                                  <div className="text-sm font-bold text-white">{r.v}</div>
                                  <div className="text-[11px] text-slate-500">{r.note}</div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {/* 3) Allocation Readiness */}
                  {activeTab === 2 && (
                    <motion.div
                      key="allocation"
                      initial={{ opacity: 0, rotateY: 90 }}
                      animate={{ opacity: 1, rotateY: 0 }}
                      exit={{ opacity: 0, rotateY: -90 }}
                      transition={{ duration: 0.5 }}
                      className="h-full flex flex-col"
                    >
                      <div className="flex items-center justify-between mb-6">
                        <div>
                          <h4 className="text-white font-bold text-lg">Allocation Readiness</h4>
                          <p className="text-slate-400 text-xs">Tag coverage + confidence score</p>
                        </div>
                        <div className="text-right">
                          <p className="text-2xl font-bold text-purple-400">91%</p>
                          <p className="text-slate-500 text-xs uppercase">Confidence</p>
                        </div>
                      </div>

                      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-4">
                        <div className="lg:col-span-5 bg-slate-900/50 rounded-xl border border-slate-800 p-6 flex items-center justify-center">
                          <div className="relative w-44 h-44">
                            <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
                              <circle cx="50" cy="50" r="40" stroke="#1e293b" strokeWidth="10" fill="none" />
                              <motion.circle
                                cx="50" cy="50" r="40"
                                stroke="#a855f7" strokeWidth="10" fill="none"
                                strokeDasharray="251.2" strokeDashoffset="251.2"
                                animate={{ strokeDashoffset: 23 }}
                                transition={{ duration: 1.3, ease: 'easeOut' }}
                              />
                            </svg>
                            <div className="absolute inset-0 flex flex-col items-center justify-center">
                              <span className="text-3xl font-bold text-white">94%</span>
                              <span className="text-[10px] uppercase text-slate-400">Tagged Spend</span>
                              <span className="text-[11px] text-slate-500 mt-1">Unallocated: $7,420</span>
                            </div>
                          </div>
                        </div>

                        <div className="lg:col-span-7 bg-slate-900/50 rounded-xl border border-slate-800 p-6">
                          <div className="flex items-center justify-between mb-3">
                            <p className="text-white font-bold">Missing / Bad Tags</p>
                            <span className="text-xs text-slate-500 font-mono">Key: owner, cost_center</span>
                          </div>

                          <div className="space-y-3">
                            {[
                              { res: 'aws:ec2:i-0f9a…23b', team: 'platform', gap: 'missing cost_center', est: '$1,120/mo' },
                              { res: 'snowflake:wh:ETL_LARGE', team: 'data-eng', gap: 'owner mismatch', est: '$2,430/mo' },
                              { res: 'databricks:job:ingest_42', team: 'analytics', gap: 'missing owner', est: '$980/mo' },
                              { res: 'aws:rds:orders-prod', team: 'payments', gap: 'missing env tag', est: '$760/mo' },
                            ].map((r, i) => (
                              <motion.div
                                key={i}
                                initial={{ x: 16, opacity: 0 }}
                                animate={{ x: 0, opacity: 1 }}
                                transition={{ delay: i * 0.08 }}
                                className="flex items-center justify-between p-3 bg-slate-900 border border-slate-800 rounded-lg"
                              >
                                <div className="flex flex-col">
                                  <span className="text-xs text-slate-300 font-mono">{r.res}</span>
                                  <span className="text-[11px] text-slate-500">Team: <span className="text-slate-300 font-semibold">{r.team}</span> · {r.gap}</span>
                                </div>
                                <div className="flex items-center gap-3">
                                  <span className="text-[11px] text-slate-400">{r.est}</span>
                                  <button className="text-[10px] bg-purple-500/20 text-purple-400 px-2 py-1 rounded hover:bg-purple-500 hover:text-white transition-colors">
                                    Auto-Fix
                                  </button>
                                </div>
                              </motion.div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {/* 4) Cost Signals */}
                  {activeTab === 3 && (
                    <motion.div
                      key="signals"
                      initial={{ opacity: 0, scale: 1.1 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      transition={{ duration: 0.4 }}
                      className="h-full flex flex-col"
                    >
                      <div className="bg-rose-500/10 border border-rose-500/30 p-4 rounded-xl flex items-center justify-between gap-4 mb-6">
                        <div className="flex items-center gap-4">
                          <div className="p-2 bg-rose-500/20 rounded-full text-rose-500 animate-pulse">
                            <AlertOctagon size={24} />
                          </div>
                          <div>
                            <h4 className="text-rose-400 font-bold">Critical Anomaly Detected</h4>
                            <p className="text-rose-300/70 text-xs">Compute spend spiked above baseline in the last 90 minutes.</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-xs text-slate-400 font-mono">Incident: CS-1842</p>
                          <p className="text-[11px] text-slate-500">Detected 7m ago</p>
                        </div>
                      </div>

                      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-4">
                        {/* Spike chart */}
                        <div className="lg:col-span-7 bg-slate-900/50 rounded-xl border border-slate-800 p-6 relative">
                          <div className="flex items-center justify-between mb-4">
                            <p className="text-white font-bold">Spend Spike Timeline</p>
                            <span className="text-xs text-slate-500">baseline: $220/hr · current: $510/hr</span>
                          </div>

                          <div className="h-[220px] flex items-end gap-1 relative">
                            {[20, 22, 21, 23, 22, 24, 23, 25, 52, 68, 84, 70].map((h, i) => (
                              <motion.div
                                key={i}
                                initial={{ height: '18%' }}
                                animate={{ height: `${h}%` }}
                                transition={{ delay: i * 0.04, type: 'spring' }}
                                className={`flex-1 rounded-t-sm ${h > 45 ? 'bg-rose-500 shadow-[0_0_15px_#f43f5e]' : 'bg-slate-700'}`}
                              />
                            ))}

                            <div className="absolute top-[35%] left-0 right-0 border-t border-dashed border-slate-500 opacity-50">
                              <span className="absolute -top-5 right-0 text-[10px] text-slate-500">Budget Guardrail</span>
                            </div>
                          </div>
                        </div>

                        {/* Details */}
                        <div className="lg:col-span-5 bg-slate-900/50 rounded-xl border border-slate-800 p-6">
                          <p className="text-white font-bold mb-3">What Changed</p>
                          <div className="space-y-3">
                            <div className="p-3 rounded-lg bg-slate-900 border border-slate-800">
                              <p className="text-xs text-slate-400 uppercase">Suspected Root Cause</p>
                              <p className="text-sm text-slate-200 font-semibold mt-1">Autoscaling increased warehouse size (XL → 3XL)</p>
                              <p className="text-[11px] text-slate-500 mt-1">Triggered by ETL backfill + concurrency surge</p>
                            </div>

                            <div className="p-3 rounded-lg bg-slate-900 border border-slate-800">
                              <p className="text-xs text-slate-400 uppercase">Impacted Resources</p>
                              <div className="mt-2 space-y-2">
                                {[
                                  { r: 'snowflake:wh:ETL_3XL', c: '$180/hr' },
                                  { r: 'aws:ec2:c6i.8xlarge', c: '$96/hr' },
                                  { r: 'databricks:job:backfill_2026_01', c: '$72/hr' },
                                ].map((x, idx) => (
                                  <div key={idx} className="flex items-center justify-between text-xs">
                                    <span className="text-slate-300 font-mono">{x.r}</span>
                                    <span className="text-rose-300 font-semibold">{x.c}</span>
                                  </div>
                                ))}
                              </div>
                            </div>

                            <div className="p-3 rounded-lg bg-slate-900 border border-slate-800">
                              <p className="text-xs text-slate-400 uppercase">Recommended Action</p>
                              <p className="text-sm text-slate-200 font-semibold mt-1">Clamp warehouse max size to XL and reroute backfill to off-peak</p>
                              <div className="mt-3 flex items-center gap-2">
                                <button className="text-[10px] bg-slate-800 text-white px-3 py-1.5 rounded hover:bg-slate-700 transition-colors">Create Jira</button>
                                <button className="text-[10px] bg-rose-500/20 text-rose-300 px-3 py-1.5 rounded hover:bg-rose-500 hover:text-white transition-colors">Notify Slack</button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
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
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#050A14] border-t border-slate-800 text-slate-400 font-sans">
      {/* Top CTA */}
      <div className="border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left */}
          <div className="lg:col-span-7">
            <h3 className="text-3xl md:text-4xl font-bold text-white mb-3">
              Ready to control your cloud spend?
            </h3>
            <p className="text-slate-400 text-base md:text-lg max-w-2xl">
              Join forward-thinking engineering teams today. Get visibility, unit economics, allocation confidence, and real-time anomaly alerts — in one place.
            </p>

            <div className="mt-6 flex flex-col sm:flex-row sm:items-center gap-3">
              <button className="px-6 py-3 rounded-lg bg-emerald-500 text-white font-bold hover:bg-emerald-600 transition-colors shadow-lg shadow-emerald-500/20">
                Book a Demo
              </button>
              <button className="px-6 py-3 rounded-lg bg-slate-800 text-white font-bold hover:bg-slate-700 transition-colors border border-slate-700">
                Start Free Trial
              </button>
              <button
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="px-6 py-3 rounded-lg bg-transparent text-slate-300 font-bold hover:text-white transition-colors border border-slate-700/60 hover:border-slate-600 w-full sm:w-auto"
              >
                Back to top
              </button>
            </div>
          </div>

          {/* Right: Newsletter */}
          <div className="lg:col-span-5">
            <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6 md:p-7">
              <div className="flex items-center justify-between gap-4 mb-4">
                <div>
                  <p className="text-white font-bold text-lg">Get FinOps insights</p>
                  <p className="text-slate-500 text-sm">Monthly playbooks, benchmarks, and best practices.</p>
                </div>
                <div className="hidden sm:flex items-center gap-2 text-[10px] font-mono text-slate-500">
                  <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  no spam
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  placeholder="Work email"
                  className="flex-1 px-4 py-3 rounded-lg bg-[#0B0F19] border border-slate-700 text-slate-200 placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-emerald-500/40"
                />
                <button className="px-5 py-3 rounded-lg bg-white text-slate-900 font-bold hover:bg-slate-200 transition-colors">
                  Subscribe
                </button>
              </div>

              <p className="text-[11px] text-slate-500 mt-3">
                By subscribing you agree to receive emails from Quper. Unsubscribe anytime.
              </p>
            </div>
          </div>
        </div>

        {/* Blog scroller label + scroller */}
        <div className="max-w-7xl mx-auto px-6 pb-14">
          <div className="flex items-center justify-between mb-4">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500">From the blog</p>
            <a href="#" className="text-xs font-bold text-emerald-400 hover:text-emerald-300 transition-colors">View all →</a>
          </div>

          <div className="relative w-full overflow-hidden py-6">
            <div className="absolute top-0 left-0 w-24 md:w-32 h-full bg-gradient-to-r from-[#050A14] to-transparent z-20 pointer-events-none" />
            <div className="absolute top-0 right-0 w-24 md:w-32 h-full bg-gradient-to-l from-[#050A14] to-transparent z-20 pointer-events-none" />

            <motion.div
              className="flex gap-6 md:gap-8 w-max"
              animate={{ x: ['0%', '-50%'] }}
              transition={{ ease: 'linear', duration: 40, repeat: Infinity }}
            >
              {[...blogPosts, ...blogPosts].map((post, index) => (
                <BlogCard key={`${post.id}-${index}`} post={post} />
              ))}
            </motion.div>
          </div>
        </div>
      </div>

      {/* Links */}
      <div className="max-w-7xl mx-auto px-6 py-14 grid grid-cols-2 md:grid-cols-4 gap-10">
        {/* Brand */}
        <div className="col-span-2 md:col-span-1">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-7 h-7 bg-gradient-to-br from-blue-500 to-emerald-500 rounded-md flex items-center justify-center">
              <Zap size={16} className="text-white fill-white" />
            </div>
            <span className="text-2xl font-bold text-white">Quper</span>
          </div>
          <p className="text-sm leading-relaxed mb-6">
            The automated FinOps engine for modern data teams. Predict, control, and optimize your cloud infrastructure.
          </p>

          <div className="flex items-center gap-4">
            <SocialIcon icon={<Twitter size={18} />} />
            <SocialIcon icon={<Linkedin size={18} />} />
            <SocialIcon icon={<Github size={18} />} />
          </div>
        </div>

        <div>
          <h4 className="text-white font-bold mb-4">Product</h4>
          <ul className="space-y-2 text-sm">
            <FooterLink text="Spend Intelligence" />
            <FooterLink text="Usage Economics" />
            <FooterLink text="Allocation Readiness" />
            <FooterLink text="Cost Signals" />
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-4">Company</h4>
          <ul className="space-y-2 text-sm">
            <FooterLink text="About" />
            <FooterLink text="Careers" />
            <FooterLink text="Blog" />
            <FooterLink text="Contact" />
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-4">Resources</h4>
          <ul className="space-y-2 text-sm">
            <FooterLink text="Documentation" />
            <FooterLink text="Security" />
            <FooterLink text="Status" />
            <FooterLink text="Privacy" />
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="max-w-7xl mx-auto px-6 py-6 border-t border-slate-800 text-xs flex flex-col md:flex-row justify-between items-center gap-3">
        <p>© {year} Quper Inc. All rights reserved.</p>
        <div className="flex items-center gap-4 text-slate-500">
          <a href="#" className="hover:text-emerald-400 transition-colors">Terms</a>
          <a href="#" className="hover:text-emerald-400 transition-colors">Privacy</a>
          <a href="#" className="hover:text-emerald-400 transition-colors">Cookies</a>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-slate-400">All Systems Operational</span>
          </div>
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
  return (
    <div className="w-full">
      <Navbar />

      {/* 1) HERO */}
      <div className="min-h-screen bg-slate-50 text-slate-900 flex items-center justify-center p-4 md:p-10 font-sans overflow-hidden relative">
        {/* Background Blob */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-100 rounded-full blur-[120px] pointer-events-none -z-10" />

        <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* LEFT */}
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
                Stop guessing, start optimizing. Predict, control, and automate your cloud infrastructure costs with one unified platform.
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

          {/* RIGHT */}
          <HeroTransformationStream />
        </div>
      </div>

      {/* 2) TRUSTED BY */}
      <TrustedBySection />

      {/* 3) QUPER AI */}
      <AIQueryAnalysis />

      {/* 4) PLATFORM PILLARS */}
      <PlatformPillars />

      {/* 5) THE QUPER FRAMEWORK (Interactive) */}
      <FinOpsFeatures />

      {/* 6) CONNECTORS */}
      <Connectors />

      {/* 7) WORKFLOW ARCHITECTURE */}
      <WorkflowArchitecture />

      {/* 8) FOOTER */}
      <Footer />
    </div>
  );
}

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
