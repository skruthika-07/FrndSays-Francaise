'use client';

import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Trophy } from 'lucide-react';

interface ResultScreenProps {
  accuracy: number;
  mastered: number;
  favorite: string;
  statsVariant?: 'quiz' | 'learning';
  reviewCount?: number;
  isPerfectScore?: boolean;
  onContinue: () => void;
  onReview?: () => void;
}

const CONFETTI_COLORS = ['#4A78FF', '#FFD166', '#8DD3A7', '#E76F6F', '#FFFFFF'];

function Confetti() {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(query.matches);
  }, []);

  const pieces = useMemo(() => {
    if (reducedMotion) return [];
    return Array.from({ length: 60 }).map((_, index) => ({
      id: index,
      left: Math.random() * 100,
      color: CONFETTI_COLORS[index % CONFETTI_COLORS.length],
      size: 6 + Math.random() * 6,
      delay: Math.random() * 0.4,
      duration: 2.2 + Math.random() * 1.2,
      rotate: Math.random() * 360,
      drift: (Math.random() - 0.5) * 120,
    }));
  }, [reducedMotion]);

  if (reducedMotion || pieces.length === 0) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[70] overflow-hidden">
      {pieces.map((piece) => (
        <motion.span
          key={piece.id}
          initial={{ y: -40, x: `${piece.left}vw`, opacity: 1, rotate: 0 }}
          animate={{ y: '110vh', x: `calc(${piece.left}vw + ${piece.drift}px)`, opacity: 0, rotate: piece.rotate }}
          transition={{ duration: piece.duration, delay: piece.delay, ease: 'easeIn' }}
          style={{
            position: 'absolute',
            top: 0,
            width: piece.size,
            height: piece.size * 0.4,
            backgroundColor: piece.color,
            borderRadius: 2,
          }}
        />
      ))}
    </div>
  );
}

export function ResultScreen({ accuracy, mastered, favorite, statsVariant = 'quiz', reviewCount = 0, isPerfectScore = false, onContinue, onReview }: ResultScreenProps) {
  const isLearning = statsVariant === 'learning';
  return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="mx-auto flex min-h-[70vh] max-w-3xl flex-col justify-center rounded-[2rem] border border-white/80 bg-white/80 p-8 shadow-luxe backdrop-blur dark:border-slate-700 dark:bg-slate-900/80">
      {isPerfectScore ? <Confetti /> : null}
      <div className="mb-6 flex items-center gap-3 text-primary">
        <div className="rounded-full bg-primary/10 p-3">
          <Sparkles size={20} />
        </div>
        <p className="text-sm font-semibold uppercase tracking-[0.3em]">Deck complete</p>
      </div>
      <h2 className="text-4xl font-semibold">{isPerfectScore ? '🎉 Perfect Deck!' : '✨ Deck Complete'}</h2>
      <p className="mt-3 max-w-2xl text-lg text-slate-600 dark:text-slate-300">
        {isPerfectScore ? 'Every single card, nailed. That’s a flawless round.' : 'You’ve turned a set of challenging cards into confident recall. The next deck is waiting.'}
      </p>
      <div className={`mt-8 grid gap-4 ${isLearning ? 'md:grid-cols-2' : 'md:grid-cols-3'}`}>
        {!isLearning ? (
          <div className="rounded-[1.5rem] border border-slate-200 bg-cream/80 p-5 dark:border-slate-700 dark:bg-slate-800/80">
            <p className="text-sm text-slate-500 dark:text-slate-400">Accuracy</p>
            <p className="mt-2 text-3xl font-semibold">{accuracy}%</p>
          </div>
        ) : null}
        <div className="rounded-[1.5rem] border border-slate-200 bg-cream/80 p-5 dark:border-slate-700 dark:bg-slate-800/80">
          <p className="text-sm text-slate-500 dark:text-slate-400">{isLearning ? 'Idioms reviewed' : 'Cards mastered'}</p>
          <p className="mt-2 text-3xl font-semibold">{isLearning ? reviewCount : mastered}</p>
        </div>
        <div className="rounded-[1.5rem] border border-slate-200 bg-cream/80 p-5 dark:border-slate-700 dark:bg-slate-800/80">
          <p className="text-sm text-slate-500 dark:text-slate-400">Favorite card</p>
          <p className="mt-2 text-lg font-semibold">{favorite}</p>
        </div>
      </div>
      <div className="mt-8 flex flex-wrap gap-3">
        <button onClick={onContinue} className="rounded-full bg-primary px-6 py-3 text-white shadow-luxe">Continue Learning</button>
        <button onClick={onReview} className="rounded-full border border-slate-200 bg-white px-6 py-3 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">Review Deck</button>
      </div>
      <div className="mt-8 flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
        <Trophy size={16} className="text-accent" />
        <span>Every completed deck adds a new collectible to your vocabulary collection.</span>
      </div>
    </motion.div>
  );
}