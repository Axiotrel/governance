# GD17 · Desempenho e escalabilidade

[Índice e critérios de evidência](index.md) · Recurso distribuído `resource.game.performance` · RCF §31

**Decisão** — otimizar renderização ou execução de jogo. O mesmo método ajuda a estabilizar quadros de cena interativa. Fora de escopo — otimização sem prazo de quadro.

## GD17.1 · Unity · alocações

O perfil de CPU permite localizar alocação por quadro. Uma captura de memória responde a outra pergunta, sobre retenção. Correlacione pausas e alocação antes de introduzir pools que retêm memória. [Plataforma · Unity · alocações](https://docs.unity3d.com/kr/6000.0/Manual/performance-track-garbage-collection.html)

## GD17.2 · Android · ADPF

A capacidade térmica do aparelho muda durante a sessão. Uma cena fluida por segundos pode degradar após aquecimento. Meça desempenho sustentável, carga e recuperação em hardware representativo. [Plataforma · Android · ADPF](https://developer.android.com/games/optimize/adpf)

## GD17.3 · Godot · caminhos de renderização

A complexidade dos efeitos e o conjunto de dispositivos mudam o caminho de renderização útil. Compare remoção de transparências sobrepostas, resolução, iluminação e níveis de detalhe com a mesma câmera e a mesma cena. [Plataforma · Godot · caminhos de renderização](https://docs.godotengine.org/en/stable/tutorials/rendering/renderers.html)

## Ensaio proposto

A 60 quadros por segundo o intervalo nominal é 16,67 ms. Uma média de 15 ms pode coexistir com p99 de 45 ms. Capture quadro, fila de comandos e alocações na travessia mais cara. Reduza temporariamente só a resolução. Se nada muda, investigue CPU e sincronização antes de simplificar toda a arte.

**Evidência a conservar** — perfil reproduzível por dispositivo. Compare distribuição, picos e percentis com a base aprovada. Repita sob carga, aquecimento e pouca memória. Mantenha leitura de sinais e resposta dos controles em cada nível de qualidade.
