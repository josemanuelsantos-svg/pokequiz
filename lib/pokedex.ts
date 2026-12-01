import { art, shinyArt } from './evolutions';

export interface PokedexEntry {
  pokeId: number;
  name: string;
  category: 'Inicial' | 'Evolución' | 'Eevee-lución' | 'Salvaje' | 'Legendario';
  artwork: string;
  shinyArtwork: string;
}

export const POKEDEX_CATALOG: PokedexEntry[] = [
  // Iniciales y Evoluciones
  { pokeId: 1, name: 'Bulbasaur', category: 'Inicial', artwork: art(1), shinyArtwork: shinyArt(1) },
  { pokeId: 2, name: 'Ivysaur', category: 'Evolución', artwork: art(2), shinyArtwork: shinyArt(2) },
  { pokeId: 3, name: 'Venusaur', category: 'Evolución', artwork: art(3), shinyArtwork: shinyArt(3) },
  { pokeId: 4, name: 'Charmander', category: 'Inicial', artwork: art(4), shinyArtwork: shinyArt(4) },
  { pokeId: 5, name: 'Charmeleon', category: 'Evolución', artwork: art(5), shinyArtwork: shinyArt(5) },
  { pokeId: 6, name: 'Charizard', category: 'Evolución', artwork: art(6), shinyArtwork: shinyArt(6) },
  { pokeId: 7, name: 'Squirtle', category: 'Inicial', artwork: art(7), shinyArtwork: shinyArt(7) },
  { pokeId: 8, name: 'Wartortle', category: 'Evolución', artwork: art(8), shinyArtwork: shinyArt(8) },
  { pokeId: 9, name: 'Blastoise', category: 'Evolución', artwork: art(9), shinyArtwork: shinyArt(9) },
  { pokeId: 25, name: 'Pikachu', category: 'Inicial', artwork: art(25), shinyArtwork: shinyArt(25) },
  { pokeId: 26, name: 'Raichu', category: 'Evolución', artwork: art(26), shinyArtwork: shinyArt(26) },
  { pokeId: 39, name: 'Jigglypuff', category: 'Inicial', artwork: art(39), shinyArtwork: shinyArt(39) },
  { pokeId: 40, name: 'Wigglytuff', category: 'Evolución', artwork: art(40), shinyArtwork: shinyArt(40) },
  { pokeId: 94, name: 'Gengar', category: 'Inicial', artwork: art(94), shinyArtwork: shinyArt(94) },
  { pokeId: 143, name: 'Snorlax', category: 'Inicial', artwork: art(143), shinyArtwork: shinyArt(143) },
  { pokeId: 393, name: 'Piplup', category: 'Inicial', artwork: art(393), shinyArtwork: shinyArt(393) },
  { pokeId: 394, name: 'Prinplup', category: 'Evolución', artwork: art(394), shinyArtwork: shinyArt(394) },
  { pokeId: 395, name: 'Empoleon', category: 'Evolución', artwork: art(395), shinyArtwork: shinyArt(395) },
  { pokeId: 448, name: 'Lucario', category: 'Inicial', artwork: art(448), shinyArtwork: shinyArt(448) },
  { pokeId: 722, name: 'Rowlet', category: 'Inicial', artwork: art(722), shinyArtwork: shinyArt(722) },
  { pokeId: 723, name: 'Dartrix', category: 'Evolución', artwork: art(723), shinyArtwork: shinyArt(723) },
  { pokeId: 724, name: 'Decidueye', category: 'Evolución', artwork: art(724), shinyArtwork: shinyArt(724) },

  // Eevee y sus Piedras Evolutivas
  { pokeId: 133, name: 'Eevee', category: 'Eevee-lución', artwork: art(133), shinyArtwork: shinyArt(133) },
  { pokeId: 134, name: 'Vaporeon', category: 'Eevee-lución', artwork: art(134), shinyArtwork: shinyArt(134) },
  { pokeId: 135, name: 'Jolteon', category: 'Eevee-lución', artwork: art(135), shinyArtwork: shinyArt(135) },
  { pokeId: 136, name: 'Flareon', category: 'Eevee-lución', artwork: art(136), shinyArtwork: shinyArt(136) },
  { pokeId: 196, name: 'Espeon', category: 'Eevee-lución', artwork: art(196), shinyArtwork: shinyArt(196) },
  { pokeId: 197, name: 'Umbreon', category: 'Eevee-lución', artwork: art(197), shinyArtwork: shinyArt(197) },
  { pokeId: 700, name: 'Sylveon', category: 'Eevee-lución', artwork: art(700), shinyArtwork: shinyArt(700) },

  // Salvajes Raros (Recompensa Pokéball)
  { pokeId: 37, name: 'Vulpix', category: 'Salvaje', artwork: art(37), shinyArtwork: shinyArt(37) },
  { pokeId: 59, name: 'Arcanine', category: 'Salvaje', artwork: art(59), shinyArtwork: shinyArt(59) },
  { pokeId: 130, name: 'Gyarados', category: 'Salvaje', artwork: art(130), shinyArtwork: shinyArt(130) },
  { pokeId: 131, name: 'Lapras', category: 'Salvaje', artwork: art(131), shinyArtwork: shinyArt(131) },
  { pokeId: 149, name: 'Dragonite', category: 'Salvaje', artwork: art(149), shinyArtwork: shinyArt(149) },
  { pokeId: 175, name: 'Togepi', category: 'Salvaje', artwork: art(175), shinyArtwork: shinyArt(175) },
  { pokeId: 282, name: 'Gardevoir', category: 'Salvaje', artwork: art(282), shinyArtwork: shinyArt(282) },
  { pokeId: 376, name: 'Metagross', category: 'Salvaje', artwork: art(376), shinyArtwork: shinyArt(376) },

  // Legendarios
  { pokeId: 144, name: 'Articuno', category: 'Legendario', artwork: art(144), shinyArtwork: shinyArt(144) },
  { pokeId: 145, name: 'Zapdos', category: 'Legendario', artwork: art(145), shinyArtwork: shinyArt(145) },
  { pokeId: 146, name: 'Moltres', category: 'Legendario', artwork: art(146), shinyArtwork: shinyArt(146) },
  { pokeId: 150, name: 'Mewtwo', category: 'Legendario', artwork: art(150), shinyArtwork: shinyArt(150) },
  { pokeId: 151, name: 'Mew', category: 'Legendario', artwork: art(151), shinyArtwork: shinyArt(151) },
  { pokeId: 249, name: 'Lugia', category: 'Legendario', artwork: art(249), shinyArtwork: shinyArt(249) },
  { pokeId: 384, name: 'Rayquaza', category: 'Legendario', artwork: art(384), shinyArtwork: shinyArt(384) },
];

export interface StoredPokedexState {
  unlockedIds: number[];
  shinyIds: number[];
}

const STORAGE_KEY = 'pokequiz_pokedex_v1';

export function getStoredPokedex(): StoredPokedexState {
  if (typeof window === 'undefined') return { unlockedIds: [], shinyIds: [] };
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { unlockedIds: [], shinyIds: [] };
    const parsed = JSON.parse(raw);
    return {
      unlockedIds: Array.isArray(parsed.unlockedIds) ? parsed.unlockedIds : [],
      shinyIds: Array.isArray(parsed.shinyIds) ? parsed.shinyIds : [],
    };
  } catch {
    return { unlockedIds: [], shinyIds: [] };
  }
}

export function unlockPokemonInPokedex(pokeId: number | null | undefined, isShiny = false) {
  if (!pokeId || typeof window === 'undefined') return;
  // Normalize Gigamax/Mega IDs back to base catalog IDs if needed
  const normalizedMap: Record<number, number> = {
    10100: 26,
    10199: 25,
    10196: 6,
    10197: 9,
    10195: 3,
    10205: 133,
    10038: 94,
    10202: 94,
    10206: 143,
    10059: 448,
    10043: 150,
    10044: 150,
  };
  const targetId = normalizedMap[pokeId] || pokeId;

  const state = getStoredPokedex();
  if (!state.unlockedIds.includes(targetId)) {
    state.unlockedIds.push(targetId);
  }
  if (isShiny && !state.shinyIds.includes(targetId)) {
    state.shinyIds.push(targetId);
  }
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore storage quota errors
  }
}

export function rollWildEncounter(accuracyPct: number): { entry: PokedexEntry; isShiny: boolean } {
  const legendaries = POKEDEX_CATALOG.filter((p) => p.category === 'Legendario');
  const rares = POKEDEX_CATALOG.filter((p) => p.category === 'Salvaje' || p.category === 'Eevee-lución');
  const starters = POKEDEX_CATALOG.filter((p) => p.category === 'Inicial' || p.category === 'Evolución');

  const pool = accuracyPct >= 85 ? legendaries : accuracyPct >= 65 ? rares : starters;
  const entry = pool[Math.floor(Math.random() * pool.length)] || POKEDEX_CATALOG[0];
  const isShiny = Math.random() < (accuracyPct >= 90 ? 0.35 : 0.18);
  return { entry, isShiny };
}
