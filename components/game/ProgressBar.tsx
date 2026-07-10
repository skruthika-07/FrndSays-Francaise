interface ProgressBarProps {
  value: number;
  max: number;
}

export function ProgressBar({ value, max }: ProgressBarProps) {
  const filled = Math.max(0, Math.min(10, Math.round((value / max) * 10)));
  const blocks = Array.from({ length: 10 }, (_, index) => index < filled);

  return (
    <div className="flex items-center gap-1 rounded-full border border-slate-200 bg-white/80 px-3 py-2 shadow-sm">
      {blocks.map((block, index) => (
        <span
          key={`${block}-${index}`}
          className={`h-2.5 w-2.5 rounded-full ${block ? 'bg-primary' : 'bg-slate-200'}`}
        />
      ))}
    </div>
  );
}
