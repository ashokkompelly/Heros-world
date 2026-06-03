import React from 'react';
import { motion } from 'motion/react';
import { PowerStats } from '../types';

interface StatField {
  label: string;
  value: number;
  color: string;
  max: number;
}

interface Props {
  stats: PowerStats;
  themeColor: string;
}

export const PowerStatChart: React.FC<Props> = ({ stats, themeColor }) => {
  const fields: StatField[] = [
    { label: 'Intelligence (Strategic)', value: stats.intelligence, color: 'bg-cyan-500 shadow-[0_0_8px_#06b6d4]', max: 100 },
    { label: 'Physical Strength', value: stats.strength, color: 'bg-red-500 shadow-[0_0_8px_#ef4444]', max: 100 },
    { label: 'Speed & Agility', value: stats.speed, color: 'bg-amber-500 shadow-[0_0_8px_#f59e0b]', max: 100 },
    { label: 'Durability / Armor Rating', value: stats.durability, color: 'bg-emerald-500 shadow-[0_0_8px_#10b981]', max: 100 },
    { label: 'Energy Projection', value: stats.energyProjection, color: 'bg-violet-500 shadow-[0_0_8px_#8b5cf6]', max: 100 },
    { label: 'Close Combat Skills', value: stats.combatSkills, color: 'bg-indigo-500 shadow-[0_0_8px_#6366f1]', max: 100 },
  ];

  return (
    <div className="w-full bg-slate-950/80 border border-slate-800 rounded-2xl p-6 shadow-xl relative overflow-hidden">
      {/* HUD Scanner lines */}
      <div 
        className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-slate-500/20 to-transparent animate-pulse" 
        style={{ animationDuration: '3s' }}
      />

      <div className="flex justify-between items-center mb-6">
        <div>
          <h3 className="text-sm font-mono tracking-wider uppercase text-slate-300">Biometric Power Matrix</h3>
          <p className="text-[11px] text-slate-500 font-mono">S.H.I.E.L.D. Subject File: Physical & Mental Calibrations</p>
        </div>
        <div className="w-2.5 h-2.5 rounded-full animate-ping" style={{ backgroundColor: themeColor }} />
      </div>

      <div className="space-y-4 font-mono">
        {fields.map((field, i) => (
          <div key={field.label} className="space-y-1.5">
            <div className="flex justify-between text-xs">
              <span className="text-slate-400 font-sans">{field.label}</span>
              <motion.span 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.1 * i }}
                className="font-bold font-mono tracking-tight"
                style={{ color: themeColor }}
              >
                {field.value} / {field.max}
              </motion.span>
            </div>

            {/* Sleek Immersive Progress Bar style */}
            <div className="w-full h-1 bg-slate-900 rounded-full overflow-hidden flex items-center">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${(field.value / field.max) * 100}%` }}
                transition={{ duration: 1.2, ease: 'easeOut', delay: i * 0.1 }}
                className={`h-full rounded-full ${field.color}`}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Grid footer data */}
      <div className="mt-6 border-t border-slate-900 pt-4 flex justify-between items-center text-[10px] text-slate-500 font-mono">
        <span>SECURITY CLASS: LEVEL 9 ACCESS</span>
        <span>SCAN STATUS: COMPLETE</span>
      </div>
    </div>
  );
};
