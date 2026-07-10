import { isAnswerMatch } from '@/lib/game/answer';
import type { ContextCard, FalseFriendCard, GameDeck, IdiomCard, NaturalCard, WouldSayCard } from '@/types/game';

export function shuffleArray<T>(array: T[]): T[] {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function shuffleOptionsWithCorrectIndex(options: string[], correctIndex: number) {
  const originalOptions = [...options];
  if (originalOptions.length === 0) {
    return { options: originalOptions, correctIndex: -1 };
  }

  const normalizedCorrectIndex = Number.isInteger(correctIndex) ? correctIndex : 0;
  const validCorrectIndex = Math.min(Math.max(normalizedCorrectIndex, 0), originalOptions.length - 1);
  const correctValue = originalOptions[validCorrectIndex];
  const shuffledOptions = shuffleArray(originalOptions);
  const updatedIndex = shuffledOptions.findIndex((option) => isAnswerMatch(option, correctValue));

  return {
    options: shuffledOptions,
    correctIndex: updatedIndex >= 0 ? updatedIndex : validCorrectIndex,
  };
}

export function normalizeText(value: string) {
  return value.trim().toLowerCase().replace(/\s+/g, ' ');
}

export function hasDuplicateCards(deck: GameDeck): boolean {
  const seen = new Set<string>();
  const keys = deck.cards.map((card) => {
    switch (deck.type) {
      case 'false_friend':
        return normalizeText((card as FalseFriendCard).word);
      case 'natural':
        return `${normalizeText((card as NaturalCard).prompt)}|${normalizeText((card as NaturalCard).options[(card as NaturalCard).correctIndex])}`;
      case 'would_say':
        return `${normalizeText((card as WouldSayCard).situation)}|${normalizeText((card as WouldSayCard).options[(card as WouldSayCard).correctIndex])}`;
      case 'context':
        return `${normalizeText((card as ContextCard).situation)}|${normalizeText((card as ContextCard).options[(card as ContextCard).correctIndex])}`;
      case 'idiom':
        return `${normalizeText((card as IdiomCard).situation)}|${normalizeText((card as IdiomCard).options[(card as IdiomCard).correctIndex])}`;
      default:
        return JSON.stringify(card);
    }
  });

  for (const key of keys) {
    if (seen.has(key)) {
      return true;
    }
    seen.add(key);
  }
  return false;
}

// Extracts a short identifier string per card, used by the client to build
// an "already seen" exclude-list sent on future generation requests.
export function getCardIdentifier(deck: GameDeck, card: any): string {
  switch (deck.type) {
    case 'false_friend':
      return (card as FalseFriendCard).word;
    case 'natural':
      return (card as NaturalCard).prompt;
    case 'idiom':
      return (card as IdiomCard).options[(card as IdiomCard).correctIndex] ?? (card as IdiomCard).situation;
    case 'would_say':
      return (card as WouldSayCard).situation;
    case 'context':
      return (card as ContextCard).situation;
    default:
      return JSON.stringify(card).slice(0, 60);
  }
}

export function shuffleDeckOptions(deck: GameDeck): GameDeck {
  // Shuffle the ORDER of cards for every deck type.
  const orderedCards = shuffleArray(deck.cards as (FalseFriendCard | NaturalCard | IdiomCard | WouldSayCard | ContextCard)[]);

  const cards = orderedCards.map((card: any) => {
    const originalOptions = (card.options ?? []) as string[];
    const { options, correctIndex } = shuffleOptionsWithCorrectIndex(originalOptions, card.correctIndex);
    return { ...card, options, correctIndex };
  });

  return { ...deck, cards } as GameDeck;
}