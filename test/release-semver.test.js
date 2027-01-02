// Autor: JeanCarloEM.com · https://jeancarloem.com
// Repositório: https://github.com/Axiotrel/governance
// Licença: MPL-2.0 · https://www.mozilla.org/MPL/2.0/
// Uso, cópia, modificação e distribuição conforme a MPL-2.0. Fornecido sem garantias.
// RCF §11.4 · A decisão deve preceder qualquer efeito da publicação.

const assert = require("node:assert/strict");
const { requireVersion, compare, releaseBase, resolveGovernanceVersion } = require("../.ia.rules/core/runtime/scripts/release-semver");
const { normalizeReleaseVersion } = require("../.ia.rules/scenarios/release/scripts/release-workflow");
const { distributionMapFileName } = require("../.ia.rules/core/runtime/scripts/distribution-map");
const { normalizeVersion } = require("../.ia.rules/core/runtime/scripts/issue-lifecycle");

for (const invalid of ["v1.2.3", "1.2", "01.0.0", "0.01.0", "0.0.01", "1.0.0-01", "1.0.0-rc..1",
  "1.0.0+", "1.0.0-beta.", "1.0.0+a+b", "1.0.0+ci..x", "1.0.0+ab_cd", "1.0.0-α"]) {
  for (const check of [requireVersion, normalizeReleaseVersion, distributionMapFileName, normalizeVersion]) {
    assert.throws(() => check(invalid), undefined, invalid);
  }
}
const full = "1.2.3-rc.1+ci-build.007";
assert.equal(normalizeReleaseVersion(full), full);
assert.equal(normalizeVersion(full), full);
assert.equal(distributionMapFileName(full), "distribution-map-" + full + ".json");
const ordered = ["0", "alpha", "alpha.1", "alpha.beta", "beta", "beta.2", "beta.11", "rc.1"]
  .map(id => "1.0.0-" + id).concat(["1.0.0", "1.0.1", "1.1.0", "2.0.0"]).map(requireVersion);
for (const [i, left] of ordered.entries()) {
  for (const [j, right] of ordered.entries()) assert.equal(compare(left, right), Math.sign(i - j));
}
assert.equal(compare(requireVersion("1.0.0+abc"), requireVersion("1.0.0+99")), 0);
assert.equal(releaseBase(["v1.0.0-rc.10", "v1.0.0", "v1.0.0-rc.2", "other"]).tag, "v1.0.0");
assert.throws(() => releaseBase(["v1.0.0", "v1.0.0+meta"]), /mesma precedencia/u);

/** Simula apenas as consultas Git do resolvedor, sem gravar tags nem iniciar publicação. */
function decide(records, raw = "", base = "0.4.7", manifest = base) {
  return resolveGovernanceVersion(raw, manifest, args => {
    if (args[0] === "tag") {
      assert.deepEqual(args, ["tag", "--merged", "HEAD"]);
      return "v" + base;
    }
    assert.equal(args.at(-1), "refs/tags/v" + base + "..HEAD");
    return records.map(([title, body = ""]) => title + "\0" + body + "\0\n").join("");
  });
}
const patch = [["perf: acelera"], ["fix(api): corrige"], ["docs: explica"]];
const minor = [...patch, ["feat(cli): opção"], ["fix: saída"]];
const major = [...minor, ["refactor(api)!: remove"], ["feat: estende"]];
assert.equal(decide(patch).version, "0.4.8");
assert.equal(decide(minor).version, "0.5.0");
assert.equal(decide(major).version, "1.0.0");
assert.equal(decide([["fix: muda", "BREAKING CHANGE: remove opção"]]).version, "1.0.0");
assert.equal(decide([["fix: aviso", "Deprecated: opção"]]).version, "0.5.0");
assert.equal(decide(patch, "", "1.0.9007199254740993+ci").version, "1.0.9007199254740994");
assert.equal(decide(minor, "0.5.0-rc.2+ci.001").version, "0.5.0-rc.2+ci.001");
assert.equal(decide(patch, "0.5.0", "0.5.0-rc.2").version, "0.5.0");
assert.equal(decide(patch, "0.5.0-rc.10", "0.5.0-rc.2").version, "0.5.0-rc.10");
assert.equal(decide(patch, "0.4.8", "0.4.7", "0.4.8").version, "0.4.8");
for (const [history, version] of [[minor, "0.4.8"], [major, "0.5.0"], [patch, "0.4.9"],
  [patch, "0.4.7+build"], [patch, "0.4.6"], [patch, "0.4.7"], [[...major, ["desconhecido"]], "0.4.8"]]) {
  assert.throws(() => decide(history, version), /VERSAO_/u);
}
assert.throws(() => decide(patch, "0.5.0-rc.2", "0.5.0-rc.10"), /SEM_AVANCO/u);
assert.throws(() => decide(patch, "", "0.4.7-beta"), /pre-release/u);
assert.throws(() => decide(patch, "", "0.4.7", "0.4.6"), /manifesto/u);
for (const history of [[], [["docs: referência"]], [...patch, ["incerto"]]]) {
  assert.throws(() => decide(history), /VERSAO_NAO_INFERIVEL/u);
}

/** A promoção de uma pré-release continua vinculada ao impacto desde a versão estável. */
function promote(version) {
  return resolveGovernanceVersion(version, "1.2.4-rc.1", args => {
    if (args[0] === "tag") return "v1.2.3\nv1.2.4-rc.1\n";
    assert.equal(args.at(-1), "refs/tags/v1.2.3..HEAD");
    return "feat: novo contrato\0\0\nfix: ajuste\0\0\n";
  });
}
assert.throws(() => promote("1.2.4"), /IMPACTO_INCOMPATIVEL/u);
assert.equal(promote("1.3.0").version, "1.3.0");
assert.equal(resolveGovernanceVersion("", "0.1.0", () => "").version, "0.1.0");
assert.throws(() => resolveGovernanceVersion("", "0.1.0", args => args[0] === "tag" ? "" : "abc"), /sem tag/u);
