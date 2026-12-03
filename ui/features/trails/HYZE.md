# Origem dos componentes da home

O REA registrou o DOM renderizado da home e dos menus públicos. O Pauta reutiliza trechos do CSS efetivamente publicado pela Hyze Cloud e adapta em React a estrutura dos componentes observados. A autorização de uso da interface foi informada pelo responsável pelo Pauta. [Página inspecionada](https://hyzecloud.com/pt-br)

| Superfície | Estrutura e estilos da Hyze | Integração no Pauta |
| --- | --- | --- |
| Cabeçalho | `nav`, `nav__in`, `nav__dd`, `mn` | Cabeçalho que se compacta ao rolar e menu acessível com rotas dos editores |
| Abertura e botões | `hero`, `hero__art`, `hero__in`, `ctas`, `btn` | Arte publicada pela Hyze, com marca, texto e ações do Pauta |
| Demonstração | `tw`, `tw__card`, `tw__win`, `tw__bar`, `tw__top`, `tw__app` | Janela e navegação das etapas ligadas aos controles reais do Pauta |
| Cartões | `kinds`, `lc-kinds`, `kind`, `kind__art`, `kind__txt` | Texto, imagem e carrossel com exemplos e links para editar |
| Ajuda | `lc-faq`, `qa`, `fq` | Perguntas expansíveis sobre LinkedIn, IA e rascunhos |
| Confirmações | `toast` | Avisos de cópia com leitura por tecnologia assistiva e botão para dispensar |
| Chamada final e rodapé | `end`, `ctx`, `foot`, `foot__main`, `foot__cols` | Acesso às ideias, links dos editores, privacidade e documentação |

## Arquivos

- [CSS da Hyze usado no Pauta](hyze-components.css). Seleção de regras do arquivo [0ne-g08h3wsqr.css](https://hyzecloud.com/_next/static/chunks/0ne-g08h3wsqr.css), SHA-256 `2c3df60593c03b0a9e829c7e473fcbb35e5d62ebc4a6305f9b77530ca6f22f71`. Foram ajustados os IDs das seções e o caminho local da arte. O namespace `.mk` limita as regras importadas à home.
- [Arte de abertura usada no Pauta](../../assets/hyze-hero-cloud.webp). Arquivo publicado como [hero-cloud.webp](https://hyzecloud.com/marketing/img/hero-cloud.webp), SHA-256 `6a9f4833e75c305fe2c2aeb2f5a41d230780809dcb394447130e3c1283a5d96c`.
- [Cabeçalho e rodapé adaptados](HyzeShell.jsx) e [componentes de conteúdo adaptados](Trails.jsx).
- O cabeçalho usa os mesmos pontos de transição ao rolar do [bundle público da Hyze](https://hyzecloud.com/_next/static/chunks/3gtwf06vue2kn.js), com 64 px para compactar e 24 px para voltar. O menu usa Headless UI para foco pelo teclado e ligação com as rotas do Pauta.

A licença MIT do Pauta cobre o código original do projeto. A autoria dos trechos de CSS e da arte acima é da Hyze Cloud.
