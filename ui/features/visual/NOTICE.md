# Componentes da prancheta

A navegação por toque usa o pacote oficial **Embla Carousel React 8.6.0**, sob licença MIT. As setas e as miniaturas permitem escolher uma página por teclado. [Repositório do Embla](https://github.com/davidjerleke/embla-carousel/tree/v8.6.0)

O PDF multipágina é montado no navegador com **pdf-lib 1.17.1**, sob licença MIT. Cada página incorpora a composição visual exportada em 4:5. O PDF inclui título e resumo das descrições nos metadados. [Repositório do pdf-lib](https://github.com/Hopding/pdf-lib/tree/v1.17.1)

**idb-keyval 6.2.2**, sob licença Apache-2.0, grava as versões de imagem e carrossel em registros separados de IndexedDB. Cada alteração é aplicada em uma transação. As fotos da pessoa são decodificadas e redimensionadas no dispositivo. [Repositório do idb-keyval](https://github.com/jakearchibald/idb-keyval)

As licenças dos pacotes da aplicação são disponibilizadas pelo build em `licenses/dependencies.md`.

O gerador de fundos usa os shaders [Waves e Dot Grid do Paper Design](https://github.com/paper-design/shaders) e oferece um desenho em Canvas 2D para dispositivos sem WebGL. As três fotos da galeria foram geradas para o Pauta e servidas como WebP locais. O pacote HTML para sites usa [fflate](https://github.com/101arrowz/fflate) para reunir as imagens responsivas e a página HTML.
