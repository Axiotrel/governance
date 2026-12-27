# Axiotrel/governance

**Governança portátil para equipes que desenvolvem software com agentes de IA.** O Axiotrel reúne as regras de trabalho do agente, os requisitos do produto e as verificações de entrega. Uma equipe pode retomar uma mudança em outra sessão, descobrir quais instruções se aplicam e conferir o que chegou à versão publicada.

[![Builder - matriz de runtimes](https://github.com/Axiotrel/governance/actions/workflows/runtime-matrix.yml/badge.svg?branch=dev)](https://github.com/Axiotrel/governance/actions/workflows/runtime-matrix.yml?query=branch%3Adev)
[![Builder - mapa normativo](https://github.com/Axiotrel/governance/actions/workflows/normative-graph.yml/badge.svg?branch=dev)](https://github.com/Axiotrel/governance/actions/workflows/normative-graph.yml?query=branch%3Adev)

[Começar](#uso-rápido) · [Recursos](#recursos) · [Game Design](#game-design-e-desenvolvimento-de-jogos) · [Guia de operação](docs/operacao.md) · [Última release](https://github.com/Axiotrel/governance/releases/latest) · [MPL-2.0](LICENSE)

## Como funciona

1. **Descobrir.** [AGENTS.md](AGENTS.md) orienta a leitura. O [índice de descoberta](.ia.rules/generated/discovery.json) indica quando abrir cada módulo. A tarefa define o que ler.
2. **Planejar.** O [RCF](RCF.md) (*Reference Compliance Framework*) descreve os requisitos verificáveis do produto. Uma frente de trabalho (FT) liga a solicitação ao plano, às decisões e às evidências.
3. **Verificar.** Testes e manifestos confrontam requisitos, fontes e arquivos gerados. O [mapa normativo](src/.ia.rules/generated/normative-map.md) mostra os caminhos de leitura e o custo de cada um.
4. **Entregar.** A automação prepara a versão, verifica os pacotes e acompanha a publicação. O consumidor pode inspecionar o plano de atualização antes de alterar o repositório.

## Uso rápido

### Em um projeto que já usa o Axiotrel

Na raiz Git, com [Node.js](https://nodejs.org/) 24 ou superior, npm e acesso à origem configurada, confira a branch e simule a atualização.

```sh
git status -sb
npm run update:agents -- --dry-run
```

A prévia identifica a versão de origem. Se o projeto já estiver atualizado, a saída inclui `sem alteracoes normativas`. **Sem opções, `npm run update:agents` pode criar um commit e enviar a branch ao remoto.** Revise também alterações preparadas e commits locais ainda não enviados. Depois de aplicar, execute `npm run update:agents -- --check`. O resultado esperado é a versão instalada sem mudanças normativas pendentes. Consulte o [guia de atualização](docs/operacao.md#atualização-segura-da-governança) para interpretar divergências e backups.

### Para conhecer ou desenvolver o construtor

Para explorar o produto, abra a [última release](https://github.com/Axiotrel/governance/releases/latest). O arquivo `agents-v<VERSÃO>.zip` contém a governança distribuída. O arquivo `documentation-v<VERSÃO>.pkzip` é um ZIP separado com o manual, os estudos e o RCF daquela revisão. Consulte o [guia de documentação](docs/documentacao.md) para uso offline.

Para validar este repositório, use um clone local com Git, Node.js 24, npm e Python 3.14, como na [matriz de testes](.github/workflows/runtime-matrix.yml). Execute em ambiente de desenvolvimento com as dependências do Python isoladas.

```sh
python -m pip install -r src/.ia.rules/scenarios/governance/scripts/requirements-normative-graph.txt
npm ci
npm run agent:status
npm test
```

O comando de estado informa as capacidades e restrições locais. A suíte termina com `TEST_OK` quando todas as verificações passam. Para acompanhar uma publicação pelo terminal, use também a GitHub CLI (`gh`) autenticada. Os fluxos que enviam alterações exigem permissão no destino.

## Recursos

Os diferenciais do Axiotrel são a leitura seletiva das regras, o vínculo entre requisitos e entregas e a separação entre o núcleo distribuído e as extensões de cada projeto.

| Necessidade da equipe | Como o Axiotrel atende | Onde conferir |
|---|---|---|
| Controlar o contexto | O agente seleciona instruções por atividade e papel. O grafo registra o custo e identifica caminhos inválidos. | [Roteamento](src/.ia.rules/core/routing.md) |
| Retomar trabalho | O estado local registra FTs, decisões e pendências. Um resumo gerado mostra as frentes em andamento. | [Resumo atual](handoff.md) · [Estado e TO-DOs](src/.ia.rules/scenarios/governance/state-and-todo.md) |
| Rastrear requisitos | O mapa do RCF vincula requisitos ao commit que materializou a mudança. O ciclo de issues associa frentes concluídas à entrega. | [Rastreabilidade](src/.ia.rules/resources/traceability.md) · [Issues](src/.ia.rules/scenarios/governance/issue-lifecycle.md) |
| Detectar regressões graduais | A norma exige comparar fonte e artefato com o predecessor e uma base aprovada. Tamanho gerado, armazenamento e transferência são medidos separadamente. | [Otimização de ponta a ponta](src/.ia.rules/resources/optimization.md) |
| Adaptar sem perder extensões | Hooks integram comportamentos locais. O atualizador preserva divergências gerenciadas em backup e verifica a integridade da origem. | [Contratos](src/.ia.rules/core/contracts.md) · [Atualização](src/.ia.rules/core/update/scenario.md) |
| Validar interfaces e conteúdo | Há rotas específicas para protótipos, componentes, interação entre dispositivos e edição de texto. | [WebApps](src/.ia.rules/scenarios/web/page-like/capabilities/webapp.md) · [Ícones e componentes](src/.ia.rules/scenarios/web/page-like/capabilities/components.md) · [Segunda tela](src/.ia.rules/scenarios/distributed/scenario.md) · [Edição autoral](src/.ia.rules/resources/editorial-authoring.md) |

### Game Design e desenvolvimento de jogos

A [v0.1.28](https://github.com/Axiotrel/governance/releases/tag/v0.1.28) acrescentou **27 módulos de uso independente**. Os [27 estudos](docs/game-design/index.md) organizam 90 achados com referências, limites e ensaios propostos. O [exemplo de uma estação com luz limitada](docs/game-design/caso.md) acompanha uma decisão de jogo desde o protótipo em papel até a recuperação de uma partida interrompida.

| Tarefa | Instrução especializada |
|---|---|
| Ajustar a câmera de uma visita virtual | [Comandos, câmera e resposta](src/.ia.rules/resources/game/feel.md) |
| Verificar se uma recompensa é aplicada duas vezes após reconexão | [Sincronização de ações](src/.ia.rules/resources/game/netcode.md) |
| Corrigir o movimento de um avatar gerado por IA | [Animação](src/.ia.rules/resources/game/animation.md) e [ativos sintéticos](src/.ia.rules/resources/game/synthetic.md) |
| Avaliar se um treinamento ensina uma tarefa | [Experiência e motivação](src/.ia.rules/resources/game/design.md) e [teste com participantes](src/.ia.rules/resources/game/playtest.md) |

Uma correção no rodapé do site de um estúdio, por exemplo, dispensa os módulos de jogos. Na v0.1.28, cada módulo de jogos ocupa **193 a 242 tokens**. A entrada comum continua com 400 tokens. O [relatório de verificação](constructor/reports/FT-176.md) detalha também o aumento do índice e do tamanho do pacote. Esses valores medem o texto indicado, sem incluir a descoberta, o histórico ou as demais regras acionadas. Os testes conferem os vínculos e a distribuição. A qualidade da experiência ainda precisa ser avaliada no produto com seu público.

## Estado atual e arquitetura

Este repositório constrói a governança e também a utiliza. A versão instalada rege o trabalho local. A fonte em desenvolvimento passa a reger cada consumidor após a atualização.

| Caminho | Responsabilidade |
|---|---|
| [AGENTS.md](AGENTS.md) e [.ia.rules/](.ia.rules/) | Governança instalada e [núcleo de autoridade](.ia.rules/core/authority.md) |
| [src/](src/) | Fontes que compõem o produto, conforme o [manifesto de distribuição](src/.ia.rules/distribution/source-manifest.json) |
| [dist/](dist/) | Produto gerado, [mapa de distribuição](dist/.ia.rules/distribution/) e metadados da versão |
| [constructor/](constructor/), [config/](config/) e [test/](test/) | Ferramentas, configuração e testes exclusivos do construtor |
| [docs/](docs/) | Guias e estudos que acompanham o pacote de documentação |

<!-- agents:normative-metrics:start -->
### Métricas do grafo normativo

Tokenizer exato: `tiktoken 0.13.0` (`o200k_base`, alvo `gpt-4o`); revisão `bd6dd3c`; fonte `a3bf83972518`. [Mapa completo](src/.ia.rules/generated/normative-map.md).

O desvio padrão é populacional e considera uma observação por rota válida.

| Terminal | Rotas | Mínimo | Média | Mediana | Desvio padrão | Máximo |
|---|---:|---:|---:|---:|---:|---:|
| Folha | 78 | 499 | 1213.26 | 803.5 | 1145.31 | 8895 |
| Híbrido | 6 | 400 | 1483.67 | 1480.5 | 746.05 | 2770 |
<!-- agents:normative-metrics:end -->

## Documentação e contribuição

- [Guia de operação](docs/operacao.md) explica configuração, comandos, hooks, atualização, triagem de issues e publicação.
- [Guia de documentação](docs/documentacao.md) mostra como consultar o RCF, gerar o portal e validar o pacote documental.
- [AGENTS.md](AGENTS.md) define a conduta do agente. O [RCF](RCF.md) especifica o produto. [INIT-REPO.md](INIT-REPO.md) orienta a inicialização e a revisão do contrato.
- [Catálogo de estudos](docs/game-design/index.md) organiza as evidências por decisão de projeto.

Para reportar um problema ou propor uma melhoria, [consulte as issues](https://github.com/Axiotrel/governance/issues) e procure trabalho relacionado no [resumo das frentes](handoff.md). Informe a versão, o ambiente, como reproduzir o problema e a diferença entre o resultado esperado e o observado. Remova credenciais e dados pessoais dos exemplos. Ao alterar o construtor, trabalhe em `dev`, mantenha a fonte em `src/` e valide os arquivos gerados com `npm run check`.

## Autoria

[JeanCarloEM.com](https://jeancarloem.com)

## Repositório

[Axiotrel/governance](https://github.com/Axiotrel/governance), antes `Axiotrel/agents.md`, transferido de `jcempro/agents.md` e anteriormente mantido em [JeanCarloEM/agents.md](https://github.com/JeanCarloEM/agents.md).

**Axiotrel** e `agents.md` designam o mesmo construtor de normas. Uma distinção expressa ou uma referência inequívoca, como o arquivo `AGENTS.md` de outro projeto, prevalece. O desenvolvedor pode substituir a marca conforme o RCF §0.

## Licença

[Mozilla Public License 2.0](LICENSE) · [Texto integral na Mozilla](https://www.mozilla.org/MPL/2.0/)
