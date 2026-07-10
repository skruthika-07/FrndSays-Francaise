import { motion } from 'framer-motion';
import { ChevronRight, X } from 'lucide-react';
import { ProgressBar } from './ProgressBar';

interface GameLayoutProps {
  title: string;
  subtitle: string;
  progress: number;
  total: number;
  onExit?: () => void;
  children: React.ReactNode;
}

export function GameLayout({ title, subtitle, progress, total, onExit, children }: GameLayoutProps) {
  return (
    <div className="mx-auto flex min-h-screen max-w-5xl flex-col gap-6 px-4 py-8 sm:px-6 lg:px-8">
      <div className="rounded-[2rem] border border-white/80 bg-white/70 p-6 shadow-sm backdrop-blur dark:border-slate-700 dark:bg-slate-900/80">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">{subtitle}</p>
            <h1 className="text-3xl font-semibold">{title}</h1>
          </div>
          {onExit ? (
            <button type="button" onClick={onExit} className="rounded-full border border-slate-200 bg-white/80 p-2 text-slate-600 transition hover:bg-white dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200" aria-label="Exit deck">
              <X size={18} />
            </button>
          ) : null}
          <div className="flex items-center gap-3 rounded-full border border-slate-200 bg-white/80 px-3 py-2 dark:border-slate-700 dark:bg-slate-800/80">
            <span className="text-sm text-slate-500 dark:text-slate-400">Deck progress</span>
            <ProgressBar value={progress} max={total} />
            <ChevronRight size={16} className="text-slate-400" />
          </div>
        </div>
      </div>
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="flex-1">
        {children}
      </motion.div>
    </div>
  );
}
