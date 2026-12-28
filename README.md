# pt-text-tools

Small, dependency-free helpers for Portuguese text (pt-BR and pt-PT).

## Use

```js
import { slugifyPt, countWords, readabilityPt } from "pt-text-tools";

slugifyPt("Atividades de Português: 9º ano!"); // "atividades-de-portugues-9-ano"
countWords("Olá, mundo bonito."); // 3
readabilityPt("O gato dorme. A casa é azul."); // { score, words, sentences, syllables, level }
```

## Functions

- `removeAccents(text)` — ação → acao
- `slugifyPt(text)` — clean URL slug, no accents
- `countWords`, `countSentences`, `countParagraphs`
- `estimateSyllablesPt(word)` — estimate only
- `readabilityPt(text)` — rough Flesch-style estimate, labelled as estimate
- `formatNumberPt(10000)` — "10.000" (pt-BR format)

## Test

```bash
npm test
```

## Licence

MIT — see [LICENSE](LICENSE).

## Related

- [Revisa Texto](https://revisatexto.com/) — free Portuguese text corrector (pt-BR and pt-PT)
- [Gerador de Atividades](https://revisatexto.com/gerador-de-atividades) — printable Portuguese worksheets by school year

## Good first issues

1. More syllable test cases (hiatus words: saúde, país, saída)
2. Reading-time helper (words per minute)
3. Sentence splitter handling abbreviations (Dr., Sr., etc.)
4. English README section
5. TypeScript type definitions
