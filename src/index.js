// Small, dependency-free helpers for Portuguese text.
// Syllable and readability values are estimates, not linguistic proof.

export function removeAccents(text = "") {
  return String(text).normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

export function slugifyPt(text = "") {
  return removeAccents(text)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function countWords(text = "") {
  const words = String(text).trim().match(/[\p{L}\p{N}]+(?:['’-][\p{L}\p{N}]+)*/gu);
  return words ? words.length : 0;
}

export function countSentences(text = "") {
  const parts = String(text).split(/[.!?…]+/).map((p) => p.trim()).filter(Boolean);
  return parts.length;
}

export function countParagraphs(text = "") {
  return String(text).split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean).length;
}

export function estimateSyllablesPt(word = "") {
  const clean = removeAccents(word).toLowerCase().replace(/[^a-z]/g, "");
  if (!clean) return 0;
  const groups = clean.match(/[aeiouy]+/g);
  return Math.max(1, groups ? groups.length : 1);
}

export function readabilityPt(text = "") {
  const words = String(text).trim().match(/[\p{L}]+/gu) || [];
  const sentences = Math.max(1, countSentences(text));
  if (!words.length) return { score: 0, words: 0, sentences: 0, syllables: 0, level: "sem texto" };
  const syllables = words.reduce((sum, w) => sum + estimateSyllablesPt(w), 0);
  // Flesch-style estimate adapted as a rough guide only.
  const raw = 248.835 - 1.015 * (words.length / sentences) - 84.6 * (syllables / words.length);
  const score = Math.max(0, Math.min(100, Math.round(raw)));
  const level = score >= 75 ? "muito fácil" : score >= 50 ? "fácil" : score >= 25 ? "difícil" : "muito difícil";
  return { score, words: words.length, sentences, syllables, level };
}

export function formatNumberPt(value) {
  return new Intl.NumberFormat("pt-BR").format(value);
}
