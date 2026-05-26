import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Briefcase, GraduationCap, CheckCircle } from 'lucide-react';
import { profileData } from '../profileData';

const Timeline = ({ theme }) => {
  const experienceItems = profileData.timeline.filter(item => item.type === 'work');
  const educationItems = profileData.timeline.filter(item => item.type === 'education');

  return (
    <section id="timeline" className="py-24 relative overflow-hidden bg-slate-50/50 dark:bg-cyber-dark/30 transition-colors duration-300">
      {/* Visual glowing orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-orange-500/5 blur-[130px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-orange-500/30 bg-orange-500/5">
            <Calendar className="w-3.5 h-3.5 text-orange-500 animate-pulse" />
            <span className="font-mono text-[10px] uppercase tracking-wider text-orange-500 font-semibold">
              Timeline
            </span>
          </div>
          <h2 className="text-3xl md:text-5xl font-display font-extrabold text-slate-800 dark:text-white">
            Academic & <span className="text-orange-500 glow-text-purple">Experience Journey</span>
          </h2>
          <p className="text-slate-500 dark:text-slate-400 font-sans">
            Aspiring developer academic timelines, web development internships, and virtual simulations.
          </p>
        </div>

        {/* Separated dual columns grid layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start text-left">
          
          {/* Left Column: Experience Track */}
          <div className="space-y-8">
            <h3 className="text-xl font-bold font-display text-slate-800 dark:text-white border-b border-slate-200 dark:border-white/10 pb-3 flex items-center gap-2">
              <Briefcase className="w-5 h-5 text-orange-500" />
              <span>Professional Experience</span>
            </h3>
            
            <div className="relative border-l border-slate-200 dark:border-white/10 pl-6 ml-2 space-y-8">
              {experienceItems.map((item, idx) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="relative"
                >
                  {/* Glowing dot on the vertical path */}
                  <div className="absolute -left-[31px] top-1.5 z-20 w-4 h-4 rounded-full bg-white dark:bg-cyber-dark border-2 border-orange-500 flex items-center justify-center shadow-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-ping absolute"></span>
                    <span className="w-1.5 h-1.5 rounded-full bg-orange-500 relative z-30"></span>
                  </div>
                  
                  {/* Timeline Card */}
                  <div className="group bg-white dark:bg-cyber-card/65 backdrop-blur-md rounded-2xl p-6 border border-slate-200 dark:border-white/10 hover:border-orange-500/50 dark:hover:border-orange-500/40 hover:shadow-lg transition-all duration-300 relative overflow-hidden shadow-sm">
                    <div className="absolute top-0 left-0 w-1.5 h-full bg-gradient-to-b from-orange-500 to-cyber-purple opacity-70"></div>
                    
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <span className="px-2.5 py-0.5 rounded text-[9px] font-mono font-bold tracking-wider uppercase border bg-orange-500/10 border-orange-500/30 text-orange-600">
                        {item.type}
                      </span>
                      <div className="flex items-center gap-1.5 text-slate-400 dark:text-slate-500 font-mono text-[10px]">
                        <Calendar className="w-3 h-3" />
                        <span>{item.duration}</span>
                      </div>
                    </div>

                    <div className="space-y-1 mb-4">
                      <h3 className="font-display text-lg font-bold text-slate-800 dark:text-white group-hover:text-orange-500 transition-colors">
                        {item.title}
                      </h3>
                      <p className="font-mono text-xs text-orange-500 font-semibold">
                        {item.subtitle}
                      </p>
                    </div>

                    <ul className="space-y-2.5 text-slate-500 dark:text-slate-400 text-xs">
                      {item.details.map((detail, key) => (
                        <li key={key} className="flex items-start gap-2">
                          <CheckCircle className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                          <span className="font-sans leading-relaxed text-slate-600 dark:text-slate-300">{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Column: Education Track */}
          <div className="space-y-8">
            <h3 className="text-xl font-bold font-display text-slate-800 dark:text-white border-b border-slate-200 dark:border-white/10 pb-3 flex items-center gap-2">
              <GraduationCap className="w-5 h-5 text-orange-500" />
              <span>Education History</span>
            </h3>
            
            <div className="relative border-l border-slate-200 dark:border-white/10 pl-6 ml-2 space-y-8">
              {educationItems.map((item, idx) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="relative"
                >
                  {/* Glowing dot on the vertical path */}
                  <div className="absolute -left-[31px] top-1.5 z-20 w-4 h-4 rounded-full bg-white dark:bg-cyber-dark border-2 border-orange-500 flex items-center justify-center shadow-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-ping absolute"></span>
                    <span className="w-1.5 h-1.5 rounded-full bg-orange-500 relative z-30"></span>
                  </div>
                  
                  {/* Timeline Card */}
                  <div className="group bg-white dark:bg-cyber-card/65 backdrop-blur-md rounded-2xl p-6 border border-slate-200 dark:border-white/10 hover:border-orange-500/50 dark:hover:border-orange-500/40 hover:shadow-lg transition-all duration-300 relative overflow-hidden shadow-sm">
                    <div className="absolute top-0 left-0 w-1.5 h-full bg-gradient-to-b from-orange-500 to-cyber-purple opacity-70"></div>
                    
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <span className="px-2.5 py-0.5 rounded text-[9px] font-mono font-bold tracking-wider uppercase border bg-cyber-purple/15 border-cyber-purple/30 text-cyber-purple">
                        {item.type}
                      </span>
                      <div className="flex items-center gap-1.5 text-slate-400 dark:text-slate-500 font-mono text-[10px]">
                        <Calendar className="w-3 h-3" />
                        <span>{item.duration}</span>
                      </div>
                    </div>

                    <div className="space-y-1 mb-4">
                      <h3 className="font-display text-lg font-bold text-slate-800 dark:text-white group-hover:text-orange-500 transition-colors">
                        {item.title}
                      </h3>
                      <p className="font-mono text-xs text-orange-500 font-semibold">
                        {item.subtitle}
                      </p>
                    </div>

                    <ul className="space-y-2.5 text-slate-500 dark:text-slate-400 text-xs">
                      {item.details.map((detail, key) => (
                        <li key={key} className="flex items-start gap-2">
                          <CheckCircle className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                          <span className="font-sans leading-relaxed text-slate-600 dark:text-slate-300">{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Timeline;
