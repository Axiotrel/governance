# GD27 · Evolução, telemetria e proteção do jogador

[Índice e critérios de evidência](index.md) · Recurso distribuído `resource.game.live` · RCF §31

**Decisão** — operar serviço de jogo e eventos após lançamento. O mesmo método ajuda a avaliar intervenção em experiência interativa recorrente. Fora de escopo — métrica de página sem intervenção interativa.

## GD27.1 · PlayFab · configuração remota

Sobrescritas permitem mudar parâmetros sem substituir o executável. Aumentam a combinação de estados a testar. Registre configuração efetiva por sessão e assegure um padrão local compatível se ela expirar. [Plataforma · PlayFab · configuração remota](https://learn.microsoft.com/en-us/xbox/playfab/live-service-management/game-configuration/titledata/)

## GD27.2 · PlayFab · experimentação

Grupos de controle e tratamento separam alternativas concorrentes. A ferramenta não elimina viés de seleção ou contaminação em grupos que jogam juntos. Declare unidade de alocação, janela e hipótese antes da leitura. [Plataforma · PlayFab · experimentação](https://learn.microsoft.com/en-gb/gaming/playfab/live-service-management/game-configuration/experiments/quickstart)

## GD27.3 · FTC · caso Epic de 2023

O acordo trata de cobranças indesejadas e uso de padrões de interface que induzem compras. É um caso específico. Como decisão de projeto, diferencie inspecionar, comprar e confirmar, mostre moeda e custo compreensíveis e facilite sair e contestar. [Caso documentado · FTC · caso Epic de 2023](https://www.ftc.gov/news-events/news/press-releases/2023/03/ftc-finalizes-order-requiring-fortnite-maker-epic-games-pay-245-million-tricking-users-making)

## GD27.4 · Coideação comunitária e design prejudicial · ACM

Ao desenvolver ideias em comunidade, práticas de risco podem se propagar junto com soluções úteis. Para conteúdo de usuários revise incentivos, poder de moderação, capacidade de denúncia e efeitos de recomendações na visibilidade. Popularidade não confere aprovação ética. [Pesquisa · Coideação comunitária e design prejudicial · ACM](https://dl.acm.org/doi/pdf/10.1145/3677076#page=19)

## Ensaio proposto

Em um evento cooperativo, alocar amigos em versões incompatíveis contamina o ensaio. Considere alocar o grupo inteiro. Registre exposição real, conclusão, frustração declarada, erros e suporte por perfil. Mesmo que o retorno cresça, interrompa diante de perda de dados ou compras acidentais.

**Evidência a conservar** — plano de observação e interrupção. Teste evento duplicado, configuração antiga, indisponibilidade, reclamação, desativação e reversão. Rejeite coerção, gasto ambíguo, inferência causal sem desenho válido e melhoria média que esconda dano a um grupo.
