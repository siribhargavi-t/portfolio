import React, { useState, useEffect, useRef } from 'react';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import { Terminal, FileDown, Cpu, Database, Send, Radio, Mail } from 'lucide-react';
import { profileData } from '../profileData';

const Hero = ({ theme }) => {
  const [taglineIndex, setTaglineIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const typingSpeed = 70;
  const deletingSpeed = 40;
  const pauseTime = 1800;

  // Typewriter terminal logic
  useEffect(() => {
    let timer;
    const currentFullText = profileData.taglines[taglineIndex];

    if (!isDeleting) {
      if (displayText !== currentFullText) {
        timer = setTimeout(() => {
          setDisplayText(currentFullText.slice(0, displayText.length + 1));
        }, typingSpeed);
      } else {
        timer = setTimeout(() => setIsDeleting(true), pauseTime);
      }
    } else {
      if (displayText !== '') {
        timer = setTimeout(() => {
          setDisplayText(currentFullText.slice(0, displayText.length - 1));
        }, deletingSpeed);
      } else {
        setIsDeleting(false);
        setTaglineIndex((prev) => (prev + 1) % profileData.taglines.length);
      }
    }

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, taglineIndex]);

  // Framer Motion 3D Hover Card Tilt values
  const cardX = useMotionValue(0);
  const cardY = useMotionValue(0);
  
  // Transform to degree tilt
  const rotateX = useTransform(cardY, [-300, 300], [12, -12]);
  const rotateY = useTransform(cardX, [-300, 300], [-12, 12]);

  const handleMouseMove = (e) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    cardX.set(x);
    cardY.set(y);
  };

  const handleMouseLeave = () => {
    cardX.set(0);
    cardY.set(0);
  };

  return (
    <section id="home" className="min-h-screen relative flex items-center justify-center pt-28 pb-16 overflow-hidden transition-colors duration-300">
      {/* Mesh glowing orbs background */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] rounded-full bg-orange-500/10 blur-[120px] pointer-events-none animate-pulse-slow"></div>
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[400px] h-[400px] rounded-full bg-cyber-purple/10 blur-[140px] pointer-events-none animate-pulse-slow"></div>

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10 w-full">
        
        {/* Left Info Column */}
        <div className="lg:col-span-7 flex flex-col items-start text-left space-y-6">
          
          {/* Social Badges Row (Similar to Screenshot 1) */}
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-3.5"
          >
            {/* LinkedIn */}
            <a 
              href="https://linkedin.com/in/siribhargavi" 
              target="_blank" 
              rel="noreferrer"
              className="w-8 h-8 rounded-full bg-[#0077b5] flex items-center justify-center shadow-md hover:scale-110 hover:shadow-[#0077b5]/20 transition-all text-white flex items-center justify-center"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
              </svg>
            </a>
            {/* GitHub */}
            <a 
              href="https://github.com/siribhargavi-t" 
              target="_blank" 
              rel="noreferrer"
              className="w-8 h-8 rounded-full bg-[#181717] flex items-center justify-center shadow-md hover:scale-110 hover:shadow-black/30 transition-all text-white"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
              </svg>
            </a>
            {/* Direct Mail */}
            <a 
              href="mailto:siribhargavi97@gmail.com" 
              className="w-8 h-8 rounded-full bg-orange-600 flex items-center justify-center shadow-md hover:scale-110 hover:shadow-orange-500/20 transition-all text-white"
            >
              <Mail className="w-4 h-4" />
            </a>
          </motion.div>



          {/* Core Title */}
          <div className="space-y-1">

            <motion.h1
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-5xl md:text-7xl font-display font-extrabold tracking-tight text-slate-800 dark:text-white"
            >
              Hi, I'm <span className="text-orange-500 dark:text-gradient-blue-purple dark:glow-text-cyan">{profileData.name}</span>
            </motion.h1>
          </div>

          {/* Typing terminal emulator */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="w-full max-w-lg glass-panel rounded-lg overflow-hidden border border-slate-200/60 dark:border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.05)] dark:shadow-[0_8px_32px_rgba(0,0,0,0.5)] transition-colors duration-300"
          >
            <div className="bg-slate-100 dark:bg-cyber-dark/80 px-4 py-2.5 flex items-center justify-between border-b border-slate-200/50 dark:border-white/5 font-mono text-[11px] text-slate-500 dark:text-slate-400">
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-orange-500/80"></span>
                <span className="w-3 h-3 rounded-full bg-cyber-purple/80"></span>
                <span className="w-3 h-3 rounded-full bg-cyber-blue/80"></span>
              </div>
              <span>bash - sh - node</span>
            </div>
            <div className="p-4 bg-white/70 dark:bg-cyber-dark/40 font-mono text-left space-y-2 text-sm transition-colors duration-300">
              <div className="flex items-center gap-2">
                <span className="text-orange-500">&gt;</span>
                <span className="text-slate-600 dark:text-slate-400">Siri.currentRole</span>
              </div>
              <div className="flex items-center gap-2 pl-4">
                <span className="text-slate-800 dark:text-white">{"=>"}</span>
                <span className="text-orange-500 font-bold min-h-[20px] glow-text-cyan">
                  "{displayText}"
                  <span className="w-1.5 h-4 bg-orange-500 inline-block ml-0.5 animate-pulse"></span>
                </span>
              </div>
            </div>
          </motion.div>

          {/* Bio text */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-slate-600 dark:text-slate-400 text-lg leading-relaxed max-w-2xl font-sans"
          >
            {profileData.bio}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
          >
            <a
              href="#contact"
              className="relative group overflow-hidden px-8 py-3.5 rounded-lg text-sm font-mono font-bold tracking-widest uppercase text-white bg-orange-500 flex items-center justify-center gap-2 shadow-lg shadow-orange-500/10 hover:shadow-orange-500/30 transition-all hover:bg-orange-600 cursor-pointer"
            >
              <Send className="w-4 h-4 animate-bounce" style={{ animationDuration: '3s' }} />
              Contact Me
            </a>
            <a
              href="#resume"
              className="group border border-slate-300 dark:border-white/10 hover:border-orange-500 hover:bg-orange-500/5 px-8 py-3.5 rounded-lg text-sm font-mono font-bold tracking-widest uppercase text-slate-800 dark:text-white flex items-center justify-center gap-2 shadow-sm transition-all"
            >
              <FileDown className="w-4 h-4 text-orange-500 group-hover:scale-110 transition-transform" />
              Download CV
            </a>
          </motion.div>
        </div>

        {/* Right Coder Girl Illustration Column */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="lg:col-span-5 flex justify-center"
        >
          <motion.div
            style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="relative w-80 h-96 md:w-96 md:h-[450px] glass-panel rounded-2xl flex flex-col items-center justify-center p-6 border border-slate-200/50 dark:border-white/10 shadow-[0_15px_40px_rgba(0,0,0,0.03)] dark:shadow-[0_15px_40px_rgba(0,0,0,0.6)] cursor-grab active:cursor-grabbing group transition-all duration-300"
          >
            {/* Ambient dynamic back glow */}
            <div className="absolute inset-0 bg-gradient-to-tr from-orange-500/5 to-cyber-purple/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

            {/* Glowing avatar frame container */}
            <div 
              className={`relative w-64 h-64 md:w-72 md:h-72 rounded-full flex items-center justify-center border-2 transition-all duration-500 overflow-hidden ${
                theme === 'dark'
                  ? 'border-orange-500 shadow-[0_0_35px_rgba(249,115,22,0.45)] bg-[#0a0a14]'
                  : 'border-orange-500/40 shadow-[0_10px_30px_rgba(249,115,22,0.1)] bg-gradient-to-tr from-orange-100/60 to-orange-50/20'
              }`}
              style={{ transform: 'translateZ(50px)' }}
            >
              {theme === 'dark' ? (
                /* Dark Theme Coder Reactor Core */
                <div className="relative w-full h-full flex items-center justify-center">
                  <div className="absolute w-[80%] h-[80%] rounded-full border border-dashed border-orange-500/20 animate-spin" style={{ animationDuration: '24s' }}></div>
                  <div className="absolute w-[60%] h-[60%] rounded-full border border-orange-500/30 animate-spin" style={{ animationDuration: '12s', animationDirection: 'reverse' }}></div>
                  <div className="absolute w-20 h-20 rounded-full bg-cyber-dark border border-orange-500/50 flex items-center justify-center shadow-[0_0_20px_rgba(249,115,22,0.3)] animate-pulse">
                    <Cpu className="w-8 h-8 text-orange-500" />
                  </div>
                  
                  {/* Floating MERN Satellites */}
                  <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 15, ease: 'linear' }} className="absolute w-full h-full">
                    {/* Node R */}
                    <div className="absolute top-2 left-[calc(50%-14px)] w-8 h-8 rounded-lg bg-cyber-dark border border-cyber-blue flex items-center justify-center shadow-md">
                      <span className="text-[10px] font-bold font-mono text-cyber-blue">R</span>
                    </div>
                    {/* Node N */}
                    <div className="absolute bottom-2 left-[calc(50%-14px)] w-8 h-8 rounded-lg bg-cyber-dark border border-emerald-500 flex items-center justify-center shadow-md">
                      <span className="text-[10px] font-bold font-mono text-emerald-400">N</span>
                    </div>
                    {/* Node M */}
                    <div className="absolute top-[calc(50%-14px)] left-2 w-8 h-8 rounded-lg bg-cyber-dark border border-amber-500 flex items-center justify-center shadow-md">
                      <Database className="w-3.5 h-3.5 text-amber-500" />
                    </div>
                    {/* Node Ex */}
                    <div className="absolute top-[calc(50%-14px)] right-2 w-8 h-8 rounded-lg bg-cyber-dark border border-cyber-purple flex items-center justify-center shadow-md">
                      <span className="text-[9px] font-bold font-mono text-cyber-purple">Ex</span>
                    </div>
                  </motion.div>
                </div>
              ) : (
                /* Light Theme Coder Girl with Laptop Vector Illustration (Similar to Screenshot 1) */
                <svg className="w-full h-full p-2" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
                  {/* Decorative sunburst rays */}
                  <circle cx="100" cy="100" r="85" fill="url(#lightSunGrad)" opacity="0.35" />
                  
                  {/* Avatar Body Illustration */}
                  <g id="girlCoder">
                    {/* Shoulders / Orange Jacket */}
                    <path d="M50 160 C50 135, 70 120, 100 120 C130 120, 150 135, 150 160" fill="#f97316" />
                    <path d="M85 120 L85 160 L115 160 L115 120 Z" fill="#ea580c" />
                    
                    {/* Neck */}
                    <rect x="92" y="105" width="16" height="18" rx="4" fill="#fed7aa" />
                    
                    {/* Head / Face */}
                    <circle cx="100" cy="85" r="28" fill="#fed7aa" />
                    
                    {/* Glasses (as in Screenshot 1) */}
                    <circle cx="89" cy="82" r="10" stroke="#1e293b" strokeWidth="2" />
                    <circle cx="111" cy="82" r="10" stroke="#1e293b" strokeWidth="2" />
                    <line x1="99" y1="82" x2="101" y2="82" stroke="#1e293b" strokeWidth="2" />
                    
                    {/* Friendly Smile */}
                    <path d="M94 95 Q 100 100 106 95" stroke="#1e293b" strokeWidth="2" fill="none" strokeLinecap="round" />
                    
                    {/* Cheerful Developer Hair */}
                    <path d="M72 85 C65 65, 75 52, 100 52 C125 52, 135 65, 128 85 C125 78, 120 74, 115 76 C110 70, 90 70, 85 76 C80 74, 75 78, 72 85 Z" fill="#334155" />
                    {/* Hair side bangs */}
                    <path d="M72 85 L72 105 L80 90 Z" fill="#334155" />
                    <path d="M128 85 L128 105 L120 90 Z" fill="#334155" />
                    
                    {/* Laptop Screen overlay */}
                    <rect x="75" y="130" width="50" height="35" rx="3" fill="#cbd5e1" stroke="#94a3b8" strokeWidth="2" />
                    <polygon points="65,165 135,165 125,169 75,169" fill="#94a3b8" />
                    
                    {/* Little floating tech badges */}
                    <g className="animate-bounce" style={{ animationDuration: '4s' }}>
                      {/* React logo */}
                      <circle cx="45" cy="65" r="12" fill="#e0f2fe" stroke="#0284c7" strokeWidth="1" />
                      <text x="45" y="69" fontSize="10" fontFamily="sans-serif" fontWeight="bold" fill="#0284c7" textAnchor="middle">React</text>
                    </g>
                    <g className="animate-bounce" style={{ animationDuration: '6s', animationDelay: '1s' }}>
                      {/* Node logo */}
                      <circle cx="155" cy="75" r="12" fill="#dcfce7" stroke="#15803d" strokeWidth="1" />
                      <text x="155" y="78" fontSize="10" fontFamily="sans-serif" fontWeight="bold" fill="#15803d" textAnchor="middle">Node</text>
                    </g>
                    <g className="animate-bounce" style={{ animationDuration: '5s', animationDelay: '2s' }}>
                      {/* AI logo */}
                      <circle cx="140" cy="115" r="12" fill="#ffedd5" stroke="#ea580c" strokeWidth="1" />
                      <text x="140" y="118" fontSize="10" fontFamily="sans-serif" fontWeight="bold" fill="#ea580c" textAnchor="middle">AI</text>
                    </g>
                  </g>
                  
                  {/* Gradients */}
                  <defs>
                    <linearGradient id="lightSunGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#f97316" />
                      <stop offset="100%" stopColor="#fed7aa" />
                    </linearGradient>
                  </defs>
                </svg>
              )}
            </div>

            {/* Core Stats Indicator at the bottom of card */}
            <div className="mt-6 space-y-1 text-center" style={{ transform: 'translateZ(30px)' }}>
              <div className="flex items-center gap-1.5 justify-center">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                <span className="font-mono text-[10px] text-orange-500 font-bold tracking-widest uppercase">READY FOR INTERVIEW</span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Grid pattern at the bottom to section break */}
      <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-slate-50/50 dark:from-[#040408] to-transparent pointer-events-none transition-colors duration-300"></div>
    </section>
  );
};

export default Hero;
