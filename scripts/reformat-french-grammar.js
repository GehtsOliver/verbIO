const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '..', 'src', 'data', 'grammar', 'french.ts');
let content = fs.readFileSync(filePath, 'utf8');

function formatRuleString(text, lang) {
  let r = text;

  // === LINE BREAKS before key structural markers ===

  // Signal words
  r = r.replace(/\. (Signal words?:)/g, '.\\n$1');
  r = r.replace(/\. (Signalwörter:)/g, '.\\n$1');
  r = r.replace(/\. (Indicadores:)/g, '.\\n$1');
  r = r.replace(/\. (Mots-clés\s*:)/g, '.\\n$1');

  // Common mistake
  r = r.replace(/\. (Common mistakes?:)/g, '.\\n$1');
  r = r.replace(/\. (Häufiger Fehler:)/g, '.\\n$1');
  r = r.replace(/\. (Error frecuente:)/g, '.\\n$1');
  r = r.replace(/\. (Erreur courante\s*:)/g, '.\\n$1');

  // Note
  r = r.replace(/\. (Note:)/g, '.\\n$1');
  r = r.replace(/\. (Note the)/g, '.\\n$1');
  r = r.replace(/\. (Hinweis:)/g, '.\\n$1');
  r = r.replace(/\. (Nota:)/g, '.\\n$1');
  r = r.replace(/\. (Nota la)/g, '.\\n$1');
  r = r.replace(/\. (Beachte die)/g, '.\\n$1');
  r = r.replace(/\. (Beachte:)/g, '.\\n$1');

  // À noter
  r = r.replace(/\. (À noter\s*:)/g, '.\\n$1');
  r = r.replace(/\. (À noter l)/g, '.\\n$1');

  // Warning/Achtung/Atención/Attention
  r = r.replace(/\. (Warning:)/g, '.\\n$1');
  r = r.replace(/\. (Achtung:)/g, '.\\n$1');
  r = r.replace(/\. (Atención:)/g, '.\\n$1');
  r = r.replace(/\. (Attention\s*:)/g, '.\\n$1');

  // Important
  r = r.replace(/\. (Important:)/g, '.\\n$1');
  r = r.replace(/\. (Wichtig:)/g, '.\\n$1');
  r = r.replace(/\. (Importante:)/g, '.\\n$1');

  // Key rule/pattern/difference/test
  r = r.replace(/\. (Key (?:rule|difference|pattern|test):)/gi, '.\\n$1');
  r = r.replace(/\. (Schlüsselregel:)/g, '.\\n$1');
  r = r.replace(/\. (Schlüsselmuster:)/g, '.\\n$1');
  r = r.replace(/\. (Regla clave:)/g, '.\\n$1');
  r = r.replace(/\. (Règle clé\s*:)/g, '.\\n$1');
  r = r.replace(/\. (Patrón clave:)/g, '.\\n$1');
  r = r.replace(/\. (Diferencia clave)/g, '.\\n$1');
  r = r.replace(/\. (Différence clé)/g, '.\\n$1');
  r = r.replace(/\. (Wichtiger Unterschied)/g, '.\\n$1');
  r = r.replace(/\. (Critical pattern:)/g, '.\\n$1');
  r = r.replace(/\. (Schéma (?:clé|critique|typique)\s*:)/g, '.\\n$1');
  r = r.replace(/\. (Typical pattern:)/g, '.\\n$1');
  r = r.replace(/\. (Patrón típico:)/g, '.\\n$1');
  r = r.replace(/\. (Typisches Muster:)/g, '.\\n$1');

  // Uses
  r = r.replace(/\. (Uses:)/g, '.\\n$1');
  r = r.replace(/\. (Emplois?\s*:)/g, '.\\n$1');
  r = r.replace(/\. (Usos:)/g, '.\\n$1');
  r = r.replace(/\. (Verwendung:)/g, '.\\n$1');
  r = r.replace(/\. (Main uses:)/g, '.\\n$1');
  r = r.replace(/\. (Usos principales:)/g, '.\\n$1');
  r = r.replace(/\. (Emplois principaux\s*:)/g, '.\\n$1');
  r = r.replace(/\. (Hauptverwendungen:)/g, '.\\n$1');

  // Formation
  r = r.replace(/\. (Formation\s*:)/g, '.\\n$1');
  r = r.replace(/\. (Formación:)/g, '.\\n$1');
  r = r.replace(/\. (Bildung:)/g, '.\\n$1');

  // Three key rules / irregular forms
  r = r.replace(/\. (Three (?:key )?(?:rules?|irregular))/g, '.\\n$1');
  r = r.replace(/\. (Tres (?:reglas clave|imperativos))/g, '.\\n$1');
  r = r.replace(/\. (Drei (?:Schlüsselregeln|wichtige))/g, '.\\n$1');
  r = r.replace(/\. (Trois (?:règles clés|formes? irrégulières?|impératifs? irréguliers?))/g, '.\\n$1');
  r = r.replace(/\. (Deux formes? irrégulières?)/g, '.\\n$1');
  r = r.replace(/\. (Zwei wichtige)/g, '.\\n$1');
  r = r.replace(/\. (Two important)/g, '.\\n$1');
  r = r.replace(/\. (Dos formas? irregulares?)/g, '.\\n$1');

  // Common verbs
  r = r.replace(/\. (Common verbs:)/g, '.\\n$1');
  r = r.replace(/\. (Verbos frecuentes:)/g, '.\\n$1');
  r = r.replace(/\. (Verbes courants\s*:)/g, '.\\n$1');
  r = r.replace(/\. (Häufige Verben:)/g, '.\\n$1');

  // Other important pairs
  r = r.replace(/\. (Other important)/g, '.\\n$1');
  r = r.replace(/\. (Otros pares importantes)/g, '.\\n$1');
  r = r.replace(/\. (Autres paires importantes)/g, '.\\n$1');
  r = r.replace(/\. (Weitere wichtige)/g, '.\\n$1');

  // Verbs taking COI
  r = r.replace(/\. (Verbs taking)/g, '.\\n$1');
  r = r.replace(/\. (Verbos con COI)/g, '.\\n$1');
  r = r.replace(/\. (Verben mit COI)/g, '.\\n$1');

  // Register choice
  r = r.replace(/\. (Register choice)/g, '.\\n$1');
  r = r.replace(/\. (Die Registerwahl)/g, '.\\n$1');
  r = r.replace(/\. (La elección de registro)/g, '.\\n$1');
  r = r.replace(/\. (Le choix du registre)/g, '.\\n$1');

  // In spoken French
  r = r.replace(/\. (In spoken French)/g, '.\\n$1');
  r = r.replace(/\. (En francés hablado)/g, '.\\n$1');
  r = r.replace(/\. (Im gesprochenen)/g, '.\\n$1');

  // In negative sentences
  r = r.replace(/\. (In negative sentences)/g, '.\\n$1');
  r = r.replace(/\. (En frases negativas)/g, '.\\n$1');
  r = r.replace(/\. (À la forme négative)/g, '.\\n$1');
  r = r.replace(/\. (In der Verneinung)/g, '.\\n$1');

  // Negative imperative
  r = r.replace(/\. (Negative imperative:)/g, '.\\n$1');
  r = r.replace(/\. (Imperativo negativo:)/g, '.\\n$1');
  r = r.replace(/\. (Impératif négatif\s*:)/g, '.\\n$1');
  r = r.replace(/\. (Verneinter Imperativ:)/g, '.\\n$1');

  // In compound tenses
  r = r.replace(/\. (In compound tenses)/g, '.\\n$1');
  r = r.replace(/\. (En tiempos compuestos)/g, '.\\n$1');
  r = r.replace(/\. (Aux temps composés)/g, '.\\n$1');
  r = r.replace(/\. (In zusammengesetzten Zeiten)/g, '.\\n$1');

  // With être
  r = r.replace(/\. (With être)/g, '.\\n$1');
  r = r.replace(/\. (Con (?:être|verbos être))/g, '.\\n$1');
  r = r.replace(/\. (Avec être)/g, '.\\n$1');
  r = r.replace(/\. (Bei être)/g, '.\\n$1');

  // With avoir
  r = r.replace(/\. (With avoir)/g, '.\\n$1');
  r = r.replace(/\. (Con avoir)/g, '.\\n$1');
  r = r.replace(/\. (Avec avoir)/g, '.\\n$1');
  r = r.replace(/\. (Bei avoir)/g, '.\\n$1');

  // Unlike English / Contrairement / A diferencia / Anders als
  r = r.replace(/\. (Unlike (?:English|Spanish|German))/g, '.\\n$1');
  r = r.replace(/\. (A diferencia del)/g, '.\\n$1');
  r = r.replace(/\. (Contrairement à)/g, '.\\n$1');
  r = r.replace(/\. (Anders als im)/g, '.\\n$1');

  // Quick conjugation / Focus on
  r = r.replace(/\. (Quick conjugation)/g, '.\\n$1');
  r = r.replace(/\. (La conjugación rápida)/g, '.\\n$1');
  r = r.replace(/\. (La conjugaison rapide)/g, '.\\n$1');
  r = r.replace(/\. (Schnelles Konjugieren)/g, '.\\n$1');
  r = r.replace(/\. (Focus on)/g, '.\\n$1');
  r = r.replace(/\. (Céntrate en)/g, '.\\n$1');
  r = r.replace(/\. (Concentrez-vous)/g, '.\\n$1');
  r = r.replace(/\. (Fokus auf)/g, '.\\n$1');

  // Topics include / Goal
  r = r.replace(/\. (Topics? include:?)/g, '.\\n$1');
  r = r.replace(/\. (Los temas incluyen)/g, '.\\n$1');
  r = r.replace(/\. (Les sujets incluent)/g, '.\\n$1');
  r = r.replace(/\. (The goal is)/g, '.\\n$1');
  r = r.replace(/\. (El objetivo es)/g, '.\\n$1');
  r = r.replace(/\. (Ziel ist)/g, '.\\n$1');

  // Rarely need / Recognizing / Modern French
  r = r.replace(/\. (You rarely need)/g, '.\\n$1');
  r = r.replace(/\. (You need to recognize)/g, '.\\n$1');
  r = r.replace(/\. (Raramente hay)/g, '.\\n$1');
  r = r.replace(/\. (On a rarement)/g, '.\\n$1');
  r = r.replace(/\. (Man muss es selten)/g, '.\\n$1');
  r = r.replace(/\. (Recognizing these)/g, '.\\n$1');
  r = r.replace(/\. (Reconocer estos)/g, '.\\n$1');
  r = r.replace(/\. (Reconnaître ces)/g, '.\\n$1');
  r = r.replace(/\. (Diese Muster)/g, '.\\n$1');
  r = r.replace(/\. (Modern French)/g, '.\\n$1');
  r = r.replace(/\. (El francés moderno)/g, '.\\n$1');
  r = r.replace(/\. (Le français moderne)/g, '.\\n$1');
  r = r.replace(/\. (Modernes Französisch)/g, '.\\n$1');
  r = r.replace(/\. (In modern French)/g, '.\\n$1');
  r = r.replace(/\. (En français moderne)/g, '.\\n$1');
  r = r.replace(/\. (Im modernen Französisch)/g, '.\\n$1');

  // "It expresses" / "Expresa" / "Il exprime" / "Es drückt aus"
  r = r.replace(/\. (It expresses)/g, '.\\n$1');
  r = r.replace(/\. (Expresa )/g, '.\\n$1');
  r = r.replace(/\. (Il exprime)/g, '.\\n$1');
  r = r.replace(/\. (Es drückt)/g, '.\\n$1');

  // "It can replace" / "Puede reemplazar" / "Il peut remplacer" / "Er kann ersetzen"
  r = r.replace(/\. (It can replace)/g, '.\\n$1');
  r = r.replace(/\. (Puede reemplazar)/g, '.\\n$1');
  r = r.replace(/\. (Il peut remplacer)/g, '.\\n$1');
  r = r.replace(/\. (Er kann)/g, '.\\n$1');

  // "The subject" / "El sujeto" / "Le sujet" / "Das Subjekt"
  r = r.replace(/\. (The subject of the)/g, '.\\n$1');
  r = r.replace(/\. (El sujeto del)/g, '.\\n$1');
  r = r.replace(/\. (Le sujet du)/g, '.\\n$1');
  r = r.replace(/\. (Das Subjekt des)/g, '.\\n$1');

  // "Do not confuse" / "No confundir" / "Ne pas confondre" / "Nicht verwechseln"
  r = r.replace(/\. (Do not confuse)/g, '.\\n$1');
  r = r.replace(/\. (No confundir)/g, '.\\n$1');
  r = r.replace(/\. (Ne pas confondre)/g, '.\\n$1');
  r = r.replace(/\. (Nicht mit)/g, '.\\n$1');

  // "This comprehensive" / "Esta revisión" / "Cette révision"
  r = r.replace(/\. (This comprehensive)/g, '.\\n$1');
  r = r.replace(/\. (Esta revisión)/g, '.\\n$1');
  r = r.replace(/\. (Cette révision)/g, '.\\n$1');
  r = r.replace(/\. (Diese umfassende)/g, '.\\n$1');

  // "It challenges" / "Desafía" / "Elle met au défi"
  r = r.replace(/\. (It challenges)/g, '.\\n$1');
  r = r.replace(/\. (Desafía)/g, '.\\n$1');
  r = r.replace(/\. (Elle met au défi)/g, '.\\n$1');
  r = r.replace(/\. (Sie fordert)/g, '.\\n$1');

  // "This is the final" / "Este es el" / "C'est le test final"
  r = r.replace(/\. (This is the final)/g, '.\\n$1');

  // "Its main purpose" / "Su función principal" / "Sa fonction principale"
  r = r.replace(/\. (Its main purpose)/g, '.\\n$1');
  r = r.replace(/\. (Su función principal)/g, '.\\n$1');
  r = r.replace(/\. (Sa fonction principale)/g, '.\\n$1');

  // "The adjective agrees" / "El adjetivo concuerda" / "Das Adjektiv stimmt"
  r = r.replace(/\. (The adjective agrees)/g, '.\\n$1');
  r = r.replace(/\. (El adjetivo concuerda)/g, '.\\n$1');
  r = r.replace(/\. (Das Adjektiv stimmt)/g, '.\\n$1');

  // "For quantities" / "Para cantidades" / "Pour les quantités" / "Für Mengen"
  r = r.replace(/\. (For quantities)/g, '.\\n$1');
  r = r.replace(/\. (Para cantidades)/g, '.\\n$1');
  r = r.replace(/\. (Pour les quantités)/g, '.\\n$1');
  r = r.replace(/\. (Für Mengen)/g, '.\\n$1');

  // "Never confuse" / "Nunca confundas"
  r = r.replace(/\. (Never confuse)/g, '.\\n$1');

  // "Exception:" / "Excepción:" / "Exception :" / "Ausnahme:"
  r = r.replace(/\. (Exception:)/g, '.\\n$1');
  r = r.replace(/\. (Excepción:)/g, '.\\n$1');
  r = r.replace(/\. (Ausnahme:)/g, '.\\n$1');

  // "With pronouns" / "Con pronombres" / "Avec les pronoms" / "Mit Pronomen"
  r = r.replace(/\. (With pronouns)/g, '.\\n$1');
  r = r.replace(/\. (Con pronombres)/g, '.\\n$1');
  r = r.replace(/\. (Avec les pronoms)/g, '.\\n$1');
  r = r.replace(/\. (Mit Pronomen)/g, '.\\n$1');

  // "With the infinitive" / "Con infinitivo" / "Avec un infinitif" / "Beim Infinitiv"
  r = r.replace(/\. (With the infinitive)/g, '.\\n$1');
  r = r.replace(/\. (Con infinitivo)/g, '.\\n$1');
  r = r.replace(/\. (Avec un infinitif)/g, '.\\n$1');
  r = r.replace(/\. (Beim Infinitiv)/g, '.\\n$1');

  // "With two pronouns" / "Con dos pronombres" / "Avec deux pronoms" / "Bei zwei Pronomen"
  r = r.replace(/\. (With two pronouns)/g, '.\\n$1');
  r = r.replace(/\. (Con dos pronombres)/g, '.\\n$1');
  r = r.replace(/\. (Avec deux pronoms)/g, '.\\n$1');
  r = r.replace(/\. (Bei zwei Pronomen)/g, '.\\n$1');

  // "In si-clauses" / "En cláusulas con si" / "Dans les propositions en si" / "In si-Sätzen"
  r = r.replace(/\. (In si-clauses)/g, '.\\n$1');
  r = r.replace(/\. (En cláusulas con si)/g, '.\\n$1');
  r = r.replace(/\. (Dans les propositions en si)/g, '.\\n$1');
  r = r.replace(/\. (In si-Sätzen)/g, '.\\n$1');

  // "Key shifts:" / "Cambios clave:" / "Changements clés :"
  r = r.replace(/\. (Key shifts:)/g, '.\\n$1');
  r = r.replace(/\. (Cambios clave:)/g, '.\\n$1');
  r = r.replace(/\. (Changements clés\s*:)/g, '.\\n$1');
  r = r.replace(/\. (Wichtige Verschiebungen:)/g, '.\\n$1');

  // "Questions transform:" / "Las preguntas se transforman:" etc
  r = r.replace(/\. (Questions transform:)/g, '.\\n$1');
  r = r.replace(/\. (Las preguntas se transforman:)/g, '.\\n$1');
  r = r.replace(/\. (Les questions se transforment)/g, '.\\n$1');
  r = r.replace(/\. (Fragen werden umgeformt:)/g, '.\\n$1');

  // "Imperatives become" / "Los imperativos se convierten" / "Les impératifs deviennent"
  r = r.replace(/\. (Imperatives become)/g, '.\\n$1');
  r = r.replace(/\. (Los imperativos se convierten)/g, '.\\n$1');
  r = r.replace(/\. (Les impératifs deviennent)/g, '.\\n$1');
  r = r.replace(/\. (Imperative werden)/g, '.\\n$1');

  // "Compare:" / "Compara:" / "Comparez :" / "Vergleiche:"
  r = r.replace(/\. (Compare:)/g, '.\\n$1');
  r = r.replace(/\. (Compara:)/g, '.\\n$1');
  r = r.replace(/\. (Comparez\s*:)/g, '.\\n$1');
  r = r.replace(/\. (Vergleiche:)/g, '.\\n$1');

  // "The literary sequence" / "La secuencia literaria" / "La concordance littéraire"
  r = r.replace(/\. (The literary sequence)/g, '.\\n$1');
  r = r.replace(/\. (La secuencia literaria)/g, '.\\n$1');
  r = r.replace(/\. (La concordance littéraire)/g, '.\\n$1');
  r = r.replace(/\. (Die literarische Zeitenfolge)/g, '.\\n$1');

  // "A third pattern" / "Un tercer patrón" / "Un troisième schéma" / "Ein drittes Muster"
  r = r.replace(/\. (A third pattern)/g, '.\\n$1');
  r = r.replace(/\. (Un tercer patrón)/g, '.\\n$1');
  r = r.replace(/\. (Un troisième schéma)/g, '.\\n$1');
  r = r.replace(/\. (Ein drittes Muster)/g, '.\\n$1');

  // "These triggers" / "Estos desencadenantes" / "Ces déclencheurs" / "Diese Auslöser"
  r = r.replace(/\. (These triggers)/g, '.\\n$1');
  r = r.replace(/\. (Estos desencadenantes)/g, '.\\n$1');
  r = r.replace(/\. (Ces déclencheurs)/g, '.\\n$1');
  r = r.replace(/\. (Diese Auslöser)/g, '.\\n$1');

  // "Order when both" / "Orden cuando" / "Ordre quand"
  r = r.replace(/\. (Order when both)/g, '.\\n$1');
  r = r.replace(/\. (Orden cuando)/g, '.\\n$1');
  r = r.replace(/\. (Ordre quand)/g, '.\\n$1');
  r = r.replace(/\. (Reihenfolge, wenn)/g, '.\\n$1');

  // "Both pronouns" / "Ambos" / "Les deux se placent"
  r = r.replace(/\. (Both pronouns)/g, '.\\n$1');
  r = r.replace(/\. (Ambos van)/g, '.\\n$1');
  r = r.replace(/\. (Les deux se placent)/g, '.\\n$1');
  r = r.replace(/\. (Beide stehen)/g, '.\\n$1');

  // "To identify" / "Para identificar" / "Pour identifier" / "Zur Erkennung"
  r = r.replace(/\. (To identify)/g, '.\\n$1');
  r = r.replace(/\. (Para identificar)/g, '.\\n$1');
  r = r.replace(/\. (Pour identifier)/g, '.\\n$1');
  r = r.replace(/\. (Zur Erkennung)/g, '.\\n$1');

  // === NUMBERED LISTS (1), (2), (3) to bullets ===
  r = r.replace(/[:;] \(1\) /g, ':\\n• ');
  r = r.replace(/[;,] \(2\) /g, '\\n• ');
  r = r.replace(/[;,] \(3\) /g, '\\n• ');
  r = r.replace(/[;,] \(4\) /g, '\\n• ');

  // === BOLD KEY GRAMMAR TERMS ===

  // Bold verb names in ALL CAPS
  // Note: \b doesn't work with accented chars (ÊTRE, etc.), so use (?<=^|[\s(,;:]) and (?=[\s).,;:!?]|$)
  const capsVerbs = ['ÊTRE', 'AVOIR', 'ALLER', 'FAIRE', 'POUVOIR', 'VOULOIR', 'DEVOIR', 'SAVOIR', 'VENIR', 'VOIR'];
  for (const verb of capsVerbs) {
    const escaped = verb.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const re = new RegExp('(?<!\\*\\*)(?<=^|[\\s(,;:—/])' + escaped + '(?=[\\s).,;:!?—/]|$)(?!\\*\\*)', 'g');
    r = r.replace(re, '**' + verb + '**');
  }

  // Bold multi-word caps terms
  const capsMulti = ['JOUER À', 'JOUER DE', 'PENSER À', 'PENSER DE', 'SE SOUVENIR DE', 'SE RAPPELER',
    'DR & MRS VANDERTRAMP', 'TOUT EN', 'PARTICIPE PRÉSENT'];
  for (const term of capsMulti) {
    const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const re = new RegExp('(?<!\\*\\*)(?<=^|[\\s(,;:—])' + escaped + '(?=[\\s).,;:!?—]|$)(?!\\*\\*)', 'g');
    r = r.replace(re, '**' + term + '**');
  }

  // Bold tense/mood names - sort by length descending for longest match first
  const tenseTerms = [
    'subjonctif plus-que-parfait', 'Subjonctif plus-que-parfait',
    'conditionnel présent', 'Conditionnel présent',
    'conditionnel passé', 'Conditionnel passé',
    'subjonctif présent', 'Subjonctif présent',
    'subjonctif imparfait', 'Subjonctif imparfait',
    'subjonctif passé', 'Subjonctif passé',
    'plus-que-parfait', 'Plus-que-parfait',
    'futur antérieur', 'Futur antérieur',
    'futur simple', 'Futur simple',
    'futur proche', 'Futur proche',
    'passé composé', 'Passé composé',
    'passé simple', 'Passé simple',
    'concordance des temps',
    'discours indirect',
    'Partizip Perfekt', 'Partizip Präsens',
    'participe présent', 'participe passé',
    'gérondif', 'Gérondif',
  ];

  for (const term of tenseTerms) {
    const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const re = new RegExp('(?<!\\*\\*|\\*)' + escaped + '(?!\\*)', 'g');
    r = r.replace(re, '**' + term + '**');
  }

  // Bold standalone "imparfait" / "Imparfait" (not part of subjonctif imparfait etc)
  r = r.replace(/(?<!\*\*|\*|subjonctif |Subjonctif )\b(imparfait)\b(?!\*)/g, '**$1**');
  r = r.replace(/(?<!\*\*|\*|Subjonctif |subjonctif )\b(Imparfait)\b(?!\*)/g, '**$1**');

  // Bold standalone "impératif" / "Impératif"
  r = r.replace(/(?<!\*\*|\*)(?<=[\s(,;:])impératif(?=[\s).,;:!?])(?!\*)/g, '**impératif**');
  r = r.replace(/(?<!\*\*|\*)(?<=[\s(,;:])Impératif(?=[\s).,;:!?])(?!\*)/g, '**Impératif**');

  // Bold relative pronoun terms (all caps)
  r = r.replace(/(?<!\*\*)(\bQUI\b)(?!\*\*)/g, '**$1**');
  r = r.replace(/(?<!\*\*)(\bQUE\b)(?!\*\*)/g, '**$1**');
  r = r.replace(/(?<!\*\*)(?<=[\s(,;:])OÙ(?=[\s).,;:!?])(?!\*\*)/g, '**OÙ**');
  r = r.replace(/(?<!\*\*)(\bDONT\b)(?!\*\*)/g, '**$1**');

  // Bold COD and COI
  r = r.replace(/(?<!\*\*)(\bCOD\b)(?!\*\*)/g, '**$1**');
  r = r.replace(/(?<!\*\*)(\bCOI\b)(?!\*\*)/g, '**$1**');

  // === CLEANUP ===
  // Remove double \\n
  r = r.replace(/\\n\\n/g, '\\n');

  // Fix double-starred terms ****term****
  r = r.replace(/\*\*\*\*([^*]+)\*\*\*\*/g, '**$1**');

  // Fix ** that might appear at boundaries
  r = r.replace(/\*\*\*\*/g, '**');

  return r;
}

// Process the file line by line
const lines = content.split('\n');
const newLines = [];
let inRule = false;
let ruleDepth = 0;
let changeCount = 0;

for (let i = 0; i < lines.length; i++) {
  const line = lines[i];

  // Detect entering a rule block
  if (line.match(/^\s*rule:\s*\{/)) {
    inRule = true;
    ruleDepth = 1;
    newLines.push(line);
    continue;
  }

  if (inRule) {
    // Track brace depth
    for (const ch of line) {
      if (ch === '{') ruleDepth++;
      if (ch === '}') ruleDepth--;
    }
    if (ruleDepth <= 0) {
      inRule = false;
      newLines.push(line);
      continue;
    }

    // Check if this is a language rule line
    const langMatch = line.match(/^(\s*)(en|es|fr|de):\s*'(.*)'(,?\s*)$/);
    if (langMatch) {
      const indent = langMatch[1];
      const lang = langMatch[2];
      const ruleText = langMatch[3];
      const ending = langMatch[4];

      const formatted = formatRuleString(ruleText, lang);
      if (formatted !== ruleText) changeCount++;
      newLines.push(indent + lang + ": '" + formatted + "'" + ending);
      continue;
    }
  }

  newLines.push(line);
}

const newContent = newLines.join('\n');
fs.writeFileSync(filePath, newContent, 'utf8');
console.log('Done! File rewritten.');
console.log('Rule strings changed:', changeCount, 'out of 180');

// Verify bold markers are balanced
const boldCount = (newContent.match(/\*\*/g) || []).length;
console.log('Bold markers (**) count:', boldCount, '(balanced:', boldCount % 2 === 0, ')');
