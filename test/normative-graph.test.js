// JeanCarloEM.com · https://jeancarloem.com · https://github.com/Axiotrel/governance
// MPL-2.0 · https://www.mozilla.org/MPL/2.0/ · Uso, cópia e distribuição conforme licença, sem garantias.
// RCF §§29–31 · Aceite de contratos distribuídos.

const assert = require("assert");
const childProcess = require("child_process");
const crypto = require("crypto");
const fs = require("fs");
const path = require("path");
const { gameIds, verifyGameResources } = require("./game-resources");

/** Compara os bytes efetivos do artefato e da fonte. */
function hash(filePath) {
  return crypto.createHash("sha256").update(fs.readFileSync(filePath)).digest("hex");
}

/** Verifica o grafo e sua projeção de consumo sem alterar o corpus. */
function main() {
  const root = path.join(__dirname, "..");
  const indexPath = path.join(root, "src", ".ia.rules", "normative-index.json");
  const mapPath = path.join(root, "src", ".ia.rules", "generated", "normative-map.md");
  const discoveryPath = path.join(path.dirname(mapPath), "discovery.json");
  const generatedFiles = [indexPath, discoveryPath, mapPath, path.join(root, "README.md")];
  const before = generatedFiles.map(hash);
  const result = childProcess.spawnSync("python", [
    path.join(root, "src", ".ia.rules", "scenarios", "governance", "scripts", "normative-graph.py"),
    "--check",
  ], {
    cwd: root,
    encoding: "utf8",
    env: {
      ...process.env,
      PYTHONIOENCODING: "utf-8",
      PYTHONPATH: path.join(root, ".ia.rules", "cache", "python"),
      PYTHONUTF8: "1",
    },
  });
  assert.equal(result.status, 0, result.stderr || result.stdout);
  assert.match(result.stdout, /NORMATIVE_GRAPH_OK/u);
  assert.match(result.stdout, /\| tipo \| mínimo \| média \| mediana \| desvio padrão \| máximo \|/u);
  assert.deepEqual(generatedFiles.map(hash), before);
  const indexText = fs.readFileSync(indexPath, "utf8");
  const index = JSON.parse(indexText);
  const discovery = JSON.parse(fs.readFileSync(discoveryPath, "utf8"));
  const schema = JSON.parse(fs.readFileSync(path.join(root, "src", ".ia.rules", "core", "formats",
    "normative-index.v1.schema.json"), "utf8"));
  const selectionFields = schema.properties.nodes.items.required;
  assert.deepStrictEqual(discovery, {
    schema: "agents-normative-discovery/v1",
    source: "../normative-index.json",
    indexSha256: crypto.createHash("sha256").update(indexText.replace(/\r\n/gu, "\n")).digest("hex"),
    authority: index.authority,
    root: index.root,
    nodes: index.nodes.map((node) => Object.fromEntries(selectionFields.map((key) => [key, node[key]]))),
    edges: index.edges,
    fallback: index.fallback,
  });
  assert.equal(path.resolve(path.dirname(discoveryPath), discovery.source), indexPath);
  const distributedView = path.join(root, "dist", ".ia.rules", "generated", "discovery.json");
  assert.deepStrictEqual(JSON.parse(fs.readFileSync(distributedView, "utf8")), discovery);
  const recordLines = indexText.split(/\r?\n/u)
    .filter((line) => line.startsWith('{"'))
    .map((line) => JSON.parse(line.replace(/,$/u, "")));
  assert.deepStrictEqual(recordLines, [...index.nodes, ...index.edges, ...index.paths]);
  assert.equal(index.generated, true);
  assert.equal(index.generation.tokenizer, "tiktoken");
  assert.equal(index.generation.tokenizerVersion, "0.13.0");
  assert.equal(index.generation.encoding, "o200k_base");
  const editingPaths = index.paths.filter((route) => route.nodes.includes("scenario.normative-editing"));
  const consumerScenarios = [
    "scenario.readme", "scenario.rcf-lifecycle", "scenario.repository-layout",
    "scenario.institutional-site", "scenario.documentation-portal", "scenario.multiple-targets",
  ];
  const consumerPaths = index.paths.filter((route) => consumerScenarios.includes(route.terminal));
  assert.deepEqual(consumerPaths.map(({ id, nodes }) => [id, nodes]), consumerScenarios.map((id, offset) =>
    [`path-${String(47 + offset).padStart(3, "0")}`, ["core.agents", id]]));
  for (const id of consumerScenarios) {
    const node = discovery.nodes.find((candidate) => candidate.id === id);
    assert.ok(node && node.type === "leaf" && node.triggers.length > 0);
    assert.ok(!node.triggers.includes("always"));
    assert.ok(discovery.edges.some((edge) => edge.to === id && edge.mode === "passive" && edge.condition !== "always"));
    assert.equal(hash(path.join(root, "dist", node.path)), hash(path.join(root, "src", node.path)));
  }
  const ui = discovery.nodes.find(node => node.id === "scenario.interface-design");
  assert.deepEqual(ui.triggers, ["UX/UI design", "interface prototyping", "interface implementation", "interface usability evaluation"]);
  assert.deepEqual(index.paths.filter(p => p.nodes.includes(ui.id)).map(p => p.nodes), [["core.agents", ui.id]]);
  assert.ok(discovery.edges.some(edge => edge.to === ui.id && edge.mode === "passive" && edge.condition !== "always"));
  assert.equal(hash(path.join(root, "dist", ui.path)), hash(path.join(root, "src", ui.path)));
  // A inclusão só é válida se mantiver os caminhos históricos e não criar carga incondicional.
  const additions = ["scenario.distributed", "capability.webapp", "capability.web-components", "resource.optimization", ...gameIds];
  const routes = index.paths.filter(route => additions.includes(route.terminal));
  assert.deepStrictEqual(routes.map(route => route.nodes), additions.map(id => ["core.agents", id]));
  assert.equal(index.paths.length - editingPaths.length - consumerPaths.length - routes.length - 1, 45);
  const manifest = JSON.parse(fs.readFileSync(path.join(root, "dist/.ia.rules/release-manifest.json"), "utf8"));

  /** Recupera o texto publicado e confronta destino, escopo e bytes da fonte. */
  function contract(id) {
    const node = discovery.nodes.find(candidate => candidate.id === id);
    const published = path.join(root, "dist", node.path);
    assert.ok(manifest.files.some(entry => entry.path === node.path), id);
    assert.equal(hash(published), hash(path.join(root, "src", node.path)));
    if (additions.includes(id)) {
      assert.deepStrictEqual(node.roles, ["final", "constructor"]);
      assert.ok(node.triggers.length && !node.triggers.includes("always"));
      const edges = discovery.edges.filter(edge => edge.to === id);
      assert.equal(edges.length, 1);
      assert.equal(edges[0].mode, "passive");
      assert.ok(edges[0].condition && edges[0].condition !== "always");
    }
    return fs.readFileSync(published, "utf8");
  }

  verifyGameResources(root, index, discovery, manifest, contract);
  const devices = contract("scenario.distributed");
  assert.match(devices, /Somente comunicação exige §2, somente saída exige §3, ambas exigem os dois/u);
  for (const requirement of ["Nenhum limite do exemplo é universal", "bloqueio do antigo coordenador",
    "antes** da serialização", "sem rede", "acesso revogado", "última vaga", "NAT restritivo"]) {
    assert.ok(devices.includes(requirement), requirement);
  }
  const core = contract("core.authority");
  assert.match(core, /DEVE conferir cada processo, etapa e microetapa/u);
  assert.match(core, /Pendência NÃO DEVE virar conclusão/u);
  assert.match(core, /Evento não autoriza execução/u);
  // Uma única cópia na saída e uma rota direta evitam custo em cenários alheios.
  const optimization = contract("resource.optimization");
  const resource = index.nodes.find(node => node.id === "resource.optimization");
  assert.match(core, /DEVE aplicar `\.\.\/resources\/optimization\.md` da fonte à entrega/u);
  assert.equal(resource.type, "leaf");
  assert.deepStrictEqual(resource.triggers, ["source code", "artifact generation", "build optimization", "artifact distribution"]);
  assert.equal(manifest.files.filter(file => file.path === resource.path).length, 1);
  const canonical = optimization.replace(/\r\n/gu, "\n");
  assert.equal(Buffer.byteLength(canonical), resource.bytes);
  assert.equal(crypto.createHash("sha256").update(canonical).digest("hex"), resource.sha256);
  assert.ok(!core.includes(canonical.trim()));
  const entry = index.nodes.find(node => node.id === index.root);
  assert.equal(routes.find(route => route.terminal === resource.id).tokens, entry.tokens + resource.tokens);

  // O texto distribuído governa o aceite inclusive quando só a transferência melhora.
  for (const requirement of [
    "DEVE investigar práticas atuais", "candidato, predecessor e base aprovada estável",
    "pontos independentes de mudança", "bytes redundantes por etapa", "transferência observada",
    "Simulação local DEVE ser identificada como estimativa", "gzip, Brotli", "especificidade e ordem",
    "tree-shaking", "efeitos colaterais", "code splitting", "LTO", "compatibilidade binária",
    "Prove equivalência", "PROIBIDO aceitar regressão cumulativa", "deslocamento de custo",
    "DEVE bloquear o aceite afetado", "Preserve a série histórica",
  ]) assert.ok(canonical.includes(requirement), requirement);
  const webapp = contract("capability.webapp");
  assert.match(webapp, /PROIBIDO iniciar[^.]+aprovação humana formal[^.]+versão exata/u);
  assert.match(webapp, /PROIBIDO publicar sem homologação concluída/u);
  assert.match(webapp, /recursos essenciais[^.]+\. Imediatamente depois[^.]+skeleton/u);
  for (const criterion of ["temas claro e escuro", "desktop, tablet e celular", "2G e 3G",
    "TypeScript, TSX, SCSS e HTML", "CSS puro", "nova aprovação", "em segundo plano"]) {
    assert.ok(webapp.includes(criterion), criterion);
  }
  const components = contract("capability.web-components");
  for (const item of ["Web Awesome", "Adobe Spectrum", "Material Design 3", "Tailwind UI", "DaisyUI",
    "Zag.js", "Shoelace", "última opção, Microsoft Fluent", "Font Awesome", "Lucide", "Tabler Icons",
    "Phosphor Icons", "Heroicons", "Bootstrap Icons", "remoção individual", "build DEVE eliminar"]) {
    assert.ok(components.includes(item), item);
  }
  for (const file of ["components.md", "webapp.md"]) {
    assert.ok(contract("scenario.interface-design").includes("capabilities/" + file));
    assert.ok(contract("scenario.web-page-like").includes("capabilities/" + file));
  }
  const authoring = contract("resource.editorial-authoring");
  for (const rule of ["literalidade", "paráfrase", "preservando e sinalizando", "restaure a sustentação",
    "NÃO DEVE criar perfil persistente", "Não atribua edição de IA"]) assert.ok(authoring.includes(rule), rule);
  assert.deepEqual(editingPaths.map(({ id, nodes }) => [id, nodes]), [
    ["path-046", ["core.agents", "scenario.normative-editing"]],
  ]);
  assert.equal(index.nodes.some((node) => node.id === "resource.editorial-review"), true);
  assert.equal(index.nodes.every((node) => Number.isInteger(node.tokens) && node.tokens > 0), true);
  for (const kind of ["leaf", "hybrid"]) {
    assert.equal(typeof index.metrics[kind].median, "number");
    assert.equal(typeof index.metrics[kind].populationStandardDeviation, "number");
  }
  const readme = fs.readFileSync(path.join(root, "README.md"), "utf8");
  const map = fs.readFileSync(mapPath, "utf8");
  assert.match(readme, /\| Terminal \| Rotas \| Mínimo \| Média \| Mediana \| Desvio padrão \| Máximo \|/u);
  assert.match(map, /O desvio padrão é populacional/u);

  const unitCode = [
    "import importlib.util,json,sys",
    "spec=importlib.util.spec_from_file_location('normative_graph',sys.argv[1])",
    "module=importlib.util.module_from_spec(spec)",
    "spec.loader.exec_module(module)",
    "paths=lambda kind,values:[{'terminalType':kind,'tokens':value} for value in values]",
    "cases={'even':module.summarize(paths('leaf',[1,2,3,4]))['leaf'],'odd':module.summarize(paths('leaf',[1,3,9]))['leaf'],'single':module.summarize(paths('hybrid',[7]))['hybrid'],'empty':module.summarize([])['leaf']}",
    "print(json.dumps(cases,separators=(',',':')))",
  ].join(";");
  const unit = childProcess.spawnSync("python", ["-c", unitCode, path.join(
    root,
    "src",
    ".ia.rules",
    "scenarios",
    "governance",
    "scripts",
    "normative-graph.py",
  )], {
    cwd: root,
    encoding: "utf8",
    env: {
      ...process.env,
      PYTHONDONTWRITEBYTECODE: "1",
      PYTHONIOENCODING: "utf-8",
      PYTHONPATH: path.join(root, ".ia.rules", "cache", "python"),
      PYTHONUTF8: "1",
    },
  });
  assert.equal(unit.status, 0, unit.stderr || unit.stdout);
  const cases = JSON.parse(unit.stdout);
  assert.deepEqual(cases.even, {
    count: 4,
    min: 1,
    average: 2.5,
    median: 2.5,
    populationStandardDeviation: 1.12,
    max: 4,
  });
  assert.deepEqual(cases.odd, {
    count: 3,
    min: 1,
    average: 4.33,
    median: 3,
    populationStandardDeviation: 3.4,
    max: 9,
  });
  assert.deepEqual(cases.single, {
    count: 1,
    min: 7,
    average: 7,
    median: 7,
    populationStandardDeviation: 0,
    max: 7,
  });
  assert.deepEqual(cases.empty, {
    count: 0,
    min: null,
    average: null,
    median: null,
    populationStandardDeviation: null,
    max: null,
  });
  const writeTest = childProcess.spawnSync("python", ["-B", path.join(__dirname, "normative-graph-write.py")], {
    cwd: root,
    encoding: "utf8",
    env: { ...process.env, PYTHONPATH: path.join(root, ".ia.rules", "cache", "python"), PYTHONUTF8: "1" },
  });
  assert.equal(writeTest.status, 0, writeTest.stderr || writeTest.stdout);
  console.log("NORMATIVE_GRAPH_TEST_OK");
}

main();
