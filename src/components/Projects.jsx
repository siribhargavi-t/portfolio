import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ExternalLink, Network, Sparkles, TrendingUp } from 'lucide-react';
import { profileData } from '../profileData';

const Projects = ({ theme }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Custom visual illustration renderer based on project ID
  const renderProjectIllustration = (id) => {
    switch (id) {
      case 'attendancemanagement':
        return (
          <div className="relative w-full h-full bg-slate-900/10 dark:bg-[#0a0a14] overflow-hidden flex items-center justify-center transition-colors duration-300">
            <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#f97316_1px,transparent_1px)] [background-size:16px_16px]"></div>
            <div className="absolute w-24 h-24 rounded-full bg-orange-500/10 dark:bg-orange-500/15 blur-lg animate-pulse"></div>

            {/* Vector representation of attendance logs list */}
            <div className="relative z-10 w-44 h-28 bg-white/70 dark:bg-[#0c0c1a]/60 backdrop-blur-sm border border-orange-500/30 rounded-xl p-4 flex flex-col justify-between shadow-md">
              <div className="flex items-center justify-between border-b border-slate-200 dark:border-white/5 pb-2">
                <span className="font-mono text-[9px] text-orange-500 tracking-widest uppercase">ATTENDANCE_LOG</span>
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              </div>
              <div className="space-y-2 my-2 flex-grow flex flex-col justify-center">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded bg-emerald-500 flex items-center justify-center text-[7px] text-white">✓</div>
                  <div className="h-1 bg-slate-350 dark:bg-white/20 rounded w-20"></div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded bg-emerald-500 flex items-center justify-center text-[7px] text-white">✓</div>
                  <div className="h-1 bg-slate-350 dark:bg-white/20 rounded w-16"></div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded bg-red-500/80 flex items-center justify-center text-[7px] text-white">✗</div>
                  <div className="h-1 bg-slate-350 dark:bg-white/20 rounded w-24"></div>
                </div>
              </div>
            </div>
          </div>
        );
      case 'placify':
        return (
          <div className="relative w-full h-full bg-slate-900/10 dark:bg-[#060814] overflow-hidden flex items-center justify-center transition-colors duration-300">
            <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#3b82f6_1px,transparent_1px)] [background-size:16px_16px]"></div>
            <div className="absolute w-24 h-24 rounded-full bg-blue-500/10 dark:bg-indigo-500/15 blur-lg animate-pulse"></div>

            {/* Vector representation of Recruitment Analytics Dashboard */}
            <div className="relative z-10 w-44 h-28 bg-white/70 dark:bg-[#0c0c20]/60 backdrop-blur-sm border border-blue-500/30 rounded-xl p-3 flex flex-col justify-between shadow-md">
              <div className="flex items-center justify-between border-b border-slate-200 dark:border-white/5 pb-1.5">
                <div className="flex items-center gap-1.5">
                  <TrendingUp className="w-3.5 h-3.5 text-blue-500 animate-pulse" />
                  <span className="font-mono text-[8px] text-blue-500 tracking-wider uppercase font-semibold">PLACIFY_ANALYTICS</span>
                </div>
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
              </div>
              <div className="my-1.5 flex-grow flex flex-col justify-center space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-[7px] font-mono text-slate-400">SELECTION RATE</span>
                  <span className="text-[9px] font-mono font-bold text-blue-500">82%</span>
                </div>
                <div className="w-full h-1 bg-slate-200 dark:bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-blue-500 to-indigo-500 w-[82%]"></div>
                </div>
                <div className="flex justify-between text-[6px] font-mono text-slate-400 pt-0.5">
                  <span>PLACED: 124</span>
                  <span>ACTIVE DRIVES: 15</span>
                </div>
              </div>
            </div>
          </div>
        );
      case 'simongame':
        return (
          <div className="relative w-full h-full bg-slate-900/10 dark:bg-[#08080f] overflow-hidden flex items-center justify-center transition-colors duration-300">
            <div className="absolute inset-0 opacity-10 bg-[linear-gradient(rgba(249,115,22,0.1)_1px,transparent_1px)] [background-size:20px_20px]"></div>

            {/* Simon Game color pads */}
            <div className="relative z-10 w-24 h-24 rounded-full border-4 border-slate-800 dark:border-cyber-dark/80 bg-slate-950 grid grid-cols-2 p-1 gap-1 shadow-lg transform rotate-45">
              <div className="bg-emerald-500 rounded-tl-full hover:bg-emerald-400 transition-colors animate-pulse duration-1000"></div>
              <div className="bg-red-500 rounded-tr-full hover:bg-red-400 transition-colors"></div>
              <div className="bg-yellow-500 rounded-bl-full hover:bg-yellow-400 transition-colors"></div>
              <div className="bg-blue-500 rounded-br-full hover:bg-blue-400 transition-colors"></div>
              <div className="absolute top-[calc(50%-8px)] left-[calc(50%-8px)] w-4 h-4 rounded-full bg-slate-800 dark:bg-cyber-dark border border-slate-700"></div>
            </div>

            <div className="absolute bottom-4 right-4 font-mono text-[8px] text-orange-500 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-ping"></span>
              <span>SIMON_SEQ: LEVEL 5</span>
            </div>
          </div>
        );
      default:
        return <div className="w-full h-full bg-slate-200 dark:bg-slate-900"></div>;
    }
  };

  // Filter logic
  const filteredProjects = profileData.projects.filter((project) => {
    const matchesSearch = project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesCategory = selectedCategory === 'All' || project.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <section id="projects" className="py-24 relative overflow-hidden bg-slate-100/50 dark:bg-[#05050a]/40 border-y border-slate-200 dark:border-white/5 transition-colors duration-300">
      {/* Visual neon lines grid background */}
      <div className="absolute inset-0 grid-bg opacity-20 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-orange-500/30 bg-orange-500/5">
            <Network className="w-3.5 h-3.5 text-orange-500" />
            <span className="font-mono text-[10px] uppercase tracking-wider text-orange-500 font-semibold">
              Projects Showcase
            </span>
          </div>
          <h2 className="text-3xl md:text-5xl font-display font-extrabold text-slate-800 dark:text-white">
            Featured <span className="text-orange-500 glow-text-cyan">Projects</span>
          </h2>
          <p className="text-slate-500 dark:text-slate-400 font-sans">
            MERN web applications, interactive portals, and dynamic web projects engineered during my Computer Science curriculum.
          </p>
        </div>

        {/* Filter & Search Bar */}
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between mb-12 bg-white dark:bg-[#0b0b14] p-4 rounded-2xl border border-slate-200 dark:border-white/10 shadow-sm transition-colors duration-300">
          {/* Categories */}
          <div className="flex gap-2 w-full md:w-auto overflow-x-auto hide-scrollbar pb-2 md:pb-0">
            {['All', 'MERN Stack', 'Frontend'].map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 text-xs font-mono font-medium uppercase rounded-lg border tracking-wider transition-all duration-300 cursor-pointer whitespace-nowrap ${selectedCategory === cat
                  ? 'bg-orange-500/10 border-orange-500 text-orange-600 shadow-[0_0_10px_rgba(249,115,22,0.1)]'
                  : 'bg-transparent border-slate-200 dark:border-white/5 text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white'
                  }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search (e.g. MongoDB, React)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-50 dark:bg-cyber-dark/80 pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-white/5 text-sm font-mono text-slate-800 dark:text-white placeholder-slate-400 focus:outline-none focus:border-orange-500 focus:shadow-[0_0_12px_rgba(249,115,22,0.15)] transition-all"
            />
          </div>
        </div>

        {/* Projects Card Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="group flex flex-col bg-white dark:bg-cyber-card/60 backdrop-blur-md rounded-2xl border border-slate-200 dark:border-white/10 hover:border-orange-500/50 dark:hover:border-orange-500/40 overflow-hidden shadow-sm hover:shadow-lg dark:hover:shadow-[0_15px_40px_rgba(0,0,0,0.5)] transition-all duration-300"
              >
                {/* Custom graphic top header */}
                <div className="h-48 relative overflow-hidden border-b border-slate-200 dark:border-white/5">
                  {renderProjectIllustration(project.id)}

                  {/* Category overlay badge */}
                  <span className="absolute top-4 right-4 bg-white/90 dark:bg-cyber-dark/90 px-3 py-1 rounded-full border border-slate-200 dark:border-white/10 font-mono text-[9px] text-orange-500 uppercase font-bold tracking-widest">
                    {project.category}
                  </span>
                </div>

                {/* Body Details */}
                <div className="p-6 flex flex-col flex-grow text-left space-y-4">
                  <div className="space-y-1">
                    <h3 className="font-display text-xl font-bold text-slate-800 dark:text-white group-hover:text-orange-500 transition-colors">
                      {project.title}
                    </h3>
                    <p className="font-mono text-[10px] text-slate-400 dark:text-slate-500 uppercase tracking-widest">
                      {project.subtitle}
                    </p>
                  </div>

                  <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed flex-grow font-sans">
                    {project.summary}
                  </p>

                  {/* Tags list */}
                  <div className="flex flex-wrap gap-1.5 pb-2">
                    {project.tags.slice(0, 4).map(tag => (
                      <span key={tag} className="bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/5 px-2 py-0.5 rounded text-[10px] font-mono text-slate-500 dark:text-slate-400">
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Buttons Action */}
                  <div className="flex items-center justify-end border-t border-slate-200 dark:border-white/5 pt-4">
                    <div className="flex items-center gap-3">
                      <a
                        href={project.links.github}
                        target="_blank"
                        rel="noreferrer"
                        className="p-2 rounded-lg bg-slate-100 dark:bg-white/5 hover:bg-orange-500/10 text-slate-500 dark:text-slate-400 hover:text-orange-500 border border-transparent hover:border-orange-500/30 transition-all flex items-center justify-center"
                      >
                        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                          <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
                        </svg>
                      </a>
                      {project.links.live && (
                        <a
                          href={project.links.live}
                          target="_blank"
                          rel="noreferrer"
                          className="p-2 rounded-lg bg-slate-100 dark:bg-white/5 hover:bg-orange-500/10 text-slate-500 dark:text-slate-400 hover:text-orange-500 border border-transparent hover:border-orange-500/30 transition-all"
                        >
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
