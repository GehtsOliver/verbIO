import { PracticeLanguage } from '../../types';
import { DiagnosticItem } from '../../types/diagnostic';
import { spanishDiagnosticItems } from './spanish';

const itemsByLanguage: Record<PracticeLanguage, () => DiagnosticItem[]> = {
  es: () => spanishDiagnosticItems,
  fr: () => require('./french').frenchDiagnosticItems,
  de: () => require('./german').germanDiagnosticItems,
  en: () => require('./english').englishDiagnosticItems,
};

export function getDiagnosticItems(lang: PracticeLanguage): DiagnosticItem[] {
  return itemsByLanguage[lang]();
}
