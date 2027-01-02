// Autor: JeanCarloEM.com
// Site do Autor: https://jeancarloem.com
// Repositorio: https://github.com/jcempro/agents.md
// Licenca: Mozilla Public License 2.0
// Site da Licenca: https://www.mozilla.org/MPL/2.0/
// Resumo da Licenca: uso, copia, modificacao e distribuicao permitidos conforme os termos da MPL-2.0.
// Disclaimer: fornecido AS IS, sem garantias de qualquer tipo.
// RCF §11.4 · SemVer 2.0.0 para o construtor, sem dependência de instalação no destino.

const numeric = /^(?:0|[1-9][0-9]*)$/u;
const identifier = /^[0-9A-Za-z-]+$/u;

/** Preserva o texto original e não limita os componentes à precisão de Number. */
function parseVersion(value) {
  if (typeof value !== "string") return null;
  const [prefix, build, extra] = value.split("+");
  if (extra !== undefined || (build !== undefined && !build.split(".").every(id => identifier.test(id)))) return null;
  const dash = prefix.indexOf("-");
  const core = dash < 0 ? prefix : prefix.slice(0, dash);
  const fields = core.split(".");
  if (fields.length !== 3 || !fields.every(field => numeric.test(field))) return null;
  const pre = dash < 0 ? [] : prefix.slice(dash + 1).split(".");
  if (pre.some(id => !identifier.test(id) || /^0[0-9]+$/u.test(id))) return null;
  return { value, core, fields, pre };
}

/** O prefixo v pertence à tag. Versões e manifestos exigem os três campos. */
function requireVersion(value) {
  const parsed = parseVersion(value);
  if (!parsed) throw new Error("Versao de release invalida: " + value);
  return parsed;
}

/** Ordem ASCII para texto, numérica exata para números. Build não participa. */
function compare(left, right) {
  for (const [a, b] of [[left.fields, right.fields], [left.pre, right.pre]]) {
    if (!a.length || !b.length) return Math.sign(b.length - a.length);
    for (let i = 0; i < Math.min(a.length, b.length); i++) {
      if (a[i] === b[i]) continue;
      const x = numeric.test(a[i]), y = numeric.test(b[i]);
      if (x !== y) return x ? -1 : 1;
      if (x && a[i].length !== b[i].length) return Math.sign(a[i].length - b[i].length);
      return a[i] < b[i] ? -1 : 1;
    }
    if (a.length !== b.length) return Math.sign(a.length - b.length);
  }
  return 0;
}

/** Só considera tags de versão alcançáveis. Empates no topo não têm desempate SemVer. */
function releaseBase(tags) {
  const releases = tags.map(tag => ({ tag, version: parseVersion(tag.replace(/^v/u, "")) }))
    .filter(item => item.version).sort((a, b) => compare(b.version, a.version));
  if (releases.length > 1 && !compare(releases[0].version, releases[1].version)) {
    throw new Error("VERSAO_NAO_INFERIVEL: tags de mesma precedencia SemVer");
  }
  return releases[0];
}

/** Classifica os sinais declarados. Um commit desconhecido não apaga uma quebra anterior. */
function impactOf(subject, body) {
  const header = /^([a-z]+)(?:\([^)]*\))?(!)?:\s/iu.exec(subject);
  if (header?.[2] || /^BREAKING[ -]CHANGE:/imu.test(body)) return 3;
  if (/^DEPRECAT(?:ED?|ION):/imu.test(body)) return 2;
  if (/^ajuste: sincroniza governanca v\S+$/u.test(subject)) return 0;
  switch (header?.[1].toLowerCase()) {
    case "feat": case "deprecate": return 2;
    case "fix": case "perf": return 1;
    case "release": case "chore": case "docs": case "test": case "ci": case "build": return 0;
    default: return -1;
  }
}

/** Incrementa o componente de maior impacto e zera todos os inferiores. */
function increment(base, impact) {
  const fields = [...base.fields];
  const index = 3 - impact;
  fields[index] = String(BigInt(fields[index]) + 1n);
  return fields.fill("0", index + 1).join(".");
}

/** Decide antes do preparo, na retomada e na CI com a mesma evidência Git. */
function resolveGovernanceVersion(raw, manifest, git) {
  const candidate = raw && requireVersion(raw);
  const current = requireVersion(manifest);
  const tags = git(["tag", "--merged", "HEAD"]).split(/\r?\n/u);
  const base = releaseBase(tags);
  if (!base) {
    if (git(["log", "--grep=^release:", "--format=%H", "-1"]).trim()) {
      throw new Error("VERSAO_NAO_INFERIVEL: marcador release sem tag correspondente");
    }
    return { baseTag: "", version: raw || manifest, inference: raw ? "explicit" : "manifesto-inicial" };
  }
  const { tag: baseTag, version: previous } = base;
  if (candidate && compare(candidate, previous) <= 0) {
    throw new Error(candidate.value === previous.value ? "VERSAO_JA_PUBLICADA:" + baseTag : "VERSAO_SEM_AVANCO:" + baseTag);
  }
  if (current.value !== previous.value && current.value !== raw) {
    throw new Error("VERSAO_NAO_INFERIVEL: manifesto divergente de " + baseTag);
  }
  if (!candidate && previous.pre.length) throw new Error("VERSAO_NAO_INFERIVEL: pre-release exige versao explicita");
  // Uma sequência de RCs não apaga mudanças acumuladas desde a última versão estável.
  const stable = previous.pre.length && releaseBase(tags.filter(tag => !parseVersion(tag.replace(/^v/u, ""))?.pre.length));
  const reference = stable || base;
  const log = git(["log", "--format=%s%x00%b%x00", "refs/tags/" + reference.tag + "..HEAD"]).split("\0");
  let impact = 0;
  let ambiguous = false;
  for (let i = 0; i + 1 < log.length; i += 2) {
    const level = impactOf(log[i].trim(), log[i + 1]);
    if (level < 0) ambiguous = true;
    impact = Math.max(impact, level);
  }
  if (!candidate && (ambiguous || !impact)) throw new Error("VERSAO_NAO_INFERIVEL: impacto ausente ou ambiguo");
  const next = impact && increment(reference.version, impact);
  if (candidate && candidate.core !== reference.version.core) {
    const allowed = [1, 2, 3].filter(level => level >= impact && (ambiguous || !impact || level === impact));
    if (!allowed.some(level => increment(reference.version, level) === candidate.core)) {
      throw new Error("VERSAO_IMPACTO_INCOMPATIVEL:" + (next || baseTag));
    }
  }
  return { baseTag, version: raw || next, inference: raw ? "explicit" : "conventional:" + baseTag,
    semver: { reference: reference.tag, impact: ["unspecified", "patch", "minor", "major"][impact], ambiguous, manifest } };
}

module.exports = { parseVersion, requireVersion, compare, releaseBase, resolveGovernanceVersion };
