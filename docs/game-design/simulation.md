# GD16 · Relógios, colisão e simulação

[Índice e critérios de evidência](index.md) · Recurso distribuído `resource.game.simulation` · RCF §31

**Decisão** — implementar física, colisão ou atualização temporal. O mesmo método ajuda a simular movimento independente da renderização. Fora de escopo — animação pré-renderizada.

## GD16.1 · Glenn Fiedler · passo temporal

Um acumulador consome tempo em passos regulares e guarda fração para interpolar. Se processar um passo custa mais que o intervalo que ele representa, o atraso se acumula. Reserve folga, limite recuperação e defina o destino do excedente. [Prática · Glenn Fiedler · passo temporal](https://gafferongames.com/post/fix_your_timestep/)

## GD16.2 · Box2D · World

O passo inclui detecção, integração e solução de restrições. Mais subpassos podem melhorar precisão, com trabalho adicional. Investigue objetos rápidos em paredes finas antes de aumentar globalmente a frequência. [Plataforma · Box2D · World](https://box2d.org/documentation/group__world.html)

## Ensaio proposto

Exemplo com passo de 10 ms e saldo zero. Quadros de 16, 16 e 18 ms produzem 1, 2 e 2 passos, com saldos 6, 2 e 0 ms. Após uma pausa de dois segundos, um teto de quatro passos exige uma política explícita para o restante. Descartar tempo pode quebrar sincronia em rede. Reproduza também com renderização irregular.

**Evidência a conservar** — política temporal e reprodução física. Compare a mesma sequência sob taxas e atrasos diferentes. Verifique colisão veloz, bordas, repouso, retomada e sobrecarga. Passo fixo sozinho não comprova igualdade entre máquinas.
