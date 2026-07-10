export interface PromptInput {
  game: 'false_friend' | 'natural' | 'idiom' | 'would_say' | 'context';
  delfLevel: 'A2' | 'B1';
  theme: string;
  count: number;
  language: string;
  excludeItems?: string[];
}

function excludeClause(excludeItems?: string[]) {
  if (!excludeItems || excludeItems.length === 0) return '';
  const list = excludeItems.slice(-40).join(', ');
  return ` The learner has already seen these items recently — do NOT reuse any of them and avoid close variations of them: ${list}.`;
}

export function buildPrompt({ game, delfLevel, theme, count, language, excludeItems }: PromptInput) {
  const avoid = excludeClause(excludeItems);

  switch (game) {
    case 'false_friend':
      return `You are an experienced DELF examiner creating a premium French vocabulary deck for ${delfLevel} learners. Create ${count} completely distinct false-friend cards for the theme ${theme}. Each card must include: a single French word, 4 English meaning options, correctIndex (0-3) pointing to the right English meaning, example, memoryTip under 20 words, commonMistake, and an optional glossary of any harder words or phrases with translations. Options must always be English words or phrases, never French. Use a mix of easy and more challenging A2/B1 vocabulary and expressions, including some items that are right at the upper range of A2 or the lower range of B1. No two cards may use the same French word or the same target meaning.${avoid} Return ONLY valid JSON in this shape: {"type":"false_friend","cards":[{"word":"...","options":["...","...","...","..."],"correctIndex":0,"example":"...","memoryTip":"...","commonMistake":"...","glossary":[{"word":"...","translation":"..."}]}]}. Explain in simple ${language}.`;
    case 'natural':
      return `You are an experienced DELF examiner creating a premium French deck for ${delfLevel}. Create ${count} completely distinct cards for the theme ${theme}. Each card must include a "prompt" field, two French sentence "options", correctIndex (0 or 1) pointing to the better phrasing, a grammar explanation, why natives prefer it, a distinguishingReason, and an optional glossary for any challenging vocabulary.

STRICT LANGUAGE RULE: the "prompt" field must ALWAYS be written in English — it is a short English framing line for the learner, for example "Which sentence sounds more natural?" or "Choose the better way to say this in French." The "prompt" field must NEVER contain French text. The two "options" must ALWAYS be French sentences being compared — never English.

The two options must differ in a clear, specific way, not just by minor rewording. Make the difference easy to name (for example: wrong preposition, literal translation from English, wrong verb tense, incorrect gender agreement, or a false-friend swap). Use a mix of everyday A2/B1 vocabulary and some items at the upper A2/lower B1 range. No two cards should focus on the same grammar point or vocabulary.${avoid} Return ONLY valid JSON in this shape: {"type":"natural","cards":[{"prompt":"Which sentence sounds more natural?","options":["...","..."],"correctIndex":0,"explanation":"...","whyNative":"...","distinguishingReason":"...","glossary":[{"word":"...","translation":"..."}]}]}. Explain in simple ${language}.`;
    case 'idiom':
      return `You are an experienced DELF examiner creating a premium French idiom deck for ${delfLevel}. Create ${count} completely distinct fill-in-the-blank cards for the theme ${theme}. Each card must include:
- "situation": a natural French sentence or short scenario with a blank in it, written as "______" where an idiom should go (e.g. "Après cette longue journée de travail, je ______.")
- "options": exactly 4 REAL, well-known, commonly used French idiomatic expressions — NEVER invented or made-up phrases. Every single option must be an idiom a native French speaker would actually recognize and use, even the 3 incorrect ones. Exactly ONE of the 4 must be the idiom that genuinely fits the meaning and context; the other 3 must be real French idioms with clearly different meanings that don't fit this particular situation.
- "correctIndex": (0-3) pointing to the idiom that correctly fits
- "meaning": the plain-English meaning of the correct idiom
- "literalTranslation": the word-for-word English translation of the correct idiom
- "explanation": why this idiom fits the situation and, briefly, what each of the other 3 real idioms actually means instead
- "culturalNote": a short note on how/when this idiom is typically used
- an optional glossary for any non-obvious vocabulary in the situation sentence

Draw from genuinely common French idioms such as (for inspiration, do not limit yourself to only these): avoir le coup de foudre, poser un lapin, s'occuper de ses oignons, tomber dans les pommes, les carottes sont cuites, donner sa langue au chat, avoir un chat dans la gorge, avoir le cafard, avoir une araignée au plafond, faire un froid de canard, mettre les pieds dans le plat, coûter les yeux de la tête, être dans la lune, casser les pieds à quelqu'un, avoir la pêche. Keep the language natural and appropriate for DELF ${delfLevel}. Prioritize variety — do not default to the most textbook-common idioms every time. No two cards should use the same idiom as the correct answer, and avoid reusing the same idiom as a wrong option too often across the deck.${avoid} Return ONLY valid JSON in this shape: {"type":"idiom","cards":[{"situation":"...______...","options":["...","...","...","..."],"correctIndex":0,"meaning":"...","literalTranslation":"...","explanation":"...","culturalNote":"...","glossary":[{"word":"...","translation":"..."}]}]}. Explain in simple ${language}.`;
    case 'would_say':
      return `You are an experienced DELF examiner creating a premium French deck for ${delfLevel}. Create ${count} completely distinct cards for the theme ${theme}. Each card must include a short situation, 4 French sentence options, correctIndex (0-3) pointing to the one a native speaker would say, an explanation, mistakeReasons for each option, and an optional glossary for any unusual vocabulary. Exactly one option must be clearly correct and the other three must be realistic learner mistakes (wrong preposition, wrong tense, false friend, awkward literal translation from English, incorrect agreement, or poor register). Use a mix of easy and upper-range A2/B1 vocabulary. No two cards should use the same situation or repeat the same error type.${avoid} Return ONLY valid JSON in this shape: {"type":"would_say","cards":[{"situation":"...","options":["...","...","...","..."],"correctIndex":0,"explanation":"...","mistakeReasons":["...","...","...","..."],"glossary":[{"word":"...","translation":"..."}]}]}. Explain in simple ${language}.`;
    case 'context':
      return `You are an experienced DELF examiner creating a premium French context deck for ${delfLevel}. Create ${count} completely distinct cards for the theme ${theme}. Each card must include a situation, 4 options, correctIndex (0-3) pointing to the clearly best response, explanation, and an optional glossary for any non-obvious words. Exactly one option must be the obviously correct, natural response a French speaker would choose in that context. The other three must each be clearly wrong for a different reason:
- one irrelevant to the situation,
- one factually wrong or impossible,
- one plausible but definitively not the best action.
Do not use near-synonyms or choices that only differ by minor phrasing. Use a few concrete examples in the prompt itself, for example:
Situation: You are in a bakery and want to buy a baguette.
Options:
1) "Je voudrais une baguette, s'il vous plaît." (correct)
2) "Je prends un croissant." (wrong because it's the wrong item)
3) "Je suis ici pour réserver un billet." (wrong because it is unrelated)
4) "Je cherche le musée." (wrong because it is the wrong place)${avoid} Return ONLY valid JSON in this shape: {"type":"context","cards":[{"situation":"...","options":["...","...","...","..."],"correctIndex":0,"explanation":"...","glossary":[{"word":"...","translation":"..."}]}]}. Explain in simple ${language}.`;
  }
}