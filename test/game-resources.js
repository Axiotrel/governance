// JeanCarloEM.com · https://jeancarloem.com · https://github.com/Axiotrel/governance
// MPL-2.0 · https://www.mozilla.org/MPL/2.0/ · Uso, cópia e distribuição conforme licença, sem garantias.
// RCF §31 · Cobertura do catálogo e seleção condicional de práticas de jogos.

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

// A ordem associa os IDs publicados aos temas. Acrescentar sem renumerar fichas.
const topics = [
  "design", "production", "prototype", "balance", "levels", "feel", "access", "playtest", "art",
  "assets", "animation", "audio", "story", "engine", "architecture", "simulation", "performance",
  "netcode", "npc", "procedural", "creation", "synthetic", "dialogue", "qa", "saves", "delivery", "live",
];
const gameIds = topics.map(key => "resource.game." + key);

/** Cruza a descoberta distribuída, o contrato publicado e os achados documentados de cada atividade. */
function verifyGameResources(root, index, discovery, manifest, contract) {
  const folder = path.join(root, "docs/game-design");
  const catalog = fs.readFileSync(path.join(folder, "index.md"), "utf8");
  const nodes = discovery.nodes.filter(node => node.id.startsWith("resource.game."));
  assert.deepEqual(nodes.map(node => node.id), gameIds);
  const findings = new Set();
  const byTrigger = new Map();
  const excluded = [];
  const primary = index.nodes.find(node => node.id === index.root);
  const release = fs.readFileSync(path.join(root, "dist/.ia.rules/agents.inc.md"), "utf8");
  assert.match(release, /É PROIBIDO carregar a coleção por nome do projeto/u);
  assert.ok(!manifest.files.some(file => file.path.startsWith("docs/game-design/")));

  for (const [i, node] of nodes.entries()) {
    const topic = topics[i];
    const code = "GD" + String(i + 1).padStart(2, "0");
    const file = topic + ".md";
    const study = fs.readFileSync(path.join(folder, file), "utf8");
    const rule = contract(node.id);
    assert.equal(node.path, ".ia.rules/resources/game/" + file);
    assert.equal(node.type, "leaf");
    assert.equal(manifest.files.filter(entry => entry.path === node.path).length, 1);
    assert.ok(catalog.includes("[" + code + " ·") && catalog.includes("](" + file + ")"));
    assert.ok(catalog.includes("](../../src/" + node.path + ")"));
    assert.ok(study.startsWith("# " + code + " ·") && study.includes(node.id));
    assert.ok(study.includes("## Ensaio proposto") && study.includes(node.outputs[0]));
    assert.ok(rule.includes("estudo " + code) && rule.includes("docs/game-design/" + file));
    assert.ok(rule.includes("A IA DEVE entregar " + node.outputs[0]));

    // A janela de custo preserva uma tarefa pontual sem carregar o catálogo ou outra folha.
    const measured = index.nodes.find(item => item.id === node.id);
    const routes = index.paths.filter(route => route.nodes.includes(node.id));
    assert.deepEqual(routes.map(route => route.nodes), [[index.root, node.id]]);
    assert.equal(routes[0].tokens, primary.tokens + measured.tokens);
    assert.ok(measured.tokens > 0 && measured.tokens <= 300, node.id);
    assert.equal(node.triggers.length, 2);
    for (const trigger of node.triggers) {
      assert.ok(!byTrigger.has(trigger) && rule.includes(trigger) && study.includes(trigger), trigger);
      byTrigger.set(trigger, topic);
    }
    const edge = discovery.edges.find(item => item.to === node.id);
    const exclusion = edge.condition.split("exceto ")[1];
    assert.ok(exclusion && rule.includes("Exclua " + exclusion) && study.includes(exclusion));
    excluded.push(exclusion);

    // Um link na primeira ficha não cobre um achado subsequente sem fonte.
    const sections = study.split("## Ensaio proposto")[0].split(/^## /mu).slice(1);
    assert.ok(sections.length >= 2, code);
    for (const [position, section] of sections.entries()) {
      const id = code + "." + (position + 1);
      assert.ok(section.startsWith(id + " · ") && !findings.has(id));
      findings.add(id);
      assert.match(section, /\[[^\]]+\]\(https:\/\/[^\s)]+\)/u);
      const body = section.slice(section.indexOf("\n")).replace(/\[[^\]]+\]\([^)]+\)/gu, "").trim();
      assert.ok(body && !body.includes("undefined"), id);
    }
  }

  // Exercita o vocabulário declarado, sem simular compreensão linguística de um modelo.
  assert.equal(findings.size, 90);
  assert.equal(byTrigger.size, 54);
  for (const text of [...excluded, "site de estúdio de jogos", "jogo", "IA"]) assert.ok(!byTrigger.has(text));
  assert.equal(byTrigger.get("ajustar manipulação direta ou câmera de visita virtual"), "feel");
  assert.equal(byTrigger.get("validar movimento de avatar em demonstração interativa"), "animation");
  assert.equal(byTrigger.get("gerar ativos visuais ou movimento com IA"), "synthetic");
  assert.equal(byTrigger.get("retomar sessão interativa entre dispositivos"), "saves");
  assert.match(contract("resource.game.dialogue"), /Reserve mudanças de estado a regras determinísticas/u);
  assert.match(contract("resource.game.playtest"), /Sem participantes[^.]+hipótese pendente/u);
  assert.match(contract("resource.game.qa"), /Automação não comprova emoção/u);
  assert.match(contract("resource.game.procedural"), /Separe geração de verificação/u);
}

module.exports = { gameIds, verifyGameResources };
