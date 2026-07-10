interface ExplanationPanelProps {
  title: string;
  body: string;
  footer?: string;
}

export function ExplanationPanel({ title, body, footer }: ExplanationPanelProps) {
  return (
    <div className="rounded-[1.5rem] border border-primary/10 bg-white/80 p-4 shadow-sm dark:border-slate-700 dark:bg-slate-900/80">
      <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">{title}</p>
      <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{body}</p>
      {footer ? <p className="mt-3 text-sm font-medium text-slate-500 dark:text-slate-400">{footer}</p> : null}
    </div>
  );
}
