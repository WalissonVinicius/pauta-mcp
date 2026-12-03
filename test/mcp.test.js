import test from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { tmpdir } from "node:os";
import { fileURLToPath } from "node:url";
import { dispatch, handleMcp } from "../supabase/functions/pauta-api/mcp.js";
import { buildIdeaPrompt, buildPostPrompt, postTemplates } from "../supabase/functions/pauta-api/templates.js";

const site = "https://example.org/pauta/";
const message = (method, params = {}, id = 1) => ({ jsonrpc: "2.0", method, params, id });
const call = args => message("tools/call", { name: "prepare_review", arguments: args });
const prepare = args => dispatch(call(args), site).result;
const decode = result => {
  const link = new URL(result.content[0].text);
  assert.equal(link.origin + link.pathname, site);
  assert.ok(link.hash.startsWith("#p="));
  assert.equal(link.search, "");
  return JSON.parse(Buffer.from(link.hash.slice(3), "base64url").toString("utf8"));
};

test("review URL round-trips Unicode, whitespace and markup verbatim", () => {
  const text = "  Meus testes 📖\n\n#projeto <texto> & ação  ";
  assert.deepEqual(decode(prepare({ text })), { text });
});

test("each editorial guide supplies its own questions and structure", () => {
  const guides = new Set();
  for (const kind of ["projeto", "aprendizado", "oportunidade"]) {
    const response = dispatch(message("tools/call", { name: "start_post", arguments: { kind } }), site);
    const { structuredContent: guide, content } = response.result;
    assert.equal(guide.kind, kind);
    assert.ok(guide.questions.length && guide.outline.length);
    assert.deepEqual(guide, JSON.parse(content[0].text));
    guides.add(guide.questions[0]);
  }
  assert.equal(guides.size, 3);
  for (const args of [{ kind: "__proto__" }, { kind: "aleatório" }, {}, { kind: "projeto", extra: true }]) {
    assert.equal(dispatch(message("tools/call", { name: "start_post", arguments: args }), site).result.isError, true);
  }
});

const visualTool = (name, args) => dispatch(message("tools/call", { name, arguments: args }), site).result;

test("o briefing diferencia o recorte do site e o post, preservando a direção de arte", () => {
  const topic = "Uma bancada de impressão";
  for (const [placement, aspectRatio] of [["post", "4:5"], ["site", "16:9"]]) {
    const direction = "Luz da janela à esquerda. Papel com fibra visível.";
    const result = visualTool("prepare_image_brief", { topic, placement, direction });
    assert.equal(result.structuredContent.aspectRatio, aspectRatio);
    assert.ok(result.structuredContent.prompt.includes(topic) && result.structuredContent.prompt.includes(direction));
    assert.deepEqual(result.structuredContent, JSON.parse(result.content[0].text));
  }
  const valid = { topic: "🖼".repeat(300), placement: "post" };
  assert.ok(visualTool("prepare_image_brief", valid).structuredContent);
  for (const args of [null, { ...valid, placement: "abertura" }, { ...valid, topic: valid.topic + "x" },
    { ...valid, direction: "  " }, { ...valid, direction: "x".repeat(1201) }, { ...valid, reference: "inexistente" }]) {
    assert.equal(visualTool("prepare_image_brief", args).isError, true);
  }
});

test("o plano de carrossel preserva a ordem e os fatos e valida cada lâmina", () => {
  const point = { title: "Seque a primeira prova", body: "A primeira impressão deixou tinta na folha de cima." };
  const args = { topic: "A primeira tiragem", points: [point, { title: "Compare as folhas", body: "A prova seca preservou as linhas." }], closing: "Qual detalhe muda a sua impressão?" };
  const result = visualTool("plan_carousel", args);
  assert.deepEqual(result.structuredContent, JSON.parse(result.content[0].text));
  const { slides } = result.structuredContent;
  assert.deepEqual(slides.map(({ title }) => title), [args.topic, ...args.points.map(p => p.title), args.closing]);
  assert.deepEqual(slides.slice(1, -1).map(({ body }) => body), args.points.map(p => p.body));
  assert.ok(slides.every(slide => slide.visual.trim()));
  assert.equal(visualTool("plan_carousel", { ...args, points: Array(10).fill(point) }).structuredContent.slides.length, 12);
  for (const invalid of [[], Array(11).fill(point), [null], [false], ["um ponto"], [{}], [{ ...point, title: "" }], [{ ...point, body: "x".repeat(241) }], [{ ...point, alt: "extra" }]]) {
    assert.equal(visualTool("plan_carousel", { ...args, points: invalid }).isError, true);
  }
  assert.equal(visualTool("plan_carousel", { ...args, closing: null }).isError, true);
});

test("a biblioteca lista e filtra modelos e cada prompt aceita os três formatos", () => {
  const list = args => visualTool("find_post_prompts", args);
  const all = list().structuredContent;
  assert.equal(all.total, 27);
  assert.equal(all.groups.length, 5);
  assert.equal(new Set(all.templates.map(model => model.id)).size, all.total);
  const filtered = list({ group: "Trabalho em prática", format: "imagem" }).structuredContent;
  assert.ok(filtered.total > 0 && filtered.total < all.total);
  assert.ok(filtered.templates.every(model => model.group === "Trabalho em prática" && model.formats.includes("imagem")));
  for (const model of postTemplates) {
    for (const format of ["texto", "imagem", "carrossel"]) {
      const { prompt } = list({ id: model.id, format, notes: "Minha anotação de teste." }).structuredContent;
      assert.ok(prompt.includes(model.outline) && prompt.includes("Minha anotação de teste."));
      assert.equal(prompt, buildPostPrompt(model.id, format, "Minha anotação de teste."));
      assert.ok(!prompt.includes(model.example));
    }
  }
  for (const args of [null, { id: "inexistente" }, { id: "projeto", group: "Carreira" }, { extra: true },
    { format: "ao-vivo" }, { group: "" }, { notes: "sem id" }, { id: "projeto", notes: "a".repeat(3001) }]) {
    assert.equal(list(args).isError, true);
  }
});

test("o pedido de ideias distingue rotina, público, notícias verificáveis e experiências ainda por viver", () => {
  const week = buildIdeaPrompt();
  const today = buildIdeaPrompt({ topic: "arquitetura", audience: "estudantes", routine: "hoje" });
  assert.match(week, /três pautas diferentes/);
  assert.match(today, /uma pauta para hoje/);
  assert.match(today, /arquitetura/);
  assert.match(today, /estudantes/);
  for (const value of [today, week, buildPostPrompt("noticias-tech", "carrossel")]) {
    assert.match(value, /fonte primária/);
    assert.match(value, /data do acontecimento/);
    assert.match(value, /peça links/);
    assert.match(value, /apenas quando eu os tiver relatado/);
  }
});

test("limit counts code points and invalid fields get an actionable tool error", () => {
  const text = "📝".repeat(3000);
  assert.equal(decode(prepare({ text })).text, text);
  for (const args of [{ text: text + "x" }, { text: "  " }, {}, null,
    { text: "a", scope: "public" }, { text: "a", visibility: false }, { text: 12 }]) {
    assert.equal(prepare(args).isError, true);
  }
});

test("protocol distinguishes tool failure, unsupported methods and malformed envelopes", () => {
  assert.equal(dispatch(message("tools/call", { name: "publish" }), site).error.code, -32602);
  assert.equal(dispatch(message("invented"), site).error.code, -32601);
  assert.equal(dispatch(message("tools/list", []), site).error.code, -32602);
  assert.equal(dispatch(message("initialize"), site).error.code, -32602);
  for (const invalid of [null, [], { method: "ping" }, message("ping", {}, false), message("ping", {}, null)]) {
    assert.equal(dispatch(invalid, site).error.code, -32600);
  }
  assert.equal(dispatch({ jsonrpc: "2.0", method: "notifications/initialized" }, site), null);
});

test("HTTP supports short chunked Unicode messages, rejects unsupported versions and oversized bodies", async () => {
  const endpoint = "https://api.example.org/mcp";
  const headers = { "Content-Type": "application/json" };
  const body = new TextEncoder().encode(JSON.stringify(call({ text: "ê" })));
  const at = body.indexOf(195) + 1;
  const pieces = new ReadableStream({ start(controller) {
    controller.enqueue(body.slice(0, at));
    controller.enqueue(body.slice(at));
    controller.close();
  } });
  const response = await handleMcp(new Request(endpoint, { method: "POST", headers, body: pieces, duplex: "half" }), site);
  assert.equal(decode((await response.json()).result).text, "ê");
  for (const [values, content, status] of [
    [{}, "{", 400], [{ "Content-Length": "32769" }, "{}", 413],
    [{ "MCP-Protocol-Version": "9999-99-99" }, "{}", 400], [{}, " ".repeat(32769), 413]
  ]) {
    const request = new Request(endpoint, { method: "POST", headers: { ...headers, ...values }, body: content });
    assert.equal((await handleMcp(request, site)).status, status);
  }
});

test("launching the stdio executable works from an unrelated cwd, including notifications and malformed input", () => {
  const executable = new URL("../bin/pauta-mcp.js", import.meta.url);
  const init = message("initialize", {
    protocolVersion: "2025-11-25", capabilities: {}, clientInfo: { name: "test", version: "1" }
  }, "init");
  const input = [JSON.stringify(init), JSON.stringify({ jsonrpc: "2.0", method: "notifications/initialized" }),
    "{", JSON.stringify(message("tools/list")), JSON.stringify(call({ text: "Do chat ao post." }))].join("\n") + "\n";
  const { status, stdout, stderr } = spawnSync(process.execPath, [fileURLToPath(executable)],
    { env: { ...process.env, PAUTA_REVIEW_URL: site }, input, encoding: "utf8", cwd: tmpdir() });
  assert.equal(status, 0, stderr);
  const [initialized, malformed, list, review] = stdout.trim().split("\n").map(line => JSON.parse(line));
  assert.equal(initialized.result.protocolVersion, "2025-11-25");
  assert.equal(initialized.id, "init");
  assert.equal(malformed.error.code, -32700);
  assert.deepEqual(list.result.tools.map(({ name }) => name), ["start_post", "prepare_review", "prepare_image_brief", "plan_carousel", "find_post_prompts"]);
  assert.equal(decode(review.result).text, "Do chat ao post.");
});
