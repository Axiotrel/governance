# GD12 · Áudio interativo e sinalização

[Índice e critérios de evidência](index.md) · Recurso distribuído `resource.game.audio` · RCF §31

**Decisão** — projetar áudio adaptativo de jogo. O mesmo método ajuda a codificar estado por som em um simulador. Fora de escopo — transcrever material sonoro sem interação.

## GD12.1 · Audiokinetic · Wwise Project Adventure

Segmentos e hierarquias permitem tratar música interativa de maneira distinta de efeitos. Como escolha de projeto, reordenar segmentos muda o percurso e alternar camadas muda intensidade. Compare latência de transição, memória e compatibilidade dos pontos de entrada. [Plataforma · Audiokinetic · Wwise Project Adventure](https://www.audiokinetic.com/download/documents/WwiseProjectAdventure_en.pdf#page=152)

## GD12.2 · Unity · Audio Mixer

Grupos de sinais permitem controlar volume e efeitos por categoria. Defina rotas independentes para fala, efeitos e ambiente. Verifique o que acontece se várias instâncias competem pela mesma faixa. [Plataforma · Unity · Audio Mixer](https://docs.unity.com/en-us/engine/6000.6/manual/audio/mixer/mixer)

## GD12.3 · Godot · efeitos de áudio

Compressão reduz variação de nível e pode favorecer inteligibilidade. Aplique controle de volume entre grupos para proteger fala, verificando se a recuperação encobre o próximo aviso. Saturação e perda de contraste são riscos distintos. [Plataforma · Godot · efeitos de áudio](https://docs.godotengine.org/en/stable/tutorials/audio/audio_effects.html)

## Ensaio proposto

Ensaie diálogo interrompido por alerta enquanto o ambiente entra em repetição. Registre a qual evento cada som responde, prioridade, duração, distância e quando deve parar. Reproduza em mono, volume baixo e sem áudio. O mesmo evento não pode tocar duas vezes após reconexão.

**Evidência a conservar** — mapa de eventos, mixagem e alternativas. Teste tempestades de eventos, pausa, retomada, repetição, cortes, mono e canal mudo. Comprove inteligibilidade, ausência de duplicação e preservação da informação sem áudio.
