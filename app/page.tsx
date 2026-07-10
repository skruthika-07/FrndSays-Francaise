'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Sparkles, Brain, Trophy, BookOpen, Compass, MessageCircleMore } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { ThemeToggle } from '@/components/ThemeToggle';
import { getTodayProgress, subscribeToProgress } from '@/lib/progress/progressStore';

const decks = [
  { id: 'false-friend', name: 'False Friend Challenge', blurb: 'Spot the deceptive cognates that fool many learners.' },
  { id: 'natural', name: 'Which Sounds More Natural?', blurb: 'Choose the French phrasing that feels native.' },
  { id: 'idioms', name: 'Idiom Cards', blurb: 'Collect the phrases that make your French sound alive.' },
  { id: 'would-a-french-person', name: 'Would a French Person Say This?', blurb: 'Train your instincts for natural usage.' },
  { id: 'context', name: 'Context Cards', blurb: 'Match the right response to real-world situations.' },
];

export default function Home() {
  const router = useRouter();
  const [activeDeck, setActiveDeck] = useState<string | null>(null);
  const [progress, setProgress] = useState({ date: '', correct: 0, attempted: 0, percentage: 0 });

  useEffect(() => {
    setProgress(getTodayProgress());
    return subscribeToProgress(setProgress);
  }, []);

  return (
    <main className="min-h-screen bg-cream text-ink transition-colors dark:bg-slate-950 dark:text-slate-100">
      <section className="mx-auto flex max-w-7xl flex-col gap-16 px-6 py-16 lg:px-8">
        <nav className="flex items-center justify-between rounded-full border border-white/70 bg-white/70 px-5 py-3 shadow-sm backdrop-blur dark:border-slate-700 dark:bg-slate-900/80">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-white">
              <Sparkles size={18} />
            </div>
            <div>
              <p className="text-lg font-semibold">FrndSays Française</p>
              <p className="text-sm text-slate-500">DELF A2/B1 vocabulary cards</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <button type="button" onClick={() => router.push('/dashboard')} className="rounded-full border border-primary/20 bg-primary/10 px-4 py-2 text-sm font-medium text-primary dark:border-primary/40 dark:bg-primary/20">
              Start Playing
            </button>
          </div>
        </nav>

        <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-accent/60 bg-white/70 px-3 py-2 text-sm text-slate-600 shadow-sm dark:border-accent/40 dark:bg-slate-900/80 dark:text-slate-300">
              <Brain size={16} className="text-primary" />
              Premium AI deck generator for confident French learners
            </div>
            <h1 className="text-5xl font-semibold leading-tight sm:text-6xl">Learn French. One Card at a Time.</h1>
            <p className="max-w-2xl text-lg text-slate-600 dark:text-slate-300">
              A tactile, premium vocabulary experience that feels like collecting beautiful cards while mastering the language that matters in real life.
            </p>
            <div className="flex flex-wrap gap-3">
              <button type="button" onClick={() => router.push('/dashboard')} className="rounded-full bg-primary px-6 py-3 text-white shadow-luxe transition hover:-translate-y-1">Start Playing</button>
              <button type="button" onClick={() => router.push('/dashboard')} className="rounded-full border border-slate-200 bg-white/80 px-6 py-3 text-slate-700 dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-200">Explore Decks</button>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              {[
                { label: 'Today’s Progress', value: `${progress.percentage}%` },
                { label: 'Vocabulary Collection', value: '126 cards' },
                { label: 'Daily Deck', value: '10 fresh' },
              ].map((item) => (
                <div key={item.label} className="rounded-3xl border border-white/70 bg-white/70 p-4 shadow-sm backdrop-blur dark:border-slate-700 dark:bg-slate-900/80">
                  <p className="text-sm text-slate-500 dark:text-slate-400">{item.label}</p>
                  <p className="mt-2 text-xl font-semibold">{item.value}</p>
                </div>
              ))}
            </div>
          </div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="rounded-[2rem] border border-white/80 bg-white/80 p-6 shadow-luxe backdrop-blur-xl dark:border-slate-700 dark:bg-slate-900/80">
            <div className="rounded-[1.5rem] border border-primary/10 bg-gradient-to-br from-primary/10 via-white to-accent/20 p-5 dark:from-primary/20 dark:via-slate-900 dark:to-accent/10">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-500 dark:text-slate-400">Featured deck</p>
                  <h2 className="text-2xl font-semibold">False Friend Challenge</h2>
                </div>
                <div className="rounded-full bg-accent/40 p-2 text-amber-700">
                  <Compass size={18} />
                </div>
              </div>
              <div className="space-y-3">
                {['actuellement', 'sensible', 'librairie', 'attendre'].map((word) => (
                  <div key={word} className="flex items-center justify-between rounded-2xl bg-white/80 px-4 py-3 shadow-sm dark:bg-slate-800/80">
                    <div>
                      <p className="font-medium">{word}</p>
                      <p className="text-sm text-slate-500">DELF A2/B1</p>
                    </div>
                    <div className="flex items-center gap-2 text-primary">
                      <Sparkles size={16} />
                      <span className="text-sm font-medium">New</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-20 lg:px-8">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">Collectible decks</p>
            <h2 className="text-3xl font-semibold">Five elegant card decks</h2>
          </div>
          <div className="rounded-full border border-primary/20 bg-white/80 px-4 py-2 text-sm text-slate-600 dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-300">Hover to preview • Click to play</div>
        </div>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {decks.map((deck, index) => (
            <motion.button
              key={deck.id}
              whileHover={{ y: -6, rotate: -1 + index * 0.3, scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => {
                const mode = deck.id === 'false-friend' ? 'false_friend' : deck.id === 'natural' ? 'natural' : deck.id === 'idioms' ? 'idiom' : deck.id === 'would-a-french-person' ? 'would_say' : 'context';
                router.push(`/play?mode=${mode}`);
              }}
              className="group relative overflow-hidden rounded-[2rem] border border-white/80 bg-white/80 p-6 text-left shadow-sm transition hover:shadow-luxe dark:border-slate-700 dark:bg-slate-900/80"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/10" />
              <div className="relative space-y-4">
                <div className="flex items-start justify-between">
                  <div className="rounded-full bg-primary/10 p-2 text-primary">
                    <BookOpen size={18} />
                  </div>
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium uppercase tracking-[0.2em] text-slate-500 dark:bg-slate-800 dark:text-slate-400">
                    Deck {index + 1}
                  </span>
                </div>
                <div>
                  <h3 className="text-xl font-semibold">{deck.name}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{deck.blurb}</p>
                </div>
                <div className="flex items-center justify-between text-sm text-slate-500">
                  <span>10 cards</span>
                  <span className="flex items-center gap-2 text-primary dark:text-sky-300">
                    Play <ArrowRight size={16} />
                  </span>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </section>

      <AnimatePresence>
        {activeDeck ? (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 px-4 backdrop-blur-sm">
            <motion.div initial={{ y: 24, opacity: 0, scale: 0.96 }} animate={{ y: 0, opacity: 1, scale: 1 }} exit={{ y: 24, opacity: 0, scale: 0.96 }} className="w-full max-w-2xl rounded-[2rem] border border-white/70 bg-white p-8 shadow-2xl dark:border-slate-700 dark:bg-slate-900">
              <div className="mb-5 flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">Now playing</p>
                  <h3 className="text-2xl font-semibold">{decks.find((deck) => deck.id === activeDeck)?.name}</h3>
                </div>
                <button onClick={() => setActiveDeck(null)} className="rounded-full bg-slate-100 px-4 py-2 text-sm text-slate-600 dark:bg-slate-800 dark:text-slate-300">Close</button>
              </div>
              <div className="rounded-[1.5rem] border border-primary/10 bg-gradient-to-br from-primary/8 to-accent/20 p-6 dark:border-primary/20 dark:from-primary/20 dark:to-accent/10">
                <div className="flex items-center gap-3 text-primary">
                  <MessageCircleMore size={18} />
                  <p className="font-medium">This deck is ready for the universal card engine and AI-generated rounds.</p>
                </div>
                <div className="mt-6 flex items-center gap-3 rounded-2xl bg-white/80 p-4 dark:bg-slate-800/80">
                  <Trophy size={18} className="text-accent" />
                  <p className="text-sm text-slate-600 dark:text-slate-300">Your first completed deck unlocks a premium result screen with mastery insights.</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </main>
  );
}
