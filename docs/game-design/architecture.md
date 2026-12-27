# GD15 · Arquitetura e implementação de regras

[Índice e critérios de evidência](index.md) · Recurso distribuído `resource.game.architecture` · RCF §31

**Decisão** — codificar sistemas de gameplay. O mesmo método ajuda a separar modelo e apresentação em simulação interativa. Fora de escopo — refatoração genérica sem estado interativo.

## GD15.1 · Godot · organização de cenas

Coesão e baixo acoplamento permitem instanciar uma cena sem depender de endereços externos frágeis. Injetar dependências no limite facilita substituir a apresentação por um teste. Sinais sem dono ou sem desconexão dificultam reproduzir a ordem. [Plataforma · Godot · organização de cenas](https://docs.godotengine.org/en/stable/tutorials/best_practices/scene_organization.html)

## GD15.2 · Unreal · autoridade da habilidade

Separar pedido, validação e execução explicita quem decide o resultado. Marcar uma habilidade para replicação não resolve por si só quando atributos e eventos serão vistos por cada parte. [Plataforma · Unreal · autoridade da habilidade](https://dev.epicgames.com/documentation/en-us/unreal-engine/using-gameplay-abilities-in-unreal-engine)

## GD15.3 · Unity · alternativa orientada a dados

Comparar cena composta com sistemas sobre dados uniformes é uma decisão sobre acesso e ciclo de vida. No primeiro caso é fácil localizar propriedade de poucos objetos. No segundo, meça iteração de entidades e custo das mudanças estruturais antes de migrar. [Método · Unity · alternativa orientada a dados](https://docs.unity3d.com/ja/current/Manual/com.unity.entities.html)

## Ensaio proposto

Exemplo de contrato. Entrada contém número de sequência e direção. Em passo válido, conferir se a sequência já foi aplicada, verificar energia e autorização, consumir uma unidade, registrar a sequência e emitir um evento identificado. Uma repetição devolve o resultado anterior sem novo débito. Teste energia zero, duas entradas no mesmo passo, cancelamento e reinstanciação do ouvinte.

**Evidência a conservar** — contratos de estado e incremento executável. Reexecute entradas registradas. Confira transições inválidas, duplicação, cancelamento, reinício e inscrição repetida. Compare evento e estado observável no build, inclusive se a apresentação atrasar.
