# Pauta

Escreva um post para o LinkedIn com a IA que você já usa. O Pauta ajuda a encontrar uma história em um projeto, um aprendizado ou uma oportunidade. Você conversa com a IA, ajusta o texto no seu tom e leva a versão final para o LinkedIn.

**[Abrir o editor](https://pauta.walisson.dev/)** · [Instruções para a IA](skills/pauta/SKILL.md) · [Coleção Bruno](bruno/) · [Testes no GitHub](https://github.com/WalissonVinicius/pauta-mcp/actions/workflows/check.yml)

## Comece na sua conversa

Copie esta mensagem para a IA que você usa. O roteiro também funciona se ela não conseguir abrir links.

> Quero transformar uma experiência minha em um post para o LinkedIn. Use o guia do Pauta em https://raw.githubusercontent.com/WalissonVinicius/pauta-mcp/main/skills/pauta/SKILL.md se você puder abrir o link. Comece perguntando sobre o que quero contar. Faça uma pergunta de cada vez, aproveite os fatos que eu trouxer e escreva um rascunho no meu jeito de falar. Mostre o texto para eu revisar.

Por exemplo, se você começar com *“montei uma planilha para a equipe”*, a IA pode perguntar *“o que acontecia antes de vocês usarem a planilha?”*. Esse detalhe ajuda mais a contar a história do que um número que ninguém mediu.

O editor oferece roteiros para **projeto**, **aprendizado** e **oportunidade**.

1. Escolha um tema e abra **Montar meu roteiro**. Responda às três perguntas no seu ritmo e copie as anotações para a sua IA. Se preferir responder na conversa, use **Copiar para minha IA**.
2. Cole o rascunho na **Mesa de edição**. Confira a prévia em computador ou celular. Em **Revisar com minha IA**, você pode copiar um pedido para encurtar o texto, ajustar o tom ou checar os fatos.
3. Use **Copiar texto**, abra o LinkedIn e publique quando estiver satisfeito.

![Editor do Pauta com os três roteiros, um rascunho fictício e a prévia do post](docs/editor.png)

## Para agentes

Leia a [skill Pauta](skills/pauta/SKILL.md) para conduzir a conversa. Um agente que lê arquivos pode usá-la por conta própria. Com MCP, ele também pode devolver um link que abre o texto exato no editor.

| Ferramenta | Entrada | O que a pessoa recebe |
| --- | --- | --- |
| `start_post` | `{"kind":"projeto"}`, `aprendizado` ou `oportunidade` como valor de `kind` | Perguntas e uma estrutura para o rascunho |
| `prepare_review` | `{"text":"Texto que a pessoa quer revisar."}` | Um link de revisão com o conteúdo preenchido |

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

## Onde o texto fica

A conversa e o uso do modelo acontecem no serviço de IA escolhido pela pessoa, de acordo com o plano e as regras desse serviço. O Pauta é gratuito. O código próprio usa a licença MIT. Os componentes de terceiros conservam as licenças de seus autores.

- **Editor.** O rascunho é salvo no navegador e no endereço em que você escreveu. **Descartar** apaga a cópia local. Um link com outro rascunho pede confirmação antes de substituir o texto existente. Para recuperar um rascunho criado no endereço anterior, abra o [editor no GitHub Pages](https://walissonvinicius.github.io/pauta-mcp/).
- **Oficina e revisão.** Cada tema mantém suas respostas na aba atual. **Limpar respostas** remove as anotações daquele tema. O pedido de revisão inclui o rascunho que está no editor. Você escolhe em qual conversa colá-lo.
- **Link de revisão.** O texto viaja no fragmento, depois de `#p=`. Quem receber o link completo consegue ler o conteúdo. A página retira o fragmento da barra de endereço depois de processá-lo.
- **MCP remoto.** Ao chamar `prepare_review`, o agente envia aquele texto à função no Supabase para montar o link. O código processa a requisição em memória. Pelo conector local, essa operação acontece no seu computador. Nenhuma das duas opções precisa de banco de dados ou conta do LinkedIn.

## Desenvolver e testar

Use Node.js 22.12 ou mais recente para desenvolver a interface.

O editor usa React e Vite. A [interface](ui/App.jsx) importa as mesmas perguntas oferecidas pelo MCP e usa componentes de React Bits, Magic UI, Radix UI e Headless UI, com ícones Lucide. A mascote é o [livro da galeria Open Bot Avatar](https://github.com/DominikScholz/open-bot-avatar/blob/e10afe49d46da8ffcc6545f5d6e8ba1de4ea8c5d/gallery/book.json), renderizado localmente com a versão 0.5.2. Os créditos dos componentes adaptados e as condições da licença MIT + Commons Clause do React Bits estão no [registro de componentes](ui/components/NOTICE.md). A [Edge Function](supabase/functions/pauta-api/) e o conector local usam a mesma implementação das ferramentas.

### Peças da interface

| Onde aparece | Origem |
| --- | --- |
| Entrada do título, iluminação do roteiro, borda do botão de instruções e navegação entre perguntas | [React Bits](https://reactbits.dev/) · [adaptação do Stepper](ui/features/workshop/NOTICE.md) |
| Textura do papel atrás das perguntas | [Paper Shaders](https://shaders.paper.design/) |
| Grade da prévia, moldura do celular e medidor circular de caracteres | [Magic UI](https://github.com/magicuidesign/magicui) · [origem das peças](ui/components/NOTICE.md) |
| Confirmação de cópia e seletor de objetivos de revisão | [Componentry](https://github.com/harshjdhv/componentry/blob/12026e250aad985eeaaea01d0710b0e3a13dbd04/apps/web/components/copy-button.tsx) · [seletor com Headless UI](ui/features/revision/NOTICE.md) |
| Dicas nos controles da prévia | [Rare UI](https://rareui.com) · [código da dica](https://github.com/swamimalode07/rare-ui/blob/93fd24e62ac8392786075a16772cf770d3b64478/components/Tooltip.tsx) |
| Silhueta do post na prévia vazia | [Skullet](https://github.com/lochie/skullet) |
| Livro que acompanha as perguntas | [Open Bot Avatar](https://github.com/DominikScholz/open-bot-avatar) |
| Destaque do endereço MCP ao abrir o guia | [Border Beam, de Libraries.dev](https://github.com/Jakubantalik/Libraries.dev/tree/a1b5bde2fb00fcecc4143f0f1d516f3bb5e5759a/packages/border-beam) |
| Marca-texto no guia para usar sua IA | [Hero Highlight, da Aceternity UI](https://ui.aceternity.com/components/hero-highlight) |

Os resultados de Impeccable e Taste, incluindo verificações em telas de 320 a 1440 px, estão na [revisão visual](docs/revisao-visual.md). Os avisos de licença acompanham a distribuição estática em `dist/licenses/`.

No primeiro build, o Pauta obtém o Hero Highlight diretamente do registro gratuito da Aceternity e confere o hash do componente. O site publicado serve os arquivos no próprio domínio. [Origem e condições da Aceternity](ui/components/aceternity/NOTICE.md)

~~~sh
npm ci
npx playwright install chromium
npm run check
~~~

| Comando | O que verifica |
| --- | --- |
| `npm test` | Contratos de entrada, Unicode, JSON-RPC, transporte e integração com o SDK de referência MCP |
| `npm run test:bruno` | Sobe uma API local em porta temporária, executa a [coleção Bruno](bruno/) e encerra a API |
| `npm run test:browser` | Oficina, revisão, prévias, cópia, importação e persistência em Chromium desktop e celular. Inclui verificações de acessibilidade com axe nas telas de escrita. |

Para usar no desenvolvimento, rode `npm run web` (editor em `http://127.0.0.1:4320/`) e, em outro terminal, `npm run api` (MCP em `http://127.0.0.1:4319/mcp`). No aplicativo Bruno, abra a pasta `bruno/` e selecione o ambiente `Local` ou `Publico`. Para testar o conector hospedado pela linha de comando, execute `npx bru run --env Publico` na pasta `bruno/` após instalar as dependências do projeto.

### Hospedar sua cópia

Rode `npm run build` e sirva `dist/` por HTTPS. Na Vercel, importe o repositório com a [configuração incluída](vercel.json). Também é possível usar GitHub Pages com a origem **GitHub Actions**. O [workflow](.github/workflows/check.yml) testa e publica a mesma saída estática.

Para ter um conector próprio, publique a função `pauta-api` em um projeto Supabase e configure `PAUTA_REVIEW_URL` com a URL do seu editor. O endereço do conector exibido no frontend fica em [web/config.js](web/config.js). A função processa as duas ferramentas editoriais em memória.

Contribuições com exemplos de uso, melhorias nos roteiros e correções são bem-vindas. Use histórias fictícias ou exemplos que você tenha permissão para compartilhar. [Licença do projeto](LICENSE)
