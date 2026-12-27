# GD14 · Escolha de engine e ferramentas

[Índice e critérios de evidência](index.md) · Recurso distribuído `resource.game.engine` · RCF §31

**Decisão** — selecionar engine ou ferramentas de produção de jogo. O mesmo método ajuda a comparar runtimes de visualização em tempo real. Fora de escopo — correção local sem troca de tecnologia.

## GD14.1 · Godot · renderizadores

Forward+, Mobile e Compatibility atendem combinações diferentes de dispositivo e recursos. Primeiro elimine alternativas que não exportam ou não oferecem o efeito indispensável. Uma demonstração no editor não comprova o backend do usuário. [Plataforma · Godot · renderizadores](https://docs.godotengine.org/en/stable/tutorials/rendering/renderers.html)

## GD14.2 · Phaser · cenas

Cenas independentes favorecem separar jogo, mapa e interface em experiências 2D de navegador. Teste ciclo de vida, foco e suspensão reais. Uma aplicação web pequena pode dispensar uma cadeia de produção 3D. [Plataforma · Phaser · cenas](https://docs.phaser.io/phaser/concepts/scenes)

## GD14.3 · Unreal · habilidades

O framework de habilidades trata execução e replicação de ações. É uma opção para habilidades complexas em rede. Verifique custo de configuração frente a um conjunto pequeno de ações locais. [Plataforma · Unreal · habilidades](https://dev.epicgames.com/documentation/en-us/unreal-engine/using-gameplay-abilities-in-unreal-engine)

## GD14.4 · Unity · Entities

O pacote oferece arquitetura de entidades, componentes e sistemas. Pode interessar a processamento homogêneo em lote. Disponibilidade não demonstra necessidade ou ganho, que depende também da experiência e das ferramentas da equipe. [Plataforma · Unity · Entities](https://docs.unity3d.com/ja/current/Manual/com.unity.entities.html)

## Ensaio proposto

Execute a mesma cena com entrada, uma transição, áudio, carregamento e exportação nas duas candidatas restantes. Registre licença e versão consultadas, acesso aos destinos, tempo de iteração, tamanho inicial, memória, quadro lento e falhas. Para equipe pequena inclua tempo para outra pessoa modificar uma regra e restaurar o build.

**Evidência a conservar** — matriz eliminatória e ensaio exportado. Exporte uma cena equivalente no alvo mais restrito. Registre custo medido, riscos, decisão, alternativa rejeitada e condição para rever. Não eleja por popularidade ou desempenho no editor.
