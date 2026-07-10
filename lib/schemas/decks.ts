import { z } from 'zod';
import type { GameMode } from '@/types/game';

const glossaryTermSchema = z.object({
  word: z.string(),
  translation: z.string(),
});

const falseFriendCardSchema = z.object({
  id: z.string().optional(),
  word: z.string(),
  options: z.array(z.string()).length(4),
  correctIndex: z.number().int().min(0).max(3),
  example: z.string(),
  memoryTip: z.string(),
  commonMistake: z.string(),
  glossary: z.array(glossaryTermSchema).optional(),
});

const naturalCardSchema = z.object({
  id: z.string().optional(),
  prompt: z.string(),
  options: z.array(z.string()).length(2),
  correctIndex: z.number().int().min(0).max(1),
  explanation: z.string(),
  whyNative: z.string(),
  distinguishingReason: z.string(),
  glossary: z.array(glossaryTermSchema).optional(),
});

// REDESIGNED: idiom is now a fill-in-the-blank quiz, not a flip card.
// `situation` is a French sentence/scenario with a blank in it.
// `options` are 4 candidate idioms; exactly one fits the blank correctly.
const idiomCardSchema = z.object({
  id: z.string().optional(),
  situation: z.string(),
  options: z.array(z.string()).length(4),
  correctIndex: z.number().int().min(0).max(3),
  meaning: z.string(),
  literalTranslation: z.string(),
  explanation: z.string(),
  culturalNote: z.string(),
  glossary: z.array(glossaryTermSchema).optional(),
});

const wouldSayCardSchema = z.object({
  id: z.string().optional(),
  situation: z.string(),
  options: z.array(z.string()).length(4),
  correctIndex: z.number().int().min(0).max(3),
  explanation: z.string(),
  mistakeReasons: z.array(z.string()).length(4),
  glossary: z.array(glossaryTermSchema).optional(),
});

const contextCardSchema = z.object({
  id: z.string().optional(),
  situation: z.string(),
  options: z.array(z.string()).length(4),
  correctIndex: z.number().int().min(0).max(3),
  explanation: z.string(),
  glossary: z.array(glossaryTermSchema).optional(),
});

export const falseFriendDeckSchema = z.object({
  type: z.literal('false_friend'),
  cards: z.array(falseFriendCardSchema).min(1),
});

export const naturalDeckSchema = z.object({
  type: z.literal('natural'),
  cards: z.array(naturalCardSchema).min(1),
});

export const idiomDeckSchema = z.object({
  type: z.literal('idiom'),
  cards: z.array(idiomCardSchema).min(1),
});

export const wouldSayDeckSchema = z.object({
  type: z.literal('would_say'),
  cards: z.array(wouldSayCardSchema).min(1),
});

export const contextDeckSchema = z.object({
  type: z.literal('context'),
  cards: z.array(contextCardSchema).min(1),
});

export function getDeckSchema(gameMode: GameMode) {
  switch (gameMode) {
    case 'false_friend':
      return falseFriendDeckSchema;
    case 'natural':
      return naturalDeckSchema;
    case 'idiom':
      return idiomDeckSchema;
    case 'would_say':
      return wouldSayDeckSchema;
    case 'context':
      return contextDeckSchema;
  }
}