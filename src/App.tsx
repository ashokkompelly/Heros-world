import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { avengerProfiles } from './data';
import { CharacterSelection } from './components/CharacterSelection';
import { CharacterDetail } from './components/CharacterDetail';
import { TeamSelector } from './components/TeamSelector';
import { CombatArena } from './components/CombatArena';
import { ShieldAlert, Globe, Undo } from 'lucide-react';

export default function App() {
  const [selectedTeam, setSelectedTeam] = useState<'marvel' | 'dc' | 'all' | null>(null);
  const [selectedHeroId, setSelectedHeroId] = useState<string | null>(null);
  const [isComparing, setIsComparing] = useState<boolean>(false);

  const selectedProfile = avengerProfiles.find((hero) => hero.id === selectedHeroId);

  return (
    <div className="min-h-screen bg-[#05070a] text-slate-100 flex flex-col relative overflow-hidden">
      
      {/* Universal Multi-Agency Terminal Top Bar */}
      <header className="w-full bg-[#05070a] border-b border-slate-900/60 py-3.5 px-6 flex justify-between items-center text-xs font-mono text-slate-500 z-50">
        <div className="flex items-center gap-3">
          <ShieldAlert className="w-4 h-4 text-indigo-500 animate-pulse" />
          <span className="font-bold tracking-widest text-slate-300 hidden xs:inline">
            S.H.I.E.L.D. & D.E.O. MULTIVERSAL COGNITIVE LINK
          </span>
          <span className="font-bold tracking-widest text-slate-300 xs:hidden">
            COGNITIVE PORTAL
          </span>

          {selectedTeam && !selectedHeroId && !isComparing && (
            <motion.button
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              onClick={() => setSelectedTeam(null)}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-slate-900 border border-slate-800 text-[10px] text-white hover:border-slate-600 transition-all cursor-pointer rounded-none uppercase tracking-wider"
            >
              <Undo className="w-3 h-3 text-amber-400" />
              <span>Change Directory</span>
            </motion.button>
          )}
        </div>
        <div className="flex items-center gap-4 sm:gap-6">
          <span className="hidden md:inline">PORTAL: MULTIVERSE-09</span>
          <span className="text-emerald-500 font-bold block bg-emerald-950/20 px-2 py-0.5 border border-emerald-900/20 rounded-xs text-[10px] sm:text-xs">
            ● SECURE MULTI-LINKED
          </span>
        </div>
      </header>

      {/* Main Multi-Screen Animation router flow */}
      <main className="flex-1 w-full flex flex-col relative">
        <AnimatePresence mode="wait">
          
          {/* SCREEN 1: SPLASH LANDING ALLIANCE SELECTOR */}
          {selectedTeam === null ? (
            <motion.div
              key="team-selector"
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, y: -30, filter: 'blur(8px)' }}
              transition={{ duration: 0.4 }}
              className="w-full h-full flex flex-col"
            >
              <TeamSelector onSelectTeam={(team) => setSelectedTeam(team)} />
            </motion.div>
          ) : isComparing && selectedProfile ? (
            
            // SCREEN 4: COMPARATIVE FIGHTING ARENA METRICS
            <motion.div
              key="arena"
              initial={{ opacity: 0, y: 30, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4 }}
              className="w-full h-full"
            >
              <CombatArena 
                profileA={selectedProfile}
                profiles={avengerProfiles}
                onBack={() => setIsComparing(false)}
              />
            </motion.div>
          ) : !selectedHeroId ? (
            
            // SCREEN 2: ALLIANCE-TUNED FAVOURITE PLAYER SELECTION
            <motion.div
              key="selection"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, y: -20, filter: 'blur(8px)' }}
              transition={{ duration: 0.4 }}
              className="w-full h-full"
            >
              <CharacterSelection 
                profiles={avengerProfiles} 
                onSelectHero={(id) => setSelectedHeroId(id)} 
                initialUniverse={selectedTeam}
              />
            </motion.div>
          ) : (
            
            // SCREEN 3: SPECIFIC DOSSIER WITH DIAGNOSTICS & COMPARATOR TRIGGERS
            selectedProfile && (
              <motion.div
                key="detail"
                initial={{ opacity: 0, y: 30, filter: 'blur(10px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="w-full h-full"
              >
                <CharacterDetail 
                  profile={selectedProfile} 
                  onBack={() => setSelectedHeroId(null)} 
                  onCompare={() => setIsComparing(true)}
                />
              </motion.div>
            )
          )}

        </AnimatePresence>
      </main>

      {/* S.H.I.E.L.D Tactical Terminal Footer */}
      <footer className="w-full py-4 text-center text-[10px] font-mono text-slate-600 bg-[#05070a] border-t border-slate-900/40 z-45">
        <span>© 2026 WORLD SECURITY COUNCIL SECURED PORTAL // GENERAL STRATEGY DIRECTORY GRANTED</span>
      </footer>
    </div>
  );
}
