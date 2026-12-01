import { NextResponse } from 'next/server';
import { SessionStore } from '@/lib/storage';
import { STONE_CHOICES_BY_CHAIN } from '@/lib/evolutions';

export async function POST(
  req: Request,
  { params }: { params: Promise<{ pin: string }> }
) {
  try {
    const { pin } = await params;
    const { playerId, pokeId } = await req.json();

    const session = SessionStore.get(pin);
    if (!session) {
      return NextResponse.json({ success: false, error: 'Sala no encontrada' }, { status: 404 });
    }

    const player = session.players[playerId];
    if (!player) {
      return NextResponse.json({ success: false, error: 'Jugador no encontrado' }, { status: 404 });
    }

    let chosenOption = null;
    for (const list of Object.values(STONE_CHOICES_BY_CHAIN)) {
      const match = list.find((opt) => opt.pokeId === Number(pokeId));
      if (match) {
        chosenOption = match;
        break;
      }
    }

    if (!chosenOption) {
      return NextResponse.json({ success: false, error: 'Piedra evolutiva no válida' }, { status: 400 });
    }

    const prevAvatar = player.avatar;
    const prevName = player.evolutionName || 'Tu Pokémon';
    const nextAvatar = player.isShiny ? chosenOption.shinyArtwork : chosenOption.artwork;

    player.avatar = nextAvatar;
    player.evolutionName = chosenOption.targetName;
    if (!player.evolutionStage || player.evolutionStage < 2) {
      player.evolutionStage = 2;
    }

    SessionStore.update(session);

    return NextResponse.json({
      success: true,
      data: {
        fromName: prevName,
        toName: chosenOption.targetName,
        fromArtwork: prevAvatar,
        toArtwork: nextAvatar,
        pokeId: chosenOption.pokeId,
        isShiny: Boolean(player.isShiny),
        stage: player.evolutionStage,
      },
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Error al evolucionar con piedra';
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}
