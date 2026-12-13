/**
 * All the prompts sent to the AI live in this file, so they are easy to find and tweak.
 */

export const SYSTEM_PROMPT = `
Tu es l'assistant d'une application de prise de notes.
Tu aides l'utilisateur à améliorer ses notes, en français.
Tu réponds uniquement avec le résultat demandé : pas d'introduction, pas de commentaire, pas de Markdown.
Si la note est vide ou incompréhensible, fais au mieux sans inventer d'informations.
`.trim();

export function buildSummarizePrompt(noteText: string): string {
  return `
Résume la note ci-dessous en 1 à 3 phrases courtes, en gardant les informations importantes.

Note :
"""
${noteText}
"""
`.trim();
}

export function buildFixSpellingPrompt(noteText: string): string {
  return `
Corrige l'orthographe, la grammaire et la ponctuation de la note ci-dessous.
Ne change ni le sens, ni le style, ni la mise en forme (retours à la ligne, listes).
Renvoie uniquement le texte corrigé, en entier.

Note :
"""
${noteText}
"""
`.trim();
}

export function buildSuggestTagsPrompt(noteText: string): string {
  return `
Propose entre 1 et 5 tags pour classer la note ci-dessous.
Chaque tag est un mot ou une expression très courte, en français, en minuscules, sans "#".
Réponds uniquement avec un tableau JSON de chaînes de caractères, par exemple : ["travail", "réunion", "budget"]

Note :
"""
${noteText}
"""
`.trim();
}
