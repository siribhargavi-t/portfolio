import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Terminal, Cpu, Sparkles, Sun, Moon } from 'lucide-react';

const Navbar = ({ theme, toggleTheme }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [scrolled, setScrolled] = useState(false);

  const navLinks = [
    { name: 'Home', href: '#home', id: 'home' },
    { name: 'Skills', href: '#skills', id: 'skills' },
    { name: 'Projects', href: '#projects', id: 'projects' },
    { name: 'Experience', href: '#timeline', id: 'timeline' },
    { name: 'Qualifications', href: '#resume', id: 'resume' },
    { name: 'Contact', href: '#contact', id: 'contact' }
  ];

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      const scrollPosition = window.scrollY + 150;
      
      for (const link of navLinks) {
        const section = document.getElementById(link.id);
        if (section) {
          const top = section.offsetTop;
          const height = section.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(link.id);
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-white/80 dark:bg-cyber-dark/80 backdrop-blur-md border-b border-slate-200/50 dark:border-white/5 py-4 shadow-[0_4px_30px_rgba(0,0,0,0.05)] dark:shadow-[0_4px_30px_rgba(0,0,0,0.5)]' 
          : 'bg-transparent py-6 border-b border-transparent'
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <a href="#home" className="flex items-center gap-2.5 group">
          <div className="relative w-10 h-10 rounded-lg bg-gradient-to-tr from-orange-500 to-cyber-purple p-[1px] flex items-center justify-center shadow-md shadow-orange-500/10 group-hover:shadow-orange-500/30 transition-shadow">
            <div className="absolute inset-[1px] bg-slate-50 dark:bg-cyber-dark rounded-[7px] flex items-center justify-center">
              <Terminal className="w-5 h-5 text-orange-500 group-hover:scale-110 transition-transform" />
            </div>
          </div>
          <div className="flex flex-col text-left">
            <span className="font-display font-bold text-lg tracking-wider text-slate-800 dark:text-white group-hover:text-orange-500 transition-colors">
              SIRI BHARGAVI
            </span>
            <span className="text-[10px] text-orange-500 font-mono font-medium tracking-widest uppercase flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
              MY PORTFOLIO
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1.5 bg-slate-200/50 dark:bg-white/5 p-1.5 rounded-full border border-slate-300/30 dark:border-white/5 backdrop-blur-sm transition-colors duration-300">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                className={`relative px-4 py-2 text-sm font-medium tracking-wide rounded-full transition-colors ${
                  isActive 
                    ? 'text-orange-600 dark:text-white font-semibold' 
                    : 'text-slate-500 dark:text-slate-200 hover:text-slate-800 dark:hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeNavIndicator"
                    className="absolute inset-0 bg-orange-500/10 dark:bg-gradient-to-r dark:from-cyber-blue/20 dark:to-cyber-purple/20 border border-orange-500/30 dark:border-cyber-blue/30 rounded-full z-0 shadow-[0_0_10px_rgba(249,115,22,0.15)] dark:shadow-[0_0_10px_rgba(0,240,255,0.15)]"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{link.name}</span>
              </a>
            );
          })}
        </nav>

        {/* Action Button & Theme Toggle */}
        <div className="hidden md:flex items-center gap-4">
          {/* Animated Theme Toggle Switch Button */}
          <button
            onClick={toggleTheme}
            className="p-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-white/5 dark:hover:bg-white/10 text-slate-600 dark:text-slate-300 hover:text-orange-500 dark:hover:text-orange-500 border border-slate-200 dark:border-white/10 transition-all duration-300 cursor-pointer shadow-sm"
            aria-label="Toggle visual theme"
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4 text-amber-400 animate-spin" style={{ animationDuration: '30s' }} />
            ) : (
              <Moon className="w-4 h-4 text-slate-700" />
            )}
          </button>

          <a
            href="#contact"
            className="relative overflow-hidden group px-5 py-2.5 rounded-lg text-xs font-mono font-bold tracking-widest uppercase text-slate-800 dark:text-white bg-transparent border border-orange-500/50 shadow-sm shadow-orange-500/5 dark:shadow-orange-500/10 hover:shadow-orange-500/30 hover:border-orange-500 transition-all"
          >
            <div className="absolute inset-0 bg-orange-500/10 dark:bg-gradient-to-r dark:from-cyber-blue/20 dark:to-cyber-purple/20 -translate-x-full group-hover:translate-x-0 transition-transform duration-300"></div>
            <span className="relative z-10 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-orange-500 animate-pulse" />
              HIRE ME
            </span>
          </a>
        </div>

        {/* Mobile Menu Actions */}
        <div className="flex items-center gap-2 md:hidden">
          {/* Mobile Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-white/10"
          >
            {theme === 'dark' ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5" />}
          </button>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 rounded-lg text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-white/5 hover:bg-slate-100 dark:hover:bg-white/5 focus:outline-none"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden w-full bg-white dark:bg-cyber-dark/95 border-b border-slate-200 dark:border-white/5 backdrop-blur-lg absolute left-0 top-full overflow-hidden shadow-lg"
          >
            <nav className="flex flex-col p-6 gap-4">
              {navLinks.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.id}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className={`flex items-center justify-between px-4 py-3 rounded-lg text-base font-medium tracking-wide transition-all ${
                      isActive 
                        ? 'bg-orange-500/10 dark:bg-gradient-to-r dark:from-cyber-blue/10 dark:to-cyber-purple/10 text-orange-600 dark:text-white border border-orange-500/20 dark:border-cyber-blue/20 shadow-sm' 
                        : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-white/5 border border-transparent'
                    }`}
                  >
                    <span>{link.name}</span>
                    <span className={`w-1.5 h-1.5 rounded-full ${isActive ? 'bg-orange-500 shadow-[0_0_8px_#f97316]' : 'bg-slate-300 dark:bg-slate-600'}`}></span>
                  </a>
                );
              })}
              <a
                href="#contact"
                onClick={() => setIsOpen(false)}
                className="mt-2 w-full text-center py-3.5 rounded-lg text-sm font-mono font-bold tracking-widest uppercase bg-orange-500 text-white shadow-lg shadow-orange-500/20"
              >
                GET IN TOUCH
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Navbar;
