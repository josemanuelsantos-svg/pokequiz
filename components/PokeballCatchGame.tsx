'use client';

import React, { useState, useMemo } from 'react';
import confetti from 'canvas-confetti';
import { Sparkles } from 'lucide-react';
import { PokeballIcon, UltraBallIcon } from './Pokeball';
import { rollWildEncounter, unlockPokemonInPokedex } from '@/lib/pokedex';
import { sounds } from '@/lib/sound';

export function PokeballCatchGame({ accuracyPct }: { accuracyPct: number }) {
  const encounter = useMemo(() => rollWildEncounter(accuracyPct), [accuracyPct]);
  const [phase, setPhase] = useState<'ready' | 'shaking' | 'caught'>('ready');
  const [shakeCount, setShakeCount] = useState(0);

  const handleThrow = () => {
    if (phase !== 'ready') return;
    sounds.playClick();
    setPhase('shaking');
    setShakeCount(1);

    setTimeout(() => setShakeCount(2), 650);
    setTimeout(() => setShakeCount(3), 1300);
    setTimeout(() => {
      setPhase('caught');
      unlockPokemonInPokedex(encounter.entry.pokeId, encounter.isShiny);
      sounds.playFanfare();
      confetti({ particleCount: 80, spread: 75, origin: { y: 0.6 } });
    }, 1950);
  };

  const imgSrc = encounter.isShiny ? encounter.entry.shinyArtwork : encounter.entry.artwork;

  return (
    <div className="bg-gradient-to-b from-emerald-950/80 via-slate-900 to-slate-950 border-2 border-emerald-400/60 rounded-3xl p-4 my-4 text-center shadow-xl space-y-2.5">
      <div className="flex items-center justify-center gap-1.5 text-emerald-300">
        <Sparkles className="w-4 h-4 animate-pulse" />
        <span className="text-[10px] font-pixel uppercase tracking-wider">
          {phase === 'caught' ? '🎉 ¡REGISTRADO EN TU POKÉDEX!' : '🌿 ¡POKÉMON SALVAJE DE RECOMPENSA!'}
        </span>
      </div>

      {phase === 'ready' && (
        <>
          <div className="relative w-28 h-28 mx-auto">
            {encounter.isShiny && (
              <div className="absolute inset-0 bg-amber-400/35 rounded-full blur-xl animate-pulse" />
            )}
            <img
              src={imgSrc}
              alt={encounter.entry.name}
              className="w-full h-full object-contain animate-float relative z-10 drop-shadow-[0_8px_16px_rgba(16,185,129,0.5)]"
            />
          </div>
          <p className="text-sm font-black text-white font-pokemon">
            ¡Ha aparecido un{' '}
            <span className="text-amber-300">{encounter.entry.name}</span>
            {encounter.isShiny ? ' 🌟 SHINY' : ''} ({encounter.entry.category})!
          </p>
          <button
            type="button"
            onClick={handleThrow}
            className="px-5 py-2.5 rounded-2xl bg-gradient-to-r from-red-600 to-amber-500 hover:from-red-500 hover:to-amber-400 text-white font-black text-xs sm:text-sm font-pokemon uppercase shadow-lg shadow-red-600/30 inline-flex items-center gap-2 cursor-pointer active:scale-95 transition-transform border-b-4 border-red-800"
          >
            {accuracyPct >= 85 ? <UltraBallIcon className="w-5 h-5" /> : <PokeballIcon className="w-5 h-5" />}
            <span>¡Lanzar {accuracyPct >= 85 ? 'Ultraball' : 'Pokéball'}!</span>
          </button>
        </>
      )}

      {phase === 'shaking' && (
        <div className="py-4 flex flex-col items-center gap-2">
          <div className="animate-bounce">
            {accuracyPct >= 85 ? (
              <UltraBallIcon className="w-16 h-16" spinning={true} />
            ) : (
              <PokeballIcon className="w-16 h-16" spinning={true} />
            )}
          </div>
          <span className="text-xs font-black text-amber-300 font-pokemon animate-pulse">
            Capturando... {'🔴 '.repeat(shakeCount)} ({shakeCount}/3)
          </span>
        </div>
      )}

      {phase === 'caught' && (
        <div className="space-y-1.5">
          <div className="relative w-24 h-24 mx-auto">
            <img
              src={imgSrc}
              alt={encounter.entry.name}
              className="w-full h-full object-contain drop-shadow-[0_0_20px_rgba(251,191,36,0.75)]"
            />
          </div>
          <p className="text-sm font-black text-emerald-300 font-pokemon">
            ✨ ¡{encounter.entry.name} {encounter.isShiny ? '🌟 SHINY ' : ''}atrapado y guardado en &quot;Mi Pokédex&quot;! ✨
          </p>
        </div>
      )}
    </div>
  );
}
