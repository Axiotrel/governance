# Guia de operação do Axiotrel

[Voltar ao README](../README.md) · [Comandos](#comandos-de-referência) · [Atualização](#atualização-segura-da-governança) · [Issues](#inbox-construtora-de-issues) · [Release](#release)

Execute os comandos na raiz Git do projeto. Para escolher a operação, confira os [efeitos e modos de inspeção](#orquestradores-all-in-one). A publicação de conteúdo do projeto e a entrega de uma versão do software têm fluxos distintos.

## Estado atual e arquitetura

| Superfície | Situação vigente                                                                                                    |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------- |
| Desenvolvimento | alterações em `dev`; uma FT concluída deve convergir para `main` antes do encerramento                                                                        |
| Fonte distribuível | [`src/`](../src/) contém exclusivamente fontes com efeito direto e manifestado no produto                                                                         |
| Infraestrutura interna | [`constructor/`](../constructor/), [`config/`](../config/) e [`test/`](../test/) permanecem fora do payload, assim como os [workflows internos](../.github/workflows/) |
| Produto publicado | [`dist/`](../dist/) e o ZIP versionado contêm os arquivos autorizados pelo [manifesto de release](../dist/.ia.rules/release-manifest.json), inclusive os adaptadores de compatibilidade                                      |
| Entrada normativa | [`AGENTS.md`](../AGENTS.md) é o entrypoint curto; [`.ia.rules/agents.inc.md`](../.ia.rules/agents.inc.md) preserva o corpo integral sob carregamento condicionado     |
| Configuração | [`.ia.rules/config/`](../.ia.rules/config/) rege o consumidor; [`config/`](../config/) é exclusiva do Construtor                                                     |
| Estado operacional | [`.ia.rules/continue.ia`](../.ia.rules/continue.ia); [handoff.md](../handoff.md) é sua projeção gerada                                                                |

O [índice](../index.json), o [mapa de distribuição](../dist/.ia.rules/distribution/) e os hashes delimitam o produto operacional. Os estudos públicos ficam em [docs/](../docs/) e acompanham o pacote documental separado. Relatórios internos do construtor ficam fora do produto.

## Contratos de scripts

O contrato tipado reutilizável fica em [`.ia.rules/core/contracts.md`](../.ia.rules/core/contracts.md); os metaarquivos de CLI e contexto ficam em [`.ia.rules/meta/`](../.ia.rules/meta/). O [índice de metadados](../.ia.rules/meta/index.json) relaciona scripts e contextos mínimos (`build`, `release`, `publish`, `maintenance`, `update`, `validation` ou `ia`). Especializações do consumidor pertencem aos pontos oficiais documentados no [contrato de extensões locais](../.ia.rules/core/contracts.md) e não são sobrescritas por `update:agents`.

No produto e no release, a configuração central reside exclusivamente em [`.ia.rules/config/`](../.ia.rules/config/): [`core.json`](../.ia.rules/config/core.json) contém defaults portáteis, [`repository.json`](../.ia.rules/config/repository.json) especializa este repositório e [`schema.json`](../.ia.rules/config/schema.json) versiona o formato. A configuração exclusiva do Construtor permanece em [`config/`](../config/) e não integra o payload. Precedência: CLI → ambiente/`AGENTS_CONFIG_JSON` → configuração local → repositório → core. Os hooks de `publish` e `dev-live` seguem o [contrato de publicação de conteúdo](../.ia.rules/scenarios/content-publication/scenario.md) e a raiz configurada em [`core.json`](../.ia.rules/config/core.json).

## Plataformas, runtimes e hooks

- A [matriz do Construtor](../.github/workflows/runtime-matrix.yml) executa `npm test` em `ubuntu-latest`, `macos-latest` e `windows-latest`, com Node.js 24 e Python 3.14.
- Todo workflow distribuível que invoque Node.js, npm, npx, JavaScript ou TypeScript deve materializar Node.js 24 ou superior antes da primeira invocação. Workflow sem execução Node não instala runtime desnecessário.
- O release usa os hooks opcionais definidos no [contrato de release](../.ia.rules/scenarios/release/scenario.md), com os eventos `prepare`, `verify` e `published`.
- `publish` e `dev-live` usam cadeias independentes `pre` → `main` → `post`, documentadas no [contrato de hooks](../.ia.rules/core/contracts.md#ct-6--contexto-e-resultado-de-hook).
- Hook ausente não cria comportamento implícito. Sem hook principal, `publish` retorna `PUBLISH_NAO_APLICAVEL` e `dev-live` retorna `DEV_LIVE_NAO_APLICAVEL`.
- Hooks de `publish`/`dev-live` recebem `operation`, `args`, `configuration` e `rootDir`; hooks de release recebem o evento e o payload validado com `version`/`asset`. Falha interrompe as fases seguintes e preserva o código de erro.

## Comandos de referência

- `npm run clean`: remove [`dist/`](../dist/), [`index.json`](../index.json) e [handoff.md](../handoff.md) gerados.
- `npm run check`: executa `agent:verify`. Para rodar a suíte de testes, use `npm test`.
- `npm run release -- <versao>`: executa o ciclo completo all-in-one e acompanha a comprovação remota.
- `npm run publish -- [args]`: executa o fluxo hookable de publicação de conteúdo; neste construtor retorna `PUBLISH_NAO_APLICAVEL` sem hook local.
- Use `npm run update:agents -- --dry-run` para inspecionar o plano e `npm run update:agents -- --check` para consultar o estado. A execução sem opções aplica a atualização, cria commit quando necessário e pode enviar a branch.
- `npm run dev-live`: chama o hook local de desenvolvimento. Sem hook principal, retorna `DEV_LIVE_NAO_APLICAVEL`.
- `npm run release:trigger -- <versao>`: cria o gatilho transitório `release` para o workflow técnico.
- `npm run release:publish -- <versao>`: executa o ciclo completo de release e aguarda a comprovação remota.
- `npm run agent:status`: resume capacidades canônicas.
- `npm run agent:filter -- --run <comando> [args]`: entrega a saída do comando em JSONL compacto e ordenado para IA.
- `npm run agent:index`: gera [`index.json`](../index.json) minificado a partir de [`src/`](../src/).
- `npm run agent:dist`: gera [`dist/`](../dist/), [`dist/package.json`](../dist/package.json), [`dist/release.json`](../dist/release.json) e o pacote versionado.
- `npm run agent:verify`: valida scripts, indexador e dist.
- `npm run agent:autoupdate`: alias transitório de `update:agents`; `agents:autoupdate`, `agent:agents` e `agents:update` permanecem equivalentes durante a migração.

## Orquestradores all-in-one

`release`, `publish` e `update:agents` são as três entradas universais. Os comandos `agent:*` e `shared:*` são implementação operacional, diagnóstico ou compatibilidade; integrações devem chamar a entrada universal correspondente para não duplicar o fluxo.

| Comando | Finalidade                                                      | Efeito externo normal | Modo seguro                                                   |
| ----------------------------------- | --------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------- |
| `npm run release -- <versão>` | construir, validar, versionar, publicar e comprovar uma release | commits, pushes, tag, GitHub Release, asset, fechamento de issues vinculadas e convergência de branches | `--dry-run` |
| `npm run publish -- [args]` | publicar conteúdo de Negócio pelo hook oficial do repositório   | definido exclusivamente pelo hook [`publish.js`](../.ia.rules/scenarios/content-publication/scenario.md) aplicável | ausência do hook principal resulta em `PUBLISH_NAO_APLICAVEL` |
| `npm run update:agents -- [opções]` | convergir a governança gerenciada para a release autenticada | backup de divergências, atualização, commit e push da branch atual                                      | `--check` ou `--dry-run` |

### `release`: release técnico completo

Pré-condições: branch `dev` por padrão, worktree limpo, versão semântica explícita e ainda não publicada, [workflow de release](../.github/workflows/release.yml), remoto configurado e permissão de push. GitHub CLI autenticado é necessário para acompanhar e comprovar o resultado; sem `gh`, o gatilho é enviado e a observação remota fica pendente.

```powershell
npm run release -- --help
$versao = Read-Host "Versão inédita autorizada"
npm run release -- $versao --dry-run
```

Após validar a prévia, use `npm run release -- $versao` para publicar e acompanhar a execução. A opção `--no-watch` termina após enviar o gatilho. Nesse caso, confira o resultado remoto separadamente. Para substituir a configuração central, acrescente, por exemplo, `--branch dev --primary main --remote origin --workflow release.yml`.

O fluxo cria commits separados para versão e artefato, gera e valida [`dist/`](../dist/), envia o arquivo-gatilho `release`, publica tag/asset/GitHub Release, executa hooks, conclui issues vinculadas à versão e confirma a convergência `dev`/`main`. Uma execução interrompida depois do commit de preparação é retomada pelo mesmo comando e versão, sem repetir a etapa já comprovada.

Falhas comuns são conclusivas: `BRANCH_RELEASE_INVALIDA`, `WORKTREE_NAO_LIMPO`, `VERSAO_JA_PUBLICADA`, `WORKFLOW_RELEASE_AUSENTE` e `CONVERGENCIA_REMOTA_PENDENTE`. Não use `--force`, rebase destrutivo ou descarte de estado para contorná-las.

### Verificação das entradas do produto

Execute `npm run agent:verify` antes dos efeitos locais e na CI. O verificador compara os comandos gerenciados com a projeção recebida e segue os aliases npm até o orquestrador. Para registrar outras entradas com a mesma finalidade, use `lifecycle.entries` em `.ia.rules/config/agents.local.json`. Por exemplo, `{"lifecycle":{"entries":{"publish":["site:enviar"]}}}` exige que `site:enviar` delegue a publicação inteira, como em `"site:enviar": "npm run publish --"`. Coloque a preparação e a verificação nos hooks oficiais.

O diagnóstico `ROTA_OFICIAL_INVALIDA` identifica a entrada e a obrigação. A inspeção lê os scripts sem executá-los. Ela reconhece delegações npm simples e desvios explícitos em workflows. Uma entrada obrigatória opaca exige delegação verificável. A inspeção estática não comprova os efeitos internos de código arbitrário. Confira a execução dos hooks e a propagação das falhas em ensaio.

### `publish`: publicação de conteúdo por hooks

`publish` não significa release. O cenário somente se aplica quando o [RCF do repositório](../RCF.md) declarar conteúdo de Negócio publicável e existir o hook principal previsto no [cenário de Publicação de Conteúdo](../.ia.rules/scenarios/content-publication/scenario.md). Argumentos posteriores a `--` são entregues ao hook sem interpretação material pelo núcleo.

```powershell
# Neste Construtor, sem hook principal, retorna PUBLISH_NAO_APLICAVEL.
npm run publish

# Exemplo de argumentos definidos pelo repositório consumidor.
npm run publish -- --channel web --locale pt-BR
```

Exemplo mínimo do hook local [`publish.js`](../.ia.rules/scenarios/content-publication/scenario.md):

```js
// hook principal de publicação
module.exports = async function publish(context) {
  return {
    published: true,
    arguments: context.args,
    root: context.rootDir,
  };
};
```

Os hooks opcionais [`publish.pre.js`](../.ia.rules/core/contracts.md#ct-3--eventos-e-hooks) e [`publish.post.js`](../.ia.rules/core/contracts.md#ct-3--eventos-e-hooks) podem preparar e verificar o processo, mas não substituem o hook principal nem devem duplicar build, hospedagem ou validação já oficiais.

### Como inspecionar e aplicar uma atualização

```powershell
npm run update:agents -- --help
npm run update:agents -- --check
npm run update:agents -- --dry-run
```

`--check` verifica se a instalação está atual. Se o comando terminar com erro, confira o diagnóstico para distinguir uma versão pendente de uma falha de acesso ou validação. `--dry-run` mostra a origem e o plano de alterações. Nenhum dos dois aplica a atualização ou publica a branch.

Antes de aplicar, confira `git status -sb` e os commits que serão enviados. **`npm run update:agents` pode criar um commit e enviar a branch atual ao remoto.** A opção `--force` solicita reaplicação de uma origem válida. Confira o resultado com `npm run update:agents -- --check`.

Falha de download, integridade, handoff ou validação encerra sem fallback para o runtime antigo. Quando houver backup, a localização prevista no [cenário de atualização](../.ia.rules/core/update/scenario.md) é informada para inspeção e exclusão humana posterior.

### Evolução upstream de AGENTS.md

[`AGENTS.md`](../AGENTS.md) na raiz rege este repositório construtor; [`src/AGENTS.md`](../src/AGENTS.md) é a aplicação-fonte distribuível e não a sincroniza automaticamente. Em um consumidor, `npm run agent:upstream:check -- --offline` identifica o estado sem rede. A configuração local opcional descrita no [contrato upstream](../.ia.rules/core/update/upstream.json), ou o campo `agentsUpstream` do [`package.json`](../package.json), declara `role` (`consumer`, `constructor` ou `dual`), `upstreamRepository`, candidato, limites e cache; candidato não é destino autoritativo.

- `agent:upstream:prepare -- <evidence.json>` sanitiza e grava proposta revisável em extensão local.
- `agent:upstream:publish -- <proposal.json> --authorize` verifica destino, duplicação e token externo antes de criar issue; sem `--authorize`, nenhuma ação externa ocorre.
- `agent:upstream:assess -- <proposal.json>` produz grau e resposta concisa para mantenedor; `agent:upstream:apply-assessment` exige autorização e pode notificar colaboradores somente por opção explícita.
- `agent:test:upstream` verifica sanitização e template sem depender de rede.

### Inbox construtora de issues

O [workflow de inbox](../.github/workflows/issues-inbox.yml) recebe somente eventos `issues` de abertura, edição, reabertura ou rotulagem. O payload é sanitizado antes de criar a inbox local prevista no [cenário de compartilhamento upstream](../.ia.rules/scenarios/governance/upstream-sharing/scenario.md); o workflow publica essa inbox como artefato por 30 dias e não inclui credenciais ou cabeçalhos.

- `agent:inbox:event -- <evento.json>` valida, sanitiza e indexa um evento localmente.
- `agent:inbox:evaluate -- <registro.json>` produz `rejected`, `not_recommended`, `recommended` ou `highly_recommended`, sem efeito externo.
- `agent:inbox:process -- <evento.json> --role constructor` encadeia indexação e avaliação; `--authorize` é obrigatório para comentário e label.
- `agent:inbox:fetch -- <numero> --role constructor` permite a execução manual; `--dry-run` não emite efeito remoto.
- `agent:inbox:apply -- <avaliacao.json> --role constructor --authorize` comenta recusas e não-recomendações; nos graus recomendados adiciona somente o label configurado e uma justificativa técnica curta. Aceite, fechamento, alteração de fonte e release permanecem decisões humanas.
- `agent:inbox:approve -- --issue <numero> --role constructor --authorize` registra o aceite humano aplicando `agents:approved` e o comentário `Aprovada para implementação.` de forma idempotente. Labels de recomendação, isoladamente, nunca autorizam implementação; a FT é criada e correlacionada pela sincronização posterior.
- `agent:inbox:sync-approved -- --role constructor` baixa todas as issues abertas com `agents:approved` e persiste a inbox sanitizada. Para demandas comportamentais, o [ciclo de issues](../.ia.rules/scenarios/governance/issue-lifecycle.md) exige correlacionar as FTs normativa e de código por identidade estável. Reclassifique a FT genérica legada sem renumerá-la e confira se existe a complementar.
- `agent:inbox:start -- --role constructor --authorize` deve ser executado após o push da correlação; `agents:in-development` indica ciclo da issue ativo, não início de código. O comentário deve listar ambas as FTs e seus estados.
- `agent:inbox:bind-release -- <versao> --role constructor` vincula à versão FTs correlacionadas concluídas. `agent:inbox:complete-release -- <versao> --role constructor --authorize` comenta, marca `agents:fixed` e fecha somente quando todas as FTs necessárias ao escopo da issue estiverem concluídas.

O [workflow de issues aprovadas](../.github/workflows/approved-issues.yml) executa o mesmo ciclo por label, agenda horária ou despacho manual. O [workflow de release](../.github/workflows/release.yml) vincula as FTs antes do artefato e só finaliza o release após atualizar todas as issues corrigidas pela versão.

- `agent:test:inbox` testa sanitização, classificação e índice idempotente sem rede.

### Atualização segura da governança

`update:agents` usa o manifesto versionado recebido no ZIP do release ou na branch primária como definição completa do núcleo gerenciado. Antes de commitar, o atualizador também prepara [`.gitignore`](../.gitignore), [`package.json`](../package.json) e arquivos análogos necessários para permitir o versionamento do núcleo gerenciado; no caso de [`.gitignore`](../.gitignore), usa bloco delimitado e preserva regras locais. Após download e extração únicos, o bootstrap valida o runtime manifestado e passa bastão ao [`update-agents.js`](../.ia.rules/core/runtime/scripts/update-agents.js) da própria release por estado HMAC; esse processo carrega dependências da release, trata o repositório somente como target e retoma sem repetir rede ou fase. Falha de integridade encerra sem fallback ao runtime antigo. O estado local anterior é consultado apenas para converter formatos, gerar backup compactado de divergência e remover caminhos antes gerenciados; ele não conserva arquivo que a origem deixou de declarar. Os namespaces locais definidos no [cenário de atualização](../.ia.rules/core/update/scenario.md) nunca entram no lock, no plano de limpeza ou na sobrescrita.

A release inclui [`release.json`](../dist/release.json) apontando para o [mapa de distribuição versionado](../dist/.ia.rules/distribution/). Esse mapa audita o payload completo, separa arquivos gerenciados, locais, opcionais, gerados e obsoletos e torna a atualização fail-safe: mapa inválido na release bloqueia antes de escrita; mapa local antigo ausente ou quebrado vira diagnóstico e não impede convergência para uma release válida.

Migração de upstream usa [`.ia.rules/core/update/upstream.json`](../.ia.rules/core/update/upstream.json). O predecessor publica uma release-ponte com a mesma versão e os mesmos assets do sucessor; depois da instalação, `update:agents` consulta o sucessor sem gravar configuração durante `--check` ou `--dry-run`.
Consumidor cujo adaptador legado preserve os scripts antigos executa uma única vez o [`autoupdate.js`](../.ia.rules/core/runtime/scripts/autoupdate.js); o wrapper atualiza o núcleo, cria um segundo commit exclusivo para os aliases e publica a branch atual. Depois disso, `npm run update:agents` é a entrada canônica.

Cada alteração estrutural do formato traz um descritor de linguagem, marcador de variação e conversor histórico. Configurações equivalentes devem preferir o mesmo parser e descritor para manter transições verificáveis.

- `npm run agent:handoff`: gera [handoff.md](../handoff.md) a partir de [`.ia.rules/continue.ia`](../.ia.rules/continue.ia).

## Release

- O [workflow de release](../.github/workflows/release.yml) executa release manual ou por commit contendo apenas o gatilho `release` na raiz.
- Somente o arquivo `release` na raiz funciona como gatilho transitório; o workflow remove o arquivo e cria commit `release:`. `publish` fica reservado à Publicação de Conteúdo e este repositório não a aplica.
- As [notas da release](https://github.com/Axiotrel/governance/releases/latest/download/release-note.txt) e o pacote versionado são gerados localmente por `agent:release` antes da publicação do GitHub Release marcado como latest.
- O ZIP operacional segue o [manifesto da versão](../dist/.ia.rules/release-manifest.json). Confira os caminhos e as exceções de compatibilidade com `npm run agent:verify`. O [pacote de documentação](../docs/documentacao.md) é gerado separadamente.
- Release publicado em `dev` converge a branch primária (`main`, senão `master`); conflito de merge interrompe o workflow.

### Convergência manual de `dev` para `main`

Use este procedimento somente após concluir a FT, com o worktree limpo e a validação integral aprovada. O caminho padrão é fast-forward; não use `--force`, rebase de `main` publicado ou descarte de alterações para contornar divergência.

```powershell
git switch dev
git pull --ff-only origin dev
npm run agent:verify
git switch main
git pull --ff-only origin main
git merge --ff-only dev
git push origin main
git switch dev
git merge-base --is-ancestor main dev
```

O último comando deve retornar sucesso: `main` está no mesmo commit de `dev` ou é ancestral dele. Se o fast-forward falhar, interrompa a publicação, revise a divergência, realize merge normal somente quando ela for compatível, resolva conflito explicitamente, execute novamente `npm run agent:verify` e só então envie `main`.

## Normas

- [RCF.md](../RCF.md): contrato material do projeto.
- [Guia de documentação e releases](../docs/documentacao.md) para verificar o índice do RCF, gerar o portal e conferir o ZIP documental.
- [AGENTS.md](../AGENTS.md): governança operacional aplicável a este repositório.
- [src/AGENTS.md](../src/AGENTS.md): fonte do artefato normativo distribuível.
- [src/.ia.rules/core/update/scenario.md](../src/.ia.rules/core/update/scenario.md): contrato de atualização automática.
- [src/.ia.rules/scenarios/web/page-like/scenario.md](../src/.ia.rules/scenarios/web/page-like/scenario.md): cenário Web Page Like.
- [src/.ia.rules/scenarios/release/scenario.md](../src/.ia.rules/scenarios/release/scenario.md): cenário Release.
- [src/.ia.rules/scenarios/release/capabilities/package-registry.md](../src/.ia.rules/scenarios/release/capabilities/package-registry.md): capacidade normativa opt-in de registro de pacote.
- [src/.ia.rules/scenarios/application-update/scenario.md](../src/.ia.rules/scenarios/application-update/scenario.md): verificação normativa opt-in de atualização aplicacional.
- [src/.ia.rules/scenarios/governance/issue-lifecycle.md](../src/.ia.rules/scenarios/governance/issue-lifecycle.md): segregação e encerramento idempotente de issues vinculadas.
- [src/.ia.rules/scenarios/content-publication/scenario.md](../src/.ia.rules/scenarios/content-publication/scenario.md): cenário Publicação de Conteúdo.
