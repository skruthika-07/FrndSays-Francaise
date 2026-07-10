'use client';

import { Suspense, useEffect, useMemo, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { GameCardRenderer } from '@/components/game/GameCardRenderer';
import { GameLayout } from '@/components/game/GameLayout';
import { ResultScreen } from '@/components/game/ResultScreen';
import { mockDecks } from '@/lib/mockDeck';
import { isAnswerMatch } from '@/lib/game/answer';
import { getCardIdentifier, shuffleDeckOptions } from '@/lib/game/deckUtils';
import { recordDeckCompletion } from '@/lib/progress/progressStore';
import type { ContextCard, FalseFriendCard, GameDeck, GameMode, IdiomCard, NaturalCard, WouldSayCard } from '@/types/game';

const THEMES = ['Travel', 'Food', 'Shopping', 'University', 'Technology', 'Daily Life', 'Weather', 'Restaurants'];
const SEEN_ITEMS_LIMIT = 60;

function getSeenItemsKey(mode: GameMode) {
  return `frndsays_seen_${mode}`;
}

function getSeenItems(mode: GameMode): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(getSeenItemsKey(mode));
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function addSeenItems(mode: GameMode, newItems: string[]) {
  if (typeof window === 'undefined') return;
  try {
    const existing = getSeenItems(mode);
    const combined = [...existing, ...newItems];
    // Keep only the most recent N items so the exclude list (and prompt size) stays bounded.
    const trimmed = combined.slice(-SEEN_ITEMS_LIMIT);
    window.localStorage.setItem(getSeenItemsKey(mode), JSON.stringify(trimmed));
  } catch {
    // localStorage may be unavailable (private browsing, etc.) — fail silently.
  }
}

function PlayContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [mode, setMode] = useState<GameMode>('false_friend');
  const [deck, setDeck] = useState<GameDeck>(mockDecks['false_friend']);
  const [loading, setLoading] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [completed, setCompleted] = useState(false);
  const [showExitConfirm, setShowExitConfirm] = useState(false);

  useEffect(() => {
    const actualMode = (searchParams.get('mode') as GameMode | null) ?? 'false_friend';
    setMode(actualMode);
  }, [searchParams]);

  useEffect(() => {
    let active = true;
    async function loadDeck() {
      try {
        const randomTheme = THEMES[Math.floor(Math.random() * THEMES.length)];
        const excludeItems = getSeenItems(mode);

        const response = await fetch('/api/generate-deck', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            game: mode,
            delfLevel: 'A2',
            theme: randomTheme,
            count: 10,
            language: 'English',
            excludeItems,
          }),
        });
        const payload = await response.json();
        if (active && payload?.deck) {
          setDeck(payload.deck);
          // Remember what this deck contained so future visits avoid repeating it.
          const identifiers = payload.deck.cards.map((card: any) => getCardIdentifier(payload.deck, card));
          addSeenItems(mode, identifiers);
        }
      } catch {
        if (active) {
          setDeck(shuffleDeckOptions(mockDecks[mode]));
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    setLoading(true);
    setCurrentIndex(0);
    setRevealed(false);
    setSelected(null);
    loadDeck();
    return () => {
      active = false;
    };
  }, [mode]);

  const card = useMemo(() => deck.cards[currentIndex], [deck, currentIndex]);

  if (loading) {
    return (
      <div className="mx-auto flex min-h-screen max-w-3xl items-center justify-center px-6 py-12">
        <div className="rounded-[2rem] border border-white/80 bg-white/80 p-8 text-center shadow-luxe backdrop-blur">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">Preparing your deck</p>
          <h2 className="mt-3 text-2xl font-semibold">Generating a fresh set of cards…</h2>
          <p className="mt-2 text-slate-600">Your first round is loading from the AI deck API.</p>
        </div>
      </div>
    );
  }

  if (!card) {
    return null;
  }

  const handleAnswer = (answer: string) => {
    if (revealed) return;
    setSelected(answer);
    setRevealed(true);

    if (deck.type === 'would_say') {
      if (answer === String((card as WouldSayCard).correctIndex)) {
        setScore((value) => value + 1);
      }
      return;
    }

    const currentCard = card as FalseFriendCard | NaturalCard | ContextCard | IdiomCard;
    const correctIndex = currentCard.correctIndex;
    const correctText = currentCard.options?.[correctIndex] ?? currentCard.options?.[0] ?? '';
    if (correctText && isAnswerMatch(answer, correctText)) {
      setScore((value) => value + 1);
    }
  };

  const isCorrect =
    deck.type === 'would_say'
      ? selected === String((card as WouldSayCard).correctIndex)
      : selected !== null && (() => {
          const currentCard = card as FalseFriendCard | NaturalCard | ContextCard | IdiomCard;
          const correctIndex = currentCard.correctIndex;
          const correctText = currentCard.options?.[correctIndex] ?? currentCard.options?.[0] ?? '';
          return correctText ? isAnswerMatch(selected, correctText) : false;
        })();

  const goNext = () => {
    if (currentIndex === deck.cards.length - 1) {
      const completedCorrect = selected && isCorrect ? 1 : 0;
      recordDeckCompletion({ correct: score + completedCorrect, attempted: deck.cards.length });
      setCompleted(true);
      return;
    }
    setCurrentIndex((value) => value + 1);
    setRevealed(false);
    setSelected(null);
  };

  if (completed) {
    return (
      <ResultScreen
        accuracy={Math.round((score / deck.cards.length) * 100)}
        mastered={score}
        favorite={deck.type === 'false_friend' ? 'actuellement' : deck.type === 'idiom' ? 'idiomatic instinct' : 'French instinct'}
        statsVariant="quiz"
        reviewCount={deck.cards.length}
        isPerfectScore={score === deck.cards.length}
        onContinue={() => router.push('/dashboard')}
        onReview={() => {
          setCurrentIndex(0);
          setRevealed(false);
          setSelected(null);
          setCompleted(false);
          setScore(0);
        }}
      />
    );
  }

  return (
    <div className="min-h-screen bg-cream text-ink transition-colors dark:bg-slate-950 dark:text-slate-100">
      <GameLayout title={mode === 'false_friend' ? 'False Friend Challenge' : mode === 'natural' ? 'Which Sounds More Natural?' : mode === 'idiom' ? 'Idiom Cards' : mode === 'would_say' ? 'Would a French Person Say This?' : 'Context Cards'} subtitle="AI-generated deck" progress={currentIndex + 1} total={deck.cards.length} onExit={() => setShowExitConfirm(true)}>
        <GameCardRenderer
          deckType={deck.type}
          card={card}
          selected={selected}
          revealed={revealed}
          onSelect={handleAnswer}
          onRetry={() => {
            setRevealed(false);
            setSelected(null);
          }}
          onContinue={goNext}
          isCorrect={isCorrect}
        />
      </GameLayout>
      {showExitConfirm ? (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/60 px-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-[2rem] border border-white/80 bg-white p-6 shadow-2xl dark:border-slate-700 dark:bg-slate-900">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">Leave this deck?</p>
            <h2 className="mt-3 text-2xl font-semibold">Your progress on this round won't be saved.</h2>
            <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">You can come back anytime to try the deck again.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <button type="button" onClick={() => router.push('/dashboard')} className="rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-white">Exit to dashboard</button>
              <button type="button" onClick={() => setShowExitConfirm(false)} className="rounded-full border border-slate-200 bg-white px-5 py-2.5 text-sm font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">Stay in deck</button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}

export default function PlayPage() {
  return (
    <Suspense fallback={<div className="flex min-h-screen items-center justify-center">Loading game…</div>}>
      <PlayContent />
    </Suspense>
  );
}