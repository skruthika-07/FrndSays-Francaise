export interface DailyProgress {
  date: string;
  correct: number;
  attempted: number;
  percentage: number;
}

const STORAGE_KEY = 'frndsays-daily-progress';
const PROGRESS_EVENT = 'frndsays-progress-updated';

function getTodayKey() {
  return new Date().toISOString().slice(0, 10);
}

function readProgress(): DailyProgress {
  if (typeof window === 'undefined') {
    return { date: getTodayKey(), correct: 0, attempted: 0, percentage: 0 };
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return { date: getTodayKey(), correct: 0, attempted: 0, percentage: 0 };
    }

    const parsed = JSON.parse(raw) as Partial<DailyProgress>;
    const today = getTodayKey();
    if (parsed.date !== today) {
      return { date: today, correct: 0, attempted: 0, percentage: 0 };
    }

    const attempted = Number(parsed.attempted ?? 0);
    const correct = Number(parsed.correct ?? 0);
    return {
      date: today,
      correct,
      attempted,
      percentage: attempted > 0 ? Math.round((correct / attempted) * 100) : 0,
    };
  } catch {
    return { date: getTodayKey(), correct: 0, attempted: 0, percentage: 0 };
  }
}

function writeProgress(progress: DailyProgress) {
  if (typeof window === 'undefined') {
    return progress;
  }

  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  window.dispatchEvent(new Event(PROGRESS_EVENT));
  return progress;
}

export function getTodayProgress() {
  return readProgress();
}

export function subscribeToProgress(listener: (progress: DailyProgress) => void) {
  if (typeof window === 'undefined') {
    return () => undefined;
  }

  const handleUpdate = () => listener(readProgress());
  window.addEventListener(PROGRESS_EVENT, handleUpdate);
  window.addEventListener('storage', handleUpdate);

  return () => {
    window.removeEventListener(PROGRESS_EVENT, handleUpdate);
    window.removeEventListener('storage', handleUpdate);
  };
}

export function recordDeckCompletion({ correct, attempted }: { correct: number; attempted: number }) {
  const today = getTodayKey();
  const current = readProgress();
  const nextProgress: DailyProgress = {
    date: today,
    correct: current.date === today ? current.correct + correct : correct,
    attempted: current.date === today ? current.attempted + attempted : attempted,
    percentage: 0,
  };

  nextProgress.percentage = nextProgress.attempted > 0 ? Math.round((nextProgress.correct / nextProgress.attempted) * 100) : 0;
  return writeProgress(nextProgress);
}
