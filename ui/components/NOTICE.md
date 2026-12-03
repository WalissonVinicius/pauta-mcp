# Créditos dos componentes do editor

- A entrada usa [Stack](https://github.com/DavidHDev/react-bits/tree/1eeb6f105c68b964289d85dabbe84a1d551f3797/src/content/Components/Stack) e [Glare Hover](https://github.com/DavidHDev/react-bits/tree/1eeb6f105c68b964289d85dabbe84a1d551f3797/src/content/Animations/GlareHover) do React Bits. A pilha usa as fotos do Pauta e os dois efeitos respeitam o controle de animação.
- [Animated Grid Pattern](https://github.com/magicuidesign/magicui/blob/2ef6969696aa8ddea19dbaf9a77536285e318694/apps/www/registry/magicui/animated-grid-pattern.tsx), [Terminal](https://github.com/magicuidesign/magicui/blob/2ef6969696aa8ddea19dbaf9a77536285e318694/apps/www/registry/magicui/terminal.tsx), [Magic Card](https://github.com/magicuidesign/magicui/blob/2ef6969696aa8ddea19dbaf9a77536285e318694/apps/www/registry/magicui/magic-card.tsx) e [Blur Fade](https://github.com/magicuidesign/magicui/blob/2ef6969696aa8ddea19dbaf9a77536285e318694/apps/www/registry/magicui/blur-fade.tsx) vêm do repositório da Magic UI. O Pauta adapta classes e cores e respeita a pausa das animações na abertura.
- O [Bento Grid da Aceternity UI](aceternity/NOTICE.md) define a grade e a estrutura dos cartões.

O botão **Guia do agente** adapta o [Interactive Hover Button da Magic UI](https://github.com/magicuidesign/magicui/blob/2ef6969696aa8ddea19dbaf9a77536285e318694/apps/www/registry/magicui/interactive-hover-button.tsx). O preenchimento nasce do ponto ao passar o ponteiro ou focar pelo teclado. A legenda duplicada fica fora da árvore de acessibilidade e o efeito respeita movimento reduzido. [Licença MIT](licenses/magic-ui.txt)

O medidor de caracteres do rascunho ([DraftBudget.jsx](DraftBudget.jsx)) adapta o [Animated Circular Progress Bar da Magic UI](https://github.com/magicuidesign/magicui/blob/2ef6969696aa8ddea19dbaf9a77536285e318694/apps/www/registry/magicui/animated-circular-progress-bar.tsx) sob a [licença MIT](licenses/magic-ui.txt). A contagem legível acompanha o arco e o anel para no limite visual quando o texto ultrapassa 3.000 caracteres.

O editor Pauta inclui adaptações dos seguintes componentes. Os arquivos indicados conservam as licenças de seus autores. Os arquivos CSS de mesmo nome fazem parte de cada adaptação.

| Componente no Pauta | Origem e versão | Adaptação |
| --- | --- | --- |
| [BlurText](BlurText.jsx) | [React Bits · BlurText](https://github.com/DavidHDev/react-bits/tree/1eeb6f105c68b964289d85dabbe84a1d551f3797/src/content/TextAnimations/BlurText) | Entrada por palavra dentro do título, texto contínuo para leitores de tela e movimento reduzido. |
| [DevicePreview](DevicePreview.jsx) | [Magic UI · iPhone](https://github.com/magicuidesign/magicui/blob/2ef6969696aa8ddea19dbaf9a77536285e318694/apps/www/registry/magicui/iphone.tsx) | A moldura oficial envolve o texto real, com rolagem da prévia e foco pelo teclado. |
| [SpotlightCard](SpotlightCard.jsx) | [React Bits · SpotlightCard](https://github.com/DavidHDev/react-bits/tree/1eeb6f105c68b964289d85dabbe84a1d551f3797/src/content/Components/SpotlightCard) | Destaque por ponteiro na superfície do roteiro, com dimensões definidas pelo editor. |
| [StarBorder](StarBorder.jsx) | [React Bits · StarBorder](https://github.com/DavidHDev/react-bits/tree/1eeb6f105c68b964289d85dabbe84a1d551f3797/src/content/Animations/StarBorder) | Borda do botão de cópia, movimento por foco ou ponteiro e suporte a movimento reduzido. |
| [GridPattern](GridPattern.jsx) | [Magic UI · GridPattern](https://github.com/magicuidesign/magicui/blob/2ef6969696aa8ddea19dbaf9a77536285e318694/apps/www/registry/magicui/grid-pattern.tsx) | O padrão SVG usa as cores do editor e estilos locais. |
| [PaperSurface](PaperSurface.jsx) | [Paper Design · Dithering](https://github.com/paper-design/shaders/blob/0b37965274993bdc37217cdb70bbbed6360a3b40/packages/shaders-react/src/shaders/dithering.tsx) | O shader oficial do pacote `@paper-design/shaders-react` 0.0.84 desenha a retícula azul do roteiro. Em telas pequenas, movimento reduzido e navegadores sem WebGL 2, a camada usa a retícula em CSS. [Licença Apache-2.0](https://github.com/paper-design/shaders/blob/0b37965274993bdc37217cdb70bbbed6360a3b40/LICENSE). |

Os componentes do **React Bits** são de David Haz e foram integrados ao Pauta sob a [MIT + Commons Clause](licenses/react-bits.txt). Essa licença autoriza o uso em aplicações, sites e produtos e restringe a redistribuição, venda e sublicenciamento dos componentes avulsos ou em pacotes. O componente da **Magic UI** usa a [licença MIT da Magic UI](licenses/magic-ui.txt).

### Aviso distribuído com Paper Shaders

```text
Paper Shaders
Copyright 2026 Paper

Powered by Paper Shaders:
https://shaders.paper.design
```
