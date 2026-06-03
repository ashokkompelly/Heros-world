import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, Film, Users, ShieldAlert, Zap, Cpu, Sparkles, Swords, Compass, Target, Activity, RefreshCw } from 'lucide-react';
import { AvengerProfile } from '../types';
import { PowerStatChart } from './PowerStatChart';
import { PowerSimulators } from './PowerSimulators';

interface Props {
  profile: AvengerProfile;
  onBack: () => void;
  onCompare?: () => void;
}

export const CharacterDetail: React.FC<Props> = ({ profile, onBack, onCompare }) => {
  const [activeTab, setActiveTab] = useState<'profile' | 'timeline' | 'allies'>('profile');
  const [scanSpeed, setScanSpeed] = useState<number>(3); // seconds for full rotor
  const [isSyncing, setIsSyncing] = useState<boolean>(false);
  const [biorhythm, setBiorhythm] = useState<number>(93.8);

  const [particleTicks, setParticleTicks] = useState<number[]>([]);
  
  // Instantly scroll back to top of page when character profile mounts or changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [profile.id]);
  
  useEffect(() => {
    // Generate simple floating particles for magical / lightning themes
    if (profile.theme.effectType === 'magic' || profile.theme.effectType === 'lightning') {
      const interval = setInterval(() => {
        setParticleTicks((prev) => {
          const next = [...prev, Date.now()];
          if (next.length > 15) {
            next.shift();
          }
          return next;
        });
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [profile.theme.effectType]);

  // Simulate small rhythmic updates to bio-vital telemetry
  useEffect(() => {
    const intv = setInterval(() => {
      setBiorhythm((p) => {
        const delta = (Math.random() - 0.5) * 1.5;
        return parseFloat(Math.min(100, Math.max(65, p + delta)).toFixed(2));
      });
    }, 2500);
    return () => clearInterval(intv);
  }, []);

  const triggerDiagnosticSync = () => {
    setIsSyncing(true);
    setTimeout(() => {
      setIsSyncing(false);
      setBiorhythm(parseFloat((85 + Math.random() * 14).toFixed(2)));
    }, 1500);
  };

  const getMovieIcon = (iconName: string) => {
    switch (iconName) {
      case 'Shield':
        return <Cpu className="w-4 h-4 text-slate-400" />;
      case 'Users':
        return <Users className="w-4 h-4 text-slate-400" />;
      case 'Swords':
        return <Swords className="w-4 h-4 text-slate-400" />;
      case 'Compass':
        return <Compass className="w-4 h-4 text-slate-400" />;
      default:
        return <Film className="w-4 h-4 text-slate-400" />;
    }
  };

  const renderThemeParticles = () => {
    if (profile.theme.effectType === 'magic') {
      return (
        <div className="absolute inset-0 pointer-events-none overflow-hidden -z-10">
          {particleTicks.map((tick) => (
            <motion.div
              key={tick}
              className="absolute rounded-full"
              style={{
                width: Math.random() * 6 + 3,
                height: Math.random() * 6 + 3,
                backgroundColor: 'rgba(244, 63, 94, 0.4)',
                boxShadow: '0 0 12px rgba(244, 63, 94, 0.8)',
                left: `${Math.random() * 95}%`,
                bottom: '10%'
              }}
              animate={{
                y: -500,
                x: [0, (Math.random() - 0.5) * 100, 0],
                opacity: [0, 0.8, 0]
              }}
              transition={{ duration: 5, ease: 'linear' }}
            />
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="min-h-screen text-slate-100 pb-24 relative overflow-hidden font-mono bg-[#03060a]">
      
      {/* Decorative Outer HUD grids & borders */}
      <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-slate-800 to-transparent" />
      <div className="absolute inset-y-0 left-0 w-[1px] bg-gradient-to-b from-transparent via-slate-900 to-transparent pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-[1px] bg-gradient-to-b from-transparent via-slate-900 to-transparent pointer-events-none" />

      {/* Cybernetic themed gradient light background */}
      <div 
        className="absolute top-0 left-0 right-0 h-[500px] pointer-events-none -z-10 opacity-20 blur-[150px] transition-all duration-1000"
        style={{
          background: `radial-gradient(circle at 50% 15%, ${profile.theme.primary} 0%, transparent 65%)`
        }}
      />
      
      {renderThemeParticles()}

      {/* Dynamic tech target layout dots */}
      <div 
        className="absolute inset-0 opacity-[0.025] pointer-events-none -z-20"
        style={{
          backgroundImage: `radial-gradient(${profile.theme.primary} 1.5px, transparent 1.5px)`,
          backgroundSize: '32px 32px'
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 relative">
        
        {/* Navigation & Header Controls */}
        <div className="flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-4 mb-8 sm:mb-10 border-b border-slate-900 pb-6">
          <div className="flex flex-col sm:flex-row gap-3">
            <button 
              id="btn-back"
              onClick={onBack}
              className="inline-flex items-center justify-center gap-3 px-5 py-2.5 bg-black/80 hover:bg-slate-900/30 transition-all border border-slate-800/80 hover:border-slate-705 rounded-none text-xs font-mono text-slate-400 hover:text-white cursor-pointer relative w-full sm:w-auto"
            >
              <span className="absolute top-0 left-0 w-1 h-1" style={{ backgroundColor: profile.theme.primary }} />
              <ArrowLeft className="w-4 h-4" />
              <span>TERMINAL ROOT // BACK</span>
            </button>

            {onCompare && (
              <button 
                id="btn-compare-detail"
                onClick={onCompare}
                className="inline-flex items-center justify-center gap-3 px-5 py-2.5 bg-gradient-to-r from-slate-950 to-slate-900 hover:from-slate-900 hover:to-slate-850 transition-all border text-xs font-mono text-white cursor-pointer relative w-full sm:w-auto shadow-md"
                style={{
                  borderColor: profile.theme.primary,
                  boxShadow: `0 0 15px ${profile.theme.glowColor}`
                }}
              >
                <span className="absolute top-0 left-0 w-1.5 h-1.5 bg-amber-400" />
                <Swords className="w-4 h-4 text-amber-400 animate-pulse" />
                <span className="tracking-widest uppercase font-bold text-amber-300">INITIATE COMPARE & FIGHT</span>
              </button>
            )}
          </div>

          <div className="flex items-center justify-between sm:justify-start gap-4 text-xs font-mono text-slate-500 w-full sm:w-auto">
            <span>COGNITIVE MATRIX LINK: <span className="text-white">COGN_SECURE_v4.5</span></span>
            <div className="flex items-center gap-2 px-2 py-0.5 bg-slate-950 border border-slate-800 rounded-sm">
              <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ backgroundColor: profile.theme.primary }} />
              <span className="text-[10px] tracking-widest text-[#22d3ee] font-bold">GRID ACCESSED</span>
            </div>
          </div>
        </div>

        {/* PROFILE HEADER DOSSIER FRAME */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
          
          {/* Portrait frame & Telemetry scanner panel */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            <div className="h-[300px] xs:h-[380px] sm:h-[430px] relative overflow-hidden bg-black border border-slate-800/80 shadow-2xl group flex flex-col justify-between">
              
              {/* Corner accent vectors */}
              <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2" style={{ borderColor: profile.theme.accent }} />
              <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2" style={{ borderColor: profile.theme.accent }} />
              <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2" style={{ borderColor: profile.theme.accent }} />
              <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2" style={{ borderColor: profile.theme.accent }} />

              {/* Top scanner reticle bars */}
              <div className="absolute top-3 inset-x-4 flex justify-between items-center z-20 font-mono text-[9px] text-slate-500 pointer-events-none">
                <span>ROT-SCANNING: SPEED {scanSpeed}s // RETA-A</span>
                <span className="text-emerald-400 animate-pulse">● FEED SYNCED</span>
              </div>

              {/* Animated HUD Crosshair Ring on Hero */}
              <div className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none">
                <motion.div 
                  className="w-48 h-48 border border-dashed rounded-full flex items-center justify-center"
                  style={{ borderColor: `${profile.theme.primary}50` }}
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: scanSpeed, ease: 'linear' }}
                >
                  <div className="w-40 h-40 border border-dashed rounded-full" style={{ borderColor: `${profile.theme.accent}30` }} />
                  <span className="absolute w-2 h-2 rounded-full" style={{ backgroundColor: profile.theme.primary, top: '4px' }} />
                </motion.div>
                {/* Horizontal & vertical scan coordinate reference lines */}
                <div className="absolute w-60 h-[1px] opacity-20 border-t border-dashed" style={{ borderColor: profile.theme.primary }} />
                <div className="absolute h-60 w-[1px] opacity-20 border-l border-dashed" style={{ borderColor: profile.theme.primary }} />
              </div>

              {/* Laser Line Sweeping */}
              <motion.div 
                className="absolute left-0 right-0 h-[3px] z-10 pointer-events-none"
                style={{ 
                  backgroundImage: `linear-gradient(90deg, transparent, ${profile.theme.accent}, transparent)`,
                  boxShadow: `0 0 12px ${profile.theme.accent}` 
                }}
                animate={{
                  top: ['0%', '100%', '0%']
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: 'easeInOut'
                }}
              />

              <div className="w-full h-full relative overflow-hidden bg-slate-950 select-none">
                <img 
                  src={profile.profilePic} 
                  alt={profile.codename} 
                  className="w-full h-full object-cover filter saturate-75 contrast-110"
                  onError={(e) => {
                    e.currentTarget.src = `https://picsum.photos/seed/${profile.id}/800/1000`;
                  }}
                  referrerPolicy="no-referrer"
                />
                
                {/* Visual vignette */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-black/10" />
              </div>

              {/* Bottom bio status block */}
              <div className="bg-black/90 border-t border-slate-900 p-4 z-20 flex justify-between items-center text-[10px]">
                <div className="flex flex-col">
                  <span className="text-slate-500 uppercase">SYS STABILITY RATING</span>
                  <span className="font-bold text-slate-200 mt-1">ALIGNMENT: {profile.activeYears.split(' - ')[1] === 'Present' ? 'STABLE' : 'LEGACY REF'}</span>
                </div>
                <div className="bg-slate-950 px-2.5 py-1 border border-slate-800 rounded-sm">
                  <span className="text-slate-400">ARC LINK</span>
                </div>
              </div>
            </div>

            {/* Simulated Live Scan Calibration controls */}
            <div className="bg-slate-950/60 border border-slate-900 p-4 rounded-none space-y-3">
              <span className="text-[10px] text-slate-500 block uppercase leading-none tracking-wider">Hologram Scan Calibration</span>
              <div className="flex items-center justify-between gap-4">
                <span className="text-[11px] text-slate-400">Rotation Sync Speed:</span>
                <span className="text-xs font-bold text-cyan-400">{scanSpeed}s</span>
              </div>
              <input 
                type="range" 
                min="1" 
                max="10" 
                value={scanSpeed}
                onChange={(e) => setScanSpeed(parseInt(e.target.value))}
                className="w-full h-1 bg-slate-900 rounded-sm appearance-none cursor-pointer"
                style={{ accentColor: profile.theme.primary }}
              />
              <div className="flex items-center justify-between text-[10px] text-slate-500">
                <span>INTENSE [FAST]</span>
                <span>COOLDOWN [SLOW]</span>
              </div>
            </div>
          </div>

          {/* Core Biography and Details */}
          <div className="lg:col-span-8 flex flex-col justify-between gap-6">
            <div className="space-y-6">
              
              {/* Alignment details ribbon */}
              <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-[11px] font-mono">
                <span className="px-3 py-1 border tracking-wider font-bold text-[10px] sm:text-[11px]"
                  style={{
                    backgroundColor: `${profile.theme.primary}15`,
                    borderColor: `${profile.theme.primary}40`,
                    color: profile.theme.accent
                  }}
                >
                  {profile.universe === 'dc' ? 'D.E.O. AUTHENTICATED' : 'S.H.I.E.L.D. AUTHENTICATED'}: {profile.alignment.toUpperCase()}
                </span>
                <span className="hidden sm:inline-block text-slate-700">|</span>
                <span className="text-slate-400 text-[10px] sm:text-[11px]">COMBAT RECORD ACTIVE:</span>
                <span className="text-white font-bold px-3 py-1 bg-slate-950 border border-slate-800 leading-none text-[10px] sm:text-[11px]">
                  {profile.activeYears}
                </span>
              </div>

              {/* Title group */}
              <div>
                {(() => {
                  const parts = profile.codename.split(' ');
                  if (parts.length > 1) {
                    return (
                      <h1 className="text-4xl xs:text-5xl sm:text-7xl md:text-8xl font-black italic uppercase leading-none tracking-tighter text-white">
                        {parts[0]}<br />
                        <span style={{ color: profile.theme.secondary || profile.theme.primary }}>
                          {parts.slice(1).join(' ')}
                        </span>
                      </h1>
                    );
                  }
                  return (
                    <h1 className="text-4xl xs:text-5xl sm:text-7xl md:text-8xl font-black italic uppercase leading-none tracking-tighter text-white">
                      {profile.codename}
                    </h1>
                  );
                })()}
                
                <div className="text-md sm:text-lg md:text-2xl font-mono mt-3 text-slate-300 tracking-tight flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3">
                  <div className="flex items-center gap-2">
                    <span className="text-slate-500">&raquo;</span>
                    <span>{profile.alterEgo}</span>
                  </div>
                  <span className="hidden sm:inline-block text-slate-700">//</span>
                  <span className="text-xs sm:text-sm font-semibold uppercase tracking-widest px-3 py-1 rounded-sm bg-black/55 border border-slate-900 w-fit" style={{ color: profile.theme.textColor || profile.theme.primary }}>
                    {profile.role}
                  </span>
                </div>
              </div>

              {/* Character quotation box with micro sound wave style */}
              <div 
                className="p-6 border-l-4 font-mono relative overflow-hidden" 
                style={{ borderColor: profile.theme.primary, backgroundColor: 'rgba(0,0,0,0.5)' }}
              >
                {/* Grid backdrop overlay within quote */}
                <div className="absolute inset-x-0 bottom-0 h-10 w-full opacity-10 bg-grid-pattern pointer-events-none" />
                
                <span className="absolute -top-3 left-1 text-8xl text-slate-900 font-serif select-none pointer-events-none opacity-40">“</span>
                
                {/* Simulated equalizer visual wave bars */}
                <div className="absolute top-4 right-4 flex items-end gap-0.5 h-6 opacity-30 pointer-events-none">
                  {[...Array(6)].map((_, idx) => (
                    <motion.div 
                      key={idx}
                      className="w-0.5 bg-cyan-400 rounded-sm"
                      animate={{ height: [4, Math.random() * 20 + 4, 4] }}
                      transition={{ duration: 1 + idx * 0.2, repeat: Infinity, ease: 'easeInOut' }}
                    />
                  ))}
                </div>

                <p className="text-slate-200 italic text-sm md:text-base relative z-10 leading-relaxed font-sans max-w-[90%]">
                  "{profile.quote}"
                </p>
                <p className="text-right text-[11px] font-mono text-slate-500 mt-3 tracking-widest uppercase">&mdash; Origin: {profile.quoteAuthor}</p>
              </div>

              <div className="space-y-2 border-l border-slate-900 pl-4 py-1">
                <span className="text-[10px] font-mono uppercase text-slate-500 tracking-widest block">Classified Biography & Intelligence Overview</span>
                <p className="text-slate-400 text-sm leading-relaxed font-sans">
                  {profile.biography}
                </p>
              </div>
            </div>

            {/* Interactive Diagnostic Hub */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8 border-t border-slate-900 pt-8">
              <div className="p-4 bg-slate-950/80 border border-slate-900 rounded-none relative overflow-hidden">
                <div className="absolute inset-x-0 bottom-0 h-1" style={{ backgroundColor: `${profile.theme.primary}30` }} />
                <span className="text-[9px] font-mono text-slate-500 uppercase leading-none block tracking-tight">Mitigation Level</span>
                <span className="text-base font-mono font-bold mt-2 text-slate-100 block">{profile.id === 'iron-man' ? 'TACTICAL FUTURIST+' : 'PLANETARY SHIELD'}</span>
              </div>
              <div className="p-4 bg-slate-950/80 border border-slate-900 rounded-none relative">
                <span className="text-[9px] font-mono text-slate-500 uppercase leading-none block tracking-tight">Biorhythm Rate</span>
                <span className="text-base font-mono font-bold mt-2 text-slate-100 block flex items-center gap-1.5">
                  <Activity className="w-4 h-4 text-emerald-500" />
                  {isSyncing ? 'SYNC...' : `${biorhythm}%`}
                </span>
              </div>
              <div className="p-4 bg-slate-950/80 border border-slate-900 rounded-none relative cursor-pointer group/diag hover:bg-slate-900/30 transition-all" onClick={triggerDiagnosticSync}>
                <span className="text-[9px] font-mono text-slate-500 uppercase leading-none block tracking-tight flex items-center justify-between">
                  <span>Diagnostic Sync</span>
                  <RefreshCw className={`w-3 h-3 text-slate-500 ${isSyncing ? 'animate-spin' : 'group-hover/diag:text-cyan-400 transition-colors'}`} />
                </span>
                <span className="text-xs font-mono font-semibold mt-2 text-slate-400 group-hover/diag:text-cyan-400 transition-all block">
                  {isSyncing ? 'LINKING...' : 'RUN BIOLINK SYNC'}
                </span>
              </div>
              <div className="p-4 bg-slate-950/80 border border-slate-900 rounded-none relative overflow-hidden">
                <div className="absolute inset-x-0 bottom-0 h-1 bg-cyan-600/30" />
                <span className="text-[9px] font-mono text-slate-500 uppercase leading-none block tracking-tight">Standard Gear</span>
                <span className="text-xs font-mono font-bold mt-2 truncate block text-slate-300">{profile.assets[0].name.toUpperCase()}</span>
              </div>
            </div>
          </div>
        </div>

        {/* TAB CONTROLLERS */}
        <div className="flex flex-col sm:flex-row gap-1 sm:gap-2 border-b border-slate-900 pb-0.5 mb-10 text-xs font-mono uppercase">
          <button
            onClick={() => setActiveTab('profile')}
            className={`w-full sm:w-auto text-left sm:text-center px-5 py-3.5 tracking-widest transition-all cursor-pointer relative ${
              activeTab === 'profile' ? 'text-white font-bold bg-slate-950/90 border-t border-x border-slate-900/60' : 'text-slate-500 hover:text-slate-300 bg-black/20'
            }`}
          >
            {activeTab === 'profile' && <span className="absolute left-0 sm:left-0 top-0 bottom-0 sm:bottom-auto right-auto sm:right-0 w-[3px] sm:w-auto sm:h-[3px]" style={{ backgroundColor: profile.theme.primary }} />}
            Tactical Intel & Power
          </button>
          
          <button
            onClick={() => setActiveTab('timeline')}
            className={`w-full sm:w-auto text-left sm:text-center px-5 py-3.5 tracking-widest transition-all cursor-pointer relative ${
              activeTab === 'timeline' ? 'text-white font-bold bg-slate-950/90 border-t border-x border-slate-900/60' : 'text-slate-500 hover:text-slate-300 bg-black/20'
            }`}
          >
            {activeTab === 'timeline' && <span className="absolute left-0 sm:left-0 top-0 bottom-0 sm:bottom-auto right-auto sm:right-0 w-[3px] sm:w-auto sm:h-[3px]" style={{ backgroundColor: profile.theme.primary }} />}
            Fights & Combat History ({profile.timeline.length})
          </button>
          
          <button
            onClick={() => setActiveTab('allies')}
            className={`w-full sm:w-auto text-left sm:text-center px-5 py-3.5 tracking-widest transition-all cursor-pointer relative ${
              activeTab === 'allies' ? 'text-white font-bold bg-slate-950/90 border-t border-x border-slate-900/60' : 'text-slate-500 hover:text-slate-300 bg-black/20'
            }`}
          >
            {activeTab === 'allies' && <span className="absolute left-0 sm:left-0 top-0 bottom-0 sm:bottom-auto right-auto sm:right-0 w-[3px] sm:w-auto sm:h-[3px]" style={{ backgroundColor: profile.theme.primary }} />}
            Allies & Enemies ({profile.allies.length + profile.enemies.length})
          </button>
        </div>

        {/* TABS CONTAINER WITH TRANSITIONS */}
        <AnimatePresence mode="wait">
          {activeTab === 'profile' && (
            <motion.div 
              key="profile"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8"
            >
              {/* Stats Bar chart */}
              <div className="lg:col-span-6 space-y-8">
                
                {/* Advanced power stats panel */}
                <PowerStatChart stats={profile.stats} themeColor={profile.theme.primary} />

                {/* Technical Weaponry / Assets Block */}
                <div className="bg-slate-950/80 border border-slate-900 p-6 shadow-xl relative">
                  <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2" style={{ borderColor: profile.theme.primary }} />
                  <h3 className="text-sm font-mono tracking-wider text-slate-300 uppercase mb-6 flex items-center gap-2">
                    <Cpu className="w-4 h-4 text-cyan-400" />
                    Strategic Hardware & Augmented Armaments
                  </h3>

                  <div className="space-y-4 font-sans">
                    {profile.assets.map((asset) => (
                      <div key={asset.name} className="p-4 bg-black/40 border border-slate-900 rounded-none relative">
                        <div className="absolute top-0 left-0 w-1.5 h-1.5" style={{ backgroundColor: profile.theme.accent }} />
                        <span className="text-xs font-bold font-mono tracking-wide text-slate-100 uppercase">{asset.name}</span>
                        <div className="flex justify-between items-center text-[9px] font-mono text-slate-500 mt-1">
                          <span>SYSTEM CATEGORY: {asset.type.toUpperCase()}</span>
                        </div>
                        <p className="text-xs text-slate-400 mt-2 leading-relaxed">{asset.spec}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Media & Live Power Simulation */}
              <div className="lg:col-span-6 space-y-8">
                
                {/* Cinematic Appearances block */}
                <div className="bg-slate-950/80 border border-slate-900 p-6 flex flex-col justify-between relative min-h-[180px]">
                  <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2" style={{ borderColor: profile.theme.primary }} />
                  <div>
                    <h3 className="text-sm font-mono tracking-wider text-slate-300 uppercase mb-1">Cinematic Media Logs</h3>
                    <p className="text-[10px] text-slate-500 font-mono mb-4">S.H.I.E.L.D Records Division</p>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {profile.movies.map((mov) => (
                      <div key={mov.title} className="p-3.5 bg-black/50 border border-slate-900 hover:border-slate-800 transition-colors flex flex-col justify-between h-24">
                        <div className="p-1 border border-slate-800 bg-slate-950 rounded-sm w-fit">
                          {getMovieIcon(mov.iconName)}
                        </div>
                        <div>
                          <span className="text-[11px] font-mono font-bold block truncate text-slate-300 uppercase">{mov.title}</span>
                          <span className="text-[9px] font-mono text-slate-500 block mt-0.5">EST: {mov.year}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Embedded Live Power Simulator */}
                <div className="min-h-[400px]">
                  <PowerSimulators id={profile.id} theme={profile.theme} />
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'timeline' && (
            <motion.div 
              key="timeline"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.3 }}
              className="bg-slate-950/80 border border-slate-900 p-4 sm:p-6 shadow-xl relative"
            >
              <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2" style={{ borderColor: profile.theme.primary }} />
              <div className="mb-6 sm:mb-8 pl-2 sm:pl-4">
                <h3 className="text-sm font-mono tracking-wider text-slate-300 uppercase">Chronological Combat Ingress Records</h3>
                <p className="text-[10px] text-slate-500 font-mono">Detailed indices on military, planetary and interdimensional defensive interventions</p>
              </div>

              {/* Vertical Tech Timeline Grid */}
              <div className="relative border-l border-slate-900 ml-2 sm:ml-8 md:ml-32 py-4 space-y-8 sm:space-y-10">
                {profile.timeline.map((evt) => (
                  <div key={evt.year} className="relative pl-4 sm:pl-6 md:pl-10">
                    
                    {/* Year stamp on left edge for desktop */}
                    <div className="hidden md:block absolute right-[100%] mr-10 top-1 text-right w-24">
                      <span className="text-2xl font-mono font-black italic tracking-tighter" style={{ color: profile.theme.primary }}>{evt.year}</span>
                      <span className="text-[8px] font-mono text-slate-600 block leading-none tracking-widest mt-1">RECORD DATE</span>
                    </div>

                    {/* Circular Glowing Radar Node bullet */}
                    <span 
                      className="absolute left-0 top-2.5 -ml-[7px] w-3 h-3 rounded-full border bg-black transition-all duration-300"
                      style={{ borderColor: profile.theme.primary, boxShadow: `0 0 10px ${profile.theme.primary}` }}
                    />

                    {/* Year badge for mobile layout */}
                    <div className="md:hidden inline-block text-xs font-mono font-bold px-2 py-0.5 rounded bg-slate-900 mb-2" style={{ color: profile.theme.primary }}>
                      {evt.year}
                    </div>

                    {/* Timeline Event Details Card */}
                    <div className="bg-black/40 border border-slate-900 rounded-none p-4 sm:p-6 hover:border-slate-800 transition-colors">
                      <h4 className="text-base sm:text-lg font-bold text-white font-mono uppercase tracking-tight italic">{evt.title}</h4>
                      
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 mt-2 text-[9px] font-mono text-slate-500 border-b border-slate-900/40 pb-3 uppercase tracking-wider">
                        <span>📍 FIELD SITE: <span className="text-slate-300 font-sans">{evt.location}</span></span>
                        <span className="hidden sm:inline-block">/</span>
                        <span>⚠️ HOSTILES CODENAME: <span className="text-red-400 font-bold">{evt.opponents.join(', ')}</span></span>
                      </div>
                      
                      <p className="text-xs text-slate-400 mt-4 font-sans leading-relaxed">
                        {evt.description}
                      </p>

                      <div className="mt-4 pt-4 border-t border-slate-900/60 flex flex-col sm:flex-row sm:items-center text-[10px] font-mono text-emerald-400 gap-2 leading-tight sm:leading-none">
                        <div className="flex items-center gap-2">
                          <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse shrink-0"></span>
                          <span className="shrink-0">S.H.I.E.L.D OUTCOME:</span>
                        </div>
                        <span className="text-slate-300 italic lowercase sm:pl-1 font-sans">{evt.keyOutcome}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'allies' && (
            <motion.div 
              key="allies"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-8"
            >
              {/* Operational Allies Card */}
              <div className="bg-slate-950/80 border border-slate-900 p-4 sm:p-6 shadow-xl relative">
                <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2" style={{ borderColor: profile.theme.primary }} />
                <div className="mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 pb-3 border-b border-slate-900">
                  <div>
                    <h3 className="text-sm font-mono tracking-wider text-slate-300 uppercase">Authenticated Operational Allies</h3>
                    <p className="text-[10px] text-slate-500 font-mono">Confirmed biological companions and assistance squads</p>
                  </div>
                  <span className="text-[10px] font-mono px-2.5 py-1 bg-emerald-950/40 text-emerald-400 border border-emerald-900/30 font-bold shrink-0 w-auto">
                    {profile.allies.length} VERIFIED
                  </span>
                </div>

                <div className="space-y-4 font-mono">
                  {profile.allies.map((buddy) => (
                    <div key={buddy.name} className="p-4 bg-black/40 border border-slate-900 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-slate-900/35 transition-colors">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-none bg-slate-900 border border-slate-800 flex items-center justify-center text-xs text-cyan-400 font-bold shrink-0">
                          #
                        </div>
                        <div>
                          <p className="text-xs font-bold text-slate-200 uppercase tracking-tight">{buddy.name}</p>
                          <p className="text-[9px] text-slate-500 leading-none mt-1 font-sans">{buddy.role}</p>
                        </div>
                      </div>
                      <span className="text-[9px] font-mono text-emerald-400 bg-emerald-950/40 px-2.5 py-1 border border-emerald-900/30 w-fit shrink-0">
                        LINK SYNCED: SECURE
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Hostile Threat Index */}
              <div className="bg-slate-950/80 border border-slate-900 p-4 sm:p-6 shadow-xl relative">
                <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2" style={{ borderColor: profile.theme.primary }} />
                <div className="mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 pb-3 border-b border-slate-900">
                  <div>
                    <h3 className="text-sm font-mono tracking-wider text-slate-300 uppercase">Tactical Hostile threat registry</h3>
                    <p className="text-[10px] text-slate-500 font-mono">Adversaries requiring heightened alert matrices</p>
                  </div>
                  <span className="text-[10px] font-mono px-2.5 py-1 bg-red-950/40 text-red-500 border border-red-900/30 font-bold shrink-0 w-auto">
                    {profile.enemies.length} ENEMY STAMP
                  </span>
                </div>

                <div className="space-y-4 font-mono">
                  {profile.enemies.map((bad) => (
                    <div key={bad.name} className="p-4 bg-black/40 border border-slate-900">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                        <span className="text-xs font-bold text-slate-100 flex items-center gap-2 uppercase tracking-wide">
                          <span className="w-2 h-2 rounded-full bg-red-600 animate-ping" />
                          {bad.name}
                        </span>
                        <span 
                          className={`text-[9px] font-mono px-2 py-1 rounded-sm font-bold tracking-widest w-fit ${
                            bad.dangerLevel === 'Omega' 
                              ? 'bg-red-500/15 text-red-400 border border-red-500/30' 
                              : bad.dangerLevel === 'High' 
                                ? 'bg-amber-500/15 text-amber-400 border border-amber-500/30' 
                                : 'bg-slate-900 text-slate-400 border border-slate-800'
                          }`}
                        >
                          DANGER LEVEL: {bad.dangerLevel.toUpperCase()}
                        </span>
                      </div>
                      <p className="text-xs text-slate-400 leading-relaxed pl-3.5 border-l border-red-700/30 font-sans">
                        {bad.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
};
