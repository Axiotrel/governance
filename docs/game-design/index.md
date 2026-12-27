# Game Design e desenvolvimento de jogos

Guia de consulta por decisão · 27/12/2026 · [Caso integrado](caso.md) · [Voltar à documentação](../documentacao.md)

Quem ajusta o atraso de um comando começa em [GD06](feel.md). Quem precisa provar que um personagem não repete uma recompensa após reconexão consulta [GD18](netcode.md), acrescentando [GD25](saves.md) apenas se houver persistência. Uma equipe pode seguir o [caso integrado](caso.md) para combinar áreas ao longo de um projeto.

A tabela liga a pergunta à pesquisa e à norma. Cada estudo contém achados numerados, fontes diretas, implicações, limites e um ensaio proposto. A coluna de aplicação abre a instrução curta que acompanha a distribuição. O índice e os estudos ficam no ZIP de documentação da versão. Os projetos consumidores recebem as instruções individuais, selecionadas pelos gatilhos da descoberta oficial.

| Estudo | Atividade fora de jogos | Aplicação |
|---|---|---|
| [GD01 · Experiência, motivação e regras](design.md) | modelar escolhas em uma simulação | [hipótese de experiência e tabela de transições](../../src/.ia.rules/resources/game/design.md) |
| [GD02 · Escopo, equipes e produção iterativa](production.md) | coordenar produção interativa multidisciplinar | [plano de marcos com risco, corte e responsáveis](../../src/.ia.rules/resources/game/production.md) |
| [GD03 · Protótipos e fatia vertical](prototype.md) | validar interação de um simulador antes da produção | [experimento reproduzível e decisão de investimento](../../src/.ia.rules/resources/game/prototype.md) |
| [GD04 · Equilíbrio, progressão e economia](balance.md) | calibrar dificuldade de exercícios adaptativos | [modelo de progressão com limites e contraprovas](../../src/.ia.rules/resources/game/balance.md) |
| [GD05 · Níveis, orientação e ensino](levels.md) | ensinar um percurso em ambiente virtual | [grafo de caminhos e sequência de aprendizagem](../../src/.ia.rules/resources/game/levels.md) |
| [GD06 · Comandos, câmera e resposta](feel.md) | ajustar manipulação direta ou câmera de visita virtual | [linha temporal da entrada à resposta](../../src/.ia.rules/resources/game/feel.md) |
| [GD07 · Acessibilidade e interfaces jogáveis](access.md) | oferecer controles e sinais equivalentes em experiências interativas | [matriz de barreiras e caminhos equivalentes](../../src/.ia.rules/resources/game/access.md) |
| [GD08 · Pesquisa com jogadores e decisão](playtest.md) | medir experiência em atividade gamificada | [protocolo com evidência e limites](../../src/.ia.rules/resources/game/playtest.md) |
| [GD09 · Direção de arte e linguagem visual](art.md) | projetar hierarquia visual para ilustração interativa | [guia de estilo e prova de leitura](../../src/.ia.rules/resources/game/art.md) |
| [GD10 · Ativos 2D, 3D e integração](assets.md) | preparar ativos para visualizador interativo | [especificação de exportação e ativo reimportável](../../src/.ia.rules/resources/game/assets.md) |
| [GD11 · Animação e continuidade de movimento](animation.md) | validar movimento de avatar em demonstração interativa | [mapa de poses, eventos e transições](../../src/.ia.rules/resources/game/animation.md) |
| [GD12 · Áudio interativo e sinalização](audio.md) | codificar estado por som em um simulador | [mapa de eventos, mixagem e alternativas](../../src/.ia.rules/resources/game/audio.md) |
| [GD13 · Enredo, personagens e construção de mundos](story.md) | estruturar narrativa ramificada em formação | [bíblia narrativa e grafo de consequências](../../src/.ia.rules/resources/game/story.md) |
| [GD14 · Escolha de engine e ferramentas](engine.md) | comparar runtimes de visualização em tempo real | [matriz eliminatória e ensaio exportado](../../src/.ia.rules/resources/game/engine.md) |
| [GD15 · Arquitetura e implementação de regras](architecture.md) | separar modelo e apresentação em simulação interativa | [contratos de estado e incremento executável](../../src/.ia.rules/resources/game/architecture.md) |
| [GD16 · Relógios, colisão e simulação](simulation.md) | simular movimento independente da renderização | [política temporal e reprodução física](../../src/.ia.rules/resources/game/simulation.md) |
| [GD17 · Desempenho e escalabilidade](performance.md) | estabilizar quadros de cena interativa | [perfil reproduzível por dispositivo](../../src/.ia.rules/resources/game/performance.md) |
| [GD18 · Multijogador, autoridade e convivência](netcode.md) | sincronizar simulação colaborativa com latência | [protocolo temporal e ensaio de partida](../../src/.ia.rules/resources/game/netcode.md) |
| [GD19 · Comportamento de agentes e navegação](npc.md) | simular decisões de entidades autônomas em ambiente virtual | [modelo de percepção, escolha e rota](../../src/.ia.rules/resources/game/npc.md) |
| [GD20 · Geração procedural e coautoria](procedural.md) | produzir cenários variados de treinamento sob restrições | [gerador limitado com validador independente](../../src/.ia.rules/resources/game/procedural.md) |
| [GD21 · IA na concepção, planejamento e código](creation.md) | usar IA para prototipar interação executável | [comparação de alternativas e prova executável](../../src/.ia.rules/resources/game/creation.md) |
| [GD22 · IA para ativos, ilustração e movimento](synthetic.md) | prototipar ilustração ou avatar assistido por IA | [folha de consistência e registro de procedência](../../src/.ia.rules/resources/game/synthetic.md) |
| [GD23 · Diálogo gerado e IA durante a sessão](dialogue.md) | conduzir personagem conversacional de treinamento | [contrato de geração e resposta de contingência](../../src/.ia.rules/resources/game/dialogue.md) |
| [GD24 · Automação e validação de jogabilidade](qa.md) | validar simulação por reprodução de ações | [matriz de regressão e caso mínimo](../../src/.ia.rules/resources/game/qa.md) |
| [GD25 · Persistência, retomada e compatibilidade](saves.md) | retomar sessão interativa entre dispositivos | [esquema versionado e teste de recuperação](../../src/.ia.rules/resources/game/saves.md) |
| [GD26 · Integração, localização e lançamento](delivery.md) | distribuir experiência interativa multiplataforma | [matriz de distribuição e reversão](../../src/.ia.rules/resources/game/delivery.md) |
| [GD27 · Evolução, telemetria e proteção do jogador](live.md) | avaliar intervenção em experiência interativa recorrente | [plano de observação e interrupção](../../src/.ia.rules/resources/game/live.md) |

## Consulta seletiva

Na edição instalada, use a descoberta já validada pela governança. Localize os metadados da atividade atual antes de ler a instrução. Por exemplo, uma busca literal por `resource.game.animation` em `.ia.rules/generated/discovery.json` recupera o nó e sua condição. Para uma tarefa nova, procure a finalidade em `triggers`, confira a exclusão na aresta correspondente e abra apenas o `path` aplicável. A busca textual só reduz a leitura. A decisão considera significado, inclusive sinônimos. Uma menção a animação no histórico não ativa a folha.

Uma vez selecionada a atividade, consulte a ficha de mesmo nome no ZIP de documentação apenas quando precisar da fundamentação, alternativas ou exemplo. Para revisão de um achado, localize o identificador dentro da ficha. Use a documentação da mesma versão que está instalada.

## Como interpretar a pesquisa

A revisão dirigida combinou consultas a artigos e anais, sínteses, documentação das ferramentas, estudos de produção, apresentações e diários profissionais. O recorte inclui fundamentos históricos e trabalhos disponíveis até a data acima. Foram registrados 90 achados, incluindo resultados negativos e incertezas. Os vínculos de cada ficha servem para aprofundar ou contestar uma conclusão. Quando só o resumo, trecho, ficha de publicação ou descrição da palestra estava acessível, o registro limita a atribuição ao que estava visível.

- **Estudo e síntese.** Resultados empíricos valem para os grupos, medidas e condições investigados. Uma revisão de métodos nem sempre compara sua eficácia. Em GD01.3 e GD05.3 há exemplos de medidas com resultados diferentes.
- **Fundamento, modelo e método.** Organizam a análise e produzem hipóteses. MDA, por exemplo, não estima a reação de um indivíduo.
- **Prática, guia e relato.** Informam decisões em contextos conhecidos. Um caso de estúdio, uma entrevista ou um vídeo não estabelece efeito causal. Nos vídeos foram usadas as descrições públicas, sem alegar revisão quadro a quadro.
- **Plataforma e ferramenta.** Documentam capacidades ou políticas da versão indicada. Verificar a versão alvo, contrato e data antes de depender de API, licença, loja ou recurso em evolução.
- **Pesquisa emergente.** Preprints e protótipos sugerem ensaios. Tarefas, modelos e métricas variam, o que impede ordenar ferramentas por resultados de estudos distintos.

A observação atribuída a cada fonte é seguida de interpretação de projeto. Decisões de aplicação, contraprovas e ensaios são propostas desta síntese. Os exemplos numéricos de saldo e tempo são cálculos ilustrativos. Não foram conduzidos testes com jogadores, medições em hardware nem benchmarks de modelos nesta pesquisa. Eficácia no produto, custo real e cobertura de públicos permanecem questões de cada implementação. Não se reivindica revisão sistemática exaustiva de toda a produção mundial.

## Cobertura do pedido

| Aspecto verificado | Registros e aplicação |
|---|---|
| Fundamentos, estilos, padrões, eficiência, erros, alternativas e evidência | GD01–GD27, comparação e contraprova de cada ficha |
| Planejamento, documentação viva, produção ágil, protótipos e arquitetura | GD02–03, GD14–16, GD21, GD26 e caso integrado |
| Mecânicas, sistemas, regras, dinâmica, atratividade, progressão e jogador | GD01, GD04–08, GD13, GD18–20, GD27 |
| Estilização, identidade, ilustração, arte 2D e 3D, animação, som, ativos | GD06–07, GD09–12, GD17, GD22 |
| História, personagens, mundo, agência, coerência e interesse | GD01, GD05, GD13, GD19–20, GD23 |
| Inteligência artificial em planejamento, concepção, design, código, arte e outros conteúdos | GD11, GD19–24, controles humanos do caso integrado |
| Implementação, validação, publicação e evolução | GD14–18, GD24–27, atualização e correção no caso integrado |
| Adendo 1 · registro de achados, inclusive limites e resultados negativos | Identidades GDnn.m, tópico, síntese e fonte em cada registro |
| Adendo 2 · rastreabilidade | Solicitação FT-172, tabela, RCF §31, folha de mesmo nome, teste do grafo e relatório FT-176 |
| Adendo 3 · ciclos | Diário abaixo, dúvidas residuais declaradas, repetição apenas com pergunta nova |
| Adendo 4 · ativação seletiva e transversal | 27 condições positivas, usos externos e exclusões nas fichas e na descoberta. Casos combinados e negativos no exemplo |

## Revisão e manutenção

1. **Fundamentos e experiência.** A primeira organização em 13 atividades identificou o risco de confundir percepção, permanência e domínio. O cruzamento de MDA, teoria da autodeterminação, PXI, metanálise educacional e tutoriais separou medidas e delimitou inferências. Faltavam tecnologia, automação e pós-lançamento.
2. **Cadeia técnica.** Acrescentadas 14 atividades até a operação, totalizando 83 registros iniciais. A revisão separou uso de IA no processo, ativos sintéticos, personagens em execução, agentes convencionais, geração procedural e testes. Persistiam lacunas em planejamento assistido, encontros abertos, pesquisa inclusiva e ideias comunitárias.
3. **Contraprovas.** Mais sete registros em GD05.4, GD08.4, GD21.5–8 e GD27.4 cobrem essas lacunas. Acesso direto aos capítulos online de Component e State de Game Programming Patterns não foi confirmado. A análise de composição, ciclo de vida e dados usa as referências verificáveis em GD14–15. Faltava provar seleção e distribuição reais, tratadas na FT-175.
4. **Evolução.** Ao mudar plataforma, evidência, público ou escopo, reabra o identificador afetado. Registre pergunta, data, fonte primária, método, resultado, contraexemplo, decisão e impacto. Preserve o histórico e compare com a regra anterior. Revise índice, RCF, instrução e prova juntos. Evidência ausente ou conflitante fica explícita até nova investigação.
