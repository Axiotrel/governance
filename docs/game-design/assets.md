# GD10 · Ativos 2D, 3D e integração

[Índice e critérios de evidência](index.md) · Recurso distribuído `resource.game.assets` · RCF §31

**Decisão** — produzir e importar sprites, texturas ou modelos. O mesmo método ajuda a preparar ativos para visualizador interativo. Fora de escopo — escolha de paleta sem produção de ativos.

## GD10.1 · Godot · animação de sprites

Quadros separados simplificam revisão individual. Uma folha alinha sequências, mas impõe recorte, pivô e margens estáveis. Confira ordem, transparência, sangramento em atlas e quadro inicial depois de exportar. [Plataforma · Godot · animação de sprites](https://docs.godotengine.org/en/stable/tutorials/2d/2d_sprite_animation.html)

## GD10.2 · Godot · múltiplas resoluções

Escala inteira favorece regularidade no pixel art. Pode desperdiçar espaço ou exigir enquadramento distinto. Separe resolução lógica do desenho e tamanho da interface. Teste proporções extremas antes de consolidar o atlas. [Plataforma · Godot · múltiplas resoluções](https://docs.godotengine.org/en/stable/tutorials/rendering/multiple_resolutions.html)

## GD10.3 · Blender · exportação glTF

Um GLB permite agrupar malha, imagens e informações relacionadas. Nem todo recurso do editor se traduz no importador do alvo. Compare arquivo único com texturas externas por distribuição, cache e reuso. Fixe as versões do par exportador e leitor. [Plataforma · Blender · exportação glTF](https://docs.blender.org/manual/en/dev/addons/scene_gltf2.html)

## Ensaio proposto

Crie um ativo de referência com um metro, marca assimétrica e pivô indicado. Reimporte e confira orientação contra o chão, contagem de materiais, brilho e caixa de colisão. No 2D use borda de alto contraste para revelar vazamento entre quadros em escala não inteira.

**Evidência a conservar** — especificação de exportação e ativo reimportável. Reimporte no alvo e compare dimensões, cor, orientação, custo e aparência em movimento, perto e longe. Verifique dependências ausentes, bordas, redução e substituição sem editar o derivado.
