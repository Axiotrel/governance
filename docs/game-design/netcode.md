# GD18 · Multijogador, autoridade e convivência

[Índice e critérios de evidência](index.md) · Recurso distribuído `resource.game.netcode` · RCF §31

**Decisão** — projetar partida multijogador ou sincronizar ações. O mesmo método ajuda a sincronizar simulação colaborativa com latência. Fora de escopo — sincronização comum de documentos.

## GD18.1 · Gabriel Gambetta · reconciliação

A previsão local favorece resposta imediata. Num servidor autoritativo, comandos numerados permitem reaplicar apenas os ainda não reconhecidos após corrigir o estado. A [interpolação remota](https://www.gabrielgambetta.com/entity-interpolation.html) suaviza posições com o custo de observar o passado. [Método · Gabriel Gambetta · reconciliação](https://gabrielgambetta.com/client-side-prediction-server-reconciliation.html)

## GD18.2 · GGPO · rollback

Prever entradas e reexecutar a partir de instantâneos reduz espera percebida. Exige estado reproduzível, histórico limitado e capacidade de refazer passos. Reemitir áudio, compras ou progressão a cada reexecução produz efeitos duplicados. [Ferramenta · GGPO · rollback](https://www.ggpo.net/)

## GD18.3 · PlayFab · formação de partidas

Filas combinam restrições e podem relaxá-las com espera. Avalie tamanho de grupo, regiões, habilidade, função e desequilíbrio. Tempo médio de fila esconde minorias que não encontram partida. [Plataforma · PlayFab · formação de partidas](https://learn.microsoft.com/xbox/playfab/multiplayer/matchmaking/config-queues)

## GD18.4 · Xbox · transparência de 2024

Denúncia, bloqueio e silenciamento coexistem com moderação reativa. Disponibilizar o botão não prova que a vítima consegue interromper o contato. Teste o percurso em sessão e após sair. [Relato · Xbox · transparência de 2024](https://cms-assets.xboxservices.com/assets/e6/b2/e6b287c0-2c63-4fe8-8d98-e21423323c7a.pdf?n=XBOX+Platform+and+Game+Studios+Transparency+Report+2024.pdf#page=24)

## Ensaio proposto

Receba estado que reconhece até 41 enquanto o cliente já executou 42 e 43. Corrija na base 41 e reaplique 42–43 uma vez. Atrase e duplique o pacote 41. Confirme que uma recompensa e seu som ocorrem no máximo uma vez e que a reconexão não perde o resultado.

**Evidência a conservar** — protocolo temporal e ensaio de partida. Injete atraso variável, perda, duplicação, reordenação, cliente lento, abandono e reconexão. Verifique convergência, justiça, caudas de espera e ausência de efeito externo repetido.
