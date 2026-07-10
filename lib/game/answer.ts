export function normalizeAnswerText(value: string | null | undefined) {
  if (!value) {
    return '';
  }

  return value
    .trim()
    .toLowerCase()
    .replace(/[.,!?;:()"'“”‘’\-–—]/g, '')
    .replace(/\s+/g, ' ');
}

export function isAnswerMatch(selected: string | null | undefined, correct: string | null | undefined) {
  return normalizeAnswerText(selected) === normalizeAnswerText(correct);
}
