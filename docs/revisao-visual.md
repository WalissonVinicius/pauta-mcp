# Revisão visual do estúdio

## Componentes da Hyze na home

Com a autorização informada pelo responsável pelo projeto, a home passou a usar a arte de abertura publicada pela Hyze e trechos dos seus estilos de navegação, botões, janela, cartões, FAQ, avisos, chamada final e rodapé. O REA registrou a estrutura renderizada, e o React do Pauta liga essa estrutura aos editores e às rotas do site. [Origem dos arquivos e componentes](../ui/features/trails/HYZE.md)

As verificações de layout cobriram de 320 a 1440 px. O menu flutuante foi verificado com Escape e axe em 320, 390, 768 e 1440 px. Os testes de navegador também cobrem a cópia e a dispensa do aviso, a escolha de formato e o acesso ao editor.

## Exemplo em três etapas

A demonstração pública da Hyze orientou a sequência que acompanha um mesmo trabalho. No Pauta, a etapa Ideia mostra uma conversa de exemplo e copia o roteiro real. Rascunho alterna entre texto, imagem e carrossel e abre o editor escolhido. Publicação mostra como anexar os arquivos e leva ao guia. O fundo azul-violeta e a fotografia original de folhas dão à abertura uma composição própria. [Hyze](https://hyzecloud.com/pt-br#como) · [Sistema visual](../DESIGN.md)

As etapas e a entrada para IA foram verificadas entre 320 e 1440 px. Impeccable sinalizou o uso da fonte Instrument Sans. A verificação de layout do Taste sinalizou a altura das seções e o alinhamento dos elementos internos em colunas. As seções foram dimensionadas pelo conteúdo. [Testes de navegador](../test/browser/trails.spec.js)

## Redesign da interface

A captura com REA incluiu a página inicial, o menu Recursos aberto, a demonstração de deploy e a página de IA da Hyze. A demonstração ampla com navegação em etapas orientou o painel de formatos do Pauta. Os fluxos de criação e de agentes têm saídas próprias e o guia de publicação usa uma sequência de três passos. [Hyze Cloud](https://hyzecloud.com/pt-br) · [REA](https://github.com/morluto/rea)

Instrument Sans, tinta escura, papel claro e coral formam a identidade em toda a interface. O JSX e a folha de estilos antigos da página inicial deram lugar a uma nova composição. Os mesmos rascunhos são abertos pelo editor com as rotas de antes. [Sistema visual](../DESIGN.md) · [Testes no navegador](../test/browser)

As quatro prévias e a área de prompts foram verificadas em telas de 320, 360, 390, 768 e 1440 px. Impeccable sinalizou a tipografia e o brilho radial do painel. Taste sinalizou as colunas e as alturas das seções. A revisão no navegador manteve o efeito animado com controle de pausa e dimensionou as seções pelo conteúdo.

## Demonstração na abertura

O REA capturou a abertura, o menu Produto e a seção pública de demonstração da Hyze Cloud. O painel do Pauta mostra o produto em uso com quatro prévias. Cada uma dá acesso ao roteiro para IA ou ao editor correspondente. [REA](https://github.com/morluto/rea) · [Hyze Cloud](https://hyzecloud.com/pt-br#como)

Os quatro estados foram verificados em 320, 390, 768, 1024 e 1440 px sem rolagem horizontal. O teste de navegador confirma a cópia do roteiro completo e a abertura do editor selecionado. Impeccable guiou a revisão das capturas. A verificação de layout do Taste sinalizou desvios nas colunas e nas alturas. As seções têm altura determinada pelo conteúdo, e a próxima seção pode aparecer na primeira tela. [Teste do fluxo](../test/browser/trails.spec.js)

## Dois caminhos e publicação

A entrada azul e lima apresenta **Usar na minha IA** e **Criar no site**. Um painel recebe a escolha, com o prompt completo, ideias e modelos de um lado e os editores do outro. A seção **Publique no LinkedIn** orienta a pessoa a colar ou anexar o conteúdo na própria conta. A imagem **Luz e vidro** está disponível na galeria e na abertura.

O REA registrou a tela pública e a árvore de acessibilidade da Hyze. Essa inspeção serviu de referência para a abertura com ação principal, visual amplo e instruções próximas. Os componentes e imagens usados no Pauta constam no registro do projeto. [Hyze Cloud](https://hyzecloud.com/pt-br) · [REA](https://github.com/morluto/rea) · [Componentes do Pauta](../ui/components/NOTICE.md)

## Abertura para o primeiro post

A abertura usa uma imagem exportada do Pauta como exemplo. **Encontrar uma ideia** abre a biblioteca. **Copiar prompt** leva o método para a IA da pessoa. A leitura do `llms.txt` e a configuração MCP ficam no guia do rodapé. No celular, **Editar** leva da prévia às ferramentas de imagem e carrossel.

O hover e o estado após a cópia foram conferidos no navegador. Também foram exercitados a escolha de uma ideia, os três editores e a volta aos formatos em 320, 390, 768 e 1440 px. A avaliação do Impeccable terminou sem ocorrências nessas larguras. O trabalho de hierarquia e de exemplo visual usou como referências a apresentação de formatos da Korely e a demonstração do produto da Hyze Cloud. [Korely](https://korely.com.br/) · [Hyze Cloud](https://hyzecloud.com/pt-br)

O Taste registrou `GATE: OPEN 30` e sete avisos. Os apontamentos se concentram em altura da abertura, posição das seções e alinhamentos. O verificador também sinalizou a sobreposição do fundo com a grade decorativa, a inclinação da pilha, a diferença entre o botão principal e o guia do rodapé e a ausência de um botão separado após os cartões. Os cartões já levam aos editores e a inspeção nas quatro larguras confirmou que a página cabe na tela.

## Entrada com trilhas e animação

A página inicial traz quatro trilhas no Bento Grid da Aceternity. Cada cartão abre uma tela própria, com as ferramentas no formato escolhido. A área **Tudo na sua IA** copia um prompt que aponta para `/llms.txt`.

Em Chromium, o fundo Dithering do Paper Shaders avançou quadros, parou e voltou a avançar com o controle de pausa. A grade Magic UI foi desmontada ao pausar e a pilha React Bits alternou as fotos. A inspeção cobriu as trilhas em 320, 390, 768 e 1440 px. [Componentes e fontes](../ui/components/NOTICE.md) · [Teste de navegação e pausa](../test/browser/trails.spec.js)

O Impeccable retornou zero ocorrências nas quatro larguras. A execução do Taste sobre o build terminou em `GATE: OPEN 32`, com 9 avisos. Os apontamentos abertos são de altura e dobra das seções (13), alinhamento e bordas (15), ação principal e informação do título (2), inclinação da pilha de carrossel (1) e ausência de uma seção demonstrativa separada (1). As trilhas permanecem juntas para facilitar a escolha. A inspeção em navegador confirmou que a grade cabe na viewport. [Impeccable](https://github.com/pbakaus/impeccable) · [Taste](https://github.com/Leonxlnx/taste-skill)

## Versão anterior do estúdio

A versão de 3 de dezembro de 2026 abre com uma imagem editável. No cabeçalho, **Ideias e prompts** ajuda quem chega sem rascunho. Os três formatos usam DM Sans na interface. A fonte serifada da versão anterior foi removida.

## Verificações no produto

| Fluxo | Resultado |
| --- | --- |
| Primeira tela | Impeccable retornou zero ocorrências em 320, 390, 768 e 1440 px. A imagem, o carrossel, o texto e a biblioteca cabem nessas larguras. |
| Quem começa do zero | O teste usa **Notícias de tecnologia**, define um público e confere que o pedido copiado inclui as três pautas e exige fontes. Também testa busca, personalização e mudança de formato. [Testes do fluxo](../test/browser/studio-extras.spec.js) |
| Fotos, carrossel e sites | A importação local, o PNG, a ordem das páginas do PDF e o ZIP com três WebPs e HTML foram verificados nos arquivos exportados. [Testes da prancheta](../test/browser/visual.spec.js) |
| Teclado e acessibilidade | Axe foi executado no editor, na oficina, no guia, nas duas abas da biblioteca e no gerador de fundos. Nas nove combinações de 320, 390 e 1440 px da biblioteca e do gerador, retornou zero violações nos critérios automatizados. |
| Dispositivos e rede | O fluxo de ideias e fundos também passou em Firefox e WebKit a 390 px. A captura de rede durante importação, edição, cópia e download não registrou uploads. Os testes usaram navegadores reais com telas emuladas. |
| Desempenho | No Taste, a carga de laboratório transferiu cerca de 600 KiB em cada tamanho. CLS de 0,000 e zero requisições quebradas. O aviso móvel de tamanho de imagem inclui a foto em resolução para exportação. |

## Resultado do Taste

`GATE: OPEN 11 (rounds used up)`. A execução anterior à troca registrava 28 divergências no mesmo processo sem exceções iniciais. O gate mede também convenções de páginas de apresentação. [Taste](https://github.com/Leonxlnx/taste-skill) · [Impeccable](https://github.com/pbakaus/impeccable)

| Divergências no fechamento | Ocorrências | Decisão e verificação |
| --- | ---: | --- |
| Altura da abertura e posição da dobra | 3 | O tamanho depende da arte e da viewport. A primeira tela dá acesso à prévia e ao download. |
| Seções e rodapé visíveis | 2 | O painel de edição e a prévia podem ser usados juntos. O rodapé contém atalhos utilitários. |
| Grade e estrutura dos contêineres | 4 | A composição e os controles têm colunas próprias, com cabeçalho e rodapé alinhados ao estúdio. |
| Posição do seletor de formato | 1 | Imagem, Carrossel e Texto ficam juntos na barra da ferramenta. |
| Altura do link da marca a 320 px | 1 | Após o fechamento do gate, o link passou a medir 44 px de altura. A medida foi confirmada em 320 e 390 px com ponteiro e simulação de toque. |

Foram registradas cinco exceções. O canvas sobre a foto é usado para compor o PNG. O carrossel já demonstra o produto na própria página. O rodapé contém dois links e ocupa apenas a altura necessária. O painel de edição tem título para navegação por leitor de tela. A prévia recebe mais largura que os controles para permitir a leitura da arte.
