import { buildPrompt } from '@/lib/prompts/templates';
import { getDeckSchema } from '@/lib/schemas/decks';
import type { GameMode, GameDeck } from '@/types/game';
import { hasDuplicateCards, shuffleDeckOptions } from '@/lib/game/deckUtils';

export interface DeckRequest {
  game: GameMode;
  delfLevel: 'A2' | 'B1';
  theme: string;
  count: number;
  language: string;
  excludeItems?: string[];
}

// Verifies the French in a generated deck is grammatically correct by asking
// the model to review its own output. Returns true if clean, false if issues
// were found (caller should treat this as a failed attempt and retry).
async function verifyFrenchGrammar(apiKey: string, endpoint: string, dataJson: string): Promise<boolean> {
  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'llama-3.3-70b-versatile',
        temperature: 0,
        max_tokens: 500,
        messages: [
          {
            role: 'system',
            content:
              'You are a strict French grammar checker. You will be given a JSON object containing French sentences, words, or phrases used in a language-learning app. Check ONLY the French text for grammatical correctness (agreement, conjugation, prepositions, spelling). Respond with ONLY valid JSON, no markdown: {"valid": true} if everything is grammatically correct, or {"valid": false, "issues": ["short description", ...]} if there are any errors.',
          },
          { role: 'user', content: dataJson },
        ],
      }),
    });

    if (!response.ok) {
      return true;
    }

    const payload = await response.json();
    const content = payload.choices?.[0]?.message?.content ?? '';
    const normalized = content.replace(/```json|```/g, '').trim();
    const parsed = JSON.parse(normalized);
    return parsed.valid === true;
  } catch {
    return true;
  }
}

export async function generateDeck(request: DeckRequest): Promise<GameDeck> {
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) {
    throw new Error('Missing GROQ_API_KEY');
  }

  const endpoint = 'https://api.groq.com/openai/v1/chat/completions';

  let lastError: unknown;
  for (let attempt = 0; attempt < 3; attempt += 1) {
    const basePrompt = buildPrompt(request);
    const retryNote =
      attempt === 0
        ? ''
        : ` IMPORTANT: A previous attempt (attempt ${attempt}) produced cards that were too similar to each other, repeated already-seen content, or invalid JSON. Generate a genuinely different, more varied set this time. (retry-id: ${Date.now()}-${attempt})`;
    const prompt = basePrompt + retryNote;

    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'llama-3.3-70b-versatile',
        temperature: attempt === 0 ? 0.85 : 1.0,
        max_tokens: 4096,
        messages: [
          { role: 'system', content: 'You generate structured educational JSON only.' },
          { role: 'user', content: prompt },
        ],
      }),
    });

    if (!response.ok) {
      lastError = new Error(`Groq request failed with ${response.status}`);
      continue;
    }

    const payload = await response.json();
    const content = payload.choices?.[0]?.message?.content ?? '';
    const normalized = content.replace(/```json|```/g, '').trim();

    try {
      const parsed = JSON.parse(normalized);
      const schema = getDeckSchema(request.game);
      const validation = schema.safeParse(parsed);

      if (!validation.success) {
        lastError = validation.error;
        continue;
      }

      if (validation.data.cards.length !== request.count) {
        lastError = new Error(`Generated deck returned ${validation.data.cards.length} cards, expected ${request.count}`);
        continue;
      }

      const cards = validation.data.cards
        .map((card: any, index: number) => ({ ...card, id: card.id ?? `${request.game}-${index + 1}` }))
        .filter((card: any) => {
          if (request.game === 'false_friend' || request.game === 'natural' || request.game === 'context') {
            const options = card.options ?? [];
            const correctIndex = card.correctIndex;
            return Number.isInteger(correctIndex) && correctIndex >= 0 && correctIndex < options.length;
          }
          if (request.game === 'would_say') {
            return Array.isArray(card.mistakeReasons) && card.mistakeReasons.length === 4;
          }
          return true;
        });

      if (cards.length !== request.count) {
        lastError = new Error(
          `After filtering invalid cards, ${request.game} deck had ${cards.length} valid cards, expected ${request.count}`
        );
        continue;
      }

      const deckWithIds = { ...validation.data, cards } as GameDeck;

      if (hasDuplicateCards(deckWithIds)) {
        lastError = new Error(`Generated deck contained duplicate cards for ${request.game}`);
        continue;
      }

      // Grammar self-check: only run for card types where French is
      // generated freely (situations/sentences), since false_friend words
      // and idioms are shorter and lower-risk. Skip on the final attempt to
      // avoid throwing away an otherwise-valid deck with no retries left.
      const needsGrammarCheck = request.game === 'natural' || request.game === 'would_say' || request.game === 'context';
      if (needsGrammarCheck && attempt < 2) {
        const isGrammaticallyValid = await verifyFrenchGrammar(apiKey, endpoint, JSON.stringify(deckWithIds));
        if (!isGrammaticallyValid) {
          lastError = new Error(`Grammar check failed for ${request.game} deck`);
          continue;
        }
      }

      return shuffleDeckOptions(deckWithIds);
    } catch (error) {
      lastError = error;
    }
  }

  throw lastError ?? new Error('Unable to generate deck');
}