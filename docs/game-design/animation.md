# GD11 · Animação e continuidade de movimento

[Índice e critérios de evidência](index.md) · Recurso distribuído `resource.game.animation` · RCF §31

**Decisão** — animar personagem, objeto ou transição jogável. O mesmo método ajuda a validar movimento de avatar em demonstração interativa. Fora de escopo — reprodução de vídeo pronto.

## GD11.1 · Lasseter · animação 2D aplicada ao 3D

Antecipação, encenação, arcos, tempo, sobreposição e continuidade comunicam intenção e massa. A resposta interativa muda a restrição. Uma antecipação longa pode ensinar perigo em um adversário e fazer o controle direto parecer lento. [Fundamento · Lasseter · animação 2D aplicada ao 3D](https://courses.cs.washington.edu/courses/cse458/23au/resources/lasseter.pdf#page=1)

## GD11.2 · Clavet · Motion Matching na GDC

Buscar movimento compatível em uma base de poses e trajetórias reduz a autoria manual de certas transições. Exige dados que cubram o espaço desejado e orçamento de busca. Para poucos estados explícitos, clipes e transições autoradas são mais fáceis de inspecionar. [Produção · Clavet · Motion Matching na GDC](https://www.gdcvault.com/play/1023280/Motion-Matching-and-The-Road)

## GD11.3 · Tevet et al. · Human Motion Diffusion Model

Difusão permite sintetizar movimentos condicionados. Controle, custo e adaptação ao esqueleto específico continuam questões de produção. Compare saída bruta e corrigida por contato, colisão, retargeting e tempo de limpeza. [Pesquisa · Tevet et al. · Human Motion Diffusion Model](https://arxiv.org/abs/2209.14916)

## Ensaio proposto

Marque intenção, preparação, contato, consequência e recuperação de um salto. Varie inclinação, direção no ar e interrupção por pouso. Compare separadamente quadro, marcador de contato e instante da simulação. Um pé parado na pose pode deslizar no espaço global.

**Evidência a conservar** — mapa de poses, eventos e transições. Teste transições interrompidas, repetição, mudança de velocidade e diferentes taxas de quadros. Inspecione apoio, penetração, silhueta, continuidade e atraso. Não aprove movimento só em quadros estáticos.
