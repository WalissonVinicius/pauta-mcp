# Pauta

## Identidade

A home usa a arte azul-violeta da Hyze Cloud. Na interface inteira, violeta é a cor de ação, com superfícies neutras escuras e papel claro nas prévias de texto. As amostras da home usam tons neutros ou violeta. As fotos na galeria mantêm as cores da arte que será inserida no editor. [Origem e integração dos componentes](ui/features/trails/HYZE.md)

Use Instrument Sans local. O corpo começa em 16 px e a escala de títulos cresce na proporção aproximada de 1,25. Use múltiplos de 8 px para separar blocos e reserve intervalos menores para os controles.

## Tokens

| Papel | Token |
| --- | --- |
| Fundo, painel e relevo | `--studio-bg`, `--studio-panel`, `--studio-raised` |
| Texto, texto auxiliar e divisórias | `--studio-text`, `--studio-muted`, `--studio-line` |
| Ação, hover e texto da ação | `--studio-accent`, `--studio-accent-hover`, `--studio-on-accent` |
| Papel, tinta e limites das prévias | `--paper`, `--studio-paper-ink`, `--line` |

## Telas

- **Abertura.** O cabeçalho flutua sobre a arte. A proposta e as duas entradas ficam centralizadas.
- **Da ideia à publicação.** A janela tem uma barra de endereço ilustrativa e três etapas à esquerda. No celular, as etapas ficam acima do conteúdo.
- **Criar no site.** A entrada chega ao título **Escolha o formato do seu post**. Os três cartões abrem os editores de texto, imagem e carrossel.
- **Usar na minha IA.** A entrada chega ao título **Prompts para sua IA**. O roteiro completo fica ao lado da biblioteca de ideias e modelos. No celular, a cópia do roteiro vem primeiro.
- **Publicar.** Três passos em ordem mostram como levar texto, PNG ou PDF à própria conta do LinkedIn. As dúvidas mais comuns podem ser abertas abaixo do guia.
- **Editores.** Texto apresenta o rascunho ao lado de uma prévia em papel. Imagem e Carrossel apresentam a prancheta e os controles de edição.

O painel de dúvidas usa os componentes expansíveis da Hyze. O rodapé agrupa os atalhos por tarefa. O [registro de origem](ui/components/NOTICE.md) descreve as demais bibliotecas. A pausa na demonstração e a preferência de movimento reduzido governam os efeitos da abertura.
