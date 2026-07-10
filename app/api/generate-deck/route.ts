import { NextResponse } from 'next/server';
import { z } from 'zod';
import { mockDecks } from '@/lib/mockDeck';
import { generateDeck } from '@/lib/groq/generateDeck';
import { shuffleDeckOptions } from '@/lib/game/deckUtils';
import type { GameDeck, GameMode } from '@/types/game';

const requestSchema = z.object({
  game: z.enum(['false_friend', 'natural', 'idiom', 'would_say', 'context']),
  delfLevel: z.enum(['A2', 'B1']).default('A2'),
  theme: z.string().default('Travel'),
  count: z.number().int().min(1).max(10).default(10),
  language: z.string().default('English'),
  excludeItems: z.array(z.string()).max(60).optional().default([]),
});

function fillFallbackDeck(deck: GameDeck, count: number): GameDeck {
  if (deck.cards.length >= count) {
    return deck;
  }

  const originalCards = [...deck.cards];
  const originalLength = originalCards.length;
  const cards = [...deck.cards];
  let i = 0;

  while (cards.length < count) {
    const original = originalCards[i % originalLength];
    cards.push({
      ...original,
      id: `${deck.type}-fallback-${cards.length + 1}`,
    });
    i += 1;
  }

  switch (deck.type) {
    case 'false_friend':
      return { ...deck, cards: cards as typeof deck.cards };
    case 'natural':
      return { ...deck, cards: cards as typeof deck.cards };
    case 'idiom':
      return { ...deck, cards: cards as typeof deck.cards };
    case 'would_say':
      return { ...deck, cards: cards as typeof deck.cards };
    case 'context':
      return { ...deck, cards: cards as typeof deck.cards };
  }
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const parsed = requestSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: 'Invalid request payload' }, { status: 400 });
  }

  try {
    const deck = await generateDeck({
      game: parsed.data.game as GameMode,
      delfLevel: parsed.data.delfLevel,
      theme: parsed.data.theme,
      count: parsed.data.count,
      language: parsed.data.language,
      excludeItems: parsed.data.excludeItems,
    });

    return NextResponse.json({ deck });
  } catch (error) {
    console.error('Deck generation failed, using fallback.', error);
    const fallback = fillFallbackDeck(mockDecks[parsed.data.game] ?? mockDecks.false_friend, parsed.data.count);
    return NextResponse.json({ deck: shuffleDeckOptions(fallback), fallback: true });
  }
}