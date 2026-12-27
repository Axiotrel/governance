# GD19 · Comportamento de agentes e navegação

[Índice e critérios de evidência](index.md) · Recurso distribuído `resource.game.agents` · RCF §31

**Decisão** — definir decisão ou navegação de NPC. O mesmo método ajuda a simular decisões de entidades autônomas em ambiente virtual. Fora de escopo — orquestrar agentes de desenvolvimento.

## GD19.1 · Game AI Pro · simulação de árvores

Um agente opera sobre o que conhece do mundo. Exponha sensores, memória, tempo de reação e falha da ação. Separar observação de estado real permite detectar um personagem que reage a algo que não viu. [Prática · Game AI Pro · simulação de árvores](https://www.gameaipro.com/GameAIPro/GameAIPro_Chapter08_Simulating_Behavior_Trees.pdf#page=1)

## GD19.2 · Bill Merrill · utilidade e árvores de comportamento

Árvores estruturam sequências e alternativas. Uma decisão de utilidade ordena ações elegíveis por contexto. Escalas incompatíveis e empates instáveis causam decisões surpreendentes. Para poucos modos exclusivos, uma máquina de estados é mais fácil de rastrear. [Método · Bill Merrill · utilidade e árvores de comportamento](https://www.gameaipro.com/GameAIPro/GameAIPro_Chapter10_Building_Utility_Decisions_into_Your_Existing_Behavior_Tree.pdf)

## GD19.3 · Amit Patel · Red Blob Games

Busca em largura atende custo uniforme. Dijkstra explora por custo acumulado não negativo. A* soma estimativa até a meta. Para exigir caminho ótimo, justifique a heurística e a política de reabertura. Escolher caminho não resolve colisão entre agentes. [Método · Amit Patel · Red Blob Games](https://www.redblobgames.com/pathfinding/a-star/introduction.html)

## Ensaio proposto

Uma sentinela perde contato visual. Registre posição conhecida, decaimento da confiança, pontuação entre procurar e voltar e próximo instante permitido de troca. Remova uma ponte. O agente precisa abandonar a rota inválida e explicar a alternativa, sem consultar a posição oculta.

**Evidência a conservar** — modelo de percepção, escolha e rota. Registre observação, decisão e trajeto. Teste empate, agente preso, caminho impossível, muitas entidades e informação oculta. Reproduza com sementes e estados registrados.
