import React, { useState, useEffect } from 'react';
import CanvasBackground from './components/CanvasBackground';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Timeline from './components/Timeline';
import Resume from './components/Resume';
import Contact from './components/Contact';
import { Terminal, ShieldCheck, Heart, Radio, Activity } from 'lucide-react';

function App() {
  const [loading, setLoading] = useState(true);
  const [ping, setPing] = useState(14);
  const [loadPercentage, setLoadPercentage] = useState(0);

  // Persistent Theme State (default to 'dark' to retain premium cyberpunk vibes first)
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('portfolio-theme') || 'dark';
  });

  // Simulated portal loading sequence
  useEffect(() => {
    const timer = setInterval(() => {
      setLoadPercentage((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => setLoading(false), 300);
          return 100;
        }
        return prev + Math.floor(Math.random() * 15) + 5;
      });
    }, 80);

    // Randomize ping fluctuations
    const pingInterval = setInterval(() => {
      setPing(prev => Math.max(8, prev + Math.floor(Math.random() * 5) - 2));
    }, 3000);

    return () => {
      clearInterval(timer);
      clearInterval(pingInterval);
    };
  }, []);

  // Sync theme class on HTML element
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));
  };

  if (loading) {
    return (
      <div className="fixed inset-0 bg-[#040408] z-50 flex flex-col items-center justify-center font-mono">
        <div className="space-y-4 text-center max-w-xs w-full px-6">
          <Terminal className="w-12 h-12 text-cyber-blue mx-auto animate-pulse" />

          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span className="tracking-widest uppercase">LOADING_PORTFOLIO...</span>
              <span className="text-cyber-blue font-bold">{Math.min(loadPercentage, 100)}%</span>
            </div>

            {/* Custom progress track */}
            <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden border border-white/5">
              <div
                className="h-full bg-gradient-to-r from-cyber-blue to-cyber-purple transition-all duration-100 shadow-[0_0_8px_#00f0ff]"
                style={{ width: `${Math.min(loadPercentage, 100)}%` }}
              ></div>
            </div>
          </div>

          <div className="text-[10px] text-slate-500 uppercase tracking-wider flex items-center gap-1.5 justify-center">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping"></span>
            WELCOME TO MY PORTFOLIO
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-800 dark:bg-[#040408] dark:text-slate-200 relative overflow-hidden font-sans transition-colors duration-300 selection:bg-orange-500/20 selection:text-orange-500">
      {/* Background Interactive Particle Canvas */}
      <CanvasBackground theme={theme} />

      {/* Global Navbar */}
      <Navbar theme={theme} toggleTheme={toggleTheme} />

      {/* Main Sections Shell */}
      <main className="relative z-10">
        <Hero theme={theme} />
        <Skills theme={theme} />
        <Projects theme={theme} />
        <Timeline theme={theme} />
        <Resume theme={theme} />
        <Contact theme={theme} />
      </main>

      {/* Bottom Status Dashboard Footer */}
      <footer className="relative z-10 border-t border-slate-200 dark:border-white/5 bg-slate-50/90 dark:bg-cyber-dark/85 backdrop-blur-md py-8 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-6 flex flex-col items-center justify-center text-center gap-4">

          {/* Copyright details */}
          <div className="flex flex-col items-center text-center gap-1.5">
            <div className="font-display font-extrabold text-sm text-slate-800 dark:text-white tracking-widest uppercase">
              SIRI BHARGAVI <span className="text-orange-500">© 2026</span>
            </div>
            <div className="text-[11px] text-slate-500 font-sans flex items-center gap-1">
              Crafted with <Heart className="w-3 h-3 text-orange-500 fill-orange-500 animate-pulse" /> using React, Tailwind v4 & Framer Motion
            </div>
          </div>

        </div>
      </footer>
    </div>
  );
}

export default App;
