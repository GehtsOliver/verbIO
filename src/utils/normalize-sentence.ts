export function normalizeSentence(s: string): string {
  return s
    .replace(/[.,!?;:¿¡"""''«»\-—…()[\]{}]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();
}
