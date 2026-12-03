// Shared by the editor and MCP. These helpers describe the art for the person's image generator.
export function buildImageBrief({ topic, placement, direction = "" }) {
  const site = placement === "site";
  const aspectRatio = site ? "16:9" : "4:5";
  const subject = topic.trim();
  const prompt = [
    `Crie uma imagem ${site ? "horizontal para a abertura de um site" : "vertical para um post no LinkedIn"}, proporção ${aspectRatio}. Assunto: ${subject}.`,
    direction.trim() || "Use uma cena de fotografia editorial com um objeto ou gesto que explique o assunto. Mostre o material do objeto e de onde vem a luz.",
    site
      ? "Mantenha o assunto na metade direita, com espaço para o título à esquerda. Proteja o detalhe principal para um segundo corte vertical no celular."
      : "Escolha um foco reconhecível em miniatura e reserve uma margem tranquila para o título.",
    "Se eu fornecer referências, preserve a forma do sujeito na referência de identidade e use a referência de estilo para guiar luz, material e paleta.",
    "Entregue a arte limpa. Título, marca e créditos entram como camadas editáveis na montagem."
  ].join("\n\n");
  return {
    topic: subject, placement, aspectRatio, prompt,
    checks: [
      "Compare a forma, os objetos e a direção da luz com as referências.",
      site ? "Confira no site o recorte de desktop e o de celular com o título real." : "Leia o título e reconheça o assunto na largura do feed de um celular.",
      "Descreva no texto alternativo o que aparece na imagem escolhida."
    ]
  };
}

export function buildCarouselPlan({ topic, points, closing }) {
  const title = topic.trim();
  return {
    topic: title, aspectRatio: "4:5",
    slides: [
      { role: "capa", title, body: "", visual: `Abra com uma cena que represente “${title}”. Deixe o assunto reconhecível em miniatura.` },
      ...points.map(({ title, body }) => ({
        role: "conteúdo", title: title.trim(), body: body.trim(),
        visual: `Ilustre “${title.trim()}” com uma foto, um recorte de detalhe ou um exemplo que sustente o texto da lâmina.`
      })),
      { role: "fechamento", title: closing?.trim() || "O que você testaria primeiro?", body: "", visual: "Retome um detalhe da capa e dê espaço à frase final." }
    ],
    checks: [
      "Veja todas as lâminas juntas. Preserve a paleta, a luz e as margens da capa.",
      "Leia cada página no celular e confira se a sequência mantém a ordem dos fatos.",
      "Inclua na legenda uma versão em texto dos pontos essenciais."
    ]
  };
}
