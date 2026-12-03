// "formats" lists the strongest starting points. Every model can be adapted to all three formats.
export const postTemplates = [
  {
    id: "pauta-semanal", group: "Primeiros passos", title: "Planejar minha semana",
    description: "Comece do zero com três ideias para investigar e publicar durante a semana.",
    question: "Quais assuntos despertam sua curiosidade e para quem você gostaria de escrever?",
    example: "Gosto de fotografia, trabalho com atendimento e ainda não tenho um rascunho.",
    outline: "Sugira três pautas diferentes, uma por dia escolhido, com pergunta de apuração e formato. Deixe a pessoa escolher a primeira para desenvolver.",
    visual: "Para cada pauta, proponha algo que possa ser mostrado ou fotografado durante a semana.", formats: ["texto", "imagem", "carrossel"]
  },
  {
    id: "noticias-tech", group: "Guias e recursos", title: "Notícias de tecnologia",
    description: "Encontre uma novidade verificável e um ângulo interessante para o seu público.",
    question: "Quem vai ler e que área de tecnologia interessa a essas pessoas?",
    example: "Quero explicar uma novidade de software aberto para gente que está começando a programar.",
    outline: "Consulte uma fonte primária recente, como notas de versão, relatório ou anúncio original. Confirme o link, a data de publicação e a data do acontecimento. Separe fato, interpretação e dúvida.",
    visual: "Uma captura oficial autorizada, uma demonstração reproduzível ou um esquema próprio dos fatos confirmados.", formats: ["texto", "carrossel", "imagem"]
  },
  {
    id: "primeiro-post", group: "Primeiros passos", title: "Meu primeiro post",
    description: "Apresente seu trabalho a quem acaba de chegar ao seu perfil.",
    question: "O que você faz hoje e sobre qual parte do seu trabalho gosta de conversar?",
    example: "Cuido de uma horta comunitária e quero contar o que aprendo preparando as mudas.",
    outline: "Apresente a pessoa em uma frase. Mostre uma atividade concreta e termine com um assunto sobre o qual ela gostaria de trocar ideias.",
    visual: "Um retrato autorizado no ambiente de trabalho ou um objeto que represente a atividade.", formats: ["texto", "imagem"]
  },
  {
    id: "historia-pessoal", group: "Primeiros passos", title: "Uma história que vivi",
    description: "Conte um acontecimento pelo detalhe que você ainda lembra.",
    question: "Em qual momento você percebeu que a situação ia tomar outro rumo?",
    example: "No dia da feira, a etiqueta da caixa dizia outra coisa. Foi quando precisei mudar a exposição.",
    outline: "Comece na cena, conte a escolha que a pessoa fez e revele a consequência. Use diálogo direto só quando o autor souber as palavras.",
    visual: "Um objeto ou lugar que volte no desfecho e dê unidade à história.", formats: ["texto", "carrossel"]
  },
  {
    id: "licao-aprendida", group: "Primeiros passos", title: "Uma lição que ficou",
    description: "Mostre o que você passou a fazer diferente depois de uma experiência.",
    question: "No começo você fazia de um jeito. O que viu que fez você mudar?",
    example: "Eu separava as mudas pela altura. Depois de perder as etiquetas, passei a organizar por espécie.",
    outline: "Ligue crença inicial, episódio e nova prática. Apresente o aprendizado como experiência pessoal.",
    visual: "O detalhe que motivou a mudança e uma amostra de como a pessoa trabalha hoje.", formats: ["texto", "carrossel"]
  },
  {
    id: "projeto", group: "Trabalho em prática", title: "Um projeto que fiz",
    description: "Explique uma entrega e a decisão que coube a você.",
    question: "Que problema existia e qual parte da solução foi sua?",
    example: "Preparei etiquetas resistentes à rega para a equipe identificar as mudas.",
    outline: "Apresente o problema, delimite sua contribuição e descreva o resultado que você realmente observou.",
    visual: "A peça entregue em uso, com um detalhe da decisão de quem a fez.", formats: ["imagem", "texto", "carrossel"]
  },
  {
    id: "estudo-de-caso", group: "Trabalho em prática", title: "Estudo de caso",
    description: "Ligue um problema real, uma intervenção e a evidência disponível.",
    question: "O que vocês observaram antes e que registro permite comparar o resultado?",
    example: "Comparamos os registros de devolução antes e depois de trocar a embalagem.",
    outline: "Indique contexto, intervenção, evidência e limite da comparação. Separe o papel do autor do papel da equipe. Use dados e nomes autorizados.",
    visual: "Fluxo do caso e uma evidência verificável, com escopo e período identificados.", formats: ["carrossel", "texto"]
  },
  {
    id: "portfolio", group: "Trabalho em prática", title: "Peça de portfólio",
    description: "Apresente uma peça pelo que o leitor consegue ver nela.",
    question: "Qual detalhe vale ampliar e por que você o fez assim?",
    example: "Na capa do catálogo, alinhei os recortes de papel para que a lombada revelasse três cores.",
    outline: "Nomeie a peça e sua autoria. Conecte o pedido recebido a duas decisões visíveis e credite as colaborações.",
    visual: "Peça real em plano geral, ampliação do detalhe e aplicação com escala reconhecível.", formats: ["imagem", "carrossel"]
  },
  {
    id: "bastidores", group: "Trabalho em prática", title: "Bastidores do processo",
    description: "Abra uma etapa que costuma ficar fora da entrega final.",
    question: "Que parte do trabalho acontecia logo antes de você tirar essa foto?",
    example: "Antes da primeira impressão, testei a quantidade de tinta em uma tira que iria para o descarte.",
    outline: "Mostre a cena, explique o gesto e conte por que ele importa para a próxima etapa. Preserve a privacidade do ambiente.",
    visual: "Mãos, ferramentas ou material em ação. Confira o fundo para remover dados visíveis.", formats: ["imagem", "carrossel"]
  },
  {
    id: "antes-e-depois", group: "Trabalho em prática", title: "Antes e depois",
    description: "Faça uma comparação em que o leitor consegue localizar a mudança.",
    question: "Quais duas versões você pode mostrar e o que deve ser comparado?",
    example: "Tenho a primeira prova da página e a versão com maior espaço entre as linhas.",
    outline: "Nomeie o critério de comparação, descreva a mudança e indique o que foi mantido. Use o mesmo enquadramento ou escala nas duas imagens.",
    visual: "Dois recortes reais alinhados, com rótulos Antes e Depois montados como texto.", formats: ["imagem", "carrossel"]
  },
  {
    id: "numeros", group: "Trabalho em prática", title: "Um número explicado",
    description: "Dê contexto a um resultado, uma contagem ou uma pesquisa.",
    question: "Qual é a medida, qual o período e de onde vem o número?",
    example: "Contei quantos livros voltaram à estante de trocas durante uma semana.",
    outline: "Peça fonte, unidade e período. Se houver porcentagem, identifique a base. Explique o que a medida permite concluir e o que ficou em aberto.",
    visual: "Um gráfico simples com rótulos legíveis e escala consistente. Construa os números com os dados fornecidos.", formats: ["imagem", "carrossel"]
  },
  {
    id: "lancamento", group: "Trabalho em prática", title: "Lançamento",
    description: "Mostre o que já está disponível e como experimentar.",
    question: "O que foi lançado, para quem e onde a pessoa pode acessar?",
    example: "Abrimos o catálogo de gravuras da oficina. Ele mostra as tiragens disponíveis.",
    outline: "Nomeie a novidade, mostre um uso concreto e forneça o acesso confirmado. Distinga funcionalidades disponíveis das previstas.",
    visual: "O produto real ou sua tela principal em funcionamento, com o detalhe da novidade.", formats: ["imagem", "texto", "carrossel"]
  },
  {
    id: "depoimento", group: "Trabalho em prática", title: "Depoimento autorizado",
    description: "Compartilhe um retorno com a atribuição combinada.",
    question: "Quais palavras a pessoa autorizou e como prefere ser identificada?",
    example: "Uma participante autorizou uma frase sobre a oficina e pediu crédito apenas pelo primeiro nome.",
    outline: "Peça a frase exata, seu contexto e a permissão de uso. Se houver apenas uma lembrança, escreva um relato do autor, sem aspas nem identificação indevida.",
    visual: "Um detalhe do trabalho mencionado. Use retrato, nome e marca somente conforme a autorização.", formats: ["imagem", "texto"]
  },
  {
    id: "tutorial", group: "Guias e recursos", title: "Tutorial passo a passo",
    description: "Ensine uma tarefa que o leitor pode concluir e conferir.",
    question: "O que preciso ter à mão e como vou reconhecer que deu certo?",
    example: "Quero ensinar a tirar uma prova de cor antes de imprimir o lote.",
    outline: "Indique o resultado esperado e os materiais. Ordene os passos e termine com um teste observável. Confirme etapas técnicas que faltarem.",
    visual: "Uma etapa por quadro, com o ponto de ação no mesmo lugar e o resultado final visível.", formats: ["carrossel", "texto"]
  },
  {
    id: "checklist", group: "Guias e recursos", title: "Checklist para salvar",
    description: "Transforme sua conferência habitual em uma lista utilizável.",
    question: "O que você verifica pouco antes de entregar e qual item mais costuma passar?",
    example: "Antes de enviar o PDF, confiro nomes, ordem das páginas e contraste da legenda.",
    outline: "Diga quando usar a lista. Comece cada item por uma ação verificável e agrupe os itens na ordem em que serão executados.",
    visual: "Lista espaçada com um item por linha. Divida em páginas quando a letra precisar encolher.", formats: ["imagem", "carrossel"]
  },
  {
    id: "recurso", group: "Guias e recursos", title: "Um recurso que uso",
    description: "Indique um material, projeto aberto ou ferramenta com um uso concreto.",
    question: "Em qual tarefa você usou esse recurso e qual é o endereço oficial?",
    example: "Usei uma biblioteca aberta para fazer a paginação de um catálogo.",
    outline: "Apresente o recurso, o caso em que ajudou, uma limitação percebida e o link verificado. Dê crédito ao autor.",
    visual: "Captura autorizada do recurso aplicado à tarefa ou uma demonstração feita pelo autor.", formats: ["texto", "carrossel"]
  },
  {
    id: "roteiro-de-video", group: "Guias e recursos", title: "Roteiro de vídeo",
    description: "Planeje cenas, fala e imagens de apoio antes de gravar.",
    question: "O que precisa aparecer em movimento e quanto tempo você quer ter para contar?",
    example: "Quero mostrar em trinta segundos o momento em que a folha se solta da matriz.",
    outline: "Entregue um roteiro de gravação com abertura, cenas, fala, sugestões de legenda e fechamento. Ajuste a duração ao pedido. A pessoa grava e publica o vídeo no LinkedIn. No Pauta, a arte pode servir de capa ou storyboard.",
    visual: "Capa que identifica a ação; no storyboard, diferencie plano geral, gesto e detalhe final.", formats: ["texto", "imagem", "carrossel"]
  },
  {
    id: "artigo-newsletter", group: "Guias e recursos", title: "Artigo ou newsletter",
    description: "Dê estrutura a uma análise mais longa e prepare sua chamada.",
    question: "Qual pergunta o artigo responde e quais fontes ou episódios sustentam a resposta?",
    example: "Quero escrever sobre o que aprendi organizando uma biblioteca de bairro.",
    outline: "Entregue título, tese, seções com evidência e fechamento. Diferencie o artigo da chamada curta no feed. A pessoa edita e publica o artigo ou edição da newsletter no LinkedIn.",
    visual: "Uma capa editorial que apresente o assunto e recortes dos exemplos para divulgar a edição.", formats: ["texto", "imagem"]
  },
  {
    id: "opiniao", group: "Ideias e encontros", title: "Uma opinião argumentada",
    description: "Defenda uma ideia com motivo, exemplo e espaço para discordância.",
    question: "Que decisão você defende e em que situação ela deixaria de funcionar?",
    example: "Prefiro testar a primeira tiragem em papel comum quando o objetivo é verificar o corte.",
    outline: "Formule a tese como opinião, explique a razão e traga um caso. Nomeie um limite real da posição.",
    visual: "Um elemento que materialize o exemplo ou duas alternativas sob o mesmo critério.", formats: ["texto", "carrossel"]
  },
  {
    id: "pergunta", group: "Ideias e encontros", title: "Pergunta para a comunidade",
    description: "Peça experiências em torno de uma dúvida específica.",
    question: "Que decisão você tem pela frente e que experiência gostaria de ouvir?",
    example: "Preciso escolher um papel para a próxima oficina. Como vocês testam a resistência à água?",
    outline: "Conte por que a dúvida surgiu, o que já foi tentado e faça uma única pergunta que admita respostas diferentes.",
    visual: "A situação que originou a pergunta ou os objetos que serão comparados.", formats: ["texto", "imagem"]
  },
  {
    id: "enquete", group: "Ideias e encontros", title: "Enquete com opções",
    description: "Prepare uma pergunta de escolha e alternativas comparáveis.",
    question: "O que você quer descobrir e quais respostas fazem sentido para o mesmo público?",
    example: "Quero saber qual etapa da impressão o grupo gostaria de praticar na próxima oficina.",
    outline: "Entregue a pergunta, duas a quatro opções curtas e distintas e um contexto de uma frase. A pessoa cria a enquete nativa no LinkedIn para coletar votos. Uma imagem pode divulgar a pergunta.",
    visual: "Destaque a pergunta com boa leitura em miniatura. Deixe as alternativas completas no texto entregue ao autor.", formats: ["texto", "imagem"]
  },
  {
    id: "convite-evento", group: "Ideias e encontros", title: "Convite para evento",
    description: "Dê ao leitor o necessário para decidir se pode participar.",
    question: "Para quem é, quando e onde acontece, e como a pessoa participa?",
    example: "Vou abrir o ateliê para uma demonstração de gravura no sábado.",
    outline: "Apresente o motivo para participar e confirme data, horário, fuso quando necessário, local ou acesso e inscrição. Deixe as informações ausentes como perguntas ao autor.",
    visual: "Local ou atividade do encontro. Monte data e horário como texto revisável.", formats: ["imagem", "texto"]
  },
  {
    id: "pos-evento", group: "Ideias e encontros", title: "Depois do evento",
    description: "Registre uma ideia ou conversa que você levou do encontro.",
    question: "Que momento vale contar para quem não estava lá?",
    example: "Na roda de sábado, uma participante mostrou outra maneira de segurar o rodo.",
    outline: "Localize o encontro e seu papel, recupere o momento específico e diga o que pretende experimentar. Confirme créditos e permissão de imagens de participantes.",
    visual: "Um registro autorizado do evento e um detalhe do aprendizado.", formats: ["imagem", "carrossel", "texto"]
  },
  {
    id: "vaga-aberta", group: "Carreira", title: "Divulgar uma vaga",
    description: "Ajude o candidato a entender o trabalho e a se candidatar.",
    question: "Qual função está aberta, em que modalidade e qual é o canal oficial de candidatura?",
    example: "A oficina procura alguém para coordenar o atendimento presencial.",
    outline: "Separe responsabilidades, requisitos necessários e diferenciais. Inclua localização, modalidade, remuneração e prazo quando confirmados. Finalize com o canal oficial.",
    visual: "Cargo em destaque. Deixe requisitos e link copiáveis na legenda.", formats: ["texto", "imagem"]
  },
  {
    id: "procurando-trabalho", group: "Carreira", title: "Estou procurando trabalho",
    description: "Explique que oportunidade procura e o que sabe entregar.",
    question: "Que função você procura e qual trabalho pode mostrar como exemplo?",
    example: "Procuro trabalho em produção gráfica e posso mostrar um catálogo que acompanhei até a impressão.",
    outline: "Identifique função, disponibilidade e preferências confirmadas. Mostre um trabalho pertinente e indique como conversar com o autor.",
    visual: "Amostra autorizada do portfólio ou um retrato escolhido pela pessoa.", formats: ["texto", "imagem"]
  },
  {
    id: "mudanca-de-cargo", group: "Carreira", title: "Mudança de cargo",
    description: "Apresente a transição e o que muda no dia a dia.",
    question: "Qual é a nova responsabilidade que você pode anunciar publicamente?",
    example: "Passei da preparação das oficinas para a coordenação do calendário.",
    outline: "Confirme título, organização e momento do anúncio. Conte de onde a pessoa vem e qual responsabilidade começa agora. Inclua agradecimentos específicos se ela quiser.",
    visual: "Um detalhe da nova atividade ou um retrato autorizado.", formats: ["texto", "imagem"]
  },
  {
    id: "reconhecimento", group: "Carreira", title: "Reconhecer uma contribuição",
    description: "Agradeça por uma ação que fez diferença no trabalho.",
    question: "O que a pessoa ou a equipe fez e como isso ajudou?",
    example: "O pessoal da montagem percebeu que a placa estava fora de alcance e mudou a posição antes da abertura.",
    outline: "Descreva a ação e seu efeito observável. Verifique a grafia de nomes e como os participantes querem ser mencionados. Preserve o crédito coletivo.",
    visual: "O trabalho realizado ou foto do grupo com autorização.", formats: ["texto", "imagem"]
  }
];

export function buildIdeaPrompt({ topic = "", audience = "", routine = "semana" } = {}) {
  if (!["hoje", "semana"].includes(routine)) throw new RangeError("Escolha hoje ou semana.");
  return [
    "Estou sem ideias para publicar no LinkedIn. Ajude-me a encontrar uma pauta a partir do zero, mesmo que eu esteja começando e ainda não tenha experiências para relatar.",
    ...(topic.trim() ? ["Assunto que me interessa: " + topic.trim() + "."] : []),
    ...(audience.trim() ? ["Quero escrever para: " + audience.trim() + "."] : []),
    "Se precisar, faça até duas perguntas curtas sobre interesses e público. Ofereça sugestões exploratórias se eu ainda não tiver preferência.",
    routine === "hoje"
      ? "Sugira uma pauta para hoje, com um gancho de abertura, um formato e uma pergunta concreta para apurar antes de publicar."
      : "Monte uma semana com três pautas diferentes. Para cada uma, indique o dia sugerido, o gancho de abertura, o formato e uma pergunta de apuração. Misture uma novidade verificável, um tutorial ou teste que eu possa fazer e uma pergunta ou comparação útil.",
    "Considere tecnologia e outras áreas que se relacionem aos meus interesses. Use fatos do meu cotidiano ou histórico pessoal apenas quando eu os tiver relatado. Apresente um teste que ainda vou fazer como proposta.",
    "Para sugerir uma notícia, pesquise uma novidade real. Abra a fonte primária e apresente o título, o link, a data da publicação e, quando diferente, a data do acontecimento. Diferencie anúncio, disponibilidade e comentário. Se não puder navegar, peça links para apurar e ofereça uma pauta que independa de notícias. Não invente fontes, datas, lançamentos nem resultados.",
    "Espere eu escolher a ideia. Depois desenvolva o rascunho de texto, o briefing de imagem ou o roteiro de carrossel no formato escolhido."
  ].join("\n\n");
}

export function buildPostPrompt(id, format, notes = "") {
  const model = postTemplates.find(item => item.id === id);
  if (!model) throw new RangeError("Modelo de publicação desconhecido.");
  const formats = {
    texto: "Entregue um rascunho de post em português com parágrafos curtos, no tom da pessoa. Para artigos, vídeos ou enquetes, entregue também o material específico pedido no roteiro.",
    imagem: `Entregue uma ideia de imagem para o post, o título editável, uma legenda breve e o prompt de geração. Direção de arte sugerida: ${model.visual} Oriente a descrição acessível após a escolha da imagem final.`,
    carrossel: `Organize capa, uma ideia por página e fechamento. Para cada página, entregue título curto, texto legível e a cena sugerida. Direção de arte: ${model.visual} Mantenha cor, luz e margens consistentes. Inclua também uma legenda com os pontos essenciais.`
  };
  if (!Object.hasOwn(formats, format)) throw new RangeError("Formato de publicação desconhecido.");
  const idea = id === "pauta-semanal" || id === "noticias-tech";
  return [
    `Quero preparar uma publicação para o LinkedIn com o Pauta. Modelo: ${model.title}.`,
    `Objetivo: ${model.description}`,
    idea ? buildIdeaPrompt({ topic: id === "noticias-tech" ? "notícias de tecnologia" : "", routine: id === "noticias-tech" ? "hoje" : "semana" })
      : `Use as anotações que eu fornecer. Se faltar contexto, faça uma pergunta por vez. Comece por esta se ainda precisar: ${model.question}`,
    model.outline,
    (idea ? "Quando eu escolher uma pauta: " : "") + formats[format],
    "Preserve os fatos e meu jeito de falar. Peça confirmação antes de atribuir números, citações ou nomes. Mostre o material para eu revisar e publicar.",
    ...(notes.trim() ? ["Minhas anotações:\n" + notes.trim()] : [])
  ].join("\n\n");
}
