https://github.com/Axiotrel/governance/issues/31

Normatizar a otimização ponta a ponta do código-fonte e dos artefatos gerados

# Normatizar a otimização ponta a ponta do código-fonte e dos artefatos gerados

A governança JÁ EXIGE codificação otimizada por meio de microcódigos, microfunções, microclasses, abstrações e demais técnicas adequadas à eliminação de duplicidades, reutilização, centralização de responsabilidades, manutenibilidade, rastreabilidade e facilidade de correção. Entretanto, **essa otimização NÃO PODE restringir-se ao código-fonte: DEVE também se refletir, de maneira tecnicamente adequada, no artefato compilado, transpilado, empacotado ou gerado.**

O problema foi inicialmente identificado em CSS/SCSS, mas pode ocorrer em qualquer linguagem, tecnologia ou etapa de geração. No SCSS, por exemplo, `@mixin` favorece modularidade e reutilização no código-fonte, mas sua inclusão pode expandir e reproduzir as mesmas declarações em diferentes seletores no CSS resultante. Assim, uma abstração eficiente na origem pode produzir um artefato redundante, maior e potencialmente mais oneroso para armazenamento, transferência, interpretação ou execução. **O código-fonte estar otimizado NÃO significa que o resultado produzido também esteja.**

A investigação DEVE contemplar esse e outros problemas correlatos, sem se limitar aos exemplos abaixo:

- **CSS/SCSS:** expansão repetitiva de mixins; avaliação de `@extend` e seletores placeholder (`%`); custom properties; eliminação de declarações e regras duplicadas ou não utilizadas; consolidação segura de seletores e regras; minificação e otimizações por meio de ferramentas como PostCSS/cssnano. Devem ser consideradas, especialmente, as implicações sobre cascata, especificidade, ordem, escopo e comportamento dos seletores.
- **JavaScript/TypeScript e empacotamento:** dependências duplicadas entre módulos e bundles; código não utilizado; limitações de *tree-shaking* e *dead-code elimination*; *scope hoisting*, compartilhamento de dependências e *code splitting*, inclusive seus efeitos sobre carregamento sob demanda, quantidade de requisições e tamanho dos chunks.
- **Compilação e geração em outras linguagens:** expansões de macros, templates e geradores que reproduzem código; retenção de código ou seções não utilizadas; duplicação entre módulos e unidades de compilação; otimizações interprocedurais e em tempo de link, como *Link-Time Optimization* (LTO), quando aplicáveis.
- **Distribuição dos artefatos:** minificação, compressão de transporte, como gzip e Brotli, e demais mecanismos que reduzam o volume efetivamente transferido. A avaliação NÃO DEVE confundir tamanho do arquivo gerado com tamanho efetivamente transmitido: conteúdos repetidos podem ser significativamente comprimidos, sem que isso elimine a redundância do artefato armazenado ou seus possíveis custos de processamento.

A governança **DEVE EXIGIR estudo, análise e avaliação sistemáticos das melhores práticas, técnicas, ferramentas e estratégias disponíveis para cada linguagem, compilador, transpilador, empacotador e mecanismo de geração**, identificando situações em que a reutilização no código-fonte resulte em duplicação no produto final, bem como outros cenários em que transformações aparentemente otimizadas na origem prejudiquem o resultado produzido. Os exemplos e técnicas citados são referências iniciais, **NÃO uma lista exaustiva, uma prescrição tecnológica ou uma restrição às soluções possíveis**.

As soluções adotadas DEVEM considerar, conforme aplicabilidade, o equilíbrio entre tamanho dos artefatos, redundância, transferência, carregamento, análise, execução, desempenho, compatibilidade, integridade semântica e manutenibilidade. A otimização NÃO PODE alterar silenciosamente o comportamento, a ordem, a precedência, os contratos ou os requisitos funcionais esperados. Tampouco DEVE ser considerada eficiente uma transformação que apenas transfira o custo de uma etapa para outra ou melhore uma métrica isolada enquanto degrada substancialmente o resultado global.

**REQUISITO NORMATIVO:** a governança DEVE assegurar otimização efetiva, mensurável e verificável nas duas pontas — código-fonte e artefato final —, estabelecendo critérios, práticas e verificações capazes de identificar e prevenir redundâncias, desperdícios e regressões introduzidos durante a compilação, transpilação, empacotamento, geração ou distribuição. Essa exigência DEVE ser transversal, independente de linguagem ou tecnologia, e NÃO PODE ser satisfeita apenas pela adoção de padrões de organização e reutilização do código-fonte.

**Referências técnicas iniciais para investigação, sem caráter limitante:**
- [Sass — `@extend`, mixins, placeholders e efeitos sobre a geração CSS](https://sass-lang.com/documentation/at-rules/extend/).
- [cssnano — otimizações, remoção de duplicidades e consolidação de regras](https://cssnano.github.io/cssnano/docs/what-are-optimisations/).
- [webpack — prevenção de dependências duplicadas e code splitting](https://webpack.js.org/guides/code-splitting/).
- [Rollup — tree-shaking e eliminação de código não utilizado](https://rollupjs.org/faqs/).
- [GCC — otimização por tamanho e Link-Time Optimization](https://gcc.gnu.org/onlinedocs/gcc/Optimize-Options.html).
- [MDN — compressão HTTP, gzip e Brotli](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Compression/).
