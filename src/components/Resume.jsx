import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FileDown, Award, GitCommit, Briefcase, Code, Terminal, Cpu } from 'lucide-react';
import { profileData } from '../profileData';

const Resume = ({ theme }) => {
  const [downloading, setDownloading] = useState(false);

  // Real PDF download handler
  const handleDownload = () => {
    setDownloading(true);
    setTimeout(() => {
      setDownloading(false);
      const downloadAnchor = document.createElement('a');
      downloadAnchor.setAttribute("href", "/Siribhargavi_resume.pdf");
      downloadAnchor.setAttribute("download", "Siribhargavi_resume.pdf");
      document.body.appendChild(downloadAnchor);
      downloadAnchor.click();
      downloadAnchor.remove();
    }, 1500);
  };

  const getStatIcon = (iconName) => {
    switch (iconName) {
      case 'code': return <Code className="w-6 h-6 text-orange-500" />;
      case 'git-commit': return <GitCommit className="w-6 h-6 text-orange-500" />;
      case 'briefcase': return <Briefcase className="w-6 h-6 text-orange-500" />;
      case 'award': return <Award className="w-6 h-6 text-orange-500 animate-pulse" />;
      default: return <Code className="w-6 h-6 text-orange-500" />;
    }
  };

  return (
    <section id="resume" className="py-24 relative overflow-hidden bg-slate-100/30 dark:bg-[#06060c]/40 border-b border-slate-200 dark:border-white/5 transition-colors duration-300">
      {/* Radial background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-orange-500/5 blur-[160px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-orange-500/30 bg-orange-500/5">
            <Award className="w-3.5 h-3.5 text-orange-500" />
            <span className="font-mono text-[10px] uppercase tracking-wider text-orange-500 font-semibold">
              Credentials Hub
            </span>
          </div>
          <h2 className="text-3xl md:text-5xl font-display font-extrabold text-slate-800 dark:text-white">
            Developer <span className="text-orange-500 glow-text-cyan">Credentials Spec</span>
          </h2>
          <p className="text-slate-500 dark:text-slate-400 font-sans">
            Aspiring fresher portfolio statistics displaying commit histories, problem solutions, and skill credentials.
          </p>
        </div>

        {/* Live Metrics Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 max-w-2xl mx-auto gap-6 mb-16">
          {profileData.stats.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="group bg-white dark:bg-cyber-card border border-slate-200 dark:border-white/10 hover:border-orange-500/40 text-center flex flex-col items-center justify-center p-6 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-orange-500/10 flex items-center justify-center border border-orange-500/20 group-hover:border-orange-500 transition-all">
                {getStatIcon(stat.icon)}
              </div>
              <div className="space-y-1">
                <span className="block text-3xl font-display font-extrabold text-slate-850 dark:text-white group-hover:text-orange-500 transition-colors">
                  {stat.value}
                </span>
                <span className="block font-mono text-[10px] text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                  {stat.label}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Centered Download Panel */}
        <div className="max-w-md mx-auto w-full">
          <div className="group relative bg-white dark:bg-[#0c0c1a]/85 backdrop-blur-xl border border-slate-200 dark:border-white/10 hover:border-orange-500/30 rounded-3xl p-8 flex flex-col justify-center items-center text-center space-y-8 shadow-[0_10px_30px_rgba(0,0,0,0.02)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.4)] transition-all duration-500 overflow-hidden">
            {/* Absolute background glow */}
            <div className="absolute -top-24 -left-24 w-48 h-48 rounded-full bg-orange-500/10 blur-[60px] pointer-events-none group-hover:bg-orange-500/20 transition-all duration-500"></div>
            <div className="absolute -bottom-24 -right-24 w-48 h-48 rounded-full bg-cyber-purple/10 blur-[60px] pointer-events-none group-hover:bg-cyber-purple/20 transition-all duration-500"></div>

            {/* Document Preview Widget */}
            <div className="relative w-full h-44 bg-slate-50 dark:bg-cyber-dark/60 rounded-2xl border border-slate-100 dark:border-white/5 p-4 flex flex-col justify-between overflow-hidden shadow-inner group-hover:border-orange-500/20 transition-all duration-500">
              
              {/* Fake paper lines representing a resume */}
              <div className="space-y-3">
                <div className="flex items-center justify-between border-b border-slate-200/60 dark:border-white/5 pb-2">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-orange-500/20 flex items-center justify-center">
                      <span className="text-[9px] font-bold text-orange-500 font-mono">SB</span>
                    </div>
                    <div className="text-left">
                      <div className="text-[10px] font-bold text-slate-800 dark:text-white">Siri Bhargavi</div>
                      <div className="text-[7px] text-slate-400 dark:text-slate-500 font-mono tracking-wider">RESUME.PDF</div>
                    </div>
                  </div>
                  <span className="text-[8px] font-mono text-slate-400 bg-slate-200/50 dark:bg-white/5 px-1.5 py-0.5 rounded">145 KB</span>
                </div>
                
                {/* Simulated resume body lines */}
                <div className="space-y-2 text-left">
                  <div className="h-2 bg-slate-200 dark:bg-white/10 rounded w-[85%]"></div>
                  <div className="h-1.5 bg-slate-200/60 dark:bg-white/5 rounded w-[60%]"></div>
                  <div className="grid grid-cols-3 gap-2 pt-1">
                    <div className="h-4 bg-orange-500/5 border border-orange-500/10 rounded flex items-center justify-center text-[7px] font-mono text-orange-500">HTML/CSS</div>
                    <div className="h-4 bg-orange-500/5 border border-orange-500/10 rounded flex items-center justify-center text-[7px] font-mono text-orange-500">React.js</div>
                    <div className="h-4 bg-orange-500/5 border border-orange-500/10 rounded flex items-center justify-center text-[7px] font-mono text-orange-500">MERN Stack</div>
                  </div>
                </div>
              </div>
              
              {/* Bottom download action cue */}
              <div className="flex items-center justify-between font-mono text-[8px] text-slate-400 dark:text-slate-500 pt-2 border-t border-slate-100 dark:border-white/5">
                <span>FORMAT: PDF</span>
                <span className="flex items-center gap-1 text-orange-500 font-bold group-hover:animate-pulse">
                  <FileDown className="w-3 h-3" /> READY
                </span>
              </div>

              {/* Shimmer light reflection layer */}
              <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 dark:via-white/5 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 ease-out pointer-events-none"></div>
            </div>

            {/* Info details */}
            <div className="space-y-1">
              <h3 className="font-display font-extrabold text-lg text-slate-800 dark:text-white group-hover:text-orange-500 transition-colors">
                Download Resume
              </h3>
              <p className="text-slate-450 dark:text-slate-500 text-[10px] font-mono tracking-wider uppercase">
                Academic Specs & Credentials Specs
              </p>
            </div>

            {/* Glowing Download Button with beautiful modern shimmer gradient */}
            <button
              onClick={handleDownload}
              disabled={downloading}
              className={`w-full relative group/btn overflow-hidden py-4 rounded-xl font-mono text-xs font-bold tracking-widest uppercase flex items-center justify-center gap-2 transition-all duration-500 shadow-md ${
                downloading
                  ? 'bg-slate-200 dark:bg-cyber-dark border border-slate-300 dark:border-white/10 text-slate-400 cursor-not-allowed shadow-none'
                  : 'bg-gradient-to-r from-orange-500 via-amber-500 to-orange-500 bg-[size:200%] hover:bg-right text-white shadow-orange-500/10 hover:shadow-orange-500/30 cursor-pointer border-transparent'
              }`}
            >
              {downloading ? (
                <>
                  <span className="w-4 h-4 rounded-full border-2 border-slate-400 border-t-white animate-spin"></span>
                  FETCHING SPECS...
                </>
              ) : (
                <>
                  <FileDown className="w-4 h-4 text-white group-hover/btn:translate-y-0.5 transition-transform" />
                  DOWNLOAD RESUME
                </>
              )}
              
              {/* Shine beam sweep across button on hover */}
              <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover/btn:translate-x-full transition-transform duration-700 ease-out pointer-events-none"></span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Resume;
