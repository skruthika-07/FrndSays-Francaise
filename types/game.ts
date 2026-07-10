export type GameMode = 'false_friend' | 'natural' | 'idiom' | 'would_say' | 'context';

export interface BaseCard {
  id: string;
}

export interface GlossaryTerm {
  word: string;
  translation: string;
}

export interface FalseFriendCard extends BaseCard {
  word: string;
  options: string[];
  correctIndex: number;
  example: string;
  memoryTip: string;
  commonMistake: string;
  glossary?: GlossaryTerm[];
}

export interface NaturalCard extends BaseCard {
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  whyNative: string;
  distinguishingReason: string;
  glossary?: GlossaryTerm[];
}

// REDESIGNED: fill-in-the-blank quiz format instead of a flip card.
export interface IdiomCard extends BaseCard {
  situation: string;
  options: string[];
  correctIndex: number;
  meaning: string;
  literalTranslation: string;
  explanation: string;
  culturalNote: string;
  glossary?: GlossaryTerm[];
}

export interface WouldSayCard extends BaseCard {
  situation: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  mistakeReasons: string[];
  glossary?: GlossaryTerm[];
}

export interface ContextCard extends BaseCard {
  situation: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  glossary?: GlossaryTerm[];
}

export type GameDeck =
  | { type: 'false_friend'; cards: FalseFriendCard[] }
  | { type: 'natural'; cards: NaturalCard[] }
  | { type: 'idiom'; cards: IdiomCard[] }
  | { type: 'would_say'; cards: WouldSayCard[] }
  | { type: 'context'; cards: ContextCard[] };