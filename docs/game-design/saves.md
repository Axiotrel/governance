# GD25 · Persistência, retomada e compatibilidade

[Índice e critérios de evidência](index.md) · Recurso distribuído `resource.game.saves` · RCF §31

**Decisão** — salvar ou migrar progresso de jogo. O mesmo método ajuda a retomar sessão interativa entre dispositivos. Fora de escopo — preferência isolada sem progresso de sessão.

## GD25.1 · Godot · persistência

Selecionar objetos persistentes e serializar dados permite reconstruir uma cena. JSON legível é útil para diagnóstico. Referências, tipos especiais e grandes volumes exigem conversão e decisões explícitas. Caminho de nó mutável é identidade frágil. [Plataforma · Godot · persistência](https://docs.godotengine.org/en/4.8/tutorials/io/saving_games.html)

## GD25.2 · Steam Cloud · sincronização

A suspensão de aparelho pode coincidir com escrita em vários arquivos. A documentação oferece sinalização de lotes. A plataforma não conhece o significado de progresso incompatível. Compare divergência e preserve a cópia recuperável antes da escolha. [Plataforma · Steam Cloud · sincronização](https://partner.steamgames.com/doc/features/cloud)

## Ensaio proposto

Interrompa a gravação depois dos dados e antes do índice. Na retomada selecione a última revisão íntegra. Atualize um salvamento com missão renomeada e dois clientes que avançaram offline. Horário do dispositivo não resolve sozinho qual progresso manter.

**Evidência a conservar** — esquema versionado e teste de recuperação. Teste salvar, carregar, migrar, repetir, interromper e restaurar com versões reais. Confira inventário, missões, opções e ausência de débito ou recompensa duplicada. Não destrua o último estado válido.
