import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cpu, Layers, Database, Compass, Server, Check } from 'lucide-react';
import { profileData } from '../profileData';

const Skills = ({ theme }) => {
  const [activeCategory, setActiveCategory] = useState('Frontend');

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'Frontend': return <Layers className="w-4 h-4" />;
      case 'Backend': return <Cpu className="w-4 h-4" />;
      case 'Databases & Caching': return <Database className="w-4 h-4" />;
      case 'DevOps & Tools': return <Compass className="w-4 h-4" />;
      default: return <Server className="w-4 h-4" />;
    }
  };

  const activeCategoryData = profileData.skills.find(
    (skillGroup) => skillGroup.category === activeCategory
  );

  return (
    <section id="skills" className="py-24 relative overflow-hidden transition-colors duration-300">
      {/* Background neon orb */}
      <div className="absolute top-1/3 right-1/4 w-80 h-80 rounded-full bg-orange-500/5 blur-[120px] pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-orange-500/30 bg-orange-500/5">
            <Cpu className="w-3.5 h-3.5 text-orange-500" />
            <span className="font-mono text-[10px] uppercase tracking-wider text-orange-500 font-semibold">
              Capabilities Inventory
            </span>
          </div>
          <h2 className="text-3xl md:text-5xl font-display font-extrabold text-slate-800 dark:text-white">
            Technical <span className="text-orange-500 glow-text-purple">Skills Matrix</span>
          </h2>
          <p className="text-slate-500 dark:text-slate-400 font-sans">
            Aspiring web engineer core capabilities across major frontend layers, server scripting frameworks, and databases.
          </p>
        </div>

        {/* Filter Navigation */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {profileData.skills.map((skillGroup) => {
            const isActive = activeCategory === skillGroup.category;
            return (
              <button
                key={skillGroup.category}
                onClick={() => setActiveCategory(skillGroup.category)}
                className={`flex items-center gap-2 px-5 py-3 rounded-xl border text-sm font-mono tracking-wide transition-all duration-300 cursor-pointer ${
                  isActive
                    ? 'bg-orange-500/10 dark:bg-orange-500/20 border-orange-500 text-orange-600 dark:text-white shadow-[0_0_15px_rgba(249,115,22,0.15)]'
                    : 'bg-white dark:bg-[#0b0b14] border-slate-200 dark:border-white/5 text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white hover:border-slate-300 dark:hover:border-white/10 shadow-sm'

                }`}
              >
                <span className={isActive ? 'text-orange-500' : 'text-slate-400 dark:text-slate-500'}>
                  {getCategoryIcon(skillGroup.category)}
                </span>
                {skillGroup.category}
              </button>
            );
          })}
        </div>

        {/* Skills Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {activeCategoryData?.items.map((skill, index) => {
              const radius = 34;
              const stroke = 3.5;
              const normalizedRadius = radius - stroke * 2;
              const circumference = normalizedRadius * 2 * Math.PI;
              const strokeDashoffset = circumference - (skill.level / 100) * circumference;

              return (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className="group relative bg-white dark:bg-cyber-card/60 backdrop-blur-sm rounded-2xl p-6 border border-slate-200/80 dark:border-white/10 hover:border-orange-500/50 dark:hover:border-orange-500/40 transition-all duration-300 hover:shadow-lg dark:hover:shadow-[0_8px_32px_rgba(249,115,22,0.06)] overflow-hidden shadow-sm"
                >
                  {/* Accent light on hover */}
                  <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-orange-500/5 to-transparent rounded-tr-2xl pointer-events-none group-hover:from-orange-500/15 transition-all"></div>

                  <div className="flex items-center justify-between gap-4 relative z-10">
                    <div className="flex flex-col text-left space-y-1">
                      <span className="font-mono text-[9px] text-orange-500 tracking-widest uppercase font-bold flex items-center gap-1">
                        <Check className="w-3 h-3" />
                        {activeCategory}
                      </span>
                      <h3 className="font-display text-lg font-bold text-slate-800 dark:text-white group-hover:text-orange-500 transition-colors">
                        {skill.name}
                      </h3>
                      <span className="text-[11px] text-slate-400 dark:text-slate-500 font-sans">
                        Production Ready Skills
                      </span>
                    </div>

                    {/* Radial Progress Ring */}
                    <div className="relative flex items-center justify-center w-20 h-20">
                      <svg className="w-20 h-20 -rotate-90">
                        {/* Background Ring */}
                        <circle
                          stroke="rgba(0, 0, 0, 0.03)"
                          strokeWidth={stroke}
                          fill="transparent"
                          r={normalizedRadius}
                          cx={40}
                          cy={40}
                          className="dark:stroke-white/5"
                        />
                        {/* Foreground Neon Ring */}
                        <motion.circle
                          stroke="url(#skillGlowOrange)"
                          fill="transparent"
                          strokeWidth={stroke}
                          strokeDasharray={circumference + ' ' + circumference}
                          initial={{ strokeDashoffset: circumference }}
                          animate={{ strokeDashoffset }}
                          transition={{ duration: 1, delay: 0.1, ease: 'easeOut' }}
                          r={normalizedRadius}
                          cx={40}
                          cy={40}
                          strokeLinecap="round"
                        />
                        <defs>
                          <linearGradient id="skillGlowOrange" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#f97316" />
                            <stop offset="100%" stopColor="#ec4899" />
                          </linearGradient>
                        </defs>
                      </svg>
                      {/* Central Percentage */}
                      <span className="absolute font-mono text-xs font-bold text-slate-800 dark:text-white group-hover:text-orange-500 transition-colors">
                        {skill.level}%
                      </span>
                    </div>
                  </div>

                  {/* Progressive Bar tracker */}
                  <div className="absolute bottom-0 left-0 w-full h-[2px] bg-slate-100 dark:bg-white/5">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${skill.level}%` }}
                      transition={{ duration: 1 }}
                      className="h-full bg-gradient-to-r from-orange-500 to-pink-500 group-hover:shadow-[0_0_8px_rgba(249,115,22,0.8)]"
                    />
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
