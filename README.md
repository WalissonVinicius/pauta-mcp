# Pauta

Escreva um post para o LinkedIn com a IA que você já usa. O Pauta ajuda a encontrar uma história em um projeto, um aprendizado ou uma oportunidade. Você conversa com a IA, ajusta o texto no seu tom e leva a versão final para o LinkedIn.

**[Abrir o editor](https://walissonvinicius.github.io/pauta-mcp/)** · [Instruções para a IA](skills/pauta/SKILL.md) · [Coleção Bruno](bruno/) · [Testes no GitHub](https://github.com/WalissonVinicius/pauta-mcp/actions/workflows/check.yml)

## Comece na sua conversa

Copie esta mensagem para a IA que você usa. O roteiro também funciona se ela não conseguir abrir links.

> Quero transformar uma experiência minha em um post para o LinkedIn. Use o guia do Pauta em https://raw.githubusercontent.com/WalissonVinicius/pauta-mcp/main/skills/pauta/SKILL.md se você puder abrir o link. Comece perguntando sobre o que quero contar. Faça uma pergunta de cada vez, aproveite os fatos que eu trouxer e escreva um rascunho no meu jeito de falar. Mostre o texto para eu revisar.

Por exemplo, se você começar com *“montei uma planilha para a equipe”*, a IA pode perguntar *“o que acontecia antes de vocês usarem a planilha?”*. Esse detalhe ajuda mais a contar a história do que um número que ninguém mediu.

O editor oferece roteiros para **projeto**, **aprendizado** e **oportunidade**. Escolha um e use **Copiar instruções para minha IA**. Quando tiver um rascunho, cole no editor, faça os ajustes e use **Copiar texto**. **Abrir LinkedIn** leva à sua conta para você publicar.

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

A conversa e o uso do modelo acontecem no serviço de IA escolhido pela pessoa, de acordo com o plano e as regras desse serviço. O Pauta é gratuito e o código tem licença MIT.

- **Editor.** O rascunho é salvo no navegador em uso. **Descartar** apaga a cópia local. Um link com outro rascunho pede confirmação antes de substituir o texto existente.
- **Link de revisão.** O texto viaja no fragmento, depois de `#p=`. Quem receber o link completo consegue ler o conteúdo. A página retira o fragmento da barra de endereço depois de processá-lo.
- **MCP remoto.** Ao chamar `prepare_review`, o agente envia aquele texto à função no Supabase para montar o link. O código processa a requisição em memória. Pelo conector local, essa operação acontece no seu computador. Nenhuma das duas opções precisa de banco de dados ou conta do LinkedIn.

## Desenvolver e testar

O frontend consiste em arquivos estáticos em [web/](web/). A [Edge Function](supabase/functions/pauta-api/) e o conector local usam a mesma implementação das ferramentas.

~~~sh
npm ci
npx playwright install chromium
npm run check
~~~

| Comando | O que verifica |
| --- | --- |
| `npm test` | Contratos de entrada, Unicode, JSON-RPC, transporte e integração com o SDK de referência MCP |
| `npm run test:bruno` | Sobe uma API local em porta temporária, executa a [coleção Bruno](bruno/) e encerra a API |
| `npm run test:browser` | Uso do editor em Chromium desktop e celular, cópia, importação e persistência do rascunho |

Para usar no desenvolvimento, rode `npm run web` (editor em `http://127.0.0.1:4320/`) e, em outro terminal, `npm run api` (MCP em `http://127.0.0.1:4319/mcp`). Para abrir a coleção no aplicativo Bruno, selecione a pasta `bruno/` e o ambiente `Local`.

### Hospedar sua cópia

Sirva `web/` em uma hospedagem estática HTTPS. Para ter um conector próprio, publique a função `pauta-api` em um projeto Supabase e configure `PAUTA_REVIEW_URL` com a URL exata do seu editor. O endereço da função para exibição no frontend fica em [web/config.js](web/config.js). A função tem acesso público, processa apenas as duas ferramentas editoriais e não precisa de tabelas, migrações ou segredos de IA. O [workflow do GitHub](.github/workflows/check.yml) publica o editor depois que os testes passam, com Pages configurado para **GitHub Actions**.

Contribuições com exemplos de uso, melhorias nos roteiros e correções são bem-vindas. Use histórias fictícias ou exemplos que você tenha permissão para compartilhar. [Licença do projeto](LICENSE)
