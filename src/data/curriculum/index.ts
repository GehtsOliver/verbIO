import { PracticeLanguage, LevelDefinition } from '../../types';
import { spanishCurriculum } from './spanish';

const curriculumByLanguage: Partial<Record<PracticeLanguage, LevelDefinition[]>> = {
  es: spanishCurriculum,
};

// Lazy-load French and German when available
try {
  const frMod = require('./french');
  curriculumByLanguage.fr = frMod.frenchCurriculum;
} catch {}

try {
  const deMod = require('./german');
  curriculumByLanguage.de = deMod.germanCurriculum;
} catch {}

try {
  const enMod = require('./english');
  curriculumByLanguage.en = enMod.englishCurriculum;
} catch {}

export function getCurriculumForLanguage(lang: PracticeLanguage): LevelDefinition[] {
  return curriculumByLanguage[lang] ?? [];
}

export function getLessonsForLevel(lang: PracticeLanguage, level: string): LevelDefinition | undefined {
  const curriculum = getCurriculumForLanguage(lang);
  return curriculum.find((l) => l.level === level);
}
