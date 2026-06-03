import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Shield, Sparkles, Zap, Flame, Compass, Brain, Users, Award, Target, Activity, Cpu } from 'lucide-react';
import { AvengerProfile } from '../types';

interface Props {
  profiles: AvengerProfile[];
  onSelectHero: (heroId: string) => void;
  initialUniverse?: 'all' | 'marvel' | 'dc';
}

export const CharacterSelection: React.FC<Props> = ({ profiles, onSelectHero, initialUniverse = 'all' }) => {
  const [selectedUniverse, setSelectedUniverse] = useState<'all' | 'marvel' | 'dc'>(initialUniverse);
  const [filter, setFilter] = useState<string>('All');
  const [hoveredHero, setHoveredHero] = useState<string | null>(null);

  const UNIVERSE_CONFIG = {
    all: {
      title: "COSMIC",
      subtitle: "DATABASE GATEWAY",
      desc: "Comprehensive cross-universal metahuman gateway querying deep-level biometrics, combat profiles, temporal danger assessments, and genetic registries.",
      colorClass: "from-red-600 via-indigo-600 to-amber-500",
      glowColor: "rgba(99, 102, 241, 0.25)",
      tagline: "S.H.I.E.L.D. MULTIVERSAL SECURITY SECTOR v4.902",
      activeColor: "rgb(99, 102, 241)",
      accentBorder: "border-slate-800",
      pingColor: "bg-indigo-500"
    },
    marvel: {
      title: "MARVEL PROTOCOLS",
      subtitle: "S.H.I.E.L.D. VAULT",
      desc: "High-frequency diagnostic portal querying biological registers, active nanotech matrices, Gamma radiation limits, and celestial magic variants of Earth-616.",
      colorClass: "from-red-500 via-red-600 to-amber-500",
      glowColor: "rgba(239, 68, 68, 0.35)",
      tagline: "S.H.I.E.L.D. TACTICAL COMMAND GATEWAY // SECURE",
      activeColor: "rgb(239, 68, 68)",
      accentBorder: "border-red-900/40",
      pingColor: "bg-red-500"
    },
    dc: {
      title: "DEO REGISTER",
      subtitle: "BATMOBILE CORE & LEAGUE",
      desc: "Authorized extraterrestrial intelligence database analyzing Kryptonian solar absorption, Gotham forensic profiles, Amazonian divine history, and Speed Force linkages.",
      colorClass: "from-cyan-500 via-blue-600 to-purple-600",
      glowColor: "rgba(59, 130, 246, 0.4)",
      tagline: "DEPT OF EXTRANORMAL OPERATIONS // LEVEL 9",
      activeColor: "rgb(59, 130, 246)",
      accentBorder: "border-blue-900/40",
      pingColor: "bg-cyan-400"
    }
  };

  const categories = ['All', 'Tactical & Combat', 'Tech & Intelligence', 'Cosmic & Mythic'];

  const getCategory = (profile: AvengerProfile) => {
    if (profile.id === 'iron-man' || profile.id === 'spiderman' || profile.id === 'batman' || profile.id === 'flash') return 'Tech & Intelligence';
    if (profile.id === 'thor' || profile.id === 'scarlet-witch' || profile.id === 'superman' || profile.id === 'wonderwoman') return 'Cosmic & Mythic';
    return 'Tactical & Combat'; // Cap and Hulk
  };

  const filteredProfilesByUniverse = selectedUniverse === 'all'
    ? profiles
    : profiles.filter(p => p.universe === selectedUniverse);

  const filteredProfiles = filter === 'All' 
    ? filteredProfilesByUniverse 
    : filteredProfilesByUniverse.filter(p => getCategory(p) === filter);

  // Helper to fetch custom profile icon elements for selection card layout
  const getHeroIcon = (id: string, color: string) => {
    switch (id) {
      case 'iron-man':
        return <Brain className="w-4 h-4" style={{ color }} />;
      case 'captain-america':
        return <Award className="w-4 h-4" style={{ color }} />;
      case 'thor':
        return <Zap className="w-4 h-4" style={{ color }} />;
      case 'spiderman':
        return <Compass className="w-4 h-4" style={{ color }} />;
      case 'hulk':
        return <Flame className="w-4 h-4" style={{ color }} />;
      case 'scarlet-witch':
        return <Sparkles className="w-4 h-4" style={{ color }} />;
      case 'batman':
        return <Target className="w-4 h-4" style={{ color }} />;
      case 'superman':
        return <Shield className="w-4 h-4" style={{ color }} />;
      case 'wonderwoman':
        return <Award className="w-4 h-4" style={{ color }} />;
      case 'flash':
        return <Zap className="w-4 h-4" style={{ color }} />;
      default:
        return <Users className="w-4 h-4" style={{ color }} />;
    }
  };

  // Specific high-tech status readouts for each hero
  const getSpecialStatus = (id: string) => {
    switch (id) {
      case 'iron-man': return "ARC REACTOR: 100% // NANO-MESH STABLE";
      case 'captain-america': return "BIO-INTEGRITY: OPTIMAL // COGNITIVE UP";
      case 'thor': return "IONIC ATMOSPHERE: 420K // BI-FROST STANDBY";
      case 'spiderman': return "SENSOR RETICLE: ENGAGED // WEB RE-FILL: OK";
      case 'hulk': return "GAMMA LEVEL: 72% // SMART SYNCHRONIZATION";
      case 'scarlet-witch': return "CHAOS INDEX: OMEGA // REALITY HEX SECURE";
      case 'batman': return "BATCOMPUTER LINKED // CORE CHASSIS DETECTED";
      case 'superman': return "SOLAR RETENTION: 145% // CELL CORE ACTIVE";
      case 'wonderwoman': return "OLYMPION DIVINE SOURCE: OMEGA // LASSO LOCK";
      case 'flash': return "SPEED FORCE CONDUIT // CHRONO VELOCITY: MAX";
      default: return "BIOCELL LINKS: LOCKED";
    }
  };

  const activeConf = UNIVERSE_CONFIG[selectedUniverse];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 font-mono relative">
      
      {/* Decorative absolute terminal corners */}
      <div className="absolute top-4 left-4 w-6 h-6 border-t-2 border-l-2 border-slate-800 pointer-events-none" />
      <div className="absolute top-4 right-4 w-6 h-6 border-t-2 border-r-2 border-slate-800 pointer-events-none" />
      
      {/* Outer Glow Grid */}
      <div className="absolute inset-x-0 top-0 h-[500px] bg-gradient-to-b from-indigo-500/5 to-transparent pointer-events-none blur-3xl -z-10" />

      {/* Dynamic Command Title */}
      <div className="text-center mb-8 relative">
        <motion.div
          key={selectedUniverse + "-tagline"}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          className="inline-flex items-center gap-2 px-3 py-1.5 bg-black/60 border border-slate-800/80 rounded-sm text-[9px] xs:text-xs font-mono text-slate-400 mb-6 tracking-wider xs:tracking-widest shadow-inner max-w-full"
        >
          <span className="flex h-2 w-2 relative shrink-0">
            <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${activeConf.pingColor}`}></span>
            <span className={`relative inline-flex rounded-full h-2 w-2 ${activeConf.pingColor}`}></span>
          </span>
          <span className="truncate">{activeConf.tagline}</span>
        </motion.div>

        <div className="relative inline-block select-none mb-6 max-w-full">
          <motion.h1 
            key={selectedUniverse + "-title"}
            className="text-3xl xs:text-5xl sm:text-7xl md:text-8xl font-black italic uppercase leading-none tracking-tighter text-white font-mono"
            initial={{ opacity: 0, letterSpacing: "-0.05em" }}
            animate={{ opacity: 1, letterSpacing: "-0.02em" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            {activeConf.title}
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-indigo-500 to-amber-500 relative drop-shadow-[0_0_15px_rgba(99,102,241,0.25)]"
              style={{
                backgroundImage: `linear-gradient(to right, ${activeConf.activeColor}, #9333ea, #eab308)`
              }}
            >
              {activeConf.subtitle}
            </span>
          </motion.h1>
          
          {/* Subtle crosshair grid overlay behind title */}
          <div className="absolute -inset-x-6 sm:-inset-x-12 -inset-y-3 sm:-inset-y-6 border border-dashed border-slate-800/40 pointer-events-none -z-20 flex items-center justify-between">
            <span className="w-1.5 h-1.5 sm:w-2.5 sm:h-2.5 bg-slate-800/80 rounded-full" />
            <span className="w-1.5 h-1.5 sm:w-2.5 sm:h-2.5 bg-slate-800/80 rounded-full" />
          </div>
        </div>

        <motion.p 
          key={selectedUniverse + "-desc"}
          className="text-slate-400 max-w-2xl mx-auto text-xs md:text-sm tracking-wide leading-relaxed font-sans mt-2 sm:border-l sm:border-r border-slate-900 px-4 sm:px-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          {activeConf.desc}
        </motion.p>
      </div>

      {/* Universe Switcher Section */}
      <div className="flex flex-col items-center mb-8">
        <span className="text-[10px] font-mono tracking-widest text-slate-500 mb-2.5 uppercase">Select Database Directory</span>
        <div className="inline-flex p-1 bg-black/60 border border-slate-900 rounded-sm w-full max-w-xl">
          {(['all', 'marvel', 'dc'] as const).map((uni) => (
            <button
              key={uni}
              onClick={() => {
                setSelectedUniverse(uni);
                setFilter('All'); // Reset category filters when switching database universes
              }}
              className={`flex-1 py-2 text-[10px] sm:text-xs tracking-wider font-mono font-bold uppercase transition-all duration-300 relative cursor-pointer ${
                selectedUniverse === uni 
                  ? 'text-white bg-slate-950/90 border border-slate-800/80 shadow-md' 
                  : 'text-slate-500 hover:text-slate-300'
              }`}
            >
              {selectedUniverse === uni && (
                <span className="absolute top-0 left-0 bottom-0 w-[2px]" style={{ backgroundColor: activeConf.activeColor }} />
              )}
              {uni === 'all' ? 'All Universes' : uni === 'marvel' ? 'Marvel Archive' : 'DC Protocols'}
            </button>
          ))}
        </div>
      </div>

      {/* Category Tabs Filter */}
      <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-10 pb-6 border-b border-slate-950 relative">
        <div className="absolute bottom-[-1px] left-1/4 right-1/4 h-[1px] bg-gradient-to-r from-transparent via-[#6366f1]/30 to-transparent" />
        {categories.map((cat, i) => (
          <motion.button
            key={cat}
            id={`filter-${cat.toLowerCase().replace(/\s+/g, '-')}`}
            onClick={() => setFilter(cat)}
            className={`px-4 sm:px-5 py-2 text-[10px] sm:text-[11px] font-mono uppercase tracking-widest border transition-all cursor-pointer relative overflow-hidden ${
              filter === cat 
                ? 'bg-slate-900/30 text-white border-slate-700 font-bold shadow-[0_0_15px_rgba(255,255,255,0.05)]' 
                : 'bg-black/40 text-slate-400 border-slate-900/80 hover:text-white hover:border-slate-800'
            }`}
            style={{
              borderColor: filter === cat ? activeConf.activeColor : 'rgba(30, 41, 59, 0.4)',
              color: filter === cat ? '#ffffff' : 'rgba(148, 163, 184, 0.9)'
            }}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 + 0.1 }}
          >
            {/* Holographic dot background when active */}
            {filter === cat && (
              <span className="absolute top-0 left-0 w-1.5 h-1.5 rounded-br-xs" style={{ backgroundColor: activeConf.activeColor }} />
            )}
            {cat}
          </motion.button>
        ))}
      </div>

      {/* Hero Cards Grid Layout */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        <AnimatePresence mode="popLayout">
          {filteredProfiles.map((hero, index) => {
            const isHovered = hoveredHero === hero.id;
            return (
              <motion.div
                key={hero.id}
                layout
                onClick={() => onSelectHero(hero.id)}
                onMouseEnter={() => setHoveredHero(hero.id)}
                onMouseLeave={() => setHoveredHero(null)}
                className="group cursor-pointer bg-slate-950/80 border border-slate-900 hover:border-slate-800 rounded-none overflow-hidden transition-all duration-300 flex flex-col justify-between relative shadow-[0_15px_35px_rgba(0,0,0,0.6)] backdrop-blur-sm"
                style={{
                  outline: 'none',
                }}
                whileHover={{ 
                  y: -5,
                  boxShadow: `0 0 30px ${hero.theme.glowColor}`,
                  borderColor: hero.theme.primary
                }}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
              >
                
                {/* Tech card borders/corners */}
                <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2" style={{ borderColor: hero.theme.primary }} />
                <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2" style={{ borderColor: hero.theme.primary }} />
                <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2" style={{ borderColor: hero.theme.primary }} />
                <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2" style={{ borderColor: hero.theme.primary }} />

                {/* Digital scanline background effect */}
                <div className="absolute inset-0 bg-scanlines opacity-[0.03] pointer-events-none -z-10" />

                {/* Image Frame with custom tech overlays */}
                <div className="h-64 relative overflow-hidden bg-black/80 border-b border-slate-900">
                  
                  {/* Rotating Targeting HUD Ring (Only on card hover) */}
                  <div className={`absolute inset-0 z-20 flex items-center justify-center pointer-events-none transition-all duration-500 ${isHovered ? 'opacity-100 scale-100' : 'opacity-0 scale-125'}`}>
                    <div className="relative w-36 h-36 border border-dashed rounded-full animate-[spin_10s_linear_infinite]" style={{ borderColor: `${hero.theme.primary}80` }}>
                      <div className="absolute -top-1.5 left-1/2 -translateX-1/2 w-3 h-3 border-2 rounded-full" style={{ borderColor: hero.theme.accent, backgroundColor: '#000' }} />
                      <div className="absolute -bottom-1.5 left-1/2 -translateX-1/2 w-3 h-3 border-2 rounded-full" style={{ borderColor: hero.theme.accent, backgroundColor: '#000' }} />
                    </div>
                    {/* Targeting reticle cross */}
                    <div className="absolute w-20 h-[1px]" style={{ backgroundColor: `${hero.theme.primary}50` }} />
                    <div className="absolute h-20 w-[1px]" style={{ backgroundColor: `${hero.theme.primary}50` }} />
                    <Target className="w-6 h-6 animate-pulse" style={{ color: hero.theme.accent }} />
                  </div>

                  {/* Sweep scanline effect */}
                  {isHovered && (
                    <div 
                      className="absolute left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-cyan-400 to-transparent z-10 animate-[bounce_2s_infinite]"
                      style={{ 
                        backgroundImage: `linear-gradient(90deg, transparent, ${hero.theme.accent}, transparent)`,
                        boxShadow: `0 0 10px ${hero.theme.accent}` 
                      }} 
                    />
                  )}

                  {/* Cinematic Hero Image */}
                  <img 
                    src={hero.profilePic} 
                    alt={hero.name} 
                    className="w-full h-full object-cover transition-all duration-700 filter saturate-50 contrast-125 group-hover:saturate-150 group-hover:scale-105"
                    onError={(e) => {
                      e.currentTarget.src = `https://picsum.photos/seed/${hero.id}/800/1000`;
                    }}
                    referrerPolicy="no-referrer"
                  />

                  {/* Dark subtle overlay vignette */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-black/10 z-10" />

                  {/* Top Header info within picture */}
                  <div className="absolute top-3 left-4 right-4 flex justify-between items-center z-20">
                    <div className="bg-black/80 px-2 py-0.5 border border-slate-800 rounded-sm text-[9px] font-mono text-slate-400 tracking-wider">
                      DEC-GRID: <span className="text-slate-300">0x{index * 8}F</span>
                    </div>
                    <span className="flex h-2.5 w-2.5 relative">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75" style={{ backgroundColor: hero.theme.accent }}></span>
                      <span className="relative inline-flex rounded-full h-2.5 w-2.5" style={{ backgroundColor: hero.theme.accent }}></span>
                    </span>
                  </div>

                  {/* Special Telemetry readout HUD band */}
                  <div className="absolute bottom-3 left-4 right-4 z-20 flex justify-between items-end">
                    <div className="flex flex-col">
                      <div className="text-[8px] text-slate-500 uppercase tracking-widest leading-none">Diagnostic Link</div>
                      <div className="text-[9px] text-[#22d3ee] font-bold tracking-tight mt-1 truncate max-w-[190px]">
                        {getSpecialStatus(hero.id)}
                      </div>
                    </div>
                    <div 
                      className="p-1 px-2.5 rounded-sm text-[8px] font-mono font-bold tracking-widest"
                      style={{ 
                        backgroundColor: `${hero.theme.primary}15`,
                        color: hero.theme.accent,
                        border: `1px solid ${hero.theme.primary}30`
                      }}
                    >
                      D-LVL: {hero.id === 'scarlet-witch' || hero.id === 'hulk' ? 'OMEGA' : 'CLASS 9'}
                    </div>
                  </div>
                </div>

                {/* Character Details Body */}
                <div className="p-5 flex-1 flex flex-col justify-between relative bg-black/40">
                  <div>
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h2 className="text-xl font-bold font-mono italic uppercase tracking-tighter transition-all"
                          style={{ color: isHovered ? hero.theme.primary : '#ffffff' }}
                        >
                          {hero.codename}
                        </h2>
                        <div className="flex items-center gap-2 mt-1">
                          <p className="text-slate-400 text-[11px] font-sans font-medium">{hero.alterEgo}</p>
                          <span className="text-[9px] text-slate-600 font-mono">//</span>
                          <span className="text-[9px] font-mono tracking-tight" style={{ color: hero.theme.textColor || hero.theme.primary }}>
                            {hero.role.split(' & ')[0]}
                          </span>
                        </div>
                      </div>
                      <div 
                        className="p-2 border border-slate-800 bg-slate-950/90 group-hover:border-slate-750 transition-colors shrink-0 shadow-inner"
                        style={{ boxShadow: `0 0 10px ${hero.theme.primary}20` }}
                      >
                        {getHeroIcon(hero.id, hero.theme.primary)}
                      </div>
                    </div>

                    <p className="text-slate-500 text-xs line-clamp-3 mt-3 leading-relaxed font-sans border-l border-slate-900 pl-3 italic">
                      "{hero.quote}"
                    </p>
                  </div>

                  {/* Modern stats progress panels */}
                  <div className="mt-6 pt-5 border-t border-slate-900/80">
                    <div className="grid grid-cols-3 gap-3 text-center">
                      <div className="bg-black/30 border border-slate-900/60 p-2.5 rounded-sm relative">
                        <span className="text-[8px] text-slate-500 uppercase tracking-widest block font-sans">INTELLIGENCE</span>
                        <span className="text-xs font-bold text-slate-200 block mt-1 tracking-tight font-mono">{hero.stats.intelligence}/100</span>
                        <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-slate-900">
                          <div className="h-full transition-all duration-1000" style={{ width: `${hero.stats.intelligence}%`, backgroundColor: hero.theme.primary }} />
                        </div>
                      </div>
                      <div className="bg-black/30 border border-slate-900/60 p-2.5 rounded-sm relative">
                        <span className="text-[8px] text-slate-500 uppercase tracking-widest block font-sans">STRENGTH</span>
                        <span className="text-xs font-bold text-slate-200 block mt-1 tracking-tight font-mono">{hero.stats.strength}/100</span>
                        <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-slate-900">
                          <div className="h-full transition-all duration-1000" style={{ width: `${hero.stats.strength}%`, backgroundColor: hero.theme.primary }} />
                        </div>
                      </div>
                      <div className="bg-black/30 border border-slate-900/60 p-2.5 rounded-sm relative">
                        <span className="text-[8px] text-slate-500 uppercase tracking-widest block font-sans">BIORATING</span>
                        <span className="text-xs font-bold text-slate-200 block mt-1 tracking-tight font-mono">{hero.stats.combatSkills}/100</span>
                        <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-slate-900">
                          <div className="h-full transition-all duration-1000" style={{ width: `${hero.stats.combatSkills}%`, backgroundColor: hero.theme.primary }} />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Load dossier button panel */}
                <div className="px-5 pb-5 pt-2 bg-gradient-to-t from-black/80 to-transparent">
                  <button 
                    id={`btn-view-${hero.id}`}
                    className="w-full py-3 text-[10px] font-mono tracking-widest uppercase font-bold cursor-pointer inline-flex items-center justify-center gap-2 border transition-all duration-300 rounded-none relative overflow-hidden"
                    style={{
                      outline: 'none',
                      backgroundColor: isHovered ? hero.theme.primary : 'rgba(2, 6, 12, 0.8)',
                      borderColor: isHovered ? hero.theme.accent : '#1e293b',
                      color: isHovered ? '#ffffff' : '#94a3b8',
                      boxShadow: isHovered ? `0 0 15px ${hero.theme.primary}60` : 'none',
                      textShadow: isHovered ? '0 0 4px rgba(255, 255, 255, 0.6)' : 'none'
                    }}
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectHero(hero.id);
                    }}
                  >
                    <Cpu className={`w-3.5 h-3.5 transition-transform duration-500 ${isHovered ? 'rotate-180 text-white' : 'text-slate-500'}`} />
                    <span>LOAD COGNITIVE DOSSIER</span>
                  </button>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {/* Grid bottom status indicator */}
      <div className="text-center mt-16 text-slate-600 font-mono text-[9px] tracking-widest uppercase flex items-center justify-center gap-4">
        <span className="w-12 h-[1px] bg-slate-900" />
        <span>AUTHENTICATED LEVEL 9 S.H.I.E.L.D DATA LINK</span>
        <span className="w-12 h-[1px] bg-slate-900" />
      </div>
    </div>
  );
};

