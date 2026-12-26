// JeanCarloEM.com · https://jeancarloem.com · https://github.com/Axiotrel/governance
// MPL-2.0 · https://www.mozilla.org/MPL/2.0/ · Uso, cópia e distribuição conforme licença, sem garantias.
// RCF §29 · Aceite de contratos distribuídos.

const assert = require("assert");

const editorial = require("../.ia.rules/core/runtime/scripts/editorial-authoring.js");

const original = "Eu gosto disto. Porém, isto é complexo.";
const start = original.indexOf("complexo");
const result = editorial.applyEditorialEdits(original, [
  { start, end: start + "complexo".length, expected: "complexo", replacement: "difícil de entender", kind: "editorial", reason: "inteligibilidade" },
]);
assert.equal(result.output, "Eu gosto disto. Porém, isto é difícil de entender.");
assert.equal(result.markedOutput, "Eu gosto disto. Porém, isto é <!-- AI-PROCESSED:START -->difícil de entender<!-- AI-PROCESSED:END -->.");
assert.equal(result.regions[0].sourceStart, start);
assert.equal(result.regions[0].transformed, true);

const punctuation = editorial.applyEditorialEdits("É isto... mesmo!", [
  { start: 0, end: 1, expected: "É", replacement: "É", kind: "mechanical" },
]);
assert.equal(punctuation.output, "É isto... mesmo!");
assert.equal(punctuation.markedOutput, punctuation.output);

assert.throws(() => editorial.applyEditorialEdits("abc", [
  { start: 0, end: 2, replacement: "x", kind: "editorial" },
  { start: 1, end: 3, replacement: "y", kind: "editorial" },
]), /EDITORIAL_SOBREPOSICAO/u);
assert.throws(() => editorial.applyEditorialEdits("abc", [
  { start: 0, end: 1, expected: "z", replacement: "x", kind: "editorial" },
]), /EDITORIAL_FONTE_DIVERGENTE/u);
assert.throws(() => editorial.applyEditorialEdits("talvez", [
  { start: 0, end: 6, replacement: "certamente", kind: "editorial", ambiguous: true },
]), /EDITORIAL_AMBIGUIDADE_ALTERADA/u);

let observed = false;
assert.equal(editorial.applyEditorialEdits("voz", [], { hooks: { after: () => { observed = true; } } }).output, "voz");
assert.equal(observed, true);
const degraded = editorial.applyEditorialEdits("voz", [], { hooks: { before: () => { throw new Error("indisponível"); } } });
assert.equal(degraded.diagnostics[0].code, "EDITORIAL_HOOK_FALHOU");
assert.equal(editorial.applyEditorialEdits("voz", []).output, "voz");

const assessment = editorial.assessIntelligibility("Termo técnico permanece.", { knownTerms: ["técnico"] });
assert.deepEqual(assessment.findings, [{ code: "TERMO_SEM_EXPLICACAO", term: "técnico" }]);
assert.equal(assessment.changed, false);

// A mesma expressão exige decisões distintas conforme a evidência autoral.
const voice = "Eu vi, eu vi os erro… E ouvi “os erro”, tal qual.";
const correction = { start: voice.indexOf("erro"), expected: "erro", replacement: "erros", kind: "mechanical" };
correction.end = correction.start + correction.expected.length;
for (const runtime of [editorial, require("../dist/.ia.rules/core/runtime/scripts/editorial-authoring.js")]) {
  const fixed = runtime.applyEditorialEdits(voice, [correction]);
  assert.equal(fixed.output, "Eu vi, eu vi os erros… E ouvi “os erro”, tal qual.");
  assert.equal(fixed.output, fixed.markedOutput);
  assert.throws(() => runtime.applyEditorialEdits(voice, [{ ...correction, ambiguous: true }]),
    /EDITORIAL_AMBIGUIDADE_ALTERADA/u);
  const sentence = "Após três ensaios, só no terceiro, com a janela aberta, a leitura caiu.";
  const alert = runtime.assessIntelligibility(sentence, { sentenceWordLimit: 8 });
  assert.equal(alert.findings[0].code, "PERIODO_LONGO");
  assert.equal(alert.changed, false);
  const summary = runtime.applyEditorialEdits(sentence, [{
    start: 0, end: sentence.length, expected: sentence, kind: "editorial",
    replacement: "Em três ensaios, a leitura caiu só no terceiro, com a janela aberta."
  }]);
  assert.equal(summary.original, sentence);
  assert.equal(summary.output, "Em três ensaios, a leitura caiu só no terceiro, com a janela aberta.");
  assert.equal(summary.regions.length, 1);
  assert.equal(summary.regions[0].transformed, true);
}

console.log("editorial-authoring.test.js: OK");
