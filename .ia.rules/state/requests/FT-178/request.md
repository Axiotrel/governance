https://github.com/Axiotrel/governance/issues/32

Normatizar o uso obrigatório do Localworker por padrão

# Normatizar o uso obrigatório do Localworker por padrão

A Governança DEVE estabelecer que, sempre que a integração Localworker estiver disponível no dispositivo, seu uso seja obrigatório por padrão nas tarefas compatíveis com as capacidades e o tipo de IA instalado, especialmente em codificação, desenvolvimento, configuração e atividades análogas.

A obrigatoriedade admite exclusivamente duas exceções:
- **Solicitação explícita em contrário:** quando o usuário determinar que a tarefa não seja encaminhada ao Localworker.
- **Inadequação comprovada:** quando houver conhecimento prévio e confiável de que a IA instalada no Localworker não é adequada à finalidade solicitada.

A avaliação de adequação DEVE considerar não apenas a capacidade isolada da IA, mas também a eficiência global da execução, incluindo custos de processamento, orquestração e iterações entre o supervisor e o Localworker. NÃO se deve impor uma delegação que, por incompatibilidade entre a finalidade e as capacidades da IA instalada, gere retrabalho e custos superiores aos benefícios esperados.

**Exemplo ilustrativo:** uma IA Localworker eficiente em codificação, como a Queen, mas ineficiente em geração de imagens, não deve receber obrigatoriamente uma solicitação dessa natureza. As sucessivas interações necessárias até que o supervisor obtenha e aprove um resultado satisfatório podem consumir mais processamento pago do supervisor do que a economia pretendida com a delegação.

A Governança DEVE formalizar essa regra, suas exceções e o critério de adequação, evitando tanto o uso facultativo injustificado do Localworker quanto sua utilização compulsória em tarefas incompatíveis ou globalmente ineficientes.
