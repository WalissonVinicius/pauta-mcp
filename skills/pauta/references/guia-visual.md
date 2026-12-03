# Direção de imagem para posts, carrosséis e sites

Comece pelo que o leitor precisa enxergar. Para contar como uma impressão foi feita, a mão retirando a folha da prensa explica mais que uma foto genérica do ateliê. Os exemplos abaixo usam uma oficina de gravura fictícia.

## Da referência à arte

1. **Escolha o destino.** No estúdio, a imagem de post usa proporção 4:5 e a abertura de site usa 16:9. Identifique o detalhe que precisa sobreviver ao corte e o lugar em que o título entrará. Mantenha o arquivo original para poder trocar o enquadramento.
2. **Separe identidade e acabamento.** Uma foto pode determinar a forma exata da prensa. Outra pode mostrar o tipo de papel, a paleta ou a luz que interessa. Diga ao gerador o papel de cada uma. Se a publicação precisa mostrar o produto real ou uma tela, parta da foto ou da captura que a pessoa forneceu.
3. **Descreva decisões que se veem.** Nomeie sujeito, ação, material, distância da câmera e luz. Para ilustração ou 3D, defina também o contorno, a superfície e a sombra de contato. Se a peça tiver fundo transparente, confira as bordas tanto sobre branco quanto sobre escuro.
4. **Escolha em tamanho pequeno.** Compare duas ou três propostas lado a lado, com a mesma escala. Aprove uma composição e modifique uma variável de cada vez. Monte título e marca em camadas editáveis com a grafia exata. Abra o arquivo exportado para conferir os cortes.

**Um pedido para o gerador de imagem**

> Fotografia vertical 4:5 de uma mão levantando uma prova de gravura de uma prensa manual. A borda azul da impressão é o foco. Papel de algodão, tinta ainda úmida, luz lateral de janela. Enquadramento próximo, margem livre na parte de cima para montar o título depois. Preserve o formato da prensa da foto de referência. Entregue somente a fotografia.

Depois da geração, observe o que o arquivo realmente mostra. Se a mão levanta uma folha e a impressão azul aparece por baixo, uma descrição possível é “Uma mão levanta a folha pela ponta. A gravura azul começa a aparecer na mesa da prensa.” Quando uma imagem de site é puramente decorativa, use `alt=""`. Se a imagem for parte de um controle, descreva a função quando o controle precisar desse nome. [Árvore de decisão de texto alternativo da W3C](https://www.w3.org/WAI/tutorials/images/decision-tree/)

## Da ideia às páginas

Escolha um verbo para o percurso, por exemplo, comparar, demonstrar ou ensinar. A capa precisa fazer sentido sozinha. Cada página seguinte mostra uma mudança concreta. Uma sequência curta para a impressão seria:

| Página | Texto visível | Arte |
| --- | --- | --- |
| Capa | A primeira prova da tiragem | Folha saindo da prensa em plano próximo. |
| Processo | Distribuí a tinta até cobrir o rolo por igual. | Vista lateral do rolo e da camada de tinta. |
| Comparação | Olhei a mesma linha nas duas provas. | Recortes com o mesmo aumento para que a diferença seja visível. |
| Fechamento | Agora separo uma prova para conferir antes da tiragem. | A prova escolhida ao lado da matriz. |

Uma tira de miniaturas mostra repetições e inversões na ordem. Proteja duas ou três decisões da capa, como luz, margem e posição do título. Varie o enquadramento conforme a informação de cada página. Confira se o PDF abre na quantidade e na ordem esperadas. Escreva na legenda uma versão curta da sequência para quem prefere ler texto.

## Da arte ao site

- **Desenhe com o conteúdo real.** Escolha a ação principal da página, escreva o título real e reserve o espaço dele antes de pedir a foto. A abertura pode mostrar a gravura pronta. A seção do processo pode mostrar a tinta no rolo. Use uma terceira foto somente se ela responder a outra pergunta do visitante.
- **Componha para duas janelas.** No desktop, a prensa pode ficar à direita e o título à esquerda. No celular, aproxime a câmera da mão e coloque o título acima da foto. Use `<picture>` com recortes específicos quando a composição mudar. Para o mesmo enquadramento em resoluções diferentes, use `srcset` e `sizes`. [Imagens e direção de arte no MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/picture)
- **Exporte conforme o material.** Compare WebP ou AVIF com o original na escala de uso. Para prints com letras pequenas ou diagramas de linhas finas, confira também uma exportação sem perdas. Observe o arquivo que o navegador efetivamente recebeu. Uma miniatura ampliada pode perder nitidez mesmo com uma boa foto de origem.
- **Meça o primeiro carregamento.** Informe `width` e `height` para reservar espaço. Deixe a imagem principal descoberta cedo pelo navegador. Use `fetchpriority="high"` quando ela for o elemento principal do carregamento e aplique `loading="lazy"` a imagens distantes da primeira tela. Teste com a rede limitada, ampliação de texto e celular estreito. [Imagens responsivas](https://web.dev/learn/design/responsive-images) · [Otimização de LCP](https://web.dev/articles/optimize-lcp)

**Pedido para reaproveitar a direção em um site**

> Crie uma imagem horizontal 16:9 para a abertura do site de uma oficina de gravura. Prensa e folha recém-impressa no terço direito, parede clara à esquerda para o título em HTML. Preserve a forma da máquina e a luz lateral da referência aprovada. Prepare também um enquadramento vertical da mesma cena em que a mão e a impressão caibam por inteiro.
