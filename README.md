# Pauta

O Pauta é um estúdio gratuito para quem quer começar a publicar no LinkedIn. Encontre ideias com a IA que você já usa, monte uma imagem ou um carrossel e revise o texto antes de publicar.

**[Abrir as trilhas](https://pauta.walisson.dev/)** · [Estou sem ideias](https://pauta.walisson.dev/?prompts=1) · [llms.txt para sua IA](https://pauta.walisson.dev/llms.txt) · [Coleção Bruno](bruno/)

Em **Da ideia à publicação**, acompanhe um exemplo em três etapas. Copie o roteiro em Ideia, abra um dos editores em Rascunho e confira o que levar ao LinkedIn em Publicação. **Usar na minha IA** reúne o prompt completo, o pedido de ideias e os 27 modelos. **Criar no site** mostra os três editores.

## Meu LinkedIn está vazio. Sobre o que posso postar?

Abra **Usar na minha IA → Estou sem ideias**. Escolha um assunto ou deixe o campo em branco para sua IA entrevistar você. Por padrão, o pedido sugere três posts para a semana. Em **Personalizar público e frequência**, você também pode pedir um post para hoje.

> Meu LinkedIn está vazio. Gosto de notícias de tecnologia e quero conversar com pessoas que estão começando a programar. Sugira três posts para a semana. Para o primeiro, procure uma novidade, cite a fonte original e a data e explique o que mudou. Para o segundo, sugira um teste que eu possa fazer antes de escrever. Para o terceiro, proponha uma pergunta que abra uma conversa. Espere eu escolher antes de escrever. Se você não puder pesquisar a notícia, peça que eu traga o link.

A aba **Modelos de post** traz 27 modelos em cinco categorias. Busque por notícia, apresentação, tutorial, projeto, evento, opinião ou vaga. Cada modelo traz uma pergunta e um exemplo. Você pode incluir suas anotações e escolher texto, imagem ou carrossel para o mesmo assunto. [Ver a tela com um exemplo de pauta semanal](docs/ideias.webp)

## O que dá para produzir

| Formato | Fluxo |
| --- | --- |
| [Imagem](https://pauta.walisson.dev/?formato=imagem) | Escolha uma fotografia do estúdio, importe um JPG, PNG ou WebP ou crie um fundo de duas cores. Edite o título e o texto de apoio. Baixe o PNG vertical de 1080 × 1350 px. Você também pode copiar um briefing para gerar a foto na sua IA e trazer o resultado. |
| [Carrossel](https://pauta.walisson.dev/?formato=carrossel) | Edite a capa, o conteúdo e o fechamento. Acrescente e reordene as páginas, confira a sequência e baixe o PDF para anexar como documento no LinkedIn. Cada página também pode ser exportada em PNG. |
| Capa de site | Em **Imagem**, escolha **Capa horizontal para site**. Exporte o PNG de 1600 × 900 px ou o pacote com HTML, texto alternativo e três WebPs responsivos. O título e o apoio são texto HTML no pacote. |
| [Texto](https://pauta.walisson.dev/?formato=texto) | Monte um roteiro com três perguntas, cole seu rascunho e confira a prévia em computador ou celular. Você pode pedir à sua IA para encurtar, ajustar o tom ou checar fatos. |

As imagens de exemplo foram geradas para este projeto. A pessoa escolhe os fatos, revisa a peça e publica na própria conta. O roteiro semanal pode ser reutilizado na sua IA. [Guia de criação visual](skills/pauta/references/guia-visual.md)

![Abertura do Pauta e janela de demonstração com os componentes adaptados da Hyze](docs/editor.png)

## Publicar no LinkedIn

Em [Como publicar](https://pauta.walisson.dev/#publicar) você encontra o caminho para colar o texto, anexar uma imagem ou publicar um PDF pela própria conta. O prompt também inclui esses passos para quem prefere preparar o post inteiro na conversa com sua IA. [Guia de publicação](docs/linkedin.md)

## Para agentes

Leia a [skill Pauta](skills/pauta/SKILL.md) para conduzir a conversa. Um agente que lê arquivos pode usá-la por conta própria. Com MCP, ele também pode devolver um link que abre o texto exato no editor.

| Ferramenta | Entrada | O que a pessoa recebe |
| --- | --- | --- |
| `start_post` | `{"kind":"projeto"}`, `aprendizado` ou `oportunidade` como valor de `kind` | Perguntas e uma estrutura para o rascunho |
| `prepare_review` | `{"text":"Texto que a pessoa quer revisar."}` | Um link de revisão com o conteúdo preenchido |
| `prepare_image_brief` | `{"topic":"Uma oficina de serigrafia","placement":"site"}` | Briefing que pode ser levado ao gerador de imagens da pessoa, com enquadramento e critérios de revisão |
| `plan_carousel` | `{"topic":"Como escolhi a tinta","points":[{"title":"O teste","body":"Comparei duas amostras na mesma luz."}]}` | Capa, sequência de páginas com direção visual e fechamento |
| `find_post_prompts` | `{}` para descobrir os modelos, ou `{"id":"noticias-tech","format":"carrossel"}` | Biblioteca de tipos de publicação ou um prompt específico pronto para personalizar |

### Conectar por URL

Adicione o endereço abaixo ao cliente que aceita MCP por HTTP. O conector é público e dispensa chaves.

~~~text
https://oulecxepvvitqkksgjet.supabase.co/functions/v1/pauta-api/mcp
~~~

No Codex CLI, por exemplo:

~~~sh
codex mcp add pauta --url https://oulecxepvvitqkksgjet.supabase.co/functions/v1/pauta-api/mcp
~~~

Depois peça: *“Use o Pauta para me ajudar a contar o que aprendi ao testar meu projeto. Quando o rascunho estiver pronto, me dê o link de revisão.”*

### Executar no seu computador

Com Git e Node.js 22 ou mais recente, o conector local roda sem instalar pacotes. Clone o projeto e registre o executável no seu cliente MCP usando um caminho absoluto.

~~~sh
git clone https://github.com/WalissonVinicius/pauta-mcp.git
cd pauta-mcp
~~~

~~~json
{
  "mcpServers": {
    "pauta": {
      "command": "node",
      "args": ["/caminho/absoluto/pauta-mcp/bin/pauta-mcp.js"]
    }
  }
}
~~~

No Windows, use um caminho como `C:/projetos/pauta-mcp/bin/pauta-mcp.js`. O servidor usa a entrada e a saída padrão (`stdio`). Para apontar os links para outro editor, defina `PAUTA_REVIEW_URL` no ambiente do processo.

## Onde os arquivos e o texto ficam

A conversa e o uso do modelo acontecem no serviço de IA escolhido pela pessoa, de acordo com o plano e as regras desse serviço. O Pauta é gratuito. O código próprio usa a licença MIT. Os componentes de terceiros conservam as licenças de seus autores.

- **Editor.** O rascunho é salvo no navegador e no endereço em que você escreveu. **Descartar** apaga a cópia local. Um link com outro rascunho pede confirmação antes de substituir o texto existente. Para recuperar um rascunho criado no endereço anterior, abra o [editor no GitHub Pages](https://walissonvinicius.github.io/pauta-mcp/).
- **Oficina e revisão.** Cada tema mantém suas respostas na aba atual. **Limpar respostas** remove as anotações daquele tema. O pedido de revisão inclui o rascunho que está no editor. Você escolhe em qual conversa colá-lo.
- **Estúdio visual.** O navegador guarda os projetos de imagem e carrossel separadamente em IndexedDB. As fotografias importadas e os arquivos exportados são processados no dispositivo. Limpar os dados do site também remove esses projetos. O HTML exportado pode ser aberto localmente junto aos três WebPs do ZIP.
- **Link de revisão.** O texto viaja no fragmento, depois de `#p=`. Quem receber o link completo consegue ler o conteúdo. A página retira o fragmento da barra de endereço depois de processá-lo.
- **MCP remoto.** Ao chamar `prepare_review`, o agente envia aquele texto à função no Supabase para montar o link. O código processa a requisição em memória. Pelo conector local, essa operação acontece no seu computador. Nenhuma das duas opções precisa de banco de dados ou conta do LinkedIn.

## Desenvolver e testar

Use Node.js 22.12 ou mais recente para desenvolver a interface.

O editor usa React e Vite. A [interface](ui/App.jsx) importa as mesmas perguntas oferecidas pelo MCP e usa componentes de React Bits, Magic UI, Radix UI e Headless UI, com ícones Lucide. A mascote é o [livro da galeria Open Bot Avatar](https://github.com/DominikScholz/open-bot-avatar/blob/e10afe49d46da8ffcc6545f5d6e8ba1de4ea8c5d/gallery/book.json), renderizado localmente com a versão 0.5.2. Os créditos dos componentes adaptados e as condições da licença MIT + Commons Clause do React Bits estão no [registro de componentes](ui/components/NOTICE.md). A [Edge Function](supabase/functions/pauta-api/) e o conector local usam a mesma implementação das ferramentas.

### Peças da interface

| Onde aparece | Origem |
| --- | --- |
| Título, reflexo da fotografia, pilha de imagens, iluminação dos cartões, borda do botão de instruções e navegação entre perguntas | [React Bits](https://reactbits.dev/) · [adaptação do Stepper](ui/features/workshop/NOTICE.md) |
| Fundo animado da entrada e criação de fundos exportáveis | [Dithering](https://shaders.paper.design/dithering) · [Waves](https://shaders.paper.design/waves) · [Dot Grid](https://shaders.paper.design/dot-grid) |
| Entrada e iluminação do exemplo, Terminal de Texto, botão do guia, moldura do celular e contador | [Magic UI](https://github.com/magicuidesign/magicui) · [origem das peças](ui/components/NOTICE.md) |
| Confirmação de cópia e seletor de objetivos de revisão | [Componentry](https://github.com/harshjdhv/componentry/blob/12026e250aad985eeaaea01d0710b0e3a13dbd04/apps/web/components/copy-button.tsx) · [seletor com Headless UI](ui/features/revision/NOTICE.md) |
| Dicas dos controles da prévia | [Rare UI](https://rareui.com) · [código da dica](https://github.com/swamimalode07/rare-ui/blob/93fd24e62ac8392786075a16772cf770d3b64478/components/Tooltip.tsx) |
| Silhueta de texto na trilha e na prévia do post | [Skullet](https://github.com/lochie/skullet) |
| Mascote de livro no roteiro | [Open Bot Avatar](https://github.com/DominikScholz/open-bot-avatar) |
| Destaque do endereço MCP ao abrir o guia | [Border Beam, de Libraries.dev](https://github.com/Jakubantalik/Libraries.dev/tree/a1b5bde2fb00fcecc4143f0f1d516f3bb5e5759a/packages/border-beam) |
| Luzes da entrada, grade das trilhas, galeria de originais e marca-texto | [Background Beams](https://ui.aceternity.com/components/background-beams) · [Bento Grid](https://ui.aceternity.com/components/bento-grid) · [Focus Cards](https://ui.aceternity.com/components/focus-cards) · [Hero Highlight](https://ui.aceternity.com/components/hero-highlight) |
| Navegação do carrossel, PDF, armazenamento de imagens e pacote para sites | [Embla Carousel](https://github.com/davidjerleke/embla-carousel) · [pdf-lib](https://github.com/Hopding/pdf-lib) · [idb-keyval](https://github.com/jakearchibald/idb-keyval) · [fflate](https://github.com/101arrowz/fflate) |

Os resultados de Impeccable e Taste, incluindo verificações em telas de 320 a 1440 px, estão na [revisão visual](docs/revisao-visual.md). Os avisos de licença acompanham a distribuição estática em `dist/licenses/`.

No primeiro build, o Pauta obtém os componentes gratuitos da Aceternity diretamente do seu registro e confere os respectivos hashes. O site publicado serve os arquivos no próprio domínio. [Origem e condições da Aceternity](ui/components/aceternity/NOTICE.md)

~~~sh
npm ci
npx playwright install chromium
npm run check
~~~

| Comando | O que verifica |
| --- | --- |
| `npm test` | Contratos de entrada, Unicode, JSON-RPC, transporte e integração com o SDK de referência MCP |
| `npm run test:bruno` | Sobe uma API local em porta temporária, executa a [coleção Bruno](bruno/) e encerra a API |
| `npm run test:browser` | Ideias, modelos, edição, importação, armazenamento, acessibilidade com axe e exportações PNG, PDF e pacote de site em Chromium desktop e móvel. |

Para usar no desenvolvimento, rode `npm run web` (editor em `http://127.0.0.1:4320/`) e, em outro terminal, `npm run api` (MCP em `http://127.0.0.1:4319/mcp`). No aplicativo Bruno, abra a pasta `bruno/` e selecione o ambiente `Local` ou `Publico`. Para testar o conector hospedado pela linha de comando, execute `npx bru run --env Publico` na pasta `bruno/` após instalar as dependências do projeto.

### Hospedar sua cópia

Rode `npm run build` e sirva `dist/` por HTTPS. Na Vercel, importe o repositório com a [configuração incluída](vercel.json). Também é possível usar GitHub Pages com a origem **GitHub Actions**. O [workflow](.github/workflows/check.yml) testa e publica a mesma saída estática.

Para ter um conector próprio, publique a função `pauta-api` em um projeto Supabase e configure `PAUTA_REVIEW_URL` com a URL do seu editor. A função processa as ferramentas em memória. O endereço do conector exibido no frontend fica em [web/config.js](web/config.js).

Contribuições com exemplos de uso, melhorias nos roteiros e correções são bem-vindas. Use histórias fictícias ou exemplos que você tenha permissão para compartilhar. [Licença do código original do Pauta](LICENSE) · [Origem da arte e dos componentes da Hyze](ui/features/trails/HYZE.md)
