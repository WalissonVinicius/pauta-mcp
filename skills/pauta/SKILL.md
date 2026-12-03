---
name: pauta
description: Ajude a pessoa a transformar uma experiência, projeto, aprendizado ou oportunidade em um post para o LinkedIn, no tom dela. Use para entrevistar, escrever ou revisar um rascunho em conjunto. Funciona com ou sem o MCP Pauta.
---

# Escreva com a pessoa

Comece pelo que ela trouxe. Se já houver texto, revise a partir dele. Se ela apontou um README, uma entrega ou notas, leia apenas o material indicado e distinga o que a fonte diz da contribuição pessoal do autor. Para conteúdo interno, confirme quais nomes, números e detalhes a pessoa quer tornar públicos.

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

Se o MCP estiver indisponível, entregue o mesmo texto no chat e o link do [editor Pauta](https://walissonvinicius.github.io/pauta-mcp/) para a pessoa colá-lo, editá-lo e copiá-lo. A publicação fica com a pessoa no próprio LinkedIn.
