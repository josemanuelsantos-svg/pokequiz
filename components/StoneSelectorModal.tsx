'use client';

import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';
import { StoneChoiceOption } from '@/lib/evolutions';

interface StoneSelectorModalProps {
  choices: StoneChoiceOption[];
  isShiny?: boolean;
  onSelect: (option: StoneChoiceOption) => Promise<void> | void;
  onSkip: () => void;
}

export function StoneSelectorModal({ choices, isShiny, onSelect, onSkip }: StoneSelectorModalProps) {
  const [picking, setPicking] = useState(false);

  const handlePick = async (opt: StoneChoiceOption) => {
    if (picking) return;
    setPicking(true);
    await onSelect(opt);
    setPicking(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md">
      <div className="animate-clash-pop max-w-lg w-full rounded-3xl border-4 border-amber-300 bg-gradient-to-b from-indigo-950 via-slate-900 to-slate-950 p-5 shadow-[0_0_60px_rgba(251,191,36,0.45)] text-center space-y-4">
        <div className="flex items-center justify-center gap-2 text-amber-300">
          <Sparkles className="w-5 h-5 animate-spin" />
          <span className="text-xs font-pixel uppercase tracking-wider">
            💎 ¡ELIGE TU PIEDRA EVOLUTIVA!
          </span>
          <Sparkles className="w-5 h-5 animate-spin" />
        </div>

        <p className="text-xs sm:text-sm text-slate-300 font-pokemon">
          ¡Has conseguido 4 aciertos! Toca una piedra para elegir cómo evoluciona tu Pokémon:
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
          {choices.map((opt) => (
            <button
              key={opt.pokeId}
              type="button"
              disabled={picking}
              onClick={() => handlePick(opt)}
              className={`rounded-2xl border-2 p-2.5 flex flex-col items-center gap-1 transition-all cursor-pointer active:scale-95 ${opt.colorClass}`}
            >
              <span className="text-xs font-black font-pokemon flex items-center gap-1">
                <span>{opt.stoneEmoji}</span>
                <span>{opt.stoneName}</span>
              </span>
              <img
                src={isShiny ? opt.shinyArtwork : opt.artwork}
                alt={opt.targetName}
                className="w-16 h-16 object-contain drop-shadow"
              />
              <span className="text-xs font-black text-white font-pokemon">
                {opt.targetName} {isShiny ? '🌟' : ''}
              </span>
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={onSkip}
          className="text-xs text-slate-400 hover:text-white underline font-pokemon cursor-pointer"
        >
          Continuar sin cambiar
        </button>
      </div>
    </div>
  );
}
