import { buildCarouselPlan, buildImageBrief } from "./visual.js";
import { buildPostPrompt, postTemplates } from "./templates.js";

const versions = ["2025-11-25", "2025-06-18", "2025-03-26"];
const maxBodyBytes = 32768;
export const guides = {
  projeto: {
    questions: ["O que você queria resolver e para quem?", "Que decisão foi sua?", "O que mudou e como você percebeu?"],
    outline: ["Situação concreta", "Uma escolha e seu motivo", "Resultado observado ou o que ainda está em teste"]
  },
  aprendizado: {
    questions: ["O que você acreditava antes?", "O que você tentou ou observou?", "O que passou a fazer diferente?"],
    outline: ["Ideia inicial", "Experiência que mudou sua visão", "Como você aplica isso hoje"]
  },
  oportunidade: {
    questions: ["Que trabalho procura ou oferece?", "Que experiência concreta se relaciona com ele?", "Como a pessoa interessada pode conversar com você?"],
    outline: ["Oportunidade em uma frase", "Um exemplo do trabalho", "Próximo passo para quem se interessar"]
  }
};
const startTool = {
  name: "start_post",
  description: "Escolha um roteiro editorial em português para ajudar a pessoa a escrever. Aproveite o que ela já contou e pergunte só o que faltar.",
  inputSchema: {
    type: "object",
    properties: { kind: { type: "string", enum: Object.keys(guides) } },
    required: ["kind"], additionalProperties: false
  },
  annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false }
};
const reviewTool = {
  name: "prepare_review",
  description: "Gere um link para revisar e copiar um rascunho no editor. Quem receber a URL completa poderá ler o texto.",
  inputSchema: {
    type: "object",
    properties: {
      text: { type: "string", minLength: 1, maxLength: 3000, description: "Texto exato para revisão." }
    },
    required: ["text"],
    additionalProperties: false
  },
  annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false }
};

const shortText = maxLength => ({ type: "string", minLength: 1, maxLength, pattern: "\\S" });
const imageTool = {
  name: "prepare_image_brief",
  description: "Monte um pedido de geração de imagem para usar no gerador da pessoa. Escolha post para 4:5 ou site para 16:9. O resultado inclui o prompt e critérios de revisão.",
  inputSchema: {
    type: "object", additionalProperties: false, required: ["topic", "placement"],
    properties: { topic: shortText(300), placement: { type: "string", enum: ["post", "site"] }, direction: shortText(1200) }
  },
  annotations: startTool.annotations
};
const slidePoint = {
  type: "object", additionalProperties: false, required: ["title", "body"],
  properties: { title: shortText(80), body: shortText(240) }
};
const carouselTool = {
  name: "plan_carousel",
  description: "Organize os pontos aprovados pela pessoa em um roteiro de carrossel de 3 a 12 páginas. O plano inclui capa, uma página por ponto, fechamento e orientação visual.",
  inputSchema: {
    type: "object", additionalProperties: false, required: ["topic", "points"],
    properties: { topic: shortText(100), points: { type: "array", minItems: 1, maxItems: 10, items: slidePoint }, closing: shortText(100) }
  },
  annotations: startTool.annotations
};
const templateGroups = [...new Set(postTemplates.map(item => item.group))];
const postFormats = ["texto", "imagem", "carrossel"];
const promptTool = {
  name: "find_post_prompts",
  description: "Descubra modelos por grupo ou formato recomendado. Envie id e, se quiser, format e notes para obter um prompt completo. Sem rascunho, comece com pauta-semanal ou noticias-tech.",
  inputSchema: {
    type: "object", additionalProperties: false,
    properties: {
      group: { type: "string", enum: templateGroups }, format: { type: "string", enum: postFormats },
      id: { type: "string", enum: postTemplates.map(item => item.id) }, notes: shortText(3000)
    }
  },
  annotations: startTool.annotations
};

const isRecord = value => value !== null && typeof value === "object" && !Array.isArray(value);
const rpcError = (id, code, message) => ({ jsonrpc: "2.0", id, error: { code, message } });
const toolError = text => ({ isError: true, content: [{ type: "text", text }] });
const dataResult = data => ({ content: [{ type: "text", text: JSON.stringify(data) }], structuredContent: data });
const hasKnownFields = (value, schema) => isRecord(value) && Object.keys(value).every(key => Object.hasOwn(schema.properties, key));
const fitsText = (value, schema) => typeof value === "string" && value.trim() !== "" && [...value].length <= schema.maxLength;

function imageBrief(args) {
  const schema = imageTool.inputSchema;
  if (!hasKnownFields(args, schema) || !fitsText(args.topic, schema.properties.topic)
    || !schema.properties.placement.enum.includes(args.placement)
    || (Object.hasOwn(args, "direction") && !fitsText(args.direction, schema.properties.direction))) {
    return toolError("Envie topic com até 300 caracteres e placement igual a post ou site. O campo opcional direction aceita até 1.200 caracteres.");
  }
  return dataResult(buildImageBrief(args));
}

function carouselPlan(args) {
  const schema = carouselTool.inputSchema;
  const points = schema.properties.points;
  if (!hasKnownFields(args, schema) || !fitsText(args.topic, schema.properties.topic)
    || !Array.isArray(args.points) || args.points.length < points.minItems || args.points.length > points.maxItems
    || !args.points.every(point => hasKnownFields(point, slidePoint) && fitsText(point.title, slidePoint.properties.title) && fitsText(point.body, slidePoint.properties.body))
    || (Object.hasOwn(args, "closing") && !fitsText(args.closing, schema.properties.closing))) {
    return toolError("Envie topic com até 100 caracteres e de 1 a 10 pontos com title (até 80) e body (até 240). O texto opcional closing aceita até 100 caracteres.");
  }
  return dataResult(buildCarouselPlan(args));
}

function findPostPrompts(args = {}) {
  const schema = promptTool.inputSchema;
  if (!hasKnownFields(args, schema) || ("format" in args && !postFormats.includes(args.format))
    || ("group" in args && !templateGroups.includes(args.group))
    || ("notes" in args && (!("id" in args) || !fitsText(args.notes, schema.properties.notes)))) {
    return toolError("Para buscar, use group ou format (texto, imagem ou carrossel). Para personalizar um modelo, envie id e, se desejar, notes com até 3.000 caracteres.");
  }
  if ("id" in args) {
    const model = postTemplates.find(item => item.id === args.id);
    if (!model || "group" in args) return toolError("Escolha um id existente e use group apenas na busca de modelos.");
    const format = args.format || "texto";
    return dataResult({ template: model, format, prompt: buildPostPrompt(model.id, format, args.notes) });
  }
  const templates = postTemplates.filter(item => (!args.group || item.group === args.group) && (!args.format || item.formats.includes(args.format)))
    .map(({ id, group, title, description, formats }) => ({ id, group, title, description, formats }));
  return dataResult({ total: templates.length, groups: templateGroups, templates });
}

function prepareReview(args, reviewUrl) {
  if (!isRecord(args) || Object.keys(args).length !== 1
    || typeof args.text !== "string" || !args.text.trim() || [...args.text].length > 3000) {
    return { isError: true, content: [{ type: "text", text: "Envie somente o campo text, com um texto de 1 a 3.000 caracteres." }] };
  }
  const draft = { text: args.text };
  const bytes = new TextEncoder().encode(JSON.stringify(draft));
  const fragment = btoa(String.fromCharCode(...bytes)).replaceAll("+", "-").replaceAll("/", "_").replace(/=+$/, "");
  const url = new URL(reviewUrl);
  url.hash = "p=" + fragment;
  return { content: [{ type: "text", text: url.href }] };
}

export function dispatch(message, reviewUrl) {
  if (!isRecord(message) || message.jsonrpc !== "2.0" || typeof message.method !== "string"
    || !message.method || "result" in message || "error" in message
    || ("id" in message && typeof message.id !== "string" && !Number.isSafeInteger(message.id))) {
    return rpcError(null, -32600, "Invalid Request");
  }
  if (!("id" in message)) return null;
  const { id, method, params = {} } = message;
  if (!isRecord(params)) return rpcError(id, -32602, "Invalid params");
  let result;
  switch (method) {
    case "initialize":
      if (typeof params.protocolVersion !== "string" || !isRecord(params.capabilities)
        || typeof params.clientInfo?.name !== "string" || typeof params.clientInfo?.version !== "string") {
        return rpcError(id, -32602, "Invalid initialization parameters");
      }
      result = {
        protocolVersion: versions.includes(params.protocolVersion) ? params.protocolVersion : versions[0],
        capabilities: { tools: {} },
        serverInfo: { name: "pauta-mcp", version: "1.0.0" },
        instructions: "Se a pessoa estiver sem ideias, comece com find_post_prompts. Use pauta-semanal para três ideias a investigar ou noticias-tech para uma novidade com fonte primária. Use start_post para escrever, prepare_review para abrir o rascunho, prepare_image_brief para a imagem e plan_carousel para organizar páginas."
      };
      break;
    case "ping": result = {}; break;
    case "tools/list": result = { tools: [startTool, reviewTool, imageTool, carouselTool, promptTool] }; break;
    case "tools/call": {
      const args = params.arguments;
      if (params.name === reviewTool.name) result = prepareReview(args, reviewUrl);
      else if (params.name === imageTool.name) result = imageBrief(args);
      else if (params.name === carouselTool.name) result = carouselPlan(args);
      else if (params.name === promptTool.name) result = findPostPrompts(args);
      else if (params.name === startTool.name) {
        if (!isRecord(args) || Object.keys(args).length !== 1 || typeof args.kind !== "string" || !Object.hasOwn(guides, args.kind)) {
          result = { isError: true, content: [{ type: "text", text: "Escolha um roteiro com kind: projeto, aprendizado ou oportunidade." }] };
        } else {
          result = dataResult({ kind: args.kind, ...guides[args.kind] });
        }
      } else return rpcError(id, -32602, "Unknown tool");
      break;
    }
    default: return rpcError(id, -32601, "Method not found");
  }
  return { jsonrpc: "2.0", id, result };
}

export function dispatchText(text, reviewUrl) {
  let message;
  try { message = JSON.parse(text); }
  catch { return rpcError(null, -32700, "Parse error"); }
  return dispatch(message, reviewUrl);
}

export async function handleMcp(request, reviewUrl) {
  const headers = { "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" };
  const fail = (status, code, msg) => Response.json(rpcError(null, code, msg), { status, headers });
  if (request.method !== "POST") return new Response(null, { status: 405, headers: { ...headers, Allow: "POST" } });
  if (request.headers.get("Content-Type")?.split(";")[0].trim().toLowerCase() !== "application/json") {
    return fail(415, -32000, "Use application/json");
  }
  const version = request.headers.get("MCP-Protocol-Version");
  if (version && !versions.includes(version)) return fail(400, -32600, "Unsupported MCP protocol version");
  const reader = request.body?.getReader();
  if (!reader) return fail(400, -32700, "Missing body");
  if (Number(request.headers.get("Content-Length")) > maxBodyBytes) {
    await reader.cancel();
    return fail(413, -32600, "Request too large");
  }
  const decoder = new TextDecoder();
  let size = 0, body = "";
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > maxBodyBytes) {
      await reader.cancel();
      return fail(413, -32600, "Request too large");
    }
    body += decoder.decode(value, { stream: true });
  }
  const response = dispatchText(body + decoder.decode(), reviewUrl);
  if (!response) return new Response(null, { status: 202, headers });
  const status = response.error?.code === -32700 || response.error?.code === -32600 ? 400 : 200;
  return Response.json(response, { status, headers });
}
