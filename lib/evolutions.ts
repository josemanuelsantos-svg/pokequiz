export const art = (id: number) =>
  `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;

export const shinyArt = (id: number) =>
  `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/${id}.png`;

export interface EvolutionStageInfo {
  stage: 1 | 2 | 3 | 4;
  pokeId: number;
  shinyId: number; // Guaranteed valid shiny artwork ID in PokeAPI (1..1010)
  name: string;
  artwork: string;
  shinyArtwork: string;
}

export interface StoneChoiceOption {
  stoneName: string;
  stoneEmoji: string;
  pokeId: number;
  shinyId: number;
  targetName: string;
  artwork: string;
  shinyArtwork: string;
  colorClass: string;
}

export interface BossPreset {
  id: string;
  name: string;
  title: string;
  artwork: string;
  accentClass: string;
}

export const BOSS_PRESETS: BossPreset[] = [
  {
    id: 'mewtwo',
    name: 'Mewtwo Legendario',
    title: 'Guardián Psíquico',
    artwork: art(150),
    accentClass: 'from-fuchsia-600 via-purple-600 to-indigo-700',
  },
  {
    id: 'rayquaza',
    name: 'Rayquaza Celestial',
    title: 'Dragón de los Cielos',
    artwork: art(384),
    accentClass: 'from-emerald-600 via-teal-600 to-cyan-700',
  },
  {
    id: 'charizard',
    name: 'Charizard Gigamax',
    title: 'Señor de las Llamas',
    artwork: art(10196),
    accentClass: 'from-red-600 via-orange-600 to-amber-600',
  },
  {
    id: 'articuno',
    name: 'Articuno Supremo',
    title: 'Ave de Hielo Eterno',
    artwork: art(144),
    accentClass: 'from-sky-500 via-blue-600 to-indigo-700',
  },
];

function mkStage(stage: 1 | 2 | 3 | 4, pokeId: number, name: string, shinyFallbackId?: number): EvolutionStageInfo {
  const sId = shinyFallbackId ?? (pokeId <= 1010 ? pokeId : 6);
  return {
    stage,
    pokeId,
    shinyId: sId,
    name,
    artwork: art(pokeId),
    shinyArtwork: shinyArt(sId),
  };
}

export const EVOLUTION_CHAINS: Record<string, [EvolutionStageInfo, EvolutionStageInfo, EvolutionStageInfo, EvolutionStageInfo]> = {
  pikachu: [
    mkStage(1, 25, 'Pikachu', 25),
    mkStage(2, 26, 'Raichu', 26),
    mkStage(3, 10100, 'Raichu Alola', 26),
    mkStage(4, 10199, 'Pikachu Gigamax', 25),
  ],
  charmander: [
    mkStage(1, 4, 'Charmander', 4),
    mkStage(2, 5, 'Charmeleon', 5),
    mkStage(3, 6, 'Charizard', 6),
    mkStage(4, 10196, 'Charizard Gigamax', 6),
  ],
  squirtle: [
    mkStage(1, 7, 'Squirtle', 7),
    mkStage(2, 8, 'Wartortle', 8),
    mkStage(3, 9, 'Blastoise', 9),
    mkStage(4, 10197, 'Blastoise Gigamax', 9),
  ],
  bulbasaur: [
    mkStage(1, 1, 'Bulbasaur', 1),
    mkStage(2, 2, 'Ivysaur', 2),
    mkStage(3, 3, 'Venusaur', 3),
    mkStage(4, 10195, 'Venusaur Gigamax', 3),
  ],
  eevee: [
    mkStage(1, 133, 'Eevee', 133),
    mkStage(2, 135, 'Jolteon', 135),
    mkStage(3, 700, 'Sylveon', 700),
    mkStage(4, 10205, 'Eevee Gigamax', 133),
  ],
  gengar: [
    mkStage(1, 94, 'Gengar', 94),
    mkStage(2, 10038, 'Mega Gengar', 94),
    mkStage(3, 10202, 'Gengar Gigamax', 94),
    mkStage(4, 10202, 'Gengar Gigamax Supremo', 94),
  ],
  snorlax: [
    mkStage(1, 143, 'Snorlax', 143),
    mkStage(2, 10206, 'Snorlax Gigamax', 143),
    mkStage(3, 10206, 'Snorlax Titán', 143),
    mkStage(4, 10206, 'Snorlax Mega-Aura', 143),
  ],
  lucario: [
    mkStage(1, 448, 'Lucario', 448),
    mkStage(2, 10059, 'Mega Lucario', 448),
    mkStage(3, 10059, 'Lucario Maestro', 448),
    mkStage(4, 10059, 'Lucario Mega-Aura', 448),
  ],
  jigglypuff: [
    mkStage(1, 39, 'Jigglypuff', 39),
    mkStage(2, 40, 'Wigglytuff', 40),
    mkStage(3, 985, 'Colagrito Ancestral', 985),
    mkStage(4, 985, 'Colagrito Mega-Aura', 985),
  ],
  mewtwo: [
    mkStage(1, 150, 'Mewtwo', 150),
    mkStage(2, 10043, 'Mega Mewtwo X', 150),
    mkStage(3, 10044, 'Mega Mewtwo Y', 150),
    mkStage(4, 10044, 'Mewtwo Cósmico', 150),
  ],
  piplup: [
    mkStage(1, 393, 'Piplup', 393),
    mkStage(2, 394, 'Prinplup', 394),
    mkStage(3, 395, 'Empoleon', 395),
    mkStage(4, 395, 'Empoleon Emperador', 395),
  ],
  rowlet: [
    mkStage(1, 722, 'Rowlet', 722),
    mkStage(2, 723, 'Dartrix', 723),
    mkStage(3, 724, 'Decidueye', 724),
    mkStage(4, 724, 'Decidueye Arquero Supremo', 724),
  ],
};

// Interactive Evolutionary Stones for Eevee, Pikachu & Mewtwo!
export const STONE_CHOICES_BY_CHAIN: Record<string, StoneChoiceOption[]> = {
  eevee: [
    {
      stoneName: 'Piedra Fuego',
      stoneEmoji: '🔥',
      pokeId: 136,
      shinyId: 136,
      targetName: 'Flareon',
      artwork: art(136),
      shinyArtwork: shinyArt(136),
      colorClass: 'border-orange-400 bg-orange-500/20 text-orange-200 hover:bg-orange-500/35',
    },
    {
      stoneName: 'Piedra Agua',
      stoneEmoji: '💧',
      pokeId: 134,
      shinyId: 134,
      targetName: 'Vaporeon',
      artwork: art(134),
      shinyArtwork: shinyArt(134),
      colorClass: 'border-sky-400 bg-sky-500/20 text-sky-200 hover:bg-sky-500/35',
    },
    {
      stoneName: 'Piedra Trueno',
      stoneEmoji: '⚡',
      pokeId: 135,
      shinyId: 135,
      targetName: 'Jolteon',
      artwork: art(135),
      shinyArtwork: shinyArt(135),
      colorClass: 'border-amber-400 bg-amber-400/20 text-amber-200 hover:bg-amber-400/35',
    },
    {
      stoneName: 'Piedra Solar',
      stoneEmoji: '☀️',
      pokeId: 196,
      shinyId: 196,
      targetName: 'Espeon',
      artwork: art(196),
      shinyArtwork: shinyArt(196),
      colorClass: 'border-fuchsia-400 bg-fuchsia-500/20 text-fuchsia-200 hover:bg-fuchsia-500/35',
    },
    {
      stoneName: 'Piedra Lunar',
      stoneEmoji: '🌙',
      pokeId: 197,
      shinyId: 197,
      targetName: 'Umbreon',
      artwork: art(197),
      shinyArtwork: shinyArt(197),
      colorClass: 'border-indigo-400 bg-indigo-500/20 text-indigo-200 hover:bg-indigo-500/35',
    },
    {
      stoneName: 'Lazo Hada',
      stoneEmoji: '🎀',
      pokeId: 700,
      shinyId: 700,
      targetName: 'Sylveon',
      artwork: art(700),
      shinyArtwork: shinyArt(700),
      colorClass: 'border-pink-400 bg-pink-500/20 text-pink-200 hover:bg-pink-500/35',
    },
  ],
  pikachu: [
    {
      stoneName: 'Piedra Trueno',
      stoneEmoji: '⚡',
      pokeId: 26,
      shinyId: 26,
      targetName: 'Raichu Kanto',
      artwork: art(26),
      shinyArtwork: shinyArt(26),
      colorClass: 'border-amber-400 bg-amber-400/20 text-amber-200 hover:bg-amber-400/35',
    },
    {
      stoneName: 'Piedra Alola',
      stoneEmoji: '🌊',
      pokeId: 10100,
      shinyId: 26,
      targetName: 'Raichu Surfista Alola',
      artwork: art(10100),
      shinyArtwork: shinyArt(26),
      colorClass: 'border-cyan-400 bg-cyan-500/20 text-cyan-200 hover:bg-cyan-500/35',
    },
  ],
  mewtwo: [
    {
      stoneName: 'Mewtwoita X',
      stoneEmoji: '🥊',
      pokeId: 10043,
      shinyId: 150,
      targetName: 'Mega Mewtwo X',
      artwork: art(10043),
      shinyArtwork: shinyArt(150),
      colorClass: 'border-indigo-400 bg-indigo-500/20 text-indigo-200 hover:bg-indigo-500/35',
    },
    {
      stoneName: 'Mewtwoita Y',
      stoneEmoji: '🔮',
      pokeId: 10044,
      shinyId: 150,
      targetName: 'Mega Mewtwo Y',
      artwork: art(10044),
      shinyArtwork: shinyArt(150),
      colorClass: 'border-fuchsia-400 bg-fuchsia-500/20 text-fuchsia-200 hover:bg-fuchsia-500/35',
    },
  ],
};

// Also recognize stone evolutions when looking up a player's chain!
export function findChainKeyAndStages(
  currentArtwork: string
): { key: string; chain: [EvolutionStageInfo, EvolutionStageInfo, EvolutionStageInfo, EvolutionStageInfo] } | null {
  for (const [key, chain] of Object.entries(EVOLUTION_CHAINS)) {
    if (chain.some((s) => s.artwork === currentArtwork || s.shinyArtwork === currentArtwork)) {
      return { key, chain };
    }
  }
  for (const [key, stones] of Object.entries(STONE_CHOICES_BY_CHAIN)) {
    if (stones.some((st) => st.artwork === currentArtwork || st.shinyArtwork === currentArtwork)) {
      return { key, chain: EVOLUTION_CHAINS[key] };
    }
  }
  return null;
}

export function findChainByArtwork(currentArtwork: string) {
  return findChainKeyAndStages(currentArtwork)?.chain || null;
}

export function extractPokeIdFromUrl(url?: string): number | null {
  if (!url) return null;
  const m = url.match(/\/(\d+)\.png$/);
  return m ? Number(m[1]) : null;
}

export function getShinyUrlForCurrentAvatar(currentArtwork: string): string {
  const found = findChainKeyAndStages(currentArtwork);
  if (found) {
    const matchingStage = found.chain.find(
      (s) => s.artwork === currentArtwork || s.shinyArtwork === currentArtwork
    );
    if (matchingStage) return matchingStage.shinyArtwork;
    const stoneMatch = STONE_CHOICES_BY_CHAIN[found.key]?.find(
      (st) => st.artwork === currentArtwork || st.shinyArtwork === currentArtwork
    );
    if (stoneMatch) return stoneMatch.shinyArtwork;
  }
  const id = extractPokeIdFromUrl(currentArtwork);
  if (id && id <= 1010) return shinyArt(id);
  return currentArtwork;
}

export function getTargetStageForCorrectCount(correctCount: number): 1 | 2 | 3 | 4 {
  if (correctCount >= 12) return 4;
  if (correctCount >= 8) return 3;
  if (correctCount >= 4) return 2;
  return 1;
}
