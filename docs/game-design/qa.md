# GD24 · Automação e validação de jogabilidade

[Índice e critérios de evidência](index.md) · Recurso distribuído `resource.game.qa` · RCF §31

**Decisão** — automatizar teste de jogabilidade ou sessão. O mesmo método ajuda a validar simulação por reprodução de ações. Fora de escopo — teste sem estado de sessão.

## GD24.1 · Epic · Automation Test Framework

Separe testes de regras e testes funcionais de níveis completos. Asserções sobre estado podem verificar pontuação e transições, enquanto amostras visuais verificam apresentação. As duas falham de formas distintas. [Plataforma · Epic · Automation Test Framework](https://dev.epicgames.com/documentation/en-us/unreal-engine/automation-test-framework-in-unreal-engine)

## GD24.2 · Epic · Gauntlet

Orquestrar servidor e vários clientes é distinto de definir o que significa sucesso na partida. O executor reúne processos e sinais. O projeto ainda precisa de critérios observáveis, término, limpeza e diagnóstico. [Plataforma · Epic · Gauntlet](https://dev.epicgames.com/documentation/en-us/unreal-engine/gauntlet-automation-framework-in-unreal-engine)

## GD24.3 · Personas procedurais com MCTS

Políticas com objetivos diferentes percorrem o conteúdo de maneiras distintas. Use um perfil que explora e outro que termina rapidamente para encontrar rotas ignoradas. Um agente otimizado para recompensa não representa uma população real. [Pesquisa · Personas procedurais com MCTS](https://ieeexplore.ieee.org/document/8295256/)

## GD24.4 · Aprendizado por reforço para testes · CoG

O trabalho mostra uso em cobertura, detecção de problemas e análise de dificuldade. Compare com sequência roteirizada e busca simples. O custo de treinar e manter pode ser desproporcional para uma regra pequena. [Pesquisa · Aprendizado por reforço para testes · CoG](https://ieee-cog.org/2020/papers/paper_215.pdf#page=1)

## Ensaio proposto

Para uma missão, o oráculo exige uma chave antes da abertura e exatamente uma recompensa. Grave semente, versão, entradas por passo, eventos e resumo do estado. Interrompa durante a confirmação. Reduza a sequência até a menor divergência. Mude a ordem da recompensa para comprovar que o teste acusa a falha.

**Evidência a conservar** — matriz de regressão e caso mínimo. Exija um controle negativo, repetição após correção e exercício de pausa, falha, retorno e término. Separe falha intermitente de êxito. Automação não comprova emoção ou compreensão humana.
