import test from "node:test";
import assert from "node:assert/strict";
import { removeAccents, slugifyPt, countWords, countSentences, countParagraphs, estimateSyllablesPt, readabilityPt, formatNumberPt } from "../src/index.js";

test("removeAccents and slugifyPt", () => {
  assert.equal(removeAccents("ação coração"), "acao coracao");
  assert.equal(slugifyPt("Atividades de Português: 9º ano!"), "atividades-de-portugues-9-ano");
});
test("counts", () => {
  assert.equal(countWords("Olá, mundo bonito."), 3);
  assert.equal(countSentences("Um. Dois! Três?"), 3);
  assert.equal(countParagraphs("Um.\n\nDois."), 2);
  assert.equal(countWords(""), 0);
});
test("syllable estimate", () => {
  assert.equal(estimateSyllablesPt("casa"), 2);
  assert.equal(estimateSyllablesPt(""), 0);
});
test("readability and number format", () => {
  const r = readabilityPt("O gato dorme. A casa é azul.");
  assert.equal(r.words, 7);
  assert.ok(r.score >= 0 && r.score <= 100);
  assert.equal(formatNumberPt(10000), "10.000");
});
