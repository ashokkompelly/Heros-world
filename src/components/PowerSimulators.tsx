import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Zap, ShieldAlert, Sparkles, Orbit, Dumbbell, Activity, Eye, ZapOff } from 'lucide-react';

interface SimulatorProps {
  id: string;
  theme: {
    primary: string;
    secondary: string;
    accent: string;
    glowColor: string;
  };
}

export const PowerSimulators: React.FC<SimulatorProps> = ({ id, theme }) => {
  // Common states or specific states
  const [active, setActive] = useState(false);
  const [charge, setCharge] = useState(30);
  const [shieldHits, setShieldHits] = useState<Array<{ id: number; x: number; y: number }>>([]);
  const [webLines, setWebLines] = useState<Array<{ id: number; x1: number; y1: number; x2: number; y2: number }>>([]);
  const [lightningStrikes, setLightningStrikes] = useState<Array<{ id: number; top: number; left: number; width: number; height: number }>>([]);
  const [smashRogue, setSmashRogue] = useState(false);
  const [warpStrength, setWarpStrength] = useState(50);

  const containerRef = useRef<HTMLDivElement>(null);

  // Trigger brief power active states
  const handleActivate = () => {
    setActive(true);
    setTimeout(() => setActive(false), 800);
  };

  // Specific - Captain America: ricocheting shield clicks
  const handleShieldContainerClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (id !== 'captain-america') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const newHit = { id: Date.now(), x, y };
    setShieldHits((prev) => [...prev, newHit]);

    // Play visual ricochet, then clear
    setTimeout(() => {
      setShieldHits((prev) => prev.filter((h) => h.id !== newHit.id));
    }, 1000);
  };

  // Specific - Spider-Man: web sling clicks
  const handleWebContainerClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (id !== 'spiderman') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const x1 = rect.width / 2;
    const y1 = rect.height;

    const newWeb = { id: Date.now(), x1, y1, x2: x, y2: y };
    setWebLines((prev) => [...prev, newWeb]);

    setTimeout(() => {
      setWebLines((prev) => prev.filter((w) => w.id !== newWeb.id));
    }, 600);
  };

  // Specific - Thor: lighting click summons
  const handleLightningClick = () => {
    if (id !== 'thor') return;
    const strikes = Array.from({ length: 4 }).map((_, i) => ({
      id: Date.now() + i,
      top: Math.random() * 20,
      left: Math.random() * 80 + 10,
      width: Math.random() * 4 + 2,
      height: Math.random() * 60 + 40,
    }));
    setLightningStrikes(strikes);
    setActive(true);

    setTimeout(() => {
      setLightningStrikes([]);
      setActive(false);
    }, 400);
  };

  // Specific - Hulk: screen smash shake and radiation meter
  const handleHulkSmash = () => {
    if (id !== 'hulk') return;
    setSmashRogue(true);
    setCharge((prev) => Math.min(100, prev + 15));
    setTimeout(() => setSmashRogue(false), 500);
  };

  // Hulk decaying charge
  useEffect(() => {
    if (id === 'hulk' && charge > 30) {
      const timer = setInterval(() => {
        setCharge((c) => Math.max(30, c - 2));
      }, 500);
      return () => clearInterval(timer);
    }
  }, [id, charge]);

  return (
    <div className="w-full h-full relative" ref={containerRef}>
      {/* 1. IRON MAN - ARC PROTOCOL & ARC REACTOR CHARGER */}
      {id === 'iron-man' && (
        <div className="p-6 bg-slate-950/80 rounded-2xl border border-cyan-500/30 shadow-[0_0_15px_rgba(34,211,238,0.15)] flex flex-col justify-between h-full">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Orbit className="w-5 h-5 text-cyan-400 animate-spin" style={{ animationDuration: '6s' }} />
              <h3 className="text-sm font-mono tracking-widest text-cyan-400 uppercase">Arc Core Heuristic</h3>
            </div>
            <p className="text-xs text-slate-400 mb-4 font-sans">
              Calibrate and regulate Tony's chest arc reactor raw thermal flux. Adjust auxiliary power levels to balance laser output.
            </p>

            {/* Core Graphic Visualizer */}
            <div className="flex justify-center my-6 relative">
              <div className="w-36 h-36 rounded-full bg-slate-900 border-4 border-slate-800 flex items-center justify-center relative shadow-inner">
                {/* Rotating ring */}
                <div 
                  className="absolute inset-1 rounded-full border border-dashed border-cyan-400/30 animate-spin" 
                  style={{ animationDuration: '20s' }} 
                />
                <div 
                  className="absolute inset-3 rounded-full border border-double border-cyan-500/40 animate-spin" 
                  style={{ animationDuration: '10s', animationDirection: 'reverse' }} 
                />

                {/* Inner Glowing Reactor core */}
                <motion.div 
                  className="w-20 h-20 rounded-full flex items-center justify-center relative"
                  style={{
                    background: `radial-gradient(circle, rgba(34,211,238,0.4) 0%, rgba(34,211,238,0.1) 70%)`
                  }}
                  animate={{
                    scale: active ? 1.15 : 1,
                    boxShadow: active 
                      ? `0 0 25px rgba(34,211,238,0.8), inset 0 0 15px rgba(34,211,238,0.5)` 
                      : `0 0 15px rgba(34,211,238,0.4), inset 0 0 8px rgba(34,211,238,0.2)`
                  }}
                  transition={{ duration: 0.1 }}
                >
                  <span className="text-xs font-mono text-cyan-300 z-10">{charge}%</span>
                  {/* Hexagon/Star nodes inside */}
                  <div className="absolute inset-3 border border-cyan-400/50 rounded-full flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-cyan-200 shadow-[0_0_10px_#22d3ee]" />
                  </div>
                </motion.div>
              </div>
            </div>
          </div>

          <div>
            {/* Slider to charge */}
            <div className="space-y-1 mb-4">
              <div className="flex justify-between text-xs font-mono text-cyan-500">
                <span>AUX POWER INPUT</span>
                <span>{(charge * 1.2).toFixed(0)} GW</span>
              </div>
              <input 
                type="range" 
                min="0" 
                max="100" 
                value={charge} 
                onChange={(e) => setCharge(Number(e.target.value))}
                className="w-full accent-cyan-400 bg-slate-800 rounded-lg appearance-none h-2 cursor-pointer focus:outline-none"
              />
            </div>

            <div className="flex gap-2">
              <button 
                onClick={handleActivate}
                id="btn-ironman-laser"
                className="flex-1 py-2 px-3 bg-red-600 hover:bg-red-500 transition-colors rounded text-xs font-mono font-bold text-white uppercase tracking-wider text-center"
              >
                Fire Unibeam
              </button>
              <button 
                onClick={() => setCharge(100)}
                id="btn-ironman-charge"
                className="py-2 px-3 bg-slate-800 hover:bg-slate-700 transition-colors text-cyan-400 border border-cyan-500/20 rounded text-xs font-mono text-center"
              >
                Overload Core
              </button>
            </div>
          </div>

          {/* Epic Fullscreen laser pulse simulation overlay */}
          <AnimatePresence>
            {active && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 pointer-events-none rounded-2xl bg-cyan-400/10 flex items-center justify-center"
              >
                <motion.div 
                  initial={{ height: 2, width: '0%' }}
                  animate={{ height: [4, 60, 4], width: '100%' }}
                  exit={{ width: '0%' }}
                  className="bg-cyan-200 shadow-[0_0_30px_rgba(34,211,238,1)]"
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}

      {/* 2. CAPTAIN AMERICA - SHIELD RICOCHET CALCULATOR */}
      {id === 'captain-america' && (
        <div className="p-6 bg-slate-950/80 rounded-2xl border border-indigo-500/30 shadow-[0_0_15px_rgba(59,130,246,0.15)] flex flex-col justify-between h-full">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <ShieldAlert className="w-5 h-5 text-indigo-400" />
              <h3 className="text-sm font-mono tracking-widest text-indigo-400 uppercase">Ricochet Dynamics</h3>
            </div>
            <p className="text-xs text-slate-400 mb-4 font-sans">
              Tap anywhere inside the combat coordinate grid below to throw Cap's Vibranium shield and examine the absolute absorption response.
            </p>

            {/* Simulated Grid Box */}
            <div 
              onClick={handleShieldContainerClick}
              className="relative w-full h-40 bg-slate-900 border border-indigo-500/20 rounded-lg cursor-crosshair overflow-hidden"
              style={{ backgroundSize: '15px 15px', backgroundImage: 'radial-gradient(rgba(99, 102, 241, 0.1) 1px, transparent 1px)' }}
            >
              {/* Center star star */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none border border-indigo-500/10 rounded-full w-24 h-24 flex items-center justify-center">
                <span className="text-[10px] font-mono text-indigo-500/40">ORIGIN ZERO</span>
              </div>

              {/* Click coordinates render as bouncing stars */}
              {shieldHits.map((hit) => (
                <div key={hit.id} className="absolute pointer-events-none" style={{ left: hit.x, top: hit.y }}>
                  {/* Expanding ring */}
                  <motion.div 
                    initial={{ scale: 0, opacity: 1 }}
                    animate={{ scale: 3, opacity: 0 }}
                    transition={{ duration: 0.6 }}
                    className="w-12 h-12 -ml-6 -mt-6 border-2 border-red-500 rounded-full absolute"
                  />
                  {/* Shrapnel spark stars */}
                  <motion.div 
                    initial={{ scale: 0, opacity: 1 }}
                    animate={{ scale: 1.5, opacity: 0 }}
                    transition={{ duration: 0.4 }}
                    className="w-8 h-8 -ml-4 -mt-4 border-2 border-indigo-400 rounded-full absolute"
                  />

                  {/* Tiny animated Shield bounce */}
                  <motion.div
                    initial={{ scale: 1.5, rotate: 0 }}
                    animate={{ scale: [1.5, 0.6, 0], rotate: 360 }}
                    transition={{ duration: 0.8 }}
                    className="w-6 h-6 -ml-3 -mt-3 bg-indigo-600 rounded-full border border-slate-100 flex items-center justify-center text-[7px] text-white font-bold"
                  >
                    ★
                  </motion.div>
                </div>
              ))}

              {shieldHits.length === 0 && (
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <span className="text-[11px] font-mono text-indigo-500/60 animate-pulse">CLICK INSIDE GRID TO ATTACK</span>
                </div>
              )}
            </div>
          </div>

          <div className="pt-4 mt-auto">
            <div className="bg-slate-900 border border-indigo-950 p-2.5 rounded text-xs font-mono space-y-1.5 text-indigo-300">
              <div className="flex justify-between">
                <span>Vibranium Intercept:</span>
                <span className="text-emerald-400">99.8% Perfect Kinetic Deflection</span>
              </div>
              <div className="flex justify-between">
                <span>Current Trajectory:</span>
                <span className="text-yellow-400">{shieldHits.length > 0 ? `${(shieldHits.length * 37) % 360}° Bounce Angle` : 'Stationary Belt'}</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 3. THOR - LIGHTNING STORM SUMMONER */}
      {id === 'thor' && (
        <div className="p-6 bg-slate-950/80 rounded-2xl border border-sky-500/30 shadow-[0_0_15px_rgba(6,182,212,0.15)] flex flex-col justify-between h-full">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Zap className="w-5 h-5 text-sky-400" />
              <h3 className="text-sm font-mono tracking-widest text-sky-400 uppercase">Mjolnir Storm Forge</h3>
            </div>
            <p className="text-xs text-slate-400 mb-4 font-sans">
              Focus thunder coordinates. Click the Storm Forge trigger button to call down divine lightning bolts directly from the heavens of Asgard.
            </p>

            {/* Interactive Forge Graphic */}
            <div className="relative w-full h-36 bg-gradient-to-t from-slate-950 to-slate-900 border border-cyan-900/30 rounded-lg overflow-hidden flex items-center justify-center">
              {/* Lightning vectors */}
              {lightningStrikes.map((strike) => (
                <motion.div 
                  key={strike.id}
                  className="absolute bg-white shadow-[0_0_20px_#22d3ee,0_0_10px_#fff]"
                  style={{
                    top: `${strike.top}%`,
                    left: `${strike.left}%`,
                    width: `${strike.width}px`,
                    height: `${strike.height}%`,
                    transform: 'skewX(-15deg)',
                  }}
                  animate={{
                    opacity: [0, 1, 0, 1, 0],
                  }}
                  transition={{ duration: 0.3 }}
                />
              ))}

              {/* Storm core hammer */}
              <motion.div 
                className="w-16 h-16 bg-slate-800 border border-slate-700 rounded flex items-center justify-center relative cursor-pointer group"
                whileHover={{ scale: 1.05 }}
                onClick={handleLightningClick}
              >
                <span className="text-xl">🔨</span>
                <div className="absolute inset-0 rounded border border-cyan-400/20 group-hover:border-cyan-400/60 transition-colors" />
                {active && (
                  <motion.div 
                    layoutId="electricGlow"
                    className="absolute inset-0 bg-cyan-400/20 rounded shadow-[0_0_15px_rgba(34,211,238,0.5)]"
                  />
                )}
              </motion.div>

              {!active && (
                <div className="absolute bottom-2 inset-x-0 text-center pointer-events-none">
                  <span className="text-[10px] font-mono text-cyan-500/60 animate-pulse">CLICK HAMMER TO CALL THUNDER</span>
                </div>
              )}
            </div>
          </div>

          <div className="pt-4">
            <button 
              onClick={handleLightningClick}
              id="btn-thor-storm"
              className="w-full py-2 bg-gradient-to-r from-cyan-600 to-sky-600 hover:from-cyan-500 hover:to-sky-500 text-white rounded text-xs font-mono font-bold tracking-wider uppercase text-center transition-all shadow-[0_4px_12px_rgba(6,182,212,0.3)]"
            >
              🚀 Strike Mjolnir
            </button>
          </div>
        </div>
      )}

      {/* 4. SPIDER-MAN - WEB SLINGSHOT PHYSICS */}
      {id === 'spiderman' && (
        <div className="p-6 bg-slate-950/80 rounded-2xl border border-red-500/30 shadow-[0_0_15px_rgba(239,68,68,0.15)] flex flex-col justify-between h-full">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="w-5 h-5 text-red-500 animate-pulse" />
              <h3 className="text-sm font-mono tracking-widest text-red-500 uppercase">Spidey-Sense & Web Slingshot</h3>
            </div>
            <p className="text-xs text-slate-400 mb-4 font-sans">
              Tap anywhere in the metropolitan vertical canvas. Shoot dynamic high tension web-lines that anchor instantly to structures.
            </p>

            {/* Web shooter container */}
            <div 
              onClick={handleWebContainerClick}
              className="relative w-full h-36 bg-slate-900 border border-red-500/15 rounded-lg cursor-crosshair overflow-hidden"
              style={{
                backgroundImage: 'linear-gradient(rgba(239, 68, 68, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(239, 68, 68, 0.05) 1px, transparent 1px)',
                backgroundSize: '16px 16px'
              }}
            >
              {/* Web shooters origin icon centered at bottom */}
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 text-lg drop-shadow-[0_0_5px_red] pointer-events-none">
                🕸️
              </div>

              {/* Spider Sense waves radiating if empty */}
              {webLines.length === 0 && (
                <motion.div 
                  className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none"
                  animate={{ opacity: [0.4, 0.8, 0.4] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                >
                  <div className="w-6 h-6 border-2 border-red-500/30 rounded-full animate-ping mb-1" />
                  <span className="text-[9px] font-mono text-red-400/50">CLICK STAGE TO SPIN WEB</span>
                </motion.div>
              )}

              {/* Render dynamic web vectors SVG overlay */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none">
                {webLines.map((web) => (
                  <g key={web.id}>
                    {/* Glowing outer shadow line */}
                    <motion.line 
                      x1={web.x1} 
                      y1={web.y1} 
                      x2={web.x2} 
                      y2={web.y2} 
                      stroke="rgba(255,255,255,0.8)" 
                      strokeWidth="2.5" 
                      initial={{ strokeDasharray: 200, strokeDashoffset: 200 }}
                      animate={{ strokeDashoffset: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.15 }}
                    />
                    {/* Inner wire */}
                    <motion.line 
                      x1={web.x1} 
                      y1={web.y1} 
                      x2={web.x2} 
                      y2={web.y2} 
                      stroke="rgba(239, 68, 68, 1)" 
                      strokeWidth="1" 
                      initial={{ strokeDasharray: 200, strokeDashoffset: 200 }}
                      animate={{ strokeDashoffset: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.15 }}
                    />
                    <circle cx={web.x2} cy={web.y2} r="4" fill="white" className="animate-ping" />
                  </g>
                ))}
              </svg>
            </div>
          </div>

          <div className="pt-4">
            <div className="flex gap-2">
              <button 
                onClick={handleActivate}
                id="btn-spiderman-sense"
                className="flex-1 py-1 px-2.5 bg-slate-900 hover:bg-slate-800 transition-colors border border-red-500/20 text-red-400 rounded text-xs font-mono uppercase text-center"
              >
                Trigger Danger Sense
              </button>
            </div>
          </div>

          {/* Epic quick Flash for spidey-sense */}
          <AnimatePresence>
            {active && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 0.7, 0] }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
                className="absolute inset-0 pointer-events-none rounded-2xl border-4 border-red-500 overflow-hidden flex items-center justify-center bg-red-950/20"
              >
                <div className="text-red-500 font-mono text-xs font-bold tracking-widest text-center animate-bounce">
                  ⚡ SPIDEY SENSE ACTIVE ⚡
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}

      {/* 5. THE HULK - GAMMA RADIATION RAGE CLAMP */}
      {id === 'hulk' && (
        <div className="p-6 bg-slate-950/80 rounded-2xl border border-green-500/30 shadow-[0_0_15px_rgba(34,197,94,0.15)] flex flex-col justify-between h-full">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Dumbbell className="w-5 h-5 text-green-400" />
              <h3 className="text-sm font-mono tracking-widest text-green-400 uppercase">Gamma Smash Engine</h3>
            </div>
            <p className="text-xs text-slate-400 mb-4 font-sans">
              Accumulate Banner's internal cellular cortisol. Click SMASH repeatedly to raise gamma state toward critical mass!
            </p>

            {/* Smash graphic gauge */}
            <div className="relative w-full py-4 px-2 my-2 bg-slate-900 border border-green-950/50 rounded-lg overflow-hidden flex flex-col items-center">
              {/* Shake indicator */}
              <motion.div 
                animate={smashRogue ? {
                  x: [-12, 12, -12, 12, 0],
                  y: [-8, 8, -8, 8, 0]
                } : {}}
                transition={{ duration: 0.25 }}
                className="w-full flex flex-col items-center"
              >
                <span className="text-3xl filter drop-shadow-[0_0_10px_green]">✊</span>
                <span className="text-[10px] uppercase font-mono mt-1 text-slate-400">Rage Index: {charge}%</span>
              </motion.div>

              {/* Gamma progress bar */}
              <div className="w-full h-3.5 bg-slate-950 rounded-full border border-green-900/30 mt-3 p-0.5 overflow-hidden">
                <motion.div 
                  className="h-full bg-gradient-to-r from-green-600 to-emerald-400 rounded-full shadow-[0_0_10px_rgba(34,197,94,0.5)]"
                  style={{ width: `${charge}%` }}
                  transition={{ type: 'spring', stiffness: 80 }}
                />
              </div>
            </div>
          </div>

          <div className="pt-2">
            <button 
              onClick={handleHulkSmash}
              id="btn-hulk-smash"
              className="w-full py-2.5 bg-green-700 hover:bg-green-600 text-white font-mono font-bold tracking-widest uppercase transition-colors rounded text-xs text-center"
            >
              💥 HULK SMASH!
            </button>
          </div>
        </div>
      )}

      {/* 6. SCARLET WITCH - REALITY WARP SLIDER */}
      {id === 'scarlet-witch' && (
        <div className="p-6 bg-slate-950/80 rounded-2xl border border-rose-500/30 shadow-[0_0_15px_rgba(225,29,72,0.15)] flex flex-col justify-between h-full">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Activity className="w-5 h-5 text-rose-400 animate-pulse" />
              <h3 className="text-sm font-mono tracking-widest text-rose-400 uppercase">Chaos Reality Warper</h3>
            </div>
            <p className="text-xs text-slate-400 mb-4 font-sans">
              Interact with the Hex field coordinate. Drag the reality slider to alter localized cosmic vibrations using Wanda's infinite hex energy.
            </p>

            {/* Strange magic interactive hexagon */}
            <div className="flex justify-center my-4 relative h-32 items-center overflow-hidden bg-slate-900 border border-rose-950 rounded-lg">
              {/* Dynamic magical rings */}
              <motion.div 
                className="absolute border border-rose-500/20 rounded-full flex items-center justify-center pointer-events-none"
                style={{
                  width: `${warpStrength * 1.5 + 40}px`,
                  height: `${warpStrength * 1.5 + 40}px`,
                  borderStyle: 'dashed'
                }}
                animate={{ rotate: 360 }}
                transition={{ duration: 15 / (warpStrength / 50 + 0.1), repeat: Infinity, ease: 'linear' }}
              />
              <motion.div 
                className="absolute border-2 border-red-600/30 rounded-full flex items-center justify-center pointer-events-none"
                style={{
                  width: `${warpStrength * 0.8 + 20}px`,
                  height: `${warpStrength * 0.8 + 20}px`,
                }}
                animate={{ rotate: -360 }}
                transition={{ duration: 8 / (warpStrength / 50 + 0.1), repeat: Infinity, ease: 'linear' }}
              />

              <div className="z-10 flex flex-col items-center">
                <span className="text-3xl relative filter drop-shadow-[0_0_12px_rgba(244,63,94,0.8)]">🔮</span>
                <span className="text-[10px] font-mono text-rose-400 uppercase mt-2 tracking-widest">Warp Matrix Active</span>
              </div>
            </div>
          </div>

          <div>
            {/* Warp range control */}
            <div className="space-y-1 mb-4">
              <div className="flex justify-between text-xs font-mono text-rose-500">
                <span>CHAOS POTENCY</span>
                <span>{warpStrength}% RIFT</span>
              </div>
              <input 
                type="range" 
                min="10" 
                max="100" 
                value={warpStrength} 
                onChange={(e) => setWarpStrength(Number(e.target.value))}
                className="w-full accent-rose-500 bg-slate-800 rounded-lg appearance-none h-2 cursor-pointer focus:outline-none"
              />
            </div>

            <button 
              onClick={handleActivate}
              id="btn-witch-warp"
              className="w-full py-1.5 bg-slate-900 hover:bg-slate-800 transition-colors border border-rose-500/30 text-rose-400 rounded text-xs font-mono uppercase tracking-wide text-center"
            >
              ✦ Summon Mind Hex
            </button>
          </div>

          {/* Full Screen warp visual hex effect */}
          <AnimatePresence>
            {active && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: [0, 0.4, 0], scale: [0.9, 1.2, 0.9] }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6 }}
                className="absolute inset-0 pointer-events-none rounded-2xl bg-gradient-to-tr from-rose-600/20 to-purple-600/20 flex items-center justify-center"
              >
                <div className="border border-white/40 rounded-full w-48 h-48 animate-ping absolute" />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
};
