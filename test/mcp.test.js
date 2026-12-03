import test from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { tmpdir } from "node:os";
import { fileURLToPath } from "node:url";
import { dispatch, handleMcp } from "../supabase/functions/pauta-api/mcp.js";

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
  assert.deepEqual(list.result.tools.map(({ name }) => name), ["start_post", "prepare_review"]);
  assert.equal(decode(review.result).text, "Do chat ao post.");
});
