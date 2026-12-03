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

const isRecord = value => value !== null && typeof value === "object" && !Array.isArray(value);
const rpcError = (id, code, message) => ({ jsonrpc: "2.0", id, error: { code, message } });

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
        instructions: "Use start_post para orientar a conversa. Pergunte só o que faltar, preserve a voz da pessoa e devolva o rascunho. Quando ela quiser revisar no editor, ofereça o link de prepare_review."
      };
      break;
    case "ping": result = {}; break;
    case "tools/list": result = { tools: [startTool, reviewTool] }; break;
    case "tools/call": {
      const args = params.arguments;
      if (params.name === reviewTool.name) result = prepareReview(args, reviewUrl);
      else if (params.name === startTool.name) {
        if (!isRecord(args) || Object.keys(args).length !== 1 || typeof args.kind !== "string" || !Object.hasOwn(guides, args.kind)) {
          result = { isError: true, content: [{ type: "text", text: "Escolha um roteiro com kind: projeto, aprendizado ou oportunidade." }] };
        } else {
          const guide = { kind: args.kind, ...guides[args.kind] };
          result = { content: [{ type: "text", text: JSON.stringify(guide) }], structuredContent: guide };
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
