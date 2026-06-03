import React from 'react';
import { motion } from 'motion/react';
import { Shield, Sparkles, Zap, Award, Layers } from 'lucide-react';

interface TeamSelectorProps {
  onSelectTeam: (team: 'marvel' | 'dc' | 'all') => void;
}

export const TeamSelector: React.FC<TeamSelectorProps> = ({ onSelectTeam }) => {
  return (
    <div className="flex-1 flex flex-col items-center justify-center min-h-[85vh] px-4 py-8 relative font-mono select-none overflow-hidden">
      
      {/* Decorative technical corners for full screen scope */}
      <div className="absolute top-10 left-10 w-10 h-10 border-t-2 border-l-2 border-slate-900 pointer-events-none hidden md:block" />
      <div className="absolute top-10 right-10 w-10 h-10 border-t-2 border-r-2 border-slate-900 pointer-events-none hidden md:block" />
      <div className="absolute bottom-10 left-10 w-10 h-10 border-b-2 border-l-2 border-slate-900 pointer-events-none hidden md:block" />
      <div className="absolute bottom-10 right-10 w-10 h-10 border-b-2 border-r-2 border-slate-900 pointer-events-none hidden md:block" />

      {/* Grid overlay */}
      <div className="absolute inset-0 bg-scanlines opacity-[0.02] pointer-events-none" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl w-full text-center z-10">
        {/* Subtitle Telemetry */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3 py-1.5 bg-slate-950/90 border border-slate-900 rounded-xs text-[10px] text-indigo-400 tracking-widest mb-6 uppercase"
        >
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-500 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-400"></span>
          </span>
          SECURE SECTOR ACCESS // COGNITIVE GATEWAY
        </motion.div>

        {/* Display Typography Title */}
        <motion.h1
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl sm:text-6xl md:text-7xl font-black italic uppercase tracking-tighter text-white mb-4 leading-none"
        >
          CHOOSE YOUR <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-indigo-500 to-amber-400 drop-shadow-[0_0_20px_rgba(99,102,241,0.2)]">
            DATABASE ALLIANCE
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-slate-400 font-sans text-xs sm:text-sm tracking-wide max-w-xl mx-auto mb-12 px-4 leading-relaxed"
        >
          Select a multi-agency vector directory to search top-tier biological assets, weapon structures, active nanotech meshes, and temporal danger outcomes.
        </motion.p>

        {/* Interactive Alliance Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 px-2 sm:px-6 max-w-5xl mx-auto">
          
          {/* MARVEL CARD */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            onClick={() => onSelectTeam('marvel')}
            whileHover={{ y: -6, scale: 1.02 }}
            className="group cursor-pointer bg-slate-950/80 border border-slate-900 hover:border-red-600/50 p-6 flex flex-col justify-between h-72 rounded-none relative transition-all duration-300 shadow-2xl"
          >
            {/* Tech Corners */}
            <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-red-500" />
            <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-red-500" />
            <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-red-500" />
            <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-red-500" />
            
            {/* Glowing Aura on Hover */}
            <div className="absolute inset-x-0 top-0 h-1 bg-red-500 opacity-20 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="absolute inset-0 bg-red-500/0 group-hover:bg-red-500/5 transition-all duration-300 pointer-events-none -z-10 blur-xl" />

            {/* Marvel Authentic Logo Vector */}
            <div className="flex-1 flex items-center justify-center px-4">
              <div className="w-full max-w-[150px] transform group-hover:scale-105 transition-transform duration-300 drop-shadow-[0_4px_12px_rgba(239,68,68,0.2)]">
                <svg viewBox="0 0 100 40" className="w-full h-auto">
                  <rect width="100" height="40" fill="#E62429" />
                  <text 
                    x="50" 
                    y="30" 
                    fill="#FFFFFF" 
                    fontSize="31" 
                    fontFamily="'Impact', 'Arial Black', sans-serif" 
                    fontWeight="900" 
                    letterSpacing="-1.8" 
                    textAnchor="middle"
                  >
                    MARVEL
                  </text>
                </svg>
              </div>
            </div>

            <div className="mt-4 text-center">
              <span className="text-[10px] text-slate-500 block uppercase tracking-widest mb-1.5 font-bold">Earth-616 Archives</span>
              <h3 className="text-white text-xs font-bold uppercase tracking-wider group-hover:text-red-500 transition-colors">THE AVENGERS TACTICAL</h3>
              <p className="text-slate-400 font-sans text-[10px] mt-1.5 leading-normal">
                Gamma bioresearch, Stark nanotech specs, and cosmic Hex magic dossiers.
              </p>
            </div>
          </motion.div>

          {/* DC CARD */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            onClick={() => onSelectTeam('dc')}
            whileHover={{ y: -6, scale: 1.02 }}
            className="group cursor-pointer bg-slate-950/80 border border-slate-900 hover:border-blue-500/50 p-6 flex flex-col justify-between h-72 rounded-none relative transition-all duration-300 shadow-2xl"
          >
            {/* Tech Corners */}
            <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-blue-500" />
            <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-blue-500" />
            <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-blue-500" />
            <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-blue-500" />
            
            {/* Glowing Aura on Hover */}
            <div className="absolute inset-x-0 top-0 h-1 bg-blue-500 opacity-20 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="absolute inset-0 bg-blue-500/0 group-hover:bg-blue-500/5 transition-all duration-300 pointer-events-none -z-10 blur-xl" />

            {/* DC Authentic Logo Vector */}
            <div className="flex-1 flex items-center justify-center px-4">
              <div className="w-24 h-24 transform group-hover:scale-105 transition-transform duration-300 drop-shadow-[0_4px_12px_rgba(59,130,246,0.3)]">
                <svg viewBox="0 0 100 100" className="w-full h-full">
                  <circle cx="50" cy="50" r="45" fill="none" stroke="#2563EB" strokeWidth="8"/>
                  <circle cx="50" cy="50" r="39" fill="none" stroke="#2563EB" strokeWidth="1" strokeDasharray="3,3"/>
                  <text 
                    x="50" 
                    y="63" 
                    fill="#FFFFFF" 
                    fontSize="42" 
                    fontFamily="'Impact', 'Arial Black', sans-serif" 
                    fontWeight="1000" 
                    textAnchor="middle"
                    letterSpacing="-1"
                  >
                    DC
                  </text>
                </svg>
              </div>
            </div>

            <div className="mt-4 text-center">
              <span className="text-[10px] text-slate-500 block uppercase tracking-widest mb-1.5 font-bold">DEO Command Files</span>
              <h3 className="text-white text-xs font-bold uppercase tracking-wider group-hover:text-blue-400 transition-colors">THE JUSTICE LEAGUE</h3>
              <p className="text-slate-400 font-sans text-[10px] mt-1.5 leading-normal">
                Kryptonian solar density, Speed Force links, and Amazon divinity structures.
              </p>
            </div>
          </motion.div>

          {/* COMBINED MULTIVERSE CARD */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            onClick={() => onSelectTeam('all')}
            whileHover={{ y: -6, scale: 1.02 }}
            className="group cursor-pointer bg-slate-950/80 border border-slate-900 hover:border-amber-400/50 p-6 flex flex-col justify-between h-72 rounded-none relative transition-all duration-300 shadow-2xl"
          >
            {/* Tech Corners */}
            <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-amber-400" />
            <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-amber-400" />
            <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-amber-400" />
            <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-amber-400" />
            
            {/* Glowing Aura on Hover */}
            <div className="absolute inset-x-0 top-0 h-1 bg-amber-400 opacity-20 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="absolute inset-0 bg-amber-400/0 group-hover:bg-amber-400/5 transition-all duration-300 pointer-events-none -z-10 blur-xl" />

            {/* Combined Emblem Logo Vector */}
            <div className="flex-1 flex items-center justify-center px-4">
              <div className="relative w-24 h-24 transform group-hover:scale-105 transition-transform duration-300 flex items-center justify-center">
                <Layers className="w-16 h-16 text-amber-400 animate-pulse" />
                <div className="absolute inset-0 border border-amber-400/20 rounded-full animate-[spin_8s_linear_infinite]" />
                <div className="absolute inset-2 border border-dashed border-indigo-400/30 rounded-full animate-[spin_12s_linear_infinite_reverse]" />
              </div>
            </div>

            <div className="mt-4 text-center">
              <span className="text-[10px] text-slate-500 block uppercase tracking-widest mb-1.5 font-bold">Dimensional Conflux</span>
              <h3 className="text-white text-xs font-bold uppercase tracking-wider group-hover:text-amber-400 transition-colors">COMBINED SECTORS</h3>
              <p className="text-slate-400 font-sans text-[10px] mt-1.5 leading-normal">
                Compare or cross-fight assets across Marvel and DC boundaries in realtime.
              </p>
            </div>
          </motion.div>

        </div>

        {/* Warning Indicator */}
        <div className="mt-12 text-[9px] text-slate-600 uppercase tracking-widest flex items-center justify-center gap-3">
          <span className="w-8 h-[1px] bg-slate-900" />
          <span>PORTAL STABILITY RATING: OPTIMAL (100% DECRYPTION READY)</span>
          <span className="w-8 h-[1px] bg-slate-900" />
        </div>
      </div>
    </div>
  );
};
