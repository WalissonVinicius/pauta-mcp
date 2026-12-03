# Revisão visual do Pauta

Em 3 de dezembro de 2026, revisamos o fluxo de quem chega com uma ideia e o de quem já recebe um rascunho da IA. O primeiro começa em **Montar meu roteiro**. O segundo abre o texto diretamente na **Mesa de edição**.

## Leitura e interação

| O que foi avaliado | Resultado |
| --- | --- |
| Hierarquia, espaçamento e quebra de linha | O detector do Impeccable apontou quatro ocorrências na versão anterior a 390 px. Na versão final, retornou zero ocorrências a 320, 390, 768 e 1440 px. [Impeccable](https://github.com/pbakaus/impeccable) |
| Uso por toque | A 320 px, os seletores de roteiro, objetivo da revisão e dispositivo da prévia têm ao menos 44 px de altura. A página cabe na largura da tela. |
| Uso por teclado | O atalho leva à mesa de edição. O rascunho e os controles de revisão têm foco visível. Escape fecha a oficina e o guia. [Testes de acessibilidade](../test/browser/a11y.spec.js) |
| Escrita e cópia | O fluxo passou no Chromium desktop e móvel. Também foi exercitado com tela de 320 px no Firefox e no WebKit, incluindo a cópia pelo navegador. [Testes da oficina](../test/browser/workshop.spec.js) · [Testes de revisão](../test/browser/revision.spec.js) |

## Carregamento

Na medição de laboratório do Taste, o carregamento transferiu 209,4 KiB no desktop e 199,7 KiB no celular. O deslocamento cumulativo de layout (CLS) medido foi 0,000 nos dois tamanhos. O shader tem uma alternativa em CSS para telas pequenas e movimento reduzido. O desempenho em aparelhos físicos depende da rede e do dispositivo. [Taste Skill](https://github.com/Leonxlnx/taste-skill)

## Critérios visuais do Taste

O gate visual identificou 33 ocorrências na primeira rodada. Corrigimos os cinco apontamentos de foco e rótulo do editor. A rodada seguinte registrou 23 divergências e cinco exceções.

| Divergências abertas | Ocorrências | Decisão de interface |
| --- | ---: | --- |
| Altura da abertura e das seções, títulos e número de seções visíveis | 10 | O editor fica ao alcance na primeira tela do computador. Os títulos identificam as perguntas, a escrita e a prévia. |
| Contêiner, alinhamento das bordas e proporção das colunas | 9 | A textura ocupa a largura da abertura e o editor tem mais espaço que a prévia. |
| Estilos dos botões | 2 | As ações de iniciar, copiar e abrir o LinkedIn têm hierarquia visual. |
| Inclinação da folha de perguntas | 1 | A folha tem inclinação de dois graus. O campo em que se escreve e a prévia permanecem retos. |
| Seção adicional de demonstração sugerida pelo kit | 1 | A própria oficina permite experimentar a ferramenta na página inicial. |

Registramos cinco exceções individuais. O editor pode começar na primeira tela. O gradiente do botão e a textura do fundo se estendem além de suas camadas decorativas, mas a página cabe no viewport. A introdução já menciona o LinkedIn e as três perguntas. O espaço da prévia vazia contém as linhas de exemplo do Skullet e recebe o texto assim que a pessoa escreve.
