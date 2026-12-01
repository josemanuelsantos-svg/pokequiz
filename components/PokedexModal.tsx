'use client';

import React, { useState, useEffect } from 'react';
import { X, Sparkles, BookOpen } from 'lucide-react';
import { POKEDEX_CATALOG, getStoredPokedex, StoredPokedexState } from '@/lib/pokedex';

export function PokedexModal({ onClose }: { onClose: () => void }) {
  const [state, setState] = useState<StoredPokedexState>({ unlockedIds: [], shinyIds: [] });
  const [showShinyToggle, setShowShinyToggle] = useState(true);

  useEffect(() => {
    setState(getStoredPokedex());
  }, []);

  const unlockedCount = POKEDEX_CATALOG.filter((p) => state.unlockedIds.includes(p.pokeId)).length;
  const shinyCount = POKEDEX_CATALOG.filter((p) => state.shinyIds.includes(p.pokeId)).length;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/85 backdrop-blur-md">
      <div className="max-w-4xl w-full max-h-[88vh] flex flex-col rounded-3xl border-4 border-red-500 bg-slate-900 shadow-2xl overflow-hidden">
        {/* Pokédex Red Header */}
        <div className="px-5 py-4 bg-gradient-to-r from-red-700 via-red-600 to-rose-600 border-b-4 border-slate-950 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-cyan-400 border-4 border-white shadow-inner" />
            <div>
              <h2 className="text-lg sm:text-xl font-black text-white font-pokemon uppercase flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-amber-300" />
                <span>Mi Pokédex Escolar</span>
              </h2>
              <p className="text-[11px] text-red-100 font-semibold">
                Descubiertos: <strong>{unlockedCount}/{POKEDEX_CATALOG.length}</strong> • 🌟 Shiny: <strong>{shinyCount}</strong>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {shinyCount > 0 && (
              <button
                type="button"
                onClick={() => setShowShinyToggle((v) => !v)}
                className={`px-3 py-1.5 rounded-xl text-xs font-black font-pokemon border cursor-pointer ${
                  showShinyToggle
                    ? 'bg-amber-400 text-slate-950 border-white'
                    : 'bg-slate-900/70 text-amber-200 border-amber-300/40'
                }`}
              >
                🌟 Ver Shiny
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="w-9 h-9 rounded-xl bg-slate-950/70 hover:bg-slate-950 text-white flex items-center justify-center cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Tip Banner */}
        <div className="px-4 py-2 bg-slate-950 border-b border-slate-800 text-[11px] text-slate-300 flex items-center justify-center gap-2 text-center font-pokemon">
          <Sparkles className="w-3.5 h-3.5 text-amber-400 shrink-0" />
          <span>
            Juega combates, evoluciona con 4 y 8 aciertos, logra rachas de 5 para 🌟 Shiny y lanza la Pokéball al final para completar tu Pokédex.
          </span>
        </div>

        {/* Grid of Pokémon */}
        <div className="p-4 overflow-y-auto grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3">
          {POKEDEX_CATALOG.map((entry) => {
            const isUnlocked = state.unlockedIds.includes(entry.pokeId);
            const hasShiny = state.shinyIds.includes(entry.pokeId);
            const displayShiny = isUnlocked && hasShiny && showShinyToggle;

            return (
              <div
                key={entry.pokeId}
                className={`rounded-2xl border p-2.5 flex flex-col items-center text-center transition-all relative ${
                  isUnlocked
                    ? hasShiny
                      ? 'bg-gradient-to-b from-amber-500/20 to-slate-950 border-amber-400/70 shadow-md'
                      : 'bg-slate-950/90 border-slate-700'
                    : 'bg-slate-950/50 border-slate-800/70 opacity-70'
                }`}
              >
                <span className="text-[9px] font-pixel text-slate-500 self-start">
                  #{String(entry.pokeId).padStart(3, '0')}
                </span>
                {hasShiny && (
                  <span className="absolute top-2 right-2 text-xs" title="¡Versión Shiny desbloqueada!">
                    🌟
                  </span>
                )}
                <img
                  src={displayShiny ? entry.shinyArtwork : entry.artwork}
                  alt={isUnlocked ? entry.name : 'Pokémon misterioso'}
                  className={`w-16 h-16 sm:w-20 sm:h-20 object-contain my-1 ${
                    isUnlocked ? 'drop-shadow' : 'brightness-0 contrast-200 opacity-50 select-none'
                  }`}
                />
                <span className={`text-xs font-black font-pokemon truncate w-full ${isUnlocked ? 'text-white' : 'text-slate-600'}`}>
                  {isUnlocked ? entry.name : '???'}
                </span>
                <span className="text-[9px] text-slate-400 font-semibold">
                  {entry.category}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
