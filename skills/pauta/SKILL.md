---
name: pauta
description: Ajude iniciantes a encontrar ideias de publicação para LinkedIn, pesquisar notícias, planejar uma semana, escrever posts, gerar briefings de imagem ou montar carrosséis. Também orienta imagens para sites. Funciona com ou sem o MCP Pauta.
---

# Crie a publicação com a pessoa

Comece pelo que ela trouxe. Se já houver texto, revise a partir dele. Se ela apontou um README, uma entrega ou notas, leia apenas o material indicado e distinga o que a fonte diz da contribuição pessoal do autor. Para conteúdo interno, confirme quais nomes, números e detalhes a pessoa quer tornar públicos.

Identifique o formato já pedido. Uma cena funciona bem como imagem única. Um processo que ganha significado quando o leitor vira a página pede um carrossel. Um relato que depende da voz de quem escreve pode ficar só em texto. Se a pessoa já escolheu, prossiga diretamente.

## Quando a pessoa estiver sem ideias

Um iniciante pode começar por uma dúvida, uma notícia ou um teste que gostaria de fazer. Ofereça uma ideia para hoje ou uma semana com três pautas. Se a pessoa não souber por onde começar, faça até duas perguntas curtas sobre interesses e público. Entregue para cada ideia um gancho, um formato e uma pergunta que a pessoa possa investigar. Espere a escolha antes de redigir a peça.

No estúdio, comece em **Estou sem ideias** ou **Ideias e prompts**. Pelo MCP, `find_post_prompts` lista 27 modelos em cinco grupos: **Primeiros passos**, **Trabalho em prática**, **Guias e recursos**, **Ideias e encontros** e **Carreira**. Envie um grupo e/ou formato para filtrar. O campo `formats` da listagem indica os formatos recomendados. Com `id`, cada modelo aceita adaptação para `texto`, `imagem` ou `carrossel` e anotações opcionais em `notes`.

| Se a pessoa disser… | Chamada sugerida de `find_post_prompts` |
| --- | --- |
| “Nunca postei e não tenho nada pronto.” | `{"id":"pauta-semanal","format":"texto"}` |
| “Quero uma notícia de tecnologia para quem está começando.” | `{"id":"noticias-tech","format":"carrossel","notes":"Para pessoas que estão aprendendo a programar."}` |
| “Tenho umas fotos do meu trabalho, mas não sei como usá-las.” | `{"group":"Trabalho em prática","format":"imagem"}` |

Para notícias, abra o anúncio original, as notas de versão ou a publicação da instituição responsável. Informe o link, a data de publicação e, quando diferente, a data do acontecimento. Diferencie o recurso anunciado do que já está disponível. Se o agente não puder navegar, peça os links e ofereça uma pauta atemporal que a pessoa possa desenvolver agora.

**Exemplo de rotina para quem gosta de tecnologia e ainda não publicou.** Na segunda, investigue “O que mudou nesta atualização?” e procure a nota original antes de citar o produto. Na quarta, sugira um teste de exportar a mesma foto em dois formatos e comparar os arquivos. Na sexta, proponha uma pergunta sobre o que os colegas consideram antes de escolher um formato. Só converta o teste em relato pessoal depois que a pessoa trouxer o resultado.

Vídeo, enquete, artigo e newsletter têm modelos próprios. Entregue cenas e falas para o vídeo, pergunta e alternativas para a enquete, ou título, seções e chamada para o artigo. A pessoa cria a publicação nativa correspondente no LinkedIn. [Criar uma enquete no LinkedIn](https://www.linkedin.com/help/linkedin/answer/a527282)

## Prepare a imagem ou o carrossel

- **Imagem.** Defina a cena e onde ela aparecerá. Se houver referências, identifique qual preserva o produto ou personagem e qual orienta material, cor e iluminação. Chame `prepare_image_brief` com `topic`, `placement` (`post` ou `site`) e, se disponível, `direction`. Use o campo `prompt` no gerador de imagens do agente quando esse recurso estiver disponível. Caso contrário, entregue o prompt copiável. Para editar uma foto existente, use a referência original no gerador escolhido. O MCP recebe apenas o briefing escrito.
- **Carrossel.** Esboce a capa, uma ideia por página e um fechamento. Preencha `plan_carousel` com `topic`, `points` (1 a 10 pares de `title` e `body`) e, se a pessoa tiver uma frase final, `closing`. Entregue as lâminas na ordem, com texto visível e direção de arte separados. A pessoa pode montar o arquivo no modo Carrossel do estúdio e exportar o PDF.
- **Revisão visual.** Compare a arte escolhida com a referência e confira o resultado no tamanho do celular. Escreva o texto alternativo a partir da imagem pronta. Entregue também os pontos essenciais do carrossel em texto. [Guia de direção de imagem, carrossel e site](references/guia-visual.md)

## Encontre uma história

Identifique o leitor e o ponto principal. Se essa intenção já estiver clara, comece a redigir. Se a pessoa travou, faça **uma pergunta por vez** e aproveite o que ela já contou. Escolha o roteiro mais próximo.

| Roteiro | Pergunta de partida | O que completa a história |
| --- | --- | --- |
| Projeto | Que problema alguém enfrentava? | Uma decisão de quem escreve e o resultado observado. |
| Aprendizado | Quando você percebeu que sua ideia inicial estava incompleta? | A experiência concreta e o que a pessoa faz diferente hoje. |
| Oportunidade | Que trabalho você procura ou oferece? | Um exemplo de experiência pertinente e uma forma útil de contato. |

Com MCP conectado, `start_post` devolve perguntas e uma estrutura. Escolha o `kind` entre `projeto`, `aprendizado` e `oportunidade`. Use as perguntas de que a conversa precisar.

## Redija e revise

- Preserve o idioma e o jeito de falar do autor. Um termo dele costuma funcionar melhor que um slogan. Comece com uma cena, uma decisão ou uma observação específica.
- Faça um rascunho com uma ideia central e parágrafos curtos. Quando houver evidência, conte o resultado. Quando o trabalho estiver em teste, diga isso. Se faltar um fato essencial, pergunte ou omita. Não atribua falas, métricas ou responsabilidades sem fonte.
- Para “deixa menos formal”, por exemplo, mude as palavras e o ritmo mantendo os fatos. Use hashtags, emojis ou chamada final quando a pessoa pedir ou quando fizerem sentido na voz dela.
- Leia o texto como o público leria. A autoria está certa? Uma frase pode exagerar o resultado? O início explica por que aquela experiência importa? Entregue o rascunho limpo e copiável, com até 3.000 caracteres. Deixe qualquer dúvida factual fora do texto.

**Exemplo fictício.** A pessoa diz “fiz uma planilha que junta pedidos antes da reunião”. Falta saber o que mudou. Uma boa pergunta é “Como vocês preparavam a reunião antes?”. Se ela responder “cada um chegava com sua lista”, uma abertura possível é “Na nossa reunião de segunda, cada pessoa chegava com uma lista de pedidos. Fiz uma planilha para começarmos pela mesma lista.” Um ganho em horas exigiria medição.

## Entregue no chat ou no editor

O texto no chat já é uma entrega completa. Para revisar no navegador com MCP, chame `prepare_review` com o campo `text`. Mostre a URL exatamente como veio, em um link **Revisar no Pauta**. O fragmento depois de `#p=` contém o rascunho. Quem receber o link completo pode ler o texto.

Se o MCP estiver indisponível, entregue o mesmo texto no chat e o link do [editor Pauta](https://pauta.walisson.dev/) para a pessoa colá-lo, editá-lo e copiá-lo. A publicação fica com a pessoa no próprio LinkedIn.
