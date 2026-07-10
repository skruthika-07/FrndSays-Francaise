interface OptionCardProps {
  label: React.ReactNode;
  selected?: boolean;
  onClick?: () => void;
  tone?: 'default' | 'success' | 'error';
}

export function OptionCard({ label, selected, onClick, tone = 'default' }: OptionCardProps) {
  const toneClasses = {
    default: 'border-slate-200 bg-white text-slate-700 hover:border-primary/30 hover:bg-primary/5 dark:border-slate-700 dark:bg-slate-800/90 dark:text-slate-100 dark:hover:border-primary/40 dark:hover:bg-primary/10',
    success: 'border-success/50 bg-success/20 text-slate-800 shadow-[0_0_0_1px_rgba(141,211,167,0.4)] dark:border-success/60 dark:bg-success/25 dark:text-slate-50',
    error: 'border-error/50 bg-error/20 text-slate-800 shadow-[0_0_0_1px_rgba(231,111,111,0.4)] dark:border-error/60 dark:bg-error/25 dark:text-slate-50',
  };

  return (
    <button
      onClick={onClick}
      className={`w-full rounded-2xl border px-4 py-3 text-left text-sm font-medium transition ${toneClasses[tone]} ${selected ? 'ring-2 ring-primary/20' : ''}`}
    >
      {label}
    </button>
  );
}
