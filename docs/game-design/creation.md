# GD21 · IA na concepção, planejamento e código

[Índice e critérios de evidência](index.md) · Recurso distribuído `resource.game.creation` · RCF §31

**Decisão** — empregar IA para projetar, planejar ou implementar jogos. O mesmo método ajuda a usar IA para prototipar interação executável. Fora de escopo — programação sem assistência generativa específica.

## GD21.1 · Spjut et al. · workshop CVPR 2025

Uma game jam de poucos dias explorou IA em múltiplas modalidades, inclusive sugestão de título. Mostra viabilidade de exploração localizada. Não mede manutenção, ganho causal de produtividade em equipe ou operação de longo prazo. [Estudo de caso · Spjut et al. · workshop CVPR 2025](https://research.nvidia.com/index.php/publication/2025-06_generative-ai-game-jam-case-study-october-2024)

## GD21.2 · GameCraft-Bench · 2026

Em 140 tarefas Godot de 15 famílias, reproduzir uma mecânica não garantiu conteúdo suficiente, apresentação coerente ou retorno visual. Os números dependem dos modelos e das tarefas. Um menu que abre é prova fraca de um jogo inteiro. [Preprint · GameCraft-Bench · 2026](https://arxiv.org/abs/2606.17861)

## GD21.3 · 3AGameFactory-GameBench · 2026

Avaliar separadamente cena em blocos, ativos e refinamento revela onde a consistência se perde. Uma boa imagem isolada não comprova integração. Trate a comparação como preliminar, sem extrapolar a todos os gêneros. [Preprint · 3AGameFactory-GameBench · 2026](https://arxiv.org/abs/2612.01413)

## GD21.4 · SWE-Game · 2026

O estudo compara verificações de estado e reexecução com julgamento de vídeo no conjunto avaliado. A evidência executável captou comportamentos que a aparência não bastava para distinguir. Demonstrações produzidas pelo mesmo agente precisam de contraexemplos independentes. [Preprint · SWE-Game · 2026](https://arxiv.org/abs/2609.33678)

## GD21.5 · GDC · State of the Game Industry 2026

Mais de 2.300 profissionais de perfis distintos responderam ao levantamento. O panorama inclui adoção e opiniões sobre IA generativa. Respostas variam por função e pergunta. Uso relatado não mede produtividade. Registre quem revisa a sugestão, tempo de integração e trabalho descartado. [Levantamento · GDC · State of the Game Industry 2026](https://gdconf.com/article/gdc-2026-state-of-the-game-industry-reveals-impact-of-layoffs-generative-ai-and-more/)

## GD21.6 · Hassan · geração de protótipos a partir do GDD

A proposta extrai especificações estruturadas do documento de design para gerar uma base em C# para Unity. Compare o contrato extraído com o original antes de gerar. Uma omissão no plano pode se repetir em todo o código sem erro de compilação. [Preprint · Hassan · geração de protótipos a partir do GDD](https://arxiv.org/abs/2509.08847)

## GD21.7 · Game-Creation-Agents · 2026

O sistema experimental combina contratos de cena, referências visuais e manifesto de integração num fluxo para navegador. A separação sugere conferir nomes de ativos e ligações entre cenas antes da execução. Não implica vantagem universal de uma produção autônoma. [Preprint · Game-Creation-Agents · 2026](https://arxiv.org/abs/2610.16776)

## GD21.8 · A2Z GameSpec-Bench · 2026

A avaliação considera dependências entre requisitos. Para testar a fidelidade de uma missão, marque também os pré-requisitos. Uma saída que mostra a tela final sem cumprir a condição de vitória deve falhar mesmo com todos os elementos visuais presentes. [Preprint · A2Z GameSpec-Bench · 2026](https://arxiv.org/abs/2609.39564)

## Ensaio proposto

Parta de um requisito aprovado. Peça duas variações de regra com custo, conflito e teste de refutação, depois uma decomposição com dependências e premissas. Revise manualmente as estimativas. Faça a IA implementar uma ação em isolamento. Outra prova deve detectar o falso sucesso de animar um botão sem persistir a escolha. Compare tempo até aceite incluindo correções.

**Evidência a conservar** — comparação de alternativas e prova executável. Execute no alvo o percurso normal e a contraprova. Compare estado, resposta visual, preservação, retrabalho e custo total. Recuse ganho sem referência comparável ou saída sem procedência.
