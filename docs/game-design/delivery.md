# GD26 · Integração, localização e lançamento

[Índice e critérios de evidência](index.md) · Recurso distribuído `resource.game.delivery` · RCF §31

**Decisão** — preparar build e lançamento jogável. O mesmo método ajuda a distribuir experiência interativa multiplataforma. Fora de escopo — publicar artigo ou pacote sem interação.

## GD26.1 · Epic · controle de versão de ativos

Compartilhar fontes e ativos com histórico permite restaurar revisões. Arquivos binários difíceis de mesclar precisam de dono temporário ou particionamento. Versione metadados de importação junto do conteúdo e separe caches reproduzíveis. [Plataforma · Epic · controle de versão de ativos](https://dev.epicgames.com/documentation/en-us/unreal-engine/using-perforce-as-source-control-for-unreal-engine)

## GD26.2 · Steamworks · localização

Idiomas anunciados na loja e conteúdo efetivamente localizado são camadas distintas. Verifique interface, texto, áudio e legendas de forma independente, inclusive durante atualização e em pacotes de idioma ausentes. [Plataforma · Steamworks · localização](https://partner.steamgames.com/doc/store/localization)

## GD26.3 · Steamworks · branches

Builds públicos e restritos permitem validação controlada. Uma branch de teste reduz exposição, mas não assegura compatibilidade de dados ao voltar. Registre a revisão exata que será promovida e ensaie reversão. [Plataforma · Steamworks · branches](https://partner.steamgames.com/doc/store/application/branches)

## Ensaio proposto

Mude um identificador de diálogo, traduza com texto longo, plural e escrita da direita para a esquerda. Instale o pacote limpo e sobre a versão anterior. Compare arquivos, idioma de fallback, progressão e avisos. Volte à versão anterior com cópia preservada e confirme o suporte real.

**Evidência a conservar** — matriz de distribuição e reversão. Teste instalação, atualização, offline, idioma ausente, expansão de texto, controles reais, retomada e rollback. Exija procedência, critérios de lançamento, canal de suporte e responsável pela decisão.
