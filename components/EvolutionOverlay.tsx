'use client';

import React, { useState, useEffect } from 'react';
import { Sparkles } from 'lucide-react';

export interface EvolutionEventData {
  fromName: string;
  toName: string;
  fromArtwork: string;
  toArtwork: string;
  stage: number;
}

export function EvolutionOverlay({ data }: { data: EvolutionEventData }) {
  // Phase 1: 'morphing' (0 -> 1.45s) - glowing white silhouette swapping rapidly between old & new
  // Phase 2: 'flash' (1.45s -> 1.85s) - blinding energy burst
  // Phase 3: 'revealed' (1.85s -> end) - full color epic reveal with spinning golden rays
  const [phase, setPhase] = useState<'morphing' | 'flash' | 'revealed'>('morphing');
  const [showTargetSilhouette, setShowTargetSilhouette] = useState(false);

  useEffect(() => {
    setPhase('morphing');
    setShowTargetSilhouette(false);

    // Rapid silhouette alternation (accelerating classic Pokémon evolution vibe)
    const swapIntervals = [260, 500, 700, 880, 1020, 1140, 1240, 1320, 1390];
    const timers: NodeJS.Timeout[] = swapIntervals.map((ms, idx) =>
      setTimeout(() => setShowTargetSilhouette(idx % 2 === 1), ms)
    );

    const flashTimer = setTimeout(() => setPhase('flash'), 1450);
    const revealTimer = setTimeout(() => setPhase('revealed'), 1820);

    return () => {
      timers.forEach(clearTimeout);
      clearTimeout(flashTimer);
      clearTimeout(revealTimer);
    };
  }, [data.fromArtwork, data.toArtwork]);

  return (
    <div className="fixed inset-0 z-50 pointer-events-none flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-md overflow-hidden">
      {/* Rotating Cosmic Rays Background */}
      <div
        className="absolute w-[620px] h-[620px] rounded-full opacity-35 animate-evo-rays pointer-events-none"
        style={{
          background:
            phase === 'revealed'
              ? 'repeating-conic-gradient(from 0deg, rgba(251,191,36,0.55) 0deg 12deg, transparent 12deg 28deg)'
              : 'repeating-conic-gradient(from 0deg, rgba(56,189,248,0.5) 0deg 10deg, transparent 10deg 26deg)',
        }}
      />

      {/* Blinding White Flash during transformation peak */}
      {phase === 'flash' && (
        <div className="fixed inset-0 bg-white z-50 animate-evo-flash pointer-events-none" />
      )}

      <div className="relative z-10 max-w-md w-full flex flex-col items-center text-center">
        {/* Top Phase Pill */}
        <div
          className={`mb-4 px-4 py-1.5 rounded-full border-2 flex items-center gap-2 shadow-lg transition-all ${
            phase === 'revealed'
              ? 'bg-amber-400 text-slate-950 border-white'
              : 'bg-sky-500/20 text-sky-200 border-sky-300/60'
          }`}
        >
          <Sparkles className="w-4 h-4 animate-spin" />
          <span className="text-[11px] font-pixel uppercase tracking-wider">
            {phase === 'revealed'
              ? `¡EVOLUCIÓN COMPLETADA! • FASE ${data.stage}`
              : '✨ ¡ESTÁ EVOLUCIONANDO! ✨'}
          </span>
        </div>

        {/* Center Stage */}
        <div className="relative w-52 h-52 sm:w-60 sm:h-60 flex items-center justify-center">
          {/* Glowing Energy Orb */}
          <div
            className={`absolute inset-4 rounded-full blur-2xl transition-all duration-500 ${
              phase === 'revealed'
                ? 'bg-amber-400/55 scale-110'
                : 'bg-sky-400/50 scale-100 animate-pulse'
            }`}
          />

          {/* Expanding Shockwave Rings on Reveal */}
          {phase === 'revealed' && (
            <>
              <div className="absolute inset-8 rounded-full border-amber-300 animate-evo-ring" />
              <div className="absolute inset-8 rounded-full border-white animate-evo-ring [animation-delay:0.15s]" />
            </>
          )}

          {/* Morphing Silhouette vs. Revealed Full-Color Pokémon */}
          {phase !== 'revealed' ? (
            <img
              src={showTargetSilhouette ? data.toArtwork : data.fromArtwork}
              alt="Evolucionando"
              className="w-40 h-40 sm:w-48 sm:h-48 object-contain relative z-10 animate-evo-morph"
            />
          ) : (
            <img
              src={data.toArtwork}
              alt={data.toName}
              className="w-48 h-48 sm:w-56 sm:h-56 object-contain relative z-10 animate-evo-reveal drop-shadow-[0_0_32px_rgba(251,191,36,0.9)]"
            />
          )}
        </div>

        {/* Classic Pokémon RPG Dialogue Box */}
        <div className="w-full mt-4 pokemon-dialog-box rounded-2xl px-5 py-3.5 shadow-2xl">
          {phase !== 'revealed' ? (
            <p className="text-sm sm:text-base font-black text-sky-200 font-pokemon animate-pulse">
              ¡Anda! ¡Tu <span className="text-white">{data.fromName}</span> está evolucionando...!
            </p>
          ) : (
            <div className="space-y-1">
              <p className="text-base sm:text-lg font-black text-white font-pokemon">
                ¡Enhorabuena! Tu <span className="text-sky-300">{data.fromName}</span> evolucionó a{' '}
                <span className="text-amber-300 uppercase">{data.toName}</span>!
              </p>
              <p className="text-[11px] text-amber-200/90 font-semibold">
                ✨ ¡Nuevo poder desbloqueado y registrado en tu Pokédex!
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
