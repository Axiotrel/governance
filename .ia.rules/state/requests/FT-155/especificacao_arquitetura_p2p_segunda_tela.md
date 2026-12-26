# Especificação de Arquitetura e Regras de Negócio: Sistema Distribuído P2P com Exibição Secundária Híbrida

## 1. Visão Geral e Premissas do Sistema
O presente documento consolida a visão arquitetural e as regras de negócio de uma aplicação interativa distribuída, multiplataforma e descentralizada (**Peer-to-Peer / P2P**). O sistema foi projetado de forma **agnóstica ao domínio** (podendo atender aplicações colaborativas, educacionais, corporativas, painéis operacionais ou entretenimento) e suporta a interação simultânea de **1 a 8 participantes** em tempo real.

Um diferencial central da arquitetura é o suporte nativo à **Exibição Assimétrica (Segunda Tela Híbrida)**, permitindo que um participante estenda sua área de visualização para um dispositivo secundário — seja ele um **monitor físico local** ou um **dispositivo conectado em rede** — exibindo informações complementares e independentes de sua interface principal com latência mínima.

---

## 2. Entidades e Papéis da Sessão
* **Participante (Nó):** Qualquer instância ativa conectada à sessão (mínimo 1, máximo 8). Possui identidade única e opera sobre uma **Visão Primária** (interface individual de entrada de comandos e visualização privada).
* **Coordenador de Sessão (Host Dinâmico):** Um dos participantes ativos eleito para arbitrar a ordem dos eventos, validar transições de estado e manter a consistência global da sessão (*Listen Server* lógico). Caso o Coordenador se desconecte, outro participante ativo assume automaticamente o papel sem perda de estado (*Migração de Coordenador*).
* **Exibição Secundária (Segunda Tela):** Canal de saída visual opcional, vinculado exclusivamente a um único participante, destinado a renderizar uma **Visão Complementar** (painéis consolidados, mapas, áreas compartilhadas ou dados contextuais) distinta da Visão Primária em tempo real.

---

## 3. Regras de Negócio (Agnósticas ao Domínio)

### 3.1. Topologia, Rede e Participantes
* **RN01 – Limite de Capacidade:** Cada sessão deve suportar de **1 a 8 participantes simultâneos**. Solicitações de ingresso quando a sessão atingir 8 participantes ativos devem ser rejeitadas com retorno explícito de capacidade máxima atingida.
* **RN02 – Operação Descentralizada (Sem Servidor Central de Sessão):** O processamento das regras e a troca de estados da sessão devem ocorrer diretamente entre os dispositivos dos participantes (P2P), eliminando a necessidade de infraestrutura dedicada para hospedar partidas ou sessões.
* **RN03 – Descoberta de Sessão Multi-ambiente:** O sistema deve permitir a localização e ingressão em sessões ativas via descoberta automática em rede local (LAN/Broadcast) e via pareamento direto ou código/sinalização pela internet (WAN, com suporte a travessia de NAT).
* **RN04 – Resiliência e Migração de Coordenador:** A desconexão abrupta de qualquer participante não deve encerrar a sessão para os demais. Se o nó desconectado exercer o papel de Coordenador, o sistema deve promover automaticamente o próximo nó elegível e preservar a continuidade operacional.

### 3.2. Exibição Secundária (Segunda Tela Híbrida)
* **RN05 – Independência de Conteúdo (Assimetria Visual):** O conteúdo apresentado na Exibição Secundária deve ser logicamente desacoplado da Visão Primária, garantindo que dados privados permaneçam restritos à tela principal do participante enquanto a tela secundária exibe uma visão complementar.
* **RN06 – Exigência Estrita de Tempo Real:** A sincronização entre o núcleo da aplicação e a Exibição Secundária deve ocorrer em tempo real (latência imperceptível ao uso interativo, alvo `< 50ms`). Tecnologias baseadas em armazenamento em buffer prolongado de mídia (como DLNA/UPnP tradicional, que introduzem atrasos de múltiplos segundos) são explicitamente descartadas para este fim.
* **RN07 – Natureza Híbrida do Dispositivo de Saída:** O sistema deve operar sobre uma fonte única de estado visual e suportar dois modos de acoplamento para a Exibição Secundária:
  * **Modo Físico Local:** Quando executado em hardware com múltiplas saídas de vídeo detectadas pelo sistema operacional (ex.: computadores Windows ou Linux com dois monitores, ou dispositivos móveis conectados via cabo HDMI/USB-C ou espelhamento nativo de sistema), a aplicação deve estender sua saída abrindo a Visão Complementar diretamente no monitor físico adicional.
  * **Modo Dispositivo em Rede:** Quando não houver monitor físico secundário ou por preferência do usuário, a aplicação deve permitir parear um dispositivo externo na rede local (ex.: Smart TV, receptor de mídia ou navegador em outro equipamento) para renderizar a Visão Complementar em tempo real.
* **RN08 – Acoplamento Dinâmico e Não-Bloqueante:** O participante pode ativar, alternar entre modos (físico ou rede) ou desconectar a Exibição Secundária a qualquer momento durante uma sessão ativa, sem interromper a operação da Visão Primária nem exigir reinicialização.
* **RN09 – Isolamento de Vinculação:** Uma Exibição Secundária é vinculada exclusivamente ao participante que a pareou. Outros participantes não possuem controle direto sobre o pareamento de exibição de terceiros.

---

## 4. Arquitetura em Camadas e Desacoplamento
Para garantir manutenibilidade, portabilidade entre plataformas (Windows, Linux e Android) e liberdade para evoluir ou substituir componentes no futuro, o sistema é dividido em **4 camadas concêntricas e independentes**:

```
+-------------------------------------------------------------------+
|  Camada 4: Apresentação e Adaptadores de Saída (UI & 2ª Tela)     |
|  - Visão Primária (Engine Visual)                                 |
|  - Adaptador Físico (Janela Secundária Nativa)                    |
|  - Adaptador de Rede Cast / WebSocket (TV / Navegador Local)      |
+-------------------------------------------------------------------+
                                 ▲
                                 │ (Contratos / Eventos / DTOs)
+-------------------------------------------------------------------+
|  Camada 3: Transporte e Rede P2P (Comunicação entre Nós)          |
|  - Gerenciamento de conexões UDP, NAT Hole Punching, LAN Discovery|
|  - Eleição e Migração de Coordenador                              |
+-------------------------------------------------------------------+
                                 ▲
                                 │ (Interfaces Puras)
+-------------------------------------------------------------------+
|  Camada 2: Estado de Exibição Assimétrica (ViewModel / State)     |
|  - Projeção isolada dos dados da Visão Primária                   |
|  - Projeção isolada e serializável da Visão Complementar (2ª Tela)|
+-------------------------------------------------------------------+
                                 ▲
                                 │ (Tipos Primitivos / Structs)
+-------------------------------------------------------------------+
|  Camada 1: Núcleo de Regras de Negócio (Core Agnóstico)           |
|  - Regras puras, validações, simulação e estado da sessão         |
|  - Zero dependência de Engine gráfica, SO ou bibliotecas de rede  |
+-------------------------------------------------------------------+
```

### Diretriz de Isolamento do Núcleo (Camada 1)
A Camada 1 deve ser escrita utilizando exclusivamente tipos primitivos, estruturas de dados simples (`structs`) e buffers de memória sem alocação excessiva (`Span<T>`). Isso garante que o núcleo seja 100% testável isoladamente e permita a substituição cirúrgica de módulos críticos por bibliotecas nativas de altíssima performance caso métricas reais comprovem a necessidade no futuro.

---

## 5. Ordem de Implementação e Matriz de Prioridades

### 5.1. Ordem de Construção (Roadmap Técnico)
1. **Fase 1 – Núcleo Puro e Contrato de Dados (Camadas 1 e 2):** Implementar o estado da sessão, as regras de negócio de 1 a 8 participantes e os modelos de dados separados para Visão Primária e Visão Complementar.
2. **Fase 2 – Conectividade P2P e Migração de Coordenador (Camada 3):** Estabelecer a comunicação direta entre nós em rede local e internet, garantindo sincronização de estado e resiliência à queda do Coordenador.
3. **Fase 3 – Visão Primária e Exibição Física Local (Camada 4 - Prioridade 1):** Construir a interface principal multiplataforma e habilitar a abertura automática da Visão Complementar em monitores físicos secundários (ideal para validação imediata em PC Windows/Linux com dois monitores).
4. **Fase 4 – Exibição Secundária Universal via Rede (Camada 4 - Prioridade 2):** Implementar o micro-servidor web/WebSocket local para permitir que qualquer dispositivo com navegador na rede atue como segunda tela em tempo real.
5. **Fase 5 – Descoberta Automática e Pareamento Direto em Smart TVs (Camada 4 - Prioridade 3):** Adicionar suporte ao protocolo de transmissão nativa (Cast) para descoberta automática e pareamento com um toque em televisores compatíveis, reutilizando o mesmo formato de dados da Fase 4.

### 5.2. Prioridade de Acionamento da Segunda Tela (Em Tempo de Execução)
Quando o usuário solicitar o uso de uma Exibição Secundária, o sistema deve seguir esta ordem de prioridade:
1. **Prioridade 1 (Saída Física Local):** Verificar se o sistema operacional reporta mais de um monitor ativo. Em caso positivo, acoplar imediatamente via janela estendida nativa (latência mínima, zero tráfego de rede).
2. **Prioridade 2 (Receptor Cast em Rede):** Caso não haja monitor físico extra, buscar receptores compatíveis na rede local para conexão direta sem fio com um toque dentro da aplicação.
3. **Prioridade 3 (Fallback Universal WebSocket / QR Code):** Disponibilizar continuamente um servidor web/WebSocket local acessível via QR Code ou endereço IP curto, garantindo compatibilidade com qualquer Smart TV, tablet ou computador secundário na mesma rede.

---

## 6. Stack Tecnológica Inicial (Referencial e Não-Arbitrária)

> **Nota de Governança Tecnológica:** As ferramentas e bibliotecas listadas abaixo representam a **escolha inicial recomendada** por atenderem aos critérios de código aberto (*open-source*), manutenção ativa, maturidade, baixa curva de aprendizado e suporte nativo multiplataforma (**Windows, Linux e Android**) a partir de uma única base de código. **Nenhuma escolha é definitiva ou arbitrária:** caso surjam alternativas tecnicamente superiores ou métricas de desempenho em produção comprovem gargalos específicos, qualquer componente poderá ser substituído graças ao desacoplamento em camadas.

| Camada / Função | Tecnologia Inicial Definida | Licença | Justificativa Técnica | Critério para Eventual Substituição / Evolução |
| :--- | :--- | :--- | :--- | :--- |
| **Linguagem Principal** | **C# (.NET 8+)** | MIT | Alta produtividade, ecossistema unificado para desktop e mobile, recursos modernos de baixo consumo de memória (`Span<T>`) e curva de aprendizado suave. | Caso o *profiling* em dispositivos modestos comprove gargalos críticos de CPU ou latência de *Garbage Collector*, módulos isolados da Camada 1 podem ser reescritos em **Rust** e integrados via FFI (`P/Invoke` / `csbindgen`). |
| **Motor de Interface e Multiplataforma** | **Godot Engine (.NET)** | MIT | 100% open-source, editor nativo em Linux e Windows, exportação direta para Android e suporte nativo a múltiplas janelas (`Window` / `SubViewport`) para monitores físicos. | Pode ser substituída por frameworks mais leves (ex.: **MonoGame** ou **Avalonia UI**) caso a aplicação evolua para um perfil puramente corporativo/tabular sem necessidade de renderização gráfica avançada. |
| **Transporte de Rede P2P** | **LiteNetLib** | MIT | Biblioteca C# pura (dispensa compilação nativa C/C++ para Android), suporte embutido a *UDP NAT Hole Punching*, descoberta LAN e baixa alocação de memória. | Caso o projeto exija criptografia nativa de nível industrial ou suporte avançado a redes móveis altamente restritivas (CGNAT severo via TURN), pode ser avaliada a migração para **Valve GameNetworkingSockets** ou **libdatachannel**. |
| **Segunda Tela em Rede (Fallback Universal)** | **EmbedIO (WebSocket)** | MIT | Micro-servidor HTTP/WebSocket em C# puro, multiplataforma, capaz de servir a interface da Visão Complementar e transmitir atualizações em `< 15ms` para qualquer navegador. | Pode ser substituído por **WatsonWebsocket** ou **Kestrel** embutido caso haja necessidade de maior vazão de conexões simultâneas ou recursos HTTP avançados. |
| **Segunda Tela em Rede (Descoberta TV / Cast)** | **SharpCaster** | MIT | Implementação C# open-source do protocolo Google Cast, permitindo descoberta mDNS na rede local e envio de mensagens em tempo real para receptores compatíveis. | Pode ser complementado ou substituído por wrappers nativos de SDKs específicos de fabricantes caso o público-alvo concentre-se em ecossistemas fechados específicos. |
