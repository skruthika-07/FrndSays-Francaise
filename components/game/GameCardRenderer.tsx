import { motion } from 'framer-motion';
import { CheckCircle2, XCircle, RotateCcw } from 'lucide-react';
import { Card } from '@/components/game/Card';
import { ExplanationPanel } from '@/components/game/ExplanationPanel';
import { OptionCard } from '@/components/game/OptionCard';
import type { ContextCard, FalseFriendCard, IdiomCard, NaturalCard, WouldSayCard } from '@/types/game';

interface GameCardRendererProps {
  deckType: string;
  card: FalseFriendCard | NaturalCard | IdiomCard | WouldSayCard | ContextCard;
  selected: string | null;
  revealed: boolean;
  onSelect: (answer: string) => void;
  onRetry: () => void;
  onContinue: () => void;
  isCorrect: boolean;
}

export function GameCardRenderer({ deckType, card, selected, revealed, onSelect, onRetry, onContinue, isCorrect }: GameCardRendererProps) {
  if (deckType === 'false_friend') {
    const falseFriendCard = card as FalseFriendCard;
    const correctAnswer = falseFriendCard.options[falseFriendCard.correctIndex];
    return (
      <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        <Card title={falseFriendCard.word} subtitle="Choose the meaning" accent="from-primary/10 via-white to-accent/10">
          <div className="space-y-3">
            {falseFriendCard.options.map((option) => {
              const isSelected = selected === option;
              const tone = revealed ? (option === correctAnswer ? 'success' : isSelected ? 'error' : 'default') : 'default';
              return <OptionCard key={option} label={option} selected={isSelected} tone={tone} onClick={() => onSelect(option)} />;
            })}
          </div>
          {selected ? (
            <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="mt-5 flex items-center gap-2 text-sm font-medium">
              {isCorrect ? <CheckCircle2 className="text-success" size={18} /> : <XCircle className="text-error" size={18} />}
              <span>{isCorrect ? 'Nice choice.' : 'That one needs a second look.'}</span>
            </motion.div>
          ) : null}
        </Card>
        <div className="space-y-4">
          <ExplanationPanel title="Example" body={falseFriendCard.example} />
          <ExplanationPanel title="Memory tip" body={falseFriendCard.memoryTip} footer={falseFriendCard.commonMistake} />
          {revealed ? (
            <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="rounded-[1.5rem] border border-success/20 bg-success/10 p-5">
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-600">Reveal</p>
                <span className="rounded-full bg-white/70 px-3 py-1 text-sm font-medium text-slate-600">{correctAnswer}</span>
              </div>
              <div className="mt-3 flex flex-wrap gap-3">
                <button onClick={onContinue} className="rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-white">Continue</button>
                <button onClick={onRetry} className="rounded-full border border-slate-200 bg-white px-5 py-2.5 text-sm font-medium text-slate-600">
                  <span className="inline-flex items-center gap-2"><RotateCcw size={16} /> Try again</span>
                </button>
              </div>
            </motion.div>
          ) : null}
        </div>
      </div>
    );
  }

  if (deckType === 'natural') {
    const naturalCard = card as NaturalCard;
    const correctAnswer = naturalCard.options[naturalCard.correctIndex];
    return (
      <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        <Card title="Which sounds more natural?" subtitle="Choose the better French" accent="from-primary/10 via-white to-accent/10">
          <p className="mb-4 rounded-2xl bg-white/70 p-4 text-lg font-medium dark:bg-slate-800/80">{naturalCard.prompt}</p>
          <div className="space-y-3">
            {naturalCard.options.map((option) => {
              const isSelected = selected === option;
              const tone = revealed ? (option === correctAnswer ? 'success' : isSelected ? 'error' : 'default') : 'default';
              return <OptionCard key={option} label={option} selected={isSelected} tone={tone} onClick={() => onSelect(option)} />;
            })}
          </div>
          {selected ? <p className="mt-4 text-sm text-slate-600 dark:text-slate-300">{isCorrect ? 'That sounds natural.' : 'A native would usually choose the other phrasing.'}</p> : null}
        </Card>
        <div className="space-y-4">
          <ExplanationPanel title="Why this is better" body={naturalCard.explanation} footer={naturalCard.whyNative} />
          {revealed ? (
            <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="rounded-[1.5rem] border border-success/20 bg-success/10 p-5">
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-600">Correct choice</p>
                <span className="rounded-full bg-white/70 px-3 py-1 text-sm font-medium text-slate-600">{correctAnswer}</span>
              </div>
              <div className="mt-3 flex flex-wrap gap-3">
                <button onClick={onContinue} className="rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-white">Continue</button>
                <button onClick={onRetry} className="rounded-full border border-slate-200 bg-white px-5 py-2.5 text-sm font-medium text-slate-600">Try again</button>
              </div>
            </motion.div>
          ) : null}
        </div>
      </div>
    );
  }

  if (deckType === 'idiom') {
    // REDESIGNED: fill-in-the-blank quiz — a French sentence with a blank,
    // 4 candidate idioms, pick the one that fits.
    const idiomCard = card as IdiomCard;
    const correctAnswer = idiomCard.options[idiomCard.correctIndex];
    return (
      <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        <Card title="Complete the sentence" subtitle="Choose the idiom that fits" accent="from-primary/10 via-white to-accent/10">
          <p className="mb-4 rounded-2xl bg-white/70 p-4 text-lg font-medium dark:bg-slate-800/80">{idiomCard.situation}</p>
          <div className="space-y-3">
            {idiomCard.options.map((option) => {
              const isSelected = selected === option;
              const tone = revealed ? (option === correctAnswer ? 'success' : isSelected ? 'error' : 'default') : 'default';
              return <OptionCard key={option} label={option} selected={isSelected} tone={tone} onClick={() => onSelect(option)} />;
            })}
          </div>
          {selected ? (
            <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="mt-5 flex items-center gap-2 text-sm font-medium">
              {isCorrect ? <CheckCircle2 className="text-success" size={18} /> : <XCircle className="text-error" size={18} />}
              <span>{isCorrect ? 'Exactly right.' : 'Not quite the right fit here.'}</span>
            </motion.div>
          ) : null}
        </Card>
        <div className="space-y-4">
          <ExplanationPanel title="Meaning" body={idiomCard.meaning} />
          <ExplanationPanel title="Literal translation" body={idiomCard.literalTranslation} />
          <ExplanationPanel title="Cultural note" body={idiomCard.culturalNote} />
          {revealed ? (
            <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="rounded-[1.5rem] border border-success/20 bg-success/10 p-5">
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-600">Best answer</p>
                <span className="rounded-full bg-white/70 px-3 py-1 text-sm font-medium text-slate-600">{correctAnswer}</span>
              </div>
              <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">{idiomCard.explanation}</p>
              <div className="mt-3 flex flex-wrap gap-3">
                <button onClick={onContinue} className="rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-white">Continue</button>
                <button onClick={onRetry} className="rounded-full border border-slate-200 bg-white px-5 py-2.5 text-sm font-medium text-slate-600">
                  <span className="inline-flex items-center gap-2"><RotateCcw size={16} /> Try again</span>
                </button>
              </div>
            </motion.div>
          ) : null}
        </div>
      </div>
    );
  }

  if (deckType === 'would_say') {
    // REDESIGNED: matches the actual WouldSayCard type — a situation, 4
    // French options, one correct, with per-option mistake reasons. This
    // replaces the old binary Yes/No UI which no longer matched the schema.
    const wouldSayCard = card as WouldSayCard;
    const correctAnswer = wouldSayCard.options[wouldSayCard.correctIndex];
    return (
      <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        <Card title="Would a French person say this?" subtitle="Choose the natural phrasing" accent="from-primary/10 via-white to-accent/10">
          <p className="mb-4 rounded-2xl bg-white/70 p-4 text-lg font-medium dark:bg-slate-800/80">{wouldSayCard.situation}</p>
          <div className="space-y-3">
            {wouldSayCard.options.map((option) => {
              const isSelected = selected === option;
              const tone = revealed ? (option === correctAnswer ? 'success' : isSelected ? 'error' : 'default') : 'default';
              return <OptionCard key={option} label={option} selected={isSelected} tone={tone} onClick={() => onSelect(option)} />;
            })}
          </div>
          {selected ? (
            <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="mt-5 flex items-center gap-2 text-sm font-medium">
              {isCorrect ? <CheckCircle2 className="text-success" size={18} /> : <XCircle className="text-error" size={18} />}
              <span>{isCorrect ? 'That’s what a French person would say.' : 'A native would usually choose a different option.'}</span>
            </motion.div>
          ) : null}
        </Card>
        <div className="space-y-4">
          <ExplanationPanel title="Why this is correct" body={wouldSayCard.explanation} />
          {revealed ? (
            <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="rounded-[1.5rem] border border-success/20 bg-success/10 p-5">
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-600">Correct choice</p>
                <span className="rounded-full bg-white/70 px-3 py-1 text-sm font-medium text-slate-600">{correctAnswer}</span>
              </div>
              {wouldSayCard.mistakeReasons?.length ? (
                <ul className="mt-3 space-y-1 text-sm text-slate-600 dark:text-slate-300">
                  {wouldSayCard.mistakeReasons.map((reason, index) =>
                    index !== wouldSayCard.correctIndex ? (
                      <li key={reason}>• {reason}</li>
                    ) : null
                  )}
                </ul>
              ) : null}
              <div className="mt-3 flex flex-wrap gap-3">
                <button onClick={onContinue} className="rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-white">Continue</button>
                <button onClick={onRetry} className="rounded-full border border-slate-200 bg-white px-5 py-2.5 text-sm font-medium text-slate-600">Try again</button>
              </div>
            </motion.div>
          ) : null}
        </div>
      </div>
    );
  }

  const contextCard = card as ContextCard;
  const correctAnswer = contextCard.options[contextCard.correctIndex];
  return (
    <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
      <Card title="Choose the best response" subtitle="Context card" accent="from-primary/10 via-white to-accent/10">
        <p className="mb-4 rounded-2xl bg-white/70 p-4 text-lg font-medium dark:bg-slate-800/80">{contextCard.situation}</p>
        <div className="space-y-3">
          {contextCard.options.map((option) => {
            const isSelected = selected === option;
            const tone = revealed ? (option === correctAnswer ? 'success' : isSelected ? 'error' : 'default') : 'default';
            return <OptionCard key={option} label={option} selected={isSelected} tone={tone} onClick={() => onSelect(option)} />;
          })}
        </div>
      </Card>
      <div className="space-y-4">
        <ExplanationPanel title="Why this works" body={contextCard.explanation} />
        {revealed ? (
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="rounded-[1.5rem] border border-success/20 bg-success/10 p-5">
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-600">Best answer</p>
              <span className="rounded-full bg-white/70 px-3 py-1 text-sm font-medium text-slate-600">{correctAnswer}</span>
            </div>
            <div className="mt-3 flex flex-wrap gap-3">
              <button onClick={onContinue} className="rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-white">Continue</button>
              <button onClick={onRetry} className="rounded-full border border-slate-200 bg-white px-5 py-2.5 text-sm font-medium text-slate-600">Try again</button>
            </div>
          </motion.div>
        ) : null}
      </div>
    </div>
  );
}