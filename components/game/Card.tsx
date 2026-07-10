import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

interface CardProps {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  accent?: string;
}

export function Card({ title, subtitle, children, accent = 'from-primary/10 to-accent/10' }: CardProps) {
  return (
    <motion.div
      layout
      whileHover={{ y: -4, scale: 1.01, rotate: -0.5 }}
      className={`rounded-[2rem] border border-white/80 bg-gradient-to-br ${accent} p-6 shadow-sm backdrop-blur dark:border-slate-700 dark:from-slate-900/90 dark:via-slate-900/95 dark:to-slate-900/90 dark:bg-slate-900/90 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]`}
    >
      <div className="mb-4 flex items-center justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500 dark:text-slate-400">{subtitle}</p>
          <h3 className="text-xl font-semibold">{title}</h3>
        </div>
        <div className="rounded-full bg-white/70 p-2 text-primary dark:bg-slate-800/80">
          <Sparkles size={16} />
        </div>
      </div>
      {children}
    </motion.div>
  );
}
