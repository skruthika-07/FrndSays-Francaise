'use client';

import { ArrowRight, BookOpen, Brain, Sparkles } from 'lucide-react';
import { useRouter } from 'next/navigation';

const decks = [
  { id: 'false_friend', name: 'False Friend Challenge', blurb: 'Spot the deceptive cognates that fool many learners.' },
  { id: 'natural', name: 'Which Sounds More Natural?', blurb: 'Choose the French phrasing that feels native.' },
  { id: 'idiom', name: 'Idiom Cards', blurb: 'Collect the phrases that make your French sound alive.' },
  { id: 'would_say', name: 'Would a French Person Say This?', blurb: 'Train your instincts for natural usage.' },
  { id: 'context', name: 'Context Cards', blurb: 'Match the right response to real-world situations.' },
];

export default function DashboardPage() {
  const router = useRouter();

  return (
    <main className="min-h-screen bg-cream px-6 py-16 text-ink transition-colors dark:bg-slate-950 dark:text-slate-100 lg:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-10">
        <div className="rounded-[2rem] border border-white/80 bg-white/80 p-8 shadow-luxe backdrop-blur dark:border-slate-700 dark:bg-slate-900/80">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">Deck selection</p>
              <h1 className="mt-2 text-3xl font-semibold sm:text-4xl">Pick a deck and keep your streak alive.</h1>
              <p className="mt-3 max-w-2xl text-slate-600 dark:text-slate-300">Browse the curated decks, jump back into a favorite, or start a fresh round with AI-generated cards.</p>
            </div>
            <button type="button" onClick={() => router.push('/')} className="rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">Back home</button>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {decks.map((deck) => (
            <button key={deck.id} type="button" onClick={() => router.push(`/play?mode=${deck.id}`)} className="group rounded-[2rem] border border-white/80 bg-white/80 p-6 text-left shadow-sm transition hover:-translate-y-1 hover:shadow-luxe dark:border-slate-700 dark:bg-slate-900/80">
              <div className="flex items-start justify-between gap-3">
                <div className="rounded-full bg-primary/10 p-2 text-primary">
                  <BookOpen size={18} />
                </div>
                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium uppercase tracking-[0.2em] text-slate-500 dark:bg-slate-800 dark:text-slate-400">10 cards</span>
              </div>
              <div className="mt-6">
                <h2 className="text-xl font-semibold">{deck.name}</h2>
                <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{deck.blurb}</p>
              </div>
              <div className="mt-6 flex items-center justify-between text-sm text-slate-500">
                <span className="inline-flex items-center gap-2"><Brain size={16} /> AI guided</span>
                <span className="flex items-center gap-2 text-primary dark:text-sky-300">Start <ArrowRight size={16} /></span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </main>
  );
}
