import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, Swords, Sparkles, Shield, Zap, Target, Flame, Trophy, Eye, RefreshCw, Cpu } from 'lucide-react';
import { AvengerProfile } from '../types';

interface CombatArenaProps {
  profileA: AvengerProfile;
  profiles: AvengerProfile[];
  onBack: () => void;
}

export const CombatArena: React.FC<CombatArenaProps> = ({ profileA, profiles, onBack }) => {
  const [profileB, setProfileB] = useState<AvengerProfile | null>(null);
  const [isFighting, setIsFighting] = useState(false);
  const [combatLogs, setCombatLogs] = useState<string[]>([]);
  const [activeLogIndex, setActiveLogIndex] = useState<number>(0);
  const [fightWinner, setFightWinner] = useState<AvengerProfile | null>(null);
  const [fightStory, setFightStory] = useState<string>('');

  // Filter opponent list to exclude character A
  const candidateOpponents = profiles.filter(p => p.id !== profileA.id);

  // Auto-select a rival on initial load if none selected
  useEffect(() => {
    if (!profileB && candidateOpponents.length > 0) {
      // Pick a logical rival from opposite universe if available
      const oppositeUni = candidateOpponents.find(p => p.universe !== profileA.universe);
      setProfileB(oppositeUni || candidateOpponents[0]);
    }
  }, [profileA, profiles]);

  // Fight Logic Simulation Engine
  const startFightSimulation = () => {
    if (!profileB) return;
    setIsFighting(true);
    setCombatLogs([]);
    setActiveLogIndex(0);
    setFightWinner(null);
    setFightStory('');

    // Generate dynamic telemetry log based on combat stats
    const logs: string[] = [];
    logs.push(`[0.0s] INITIATING TACTICAL NEURAL COMBAT MATRIX...`);
    logs.push(`[0.4s] CONFLICT LOCATED: ${profileA.codename.toUpperCase()} vs ${profileB.codename.toUpperCase()}`);
    logs.push(`[0.8s] RANGING VECTOR ANALYSIS: Scanning atmospheric and quantum distortion levels...`);
    
    // Simulate interactive clash steps based on stats
    const speedWinner = profileA.stats.speed >= profileB.stats.speed ? profileA : profileB;
    const strengthWinner = profileA.stats.strength >= profileB.stats.strength ? profileA : profileB;
    const intelligenceWinner = profileA.stats.intelligence >= profileB.stats.intelligence ? profileA : profileB;
    
    logs.push(`[1.2s] INITIATING AGILITY CLASH: ${speedWinner.codename} commands kinetic spatial dominance (Speed: ${speedWinner.stats.speed} points).`);
    
    if (profileA.id === 'batman' || profileB.id === 'batman') {
      const bat = profileA.id === 'batman' ? profileA : profileB;
      const other = profileA.id === 'batman' ? profileB : profileA;
      logs.push(`[1.6s] BATMAN PROTOCOL: Deploys tailored defensive dampener field adapted closely against ${other.codename}'s cellular blueprint.`);
    } else if (profileA.id === 'superman' || profileB.id === 'superman') {
      const sup = profileA.id === 'superman' ? profileA : profileB;
      const other = profileA.id === 'superman' ? profileB : profileA;
      logs.push(`[1.6s] METROPOLIS SATELLITE: ${sup.codename} channeling yellow solar energy. Biorating spike recorded.`);
    } else {
      logs.push(`[1.6s] TACTICAL COMBAT ENGAGED: Heavy physical exchange recorded. Energy dispersion at maximum output.`);
    }

    logs.push(`[2.0s] CELLULAR RESILIENCE CLASH: ${strengthWinner.codename} demonstrates near-limitless tissue stress durability.`);
    logs.push(`[2.4s] INTELLECT CALCULATIONS: ${intelligenceWinner.codename} executes custom predictive combat analysis...`);

    // Determine absolute Winner
    // Accumulate total stats with minor baseline variations to keep it exciting
    const scoreA = profileA.stats.intelligence + profileA.stats.strength + profileA.stats.speed + profileA.stats.durability + profileA.stats.energyProjection + profileA.stats.combatSkills;
    const scoreB = profileB.stats.intelligence + profileB.stats.strength + profileB.stats.speed + profileB.stats.durability + profileB.stats.energyProjection + profileB.stats.combatSkills;
    
    const finalWinner = scoreA > scoreB ? profileA : scoreB > scoreA ? profileB : profileA;
    const finalLoser = finalWinner.id === profileA.id ? profileB : profileA;

    logs.push(`[2.8s] COMBAT COLLAPSE VECTOR DETECTED: ${finalWinner.codename} identifies localized molecular rupture in opponent's defensive ward.`);
    logs.push(`[3.2s] VERDICT: COMBAT MATRIX CONVERGENCE IDENTIFIED. WINNING NODE REGISTERED.`);

    setCombatLogs(logs);

    // Create tailored narrative about how they won
    let narrative = '';
    if (finalWinner.id === 'batman') {
      narrative = `Relying on pre-staged cognitive strategies, Batman deployed precise synthetic countermeasures to exploit ${finalLoser.codename}'s specific weaknesses, securing a flawless tactical submission block.`;
    } else if (finalWinner.id === 'superman') {
      narrative = `Harnessing absolute yellow solar density, Superman absorbed the maximum weight of ${finalLoser.codename}'s kinetic strikes, neutralizing their weaponry and concluding with a friendly, planet-protecting handshake.`;
    } else if (finalWinner.id === 'iron-man') {
      narrative = `Tony Stark's heuristic Friday mainframe registered a complete kinetic blueprint of ${finalLoser.codename}'s attack grid, firing full-frequency localized Arc Pulse charges to stun their forward shields.`;
    } else if (finalWinner.id === 'scarlet-witch') {
      narrative = `Wanda Maximoff tapped into pure raw Chaos Hex frequency limits, rewriting quantum strings around ${finalLoser.codename}'s assets to harmlessly render their defense parameters obsolete.`;
    } else if (finalWinner.id === 'flash') {
      narrative = `Barry Allen ran backward by five full temporal seconds, neutralizing ${finalLoser.codename}'s ultimate kinetic attack before it was ever initiated, capturing them in custom dampening cuffs.`;
    } else if (finalWinner.id === 'thor') {
      narrative = `The mighty God of Thunder summoned high-frequency Bifrost lightning clouds, amplifying Stormbreaker to overload the battlefield and safely ground ${finalLoser.codename}'s power supplies.`;
    } else {
      narrative = `Demonstrating superior tactical coordination, peak cosmic combat proficiency, and legendary resilience, ${finalWinner.codename} neutralized the structural defense grid of ${finalLoser.codename} to win.`;
    }

    setFightStory(narrative);

    // Speed-tick through the logs
    let index = 0;
    const interval = setInterval(() => {
      setActiveLogIndex(index);
      index++;
      if (index >= logs.length) {
        clearInterval(interval);
        setTimeout(() => {
          setFightWinner(finalWinner);
          setIsFighting(false);
        }, 600);
      }
    }, 400);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 font-mono relative">
      
      {/* Upper Navigation Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10 pb-6 border-b border-slate-900">
        <button 
          onClick={onBack}
          className="inline-flex items-center justify-center gap-2.5 px-4 py-2 bg-slate-950 border border-slate-900 hover:border-slate-800 text-xs text-slate-400 hover:text-white transition-all cursor-pointer rounded-none"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>TERMINAL // ROOT DIRECTORY</span>
        </button>

        <div className="text-[10px] text-slate-500 flex items-center gap-4">
          <span>COGNITIVE MATRIX: <span className="text-indigo-400 font-bold">READY</span></span>
          <span className="hidden sm:inline">|</span>
          <span>ARENA STATUS: <span className="text-emerald-500 font-bold">ONLINE</span></span>
        </div>
      </div>

      <div className="text-center mb-10">
        <h2 className="text-3xl sm:text-5xl font-black italic uppercase tracking-tighter text-white">
          TACTICAL <span className="text-indigo-500">SIMULATOR</span>
        </h2>
        <p className="text-slate-400 font-sans text-xs sm:text-sm mt-2 max-w-xl mx-auto">
          Compare precise metahuman biometrics, analyze comparative tactical strengths/weaknesses and simulate defensive conflicts in a localized arena.
        </p>
      </div>

      {/* Main Compare Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch relative">
        
        {/* CHARACTER A: PRIMARY PLAYER */}
        <div className="lg:col-span-5 bg-slate-950/60 border border-slate-900 rounded-none p-5 sm:p-6 flex flex-col justify-between relative">
          <div className="absolute top-0 left-0 w-3.5 h-3.5 border-t-2 border-l-2" style={{ borderColor: profileA.theme.primary }} />
          <div className="absolute top-0 right-0 w-3.5 h-3.5 border-t-2 border-r-2" style={{ borderColor: profileA.theme.primary }} />
          
          <div>
            <span className="text-[9px] text-slate-500 uppercase tracking-widest block mb-2">FAVOURITE SELECTION (Brand: {profileA.universe.toUpperCase()})</span>
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 rounded-none overflow-hidden border border-slate-800 shrink-0">
                <img src={profileA.profilePic} alt={profileA.codename} className="w-full h-full object-cover" />
              </div>
              <div>
                <h3 className="text-2xl font-black text-white italic uppercase tracking-tighter" style={{ color: profileA.theme.primary }}>
                  {profileA.codename}
                </h3>
                <p className="text-xs text-slate-400 font-sans leading-none mt-1">{profileA.name}</p>
              </div>
            </div>

            {/* Strengths List */}
            <div className="mb-6">
              <h4 className="text-[10px] text-emerald-400 font-bold uppercase tracking-wider mb-2.5 flex items-center gap-1.5 border-b border-emerald-900/30 pb-1.5">
                <Sparkles className="w-3.5 h-3.5" /> Core Strengths
              </h4>
              <ul className="space-y-2 text-xs text-slate-300 font-sans">
                {profileA.strengths?.map((str, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-emerald-500 font-mono font-bold shrink-0 mt-0.5">✓</span>
                    <span>{str}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Weaknesses List */}
            <div>
              <h4 className="text-[10px] text-rose-400 font-bold uppercase tracking-wider mb-2.5 flex items-center gap-1.5 border-b border-rose-900/30 pb-1.5">
                <Shield className="w-3.5 h-3.5" /> Operational Weaknesses
              </h4>
              <ul className="space-y-2 text-xs text-slate-300 font-sans">
                {profileA.weaknesses?.map((weak, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-rose-500 font-mono font-bold shrink-0 mt-0.5">✗</span>
                    <span>{weak}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Stats Bar List */}
          <div className="mt-8 pt-6 border-t border-slate-900/60">
            <h4 className="text-[10px] text-slate-500 uppercase tracking-wider mb-3 font-bold">BIOMETRICS EVALUATION</h4>
            <div className="space-y-3 font-mono text-[10px]">
              {Object.entries(profileA.stats).map(([statName, val]) => (
                <div key={statName}>
                  <div className="flex justify-between mb-1 text-slate-400 uppercase">
                    <span>{statName}</span>
                    <span className="font-bold text-white">{val}/100</span>
                  </div>
                  <div className="h-1.5 bg-slate-900/80 rounded-sm overflow-hidden">
                    <div className="h-full transition-all duration-700" style={{ width: `${val}%`, backgroundColor: profileA.theme.primary }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* COMBAT CLASH CONTROL HUB (CENTER MODULE) */}
        <div className="lg:col-span-2 flex flex-col items-center justify-center gap-6 py-6 bg-slate-950/20 border border-slate-900/40 relative">
          <div className="absolute inset-0 bg-scanlines opacity-[0.01]" />
          
          <div className="text-center">
            <div className="relative inline-flex mb-2">
              <div className="absolute inset-0 bg-indigo-500/10 rounded-full blur-md animate-pulse" />
              <div className="p-4 bg-slate-950 border border-indigo-500/30 text-indigo-400 relative rounded-full">
                <Swords className="w-8 h-8 text-indigo-400 animate-pulse" />
              </div>
            </div>
            <div className="text-[10px] uppercase font-bold text-indigo-400 tracking-widest block">ARENA HUB</div>
          </div>

          {/* Large Fight simulation button symbol */}
          <button
            onClick={startFightSimulation}
            disabled={isFighting || !profileB}
            className="group relative px-6 py-4 bg-gradient-to-b from-[#dc2626] to-[#991b1b] border-2 border-amber-400 text-white font-bold tracking-widest text-xs uppercase cursor-pointer transition-all duration-300 rounded-none shadow-[0_0_20px_rgba(220,38,38,0.4)] disabled:opacity-50 hover:scale-105 active:scale-95"
            style={{ outline: 'none' }}
          >
            <span className="absolute -top-1 -left-1 w-2.5 h-2.5 bg-amber-400" />
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-amber-400" />
            <span className="absolute -bottom-1 -left-1 w-2.5 h-2.5 bg-amber-400" />
            <span className="absolute -bottom-1 -right-1 w-2.5 h-2.5 bg-amber-400" />
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-amber-300 animate-bounce" />
              <span>ENGAGE FIGHT</span>
            </div>
          </button>

          <span className="text-[9px] text-slate-500 font-sans max-w-[130px] text-center leading-normal">
            Click fight symbol to synthesize full universal combat.
          </span>
        </div>

        {/* CHARACTER B: RIVAL/OPPONENT */}
        <div className="lg:col-span-5 bg-slate-950/60 border border-slate-900 rounded-none p-5 sm:p-6 flex flex-col justify-between relative">
          <div className="absolute top-0 right-0 w-3.5 h-3.5 border-t-2 border-r-2" style={{ borderColor: profileB?.theme.primary || '#475569' }} />
          <div className="absolute top-0 left-0 w-3.5 h-3.5 border-t-2 border-l-2" style={{ borderColor: profileB?.theme.primary || '#475569' }} />

          <div>
            <div className="flex justify-between items-center mb-4">
              <span className="text-[9px] text-slate-500 uppercase tracking-widest block">CHAMPION RIVAL VECTOR</span>
              
              {/* Opponent Selection Dropdown */}
              <select
                value={profileB?.id || ''}
                onChange={(e) => {
                  const selectedId = e.target.value;
                  const found = profiles.find(p => p.id === selectedId);
                  if (found) setProfileB(found);
                }}
                className="bg-black text-[10px] text-slate-300 px-2 py-1 border border-slate-800 rounded-none focus:outline-none focus:border-indigo-500 font-mono tracking-tight cursor-pointer"
              >
                {candidateOpponents.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.codename} ({p.universe.toUpperCase()})
                  </option>
                ))}
              </select>
            </div>

            {profileB ? (
              <>
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 rounded-none overflow-hidden border border-slate-800 shrink-0">
                    <img src={profileB.profilePic} alt={profileB.codename} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-black italic uppercase tracking-tighter" style={{ color: profileB.theme.primary }}>
                      {profileB.codename}
                    </h3>
                    <p className="text-xs text-slate-400 font-sans leading-none mt-1">{profileB.name}</p>
                  </div>
                </div>

                {/* Strengths List */}
                <div className="mb-6">
                  <h4 className="text-[10px] text-emerald-400 font-bold uppercase tracking-wider mb-2.5 flex items-center gap-1.5 border-b border-emerald-900/30 pb-1.5">
                    <Sparkles className="w-3.5 h-3.5" /> Core Strengths
                  </h4>
                  <ul className="space-y-2 text-xs text-slate-300 font-sans">
                    {profileB.strengths?.map((str, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-emerald-500 font-mono font-bold shrink-0 mt-0.5">✓</span>
                        <span>{str}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Weaknesses List */}
                <div>
                  <h4 className="text-[10px] text-rose-400 font-bold uppercase tracking-wider mb-2.5 flex items-center gap-1.5 border-b border-rose-900/30 pb-1.5">
                    <Shield className="w-3.5 h-3.5" /> Operational Weaknesses
                  </h4>
                  <ul className="space-y-2 text-xs text-slate-300 font-sans">
                    {profileB.weaknesses?.map((weak, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-rose-500 font-mono font-bold shrink-0 mt-0.5">✗</span>
                        <span>{weak}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </>
            ) : (
              <div className="h-44 flex items-center justify-center text-xs text-slate-600">
                Select responsive combat component rival.
              </div>
            )}
          </div>

          {/* Stats Bar List */}
          {profileB && (
            <div className="mt-8 pt-6 border-t border-slate-900/60">
              <h4 className="text-[10px] text-slate-500 uppercase tracking-wider mb-3 font-bold">BIOMETRICS EVALUATION</h4>
              <div className="space-y-3 font-mono text-[10px]">
                {Object.entries(profileB.stats).map(([statName, val]) => (
                  <div key={statName}>
                    <div className="flex justify-between mb-1 text-slate-400 uppercase">
                      <span>{statName}</span>
                      <span className="font-bold text-white">{val}/100</span>
                    </div>
                    <div className="h-1.5 bg-slate-900/80 rounded-sm overflow-hidden">
                      <div className="h-full transition-all duration-700" style={{ width: `${val}%`, backgroundColor: profileB.theme.primary }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

      </div>

      {/* COMBAT TELEMETRY OVERLAY / LIVE TRANSMISSION PANEL */}
      <AnimatePresence>
        {isFighting && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-[#020408]/95 z-55 flex items-center justify-center p-4 font-mono select-none"
          >
            <div className="max-w-2xl w-full bg-[#05070a] border-2 border-indigo-500/60 p-6 md:p-8 relative shadow-2xl">
              
              {/* Spinning status radars */}
              <div className="absolute top-4 right-4 text-[10px] text-indigo-400 font-bold flex items-center gap-2">
                <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                <span>PROCESSING CLASH...</span>
              </div>

              <h3 className="text-lg font-bold text-white tracking-widest uppercase mb-4 pb-2 border-b border-indigo-900/50">
                TRANS-UNIVERSAL combat TELEMETRY SECURE LOOP
              </h3>

              {/* Ticker stream */}
              <div className="space-y-2 min-h-64 bg-black/80 border border-slate-900 p-4 rounded-sm text-xs text-emerald-400 overflow-y-auto font-mono scrollbar-thin">
                {combatLogs.slice(0, activeLogIndex + 1).map((log, idx) => (
                  <motion.div 
                    key={idx}
                    initial={{ opacity: 0, x: -5 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.2 }}
                    className="leading-relaxed"
                  >
                    {log}
                  </motion.div>
                ))}
              </div>

              <div className="mt-6 flex flex-col gap-2">
                <div className="h-1.5 bg-slate-900 overflow-hidden w-full">
                  <div 
                    className="h-full bg-gradient-to-r from-indigo-500 to-rose-500 transition-all duration-300"
                    style={{ width: `${((activeLogIndex + 1) / combatLogs.length) * 100}%` }}
                  />
                </div>
                <div className="flex justify-between items-center text-[10px] text-slate-500">
                  <span>RESOLVING PHYSICS BOUNDARIES</span>
                  <span>PORT: 3000 // QUANTUM RATIO SECURE</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* FULL-SCREEN VICTORY CELEBRATION PRESENTATION OVERLAY */}
      <AnimatePresence>
        {fightWinner && profileB && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="fixed inset-0 bg-[#020408]/98 z-55 flex flex-col items-center justify-center p-4 md:p-8 font-mono select-none overflow-y-auto"
          >
            
            {/* Visual Confetti Stars Canvas Effects */}
            <div className="absolute inset-0 bg-scanlines opacity-[0.03] pointer-events-none" />
            <div className="absolute inset-0 bg-radial-glow from-amber-400/10 via-transparent to-transparent opacity-80 pointer-events-none animate-pulse" />

            {/* Glowing multiversal dust bursts under display */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full blur-3xl pointer-events-none -z-10 bg-[#eab308]/5"
              style={{
                background: `radial-gradient(circle, ${fightWinner.theme.glowColor} 0%, transparent 70%)`
              }}
            />

            <div className="max-w-3xl w-full text-center relative z-20 px-2">
              
              {/* Dynamic celebration sparks banner */}
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ type: 'spring', delay: 0.2 }}
                className="inline-flex items-center gap-2.5 px-4 py-2 bg-slate-950 border-2 border-amber-400 text-amber-400 text-xs sm:text-sm font-black tracking-widest uppercase mb-8 shadow-[0_0_15px_rgba(234,179,8,0.3)]"
              >
                <Trophy className="w-5 h-5 text-amber-400 animate-bounce" />
                <span>COMBAT VERDICT DETERMINED</span>
                <Trophy className="w-5 h-5 text-amber-400 animate-bounce" />
              </motion.div>

              {/* Dynamic Champion Image Display Frame */}
              <div className="flex justify-center mb-6">
                <motion.div 
                  initial={{ scale: 0.8, rotate: -3 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: "spring", stiffness: 100, damping: 15 }}
                  className="relative w-48 h-48 sm:w-60 sm:h-60 bg-black border-4 shadow-2xl overflow-hidden"
                  style={{ borderColor: fightWinner.theme.primary }}
                >
                  {/* Glowing corners */}
                  <span className="absolute top-0 left-0 w-4 h-4 bg-amber-400" />
                  <span className="absolute top-0 right-0 w-4 h-4 bg-amber-400" />
                  <span className="absolute bottom-0 left-0 w-4 h-4 bg-amber-400" />
                  <span className="absolute bottom-0 right-0 w-4 h-4 bg-amber-400" />

                  <img 
                    src={fightWinner.profilePic} 
                    alt={fightWinner.codename} 
                    className="w-full h-full object-cover filter saturate-125" 
                  />
                  
                  {/* Metallic golden ribbon overlay */}
                  <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black via-black/80 to-transparent py-2.5 text-center">
                    <span className="text-[10px] text-amber-400 font-bold tracking-widest block uppercase">THE MULTIVERSE VICTOR</span>
                  </div>
                </motion.div>
              </div>

              {/* Winning Character Names */}
              <motion.h2 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 }}
                className="text-4xl sm:text-6xl font-black italic uppercase italic tracking-tighter text-white mb-2 leading-none"
              >
                {fightWinner.codename}
              </motion.h2>
              <p className="text-sm text-slate-400 font-sans mb-6">{fightWinner.name}</p>

              {/* Combat Narrative block */}
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="max-w-2xl mx-auto bg-black border border-slate-900 px-6 py-4 rounded-sm text-slate-300 font-sans text-xs sm:text-sm tracking-wide leading-relaxed italic mb-8"
              >
                "{fightStory}"
              </motion.div>

              {/* Stats highlights block */}
              <div className="grid grid-cols-3 gap-3 max-w-md mx-auto mb-10 text-center text-xs">
                <div className="bg-slate-950/80 border border-slate-900 p-2.5">
                  <span className="text-[8px] text-slate-500 uppercase tracking-widest block">STRENGTH</span>
                  <span className="text-sm font-bold text-white block mt-0.5">{fightWinner.stats.strength} pts</span>
                </div>
                <div className="bg-slate-950/80 border border-slate-900 p-2.5">
                  <span className="text-[8px] text-slate-500 uppercase tracking-widest block">SPEED</span>
                  <span className="text-sm font-bold text-white block mt-0.5">{fightWinner.stats.speed} pts</span>
                </div>
                <div className="bg-slate-950/80 border border-slate-900 p-2.5">
                  <span className="text-[8px] text-slate-500 uppercase tracking-widest block">COMBAT GRADE</span>
                  <span className="text-sm font-bold text-[#22d3ee] block mt-0.5">{fightWinner.stats.combatSkills} pts</span>
                </div>
              </div>

              {/* Close Options Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <button
                  onClick={() => setFightWinner(null)}
                  className="w-full sm:w-auto px-6 py-3 bg-indigo-950 border border-indigo-500/50 hover:bg-indigo-900/60 text-white font-bold tracking-widest text-[11px] uppercase cursor-pointer transition-all rounded-none"
                >
                  RE-ENGAGE SIMULATION UNIT
                </button>
                <button
                  onClick={onBack}
                  className="w-full sm:w-auto px-6 py-3 bg-slate-950 border border-slate-800 hover:border-slate-700 text-slate-400 hover:text-white font-bold tracking-widest text-[11px] uppercase cursor-pointer transition-all rounded-none"
                >
                  RETURN TO DOSSIERS
                </button>
              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};
