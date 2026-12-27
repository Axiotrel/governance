# Uma travessia com luz limitada

[Voltar ao índice](index.md)

Este exemplo original acompanha uma mecânica do papel à manutenção. As decisões ilustram um método, sem impor gênero ou motor. É possível entrar direto na etapa correspondente a uma tarefa parcial.

## 1. Descoberta

Em uma sessão curta, uma pessoa procura a saída de uma estação durante uma queda de energia. A lanterna revela marcas no chão. O rádio pede uma pista. Ambos consomem a mesma bateria. A hipótese é que repartir o recurso cria uma escolha compreensível sob tensão. Se o jogador sempre aperta a mesma tecla ou espera sem decidir, a hipótese perde força. Uma versão de treinamento mede a capacidade de escolher uma rota depois, em outro mapa e sem o auxílio.

Faça o primeiro teste em papel com seis fichas e um mapa oculto. Observe se alguém poupa energia a ponto de nunca experimentar o rádio. Só depois construa um corredor em blocos para testar visibilidade, tempo de comando e conforto. No jogo por turnos, pause a decisão e mostre o custo antes da ação. Na versão em tempo real, avalie se o alerta chega cedo o bastante. Em dupla, assegure que quem está longe da lanterna também tenha informação e uma escolha própria.

**Decisão de marco.** Uma pessoa valida regras, outra verifica pistas e uma terceira observa sem instruir. Equipe solo pode alternar funções e convidar observador externo. Se a escolha não aparece, altere a informação antes de investir em modelagem. Se funciona, produza um corredor com arte, som, salvamento e exportação. Cronometre o segundo corredor para projetar o custo de produção.

## 2. Regra, código e falha

| Estado e comando | Guarda | Próximo estado e efeito |
|---|---|---|
| Em curso, iluminar | Carga ≥ 1 | Descontar 1 e revelar sinal local |
| Em curso, pedir pista | Carga ≥ 2 | Descontar 2 e revelar próximo marco |
| Carga insuficiente | Qualquer pedido pago | Preservar carga e explicar alternativa |
| Sem carga | Seguir corrimão | Alcançar abrigo sem custo, com rota mais lenta |
| Comando repetido | Mesmo identificador da sessão | Devolver recibo anterior, sem novo efeito |
| Sessão encerrada | Novo comando | Rejeitar sem alterar progresso |

**Pseudocódigo de referência** para uma sessão ordenada. A função de decisão é pura. A gravação de estado e recibo precisa ser atômica onde houver persistência. O emissor deduplica pelo identificador do evento.

```text
decidir(estado, pedido):
    se reciboExiste(estado, pedido.id):
        se conteúdo diverge do original: devolver conflito sem eventos
        devolver recibo anterior sem eventos
    se estado.encerrado: devolver rejeição
    regra = tabela.procurar(pedido.ação)
    se regra ausente ou guarda falsa: devolver rejeição com motivo
    próximo = regra.aplicarEmCópia(estado)
    exigir próximo.carga >= 0
    devolver próximo, recibo(pedido.id), evento(pedido.id, regra.sinal)
```

Com duas unidades e pedidos simultâneos, fixe a ordem por sequência autorizada. Rádio antes da luz deixa zero e rejeita a luz. Luz antes do rádio deixa uma unidade e rejeita o rádio. Se o design prometer resultado independente da ordem, esta regra falha e precisa de arbitragem diferente. Execute também dois pedidos com o mesmo identificador e conteúdos diferentes. A implementação deve detectar conflito de identidade sem novo débito.

## 3. Apresentação e narrativa

O corrimão tem contorno longo e sulcos em relevo. Uma placa triangular marca o abrigo. A marca precisa continuar distinguível em miniatura, sem cor e com partículas reduzidas. O feixe aponta antes do passo, sem deslocar a câmera à força. Ao interromper a animação, a cobrança continua vinculada à ação confirmada. Um alerta sonoro ganha legenda com direção e pista tátil opcional.

Uma operadora conhece apenas o setor em que trabalha. Cada intervenção tem motivo, informação mínima, consequência e intervalo. Uma escolha de diálogo pode aproximar as personagens sem abrir a porta à distância. Se um modelo sugerir conteúdo, verifique voz, referências, coerência, licença, custo e revisão humana. Se o serviço falhar, a linha autorada mantém a rota disponível. Nenhum texto livre altera inventário.

## 4. Teste e operação

- Uma pessoa nova recebe só o objetivo. Meça primeira decisão com custo, tentativas sem efeito, acesso ao abrigo e explicação posterior. Compare barreira de leitura com falha de entendimento. Não conclua sobre grupos ausentes.
- Em testes de máquina, reexecute comandos gravados com quadros irregulares. Interrompa a gravação entre ação e confirmação. A restauração deve recuperar o estado anterior ou o novo, sem meia cobrança. Um teste que deixe passar rádio gratuito deve falhar no controle negativo.
- Faça uma instalação limpa e uma atualização com salvamento antigo. Verifique textos longos, teclado e controle no alvo. Publique primeiro para um grupo controlado. Se uma rota paga bloquear a saída gratuita, interrompa a exposição, restaure os parâmetros aprovados e reexecute o caso.
- Para avaliar assistência de IA, compare duas propostas de pista contra alternativa humana no mesmo mapa. Registre tempo até integração, descartes, inconsistências, custo e legibilidade. Se o gerador produzir variantes que revelam a solução, preserve a versão autorada.

## Consulta mínima

| Solicitação | Seleção especializada | O que permanece fechado |
|---|---|---|
| Ajustar o corte de câmera da visita virtual | GD06 | Economia, narrativa e rede |
| Investigar pé deslizante em avatar autorado | GD11 | Geração assistida |
| Corrigir esse mesmo avatar gerado por IA | GD11 e GD22 | Diálogo e geração de níveis |
| Testar recuperação de progresso offline | GD25 | Pareamento e operação online |
| Alterar o rodapé do site de um estúdio | Nenhuma | Todos os módulos de jogos |
| Planejar jogo completo | GD02 inicialmente, demais por decisão efetiva | Disciplinas futuras até o respectivo marco |

Os exemplos omitem a governança comum e as demais rotas obrigatórias da atividade. A seleção é semântica, orientada pelo objetivo. A tabela não implementa um classificador automático.
