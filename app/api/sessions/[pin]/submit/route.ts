import { NextResponse } from 'next/server';
import { SessionStore } from '@/lib/storage';
import {
  findChainKeyAndStages,
  getTargetStageForCorrectCount,
  getShinyUrlForCurrentAvatar,
  STONE_CHOICES_BY_CHAIN,
  StoneChoiceOption,
} from '@/lib/evolutions';

export async function POST(
  req: Request,
  { params }: { params: Promise<{ pin: string }> }
) {
  try {
    const { pin } = await params;
    const { playerId, questionId, selectedOptionId, timeSpent, doubleExp } = await req.json();

    const session = SessionStore.get(pin);
    if (!session) {
      return NextResponse.json({ success: false, error: 'Sala no encontrada' }, { status: 404 });
    }

    const player = session.players[playerId];
    if (!player) {
      return NextResponse.json({ success: false, error: 'Jugador no encontrado' }, { status: 404 });
    }

    const question = session.questions.find(q => q.id === questionId);
    if (!question) {
      return NextResponse.json({ success: false, error: 'Pregunta no encontrada' }, { status: 404 });
    }

    const correctOption = question.options.find(o => o.isCorrect);

    // Idempotency guard: prevent double-tap or network retry from recording duplicate answers for the same question
    const existingAnswer = player.answers.find(a => a.questionId === questionId);
    if (existingAnswer) {
      return NextResponse.json({
        success: true,
        data: {
          isCorrect: existingAnswer.isCorrect,
          scoreEarned: existingAnswer.scoreEarned,
          correctOptionId: correctOption?.id,
          explanation: question.explanation,
          totalScore: player.score,
          streak: player.streak,
          currentQuestionIndex: player.currentQuestionIndex,
          totalQuestions: session.questions.length,
          isFinished: player.isFinished
        }
      });
    }

    const isCorrect = correctOption?.id === selectedOptionId;

    // Quizizz-style scoring:
    // Base points up to 1000 based on speed (minimum 600 for a correct answer, up to 1000)
    let scoreEarned = 0;
    if (isCorrect) {
      const maxTime = question.timeLimit || 20;
      const maxPoints = question.points || 1000;
      const safeTimeSpent = Math.max(0.5, Math.min(timeSpent || 1, maxTime));
      const speedRatio = Math.max(0, 1 - (safeTimeSpent / maxTime));
      const basePoints = Math.round(maxPoints * (0.6 + speedRatio * 0.4));

      // Streak bonus: +100 for streak >= 2, +200 for streak >= 3
      const currentStreak = player.streak + 1;
      const streakBonus = currentStreak >= 3 ? 200 : (currentStreak === 2 ? 100 : 0);

      scoreEarned = basePoints + streakBonus;
      if (doubleExp) {
        scoreEarned *= 2;
      }
      // Sunny weather grants x1.5 EXP!
      if (
        session.activeWeather &&
        session.activeWeather.expiresAt > Date.now() &&
        session.activeWeather.type === 'sunny'
      ) {
        scoreEarned = Math.round(scoreEarned * 1.5);
      }
      player.streak = currentStreak;
      if (player.streak > player.highestStreak) {
        player.highestStreak = player.streak;
      }

      // Grant an attack charge every 2 consecutive correct answers (or every 1 during Storm weather!)
      const isStormActive =
        session.activeWeather &&
        session.activeWeather.expiresAt > Date.now() &&
        session.activeWeather.type === 'storm';

      if (
        session.settings?.pvpAttacksEnabled !== false &&
        currentStreak > 0 &&
        (isStormActive || currentStreak % 2 === 0)
      ) {
        player.attackCharges = Math.min(2, (player.attackCharges || 0) + 1);
      }
    } else {
      player.streak = 0;
    }

    player.score += scoreEarned;
    player.lastActiveAt = Date.now();

    player.answers.push({
      questionId,
      selectedOptionId,
      isCorrect,
      scoreEarned,
      timeSpent: timeSpent || 0,
      answeredAt: Date.now()
    });

    player.currentQuestionIndex = player.answers.length;

    // 1. Check Pokémon Evolution (4 -> Stage 2, 8 -> Stage 3, 12 -> Stage 4 Mega-Aura) & Shiny (5 streak!)
    let evolvedTo: {
      fromName: string;
      toName: string;
      fromArtwork: string;
      toArtwork: string;
      pokeId: number;
      stage: number;
    } | null = null;
    let stoneChoices: StoneChoiceOption[] | null = null;
    let shinyUnlocked: { name: string; shinyArtwork: string; pokeId?: number } | null = null;

    if (isCorrect) {
      // Shiny unlock on 5-answer streak!
      if (player.streak >= 5 && !player.isShiny) {
        player.isShiny = true;
        player.avatar = getShinyUrlForCurrentAvatar(player.avatar);
        const foundForShiny = findChainKeyAndStages(player.avatar);
        const curStageInfo = foundForShiny?.chain[(player.evolutionStage || 1) - 1];
        shinyUnlocked = {
          name: player.evolutionName || curStageInfo?.name || 'Tu Pokémon',
          shinyArtwork: player.avatar,
          pokeId: curStageInfo?.shinyId,
        };
      }

      const totalCorrect = player.answers.filter((a) => a.isCorrect).length;
      const targetStage = getTargetStageForCorrectCount(totalCorrect);
      const currentStage = player.evolutionStage || 1;

      if (targetStage >= 4 && !player.isMegaAura) {
        player.isMegaAura = true;
      }

      if (targetStage > currentStage) {
        const found = findChainKeyAndStages(player.avatar);
        if (found) {
          const fromArtwork = player.avatar;
          const fromInfo = found.chain[currentStage - 1] || found.chain[0];
          const fromName = player.evolutionName || fromInfo.name;
          const toInfo = found.chain[targetStage - 1];

          // Offer interactive Evolutionary Stones at Stage 2 if available for this Pokémon!
          if (targetStage === 2 && STONE_CHOICES_BY_CHAIN[found.key]) {
            stoneChoices = STONE_CHOICES_BY_CHAIN[found.key];
          }

          if (toInfo) {
            const nextArt = player.isShiny ? toInfo.shinyArtwork : toInfo.artwork;
            player.avatar = nextArt;
            player.evolutionStage = toInfo.stage;
            player.evolutionName = toInfo.name;
            if (!stoneChoices) {
              evolvedTo = {
                fromName,
                toName: toInfo.name,
                fromArtwork,
                toArtwork: nextArt,
                pokeId: toInfo.shinyId,
                stage: toInfo.stage,
              };
            }
          }
        }
      }
    }

    // 2. Cooperative Boss Damage (Mega-Aura deals x1.5 Critical Damage!)
    let bossDamageDealt = 0;
    if (isCorrect && scoreEarned > 0 && session.boss && !session.boss.defeated) {
      const dmg = player.isMegaAura ? Math.round(scoreEarned * 1.5) : scoreEarned;
      bossDamageDealt = dmg;
      session.boss.hp = Math.max(0, session.boss.hp - dmg);
      session.boss.lastHit = {
        id: 'hit_' + Math.random().toString(36).substring(2, 9),
        playerNickname: player.nickname,
        playerAvatar: player.avatar,
        damage: dmg,
        createdAt: Date.now(),
      };
      if (session.boss.hp === 0) {
        session.boss.defeated = true;
      }
    }

    if (player.answers.length >= session.questions.length || player.currentQuestionIndex >= session.questions.length) {
      player.isFinished = true;
      player.finishedAt = Date.now();
    }

    SessionStore.update(session);

    return NextResponse.json({
      success: true,
      data: {
        isCorrect,
        scoreEarned,
        correctOptionId: correctOption?.id,
        explanation: question.explanation,
        totalScore: player.score,
        streak: player.streak,
        currentQuestionIndex: player.currentQuestionIndex,
        totalQuestions: session.questions.length,
        isFinished: player.isFinished,
        evolvedTo,
        stoneChoices,
        shinyUnlocked,
        isMegaAura: Boolean(player.isMegaAura),
        bossDamageDealt,
      }
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Error al procesar respuesta';
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}
