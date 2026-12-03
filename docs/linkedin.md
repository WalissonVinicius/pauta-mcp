# Publicar no LinkedIn com o Pauta

## Publicar agora

Abra o [estúdio](https://pauta.walisson.dev/). Copie o texto ou baixe o arquivo. No LinkedIn, abra **Começar publicação**. Cole o texto, use a opção de imagem para anexar o PNG ou escolha **Documento** para o PDF. Confira a prévia, o público e os anexos antes de publicar. [Ajuda do LinkedIn](https://www.linkedin.com/help/linkedin/answer/a519931)

## Criar seu aplicativo no LinkedIn Developers

1. Entre em [Meus aplicativos](https://www.linkedin.com/developers/apps) com sua conta do LinkedIn e clique em **Create app**.
2. Informe o nome **Pauta**, envie o logotipo e preencha os campos de Página e privacidade que o portal mostrar. Se pedir uma Página da empresa, selecione uma que você administra. Para o estúdio atual, a página de privacidade é [pauta.walisson.dev/privacidade.html](https://pauta.walisson.dev/privacidade.html). Faça a verificação com o superadministrador se o portal solicitar. [Criar app](https://www.linkedin.com/help/linkedin/answer/a1667239) · [Verificar a Página](https://www.linkedin.com/help/linkedin/answer/a1665329)
3. Em **Products**, confira se **Share on LinkedIn** está disponível. Solicite o produto se o portal mostrar essa opção. Em **Auth**, confira se a permissão `w_member_social` aparece. Ela autoriza escrever em nome de um perfil que deu consentimento. [Share on LinkedIn](https://learn.microsoft.com/linkedin/consumer/integrations/self-serve/share-on-linkedin)
4. Depois de criar o servidor que recebe a resposta de OAuth, registre exatamente a URL HTTPS desse retorno em **Auth**. Guarde o Client ID e o Client Secret no gerenciador de segredos do servidor. O segredo fica no servidor, fora do GitHub, do código entregue ao navegador e das mensagens. [Fluxo oficial de OAuth](https://learn.microsoft.com/en-us/linkedin/shared/authentication/authorization-code-flow)

## Caminho para integrar ao estúdio

- O botão **Conectar LinkedIn** deve encaminhar para a tela de consentimento oficial. Use OAuth Authorization Code e valide um `state` de uso único. O backend troca o código pelo token e vincula a autorização à sessão correta. Para identificar o membro via OpenID Connect, configure também o produto de entrada correspondente. [Sign In com OpenID Connect](https://learn.microsoft.com/en-us/linkedin/consumer/integrations/self-serve/sign-in-with-linkedin-v2)
- Comece com texto de um perfil pessoal. Mostre a prévia e peça um clique explícito da pessoa antes de enviar. Registre o identificador retornado e evite reenvios automáticos quando a resposta da publicação for ambígua. Para imagens e documentos, registre o upload e acompanhe seu estado antes de criar o post. [Guia de publicação](https://learn.microsoft.com/linkedin/consumer/integrations/self-serve/share-on-linkedin) · [Posts API](https://learn.microsoft.com/en-us/linkedin/marketing/community-management/shares/posts-api)
- A versão pública do Pauta oferece o caminho manual. Para ativar a integração, precisamos do app cadastrado, da permissão `w_member_social` e de um backend OAuth. A página de privacidade deve refletir a guarda e a remoção dos tokens antes de habilitar essa função.

## Repositórios de referência

- [Cliente JavaScript oficial do LinkedIn](https://github.com/linkedin-developers/linkedin-api-js-client) para implementar OAuth e requisições em um servidor Node.js.
- [Organização LinkedIn Developers](https://github.com/linkedin-developers) para clientes oficiais e coleções.
- [Cadastro de credenciais do LinkedIn no n8n](https://github.com/n8n-io/n8n-docs/blob/main/docs/integrations/builtin/credentials/linkedin.md) e [nó de publicação](https://github.com/n8n-io/n8n-docs/blob/main/docs/integrations/builtin/app-nodes/n8n-nodes-base.linkedin.md) para entender a configuração de uma integração existente.
