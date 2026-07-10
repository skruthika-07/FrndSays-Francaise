export type GameMode = 'false_friend' | 'natural' | 'idiom' | 'would_say' | 'context';

export interface BaseCard {
  id: string;
}

export interface FalseFriendCard extends BaseCard {
  word: string;
  options: string[];
  correctIndex: number;
  example: string;
  memoryTip: string;
  commonMistake: string;
}

export interface NaturalCard extends BaseCard {
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  whyNative: string;
  distinguishingReason: string;
}

export interface IdiomCard extends BaseCard {
  idiom: string;
  meaning: string;
  literalTranslation: string;
  example: string;
  culturalNote: string;
}

export interface WouldSayCard extends BaseCard {
  situation: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  mistakeReasons: string[];
}

export interface ContextCard extends BaseCard {
  situation: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export type GameDeck =
  | { type: 'false_friend'; cards: FalseFriendCard[] }
  | { type: 'natural'; cards: NaturalCard[] }
  | { type: 'idiom'; cards: IdiomCard[] }
  | { type: 'would_say'; cards: WouldSayCard[] }
  | { type: 'context'; cards: ContextCard[] };
