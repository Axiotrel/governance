# GD06 · Comandos, câmera e resposta

[Índice e critérios de evidência](index.md) · Recurso distribuído `resource.game.feel` · RCF §31

**Decisão** — regular sensação de controle e câmera jogável. O mesmo método ajuda a ajustar manipulação direta ou câmera de visita virtual. Fora de escopo — animação passiva sem comando.

## GD06.1 · Pichlmair e Johansen · Game Feel

O levantamento de mais de 200 fontes distingue comportamento físico, realce perceptivo e apoio à intenção. Inércia ajusta movimento, um pulso comunica impacto e uma janela de tolerância ajuda o comando. Intensificar efeitos não corrige atraso. [Síntese · Pichlmair e Johansen · Game Feel](https://arxiv.org/abs/2011.09201)

## GD06.2 · Itay Keren · câmera lateral

A câmera deve resolver a previsão exigida pela ação. Uma zona neutra reduz oscilações, antecipação revela a rota e seguir cada inversão pode encobrir a área útil. O caso lateral não define uma câmera universal. [Prática · Itay Keren · câmera lateral](https://www.gdcvault.com/play/1022244/Scroll-Back-The-Theory-and)

## GD06.3 · Microsoft · conforto em realidade mista

Movimento visual sem deslocamento físico equivalente merece controles específicos. Compare teleporte, rotação em passos e movimento contínuo, sem impor a mesma configuração a todos. A recomendação para um dispositivo não certifica conforto. [Plataforma · Microsoft · conforto em realidade mista](https://learn.microsoft.com/th-th/windows/mixed-reality/design/comfort)

## Ensaio proposto

Marque tempos de contato físico, amostragem, consumo, simulação e primeiro quadro visível. Se um comando chega 30 ms antes do pouso, compare fila de intenção e descarte. Uma fila longa demais executa a ação após a pessoa desistir. Teste também a inversão junto a uma parede.

**Evidência a conservar** — linha temporal da entrada à resposta. Meça atraso até resposta no alvo. Reproduza toque curto, foco perdido, inversão, quedas de quadros e entrada simultânea. Verifique comandos indevidos e legibilidade com efeitos reduzidos.
