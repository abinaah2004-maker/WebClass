import test from "node:test";
import assert from "node:assert/strict";
import "../api-utils.js";

const { isJsonContentType, parseJsonText, waitWithAbort, inspectResponse } = globalThis.Week14ApiUtils;

test("recognises application/json with optional parameters", () => {
  assert.equal(isJsonContentType("application/json"), true);
  assert.equal(isJsonContentType("application/json; charset=utf-8"), true);
});

test("recognises structured JSON media types", () => {
  assert.equal(isJsonContentType("application/problem+json"), true);
  assert.equal(isJsonContentType("application/vnd.api+json"), true);
});

test("rejects non-JSON and missing content types", () => {
  assert.equal(isJsonContentType("text/html; charset=utf-8"), false);
  assert.equal(isJsonContentType("application/xml"), false);
  assert.equal(isJsonContentType("text/json"), false);
  assert.equal(isJsonContentType(""), false);
});

test("accepts a successful JSON response and parses its body", async () => {
  const report = await inspectResponse(new Response('{"id":7,"title":"Hello"}', {
    status: 200,
    headers: { "content-type": "application/json" }
  }));
  assert.equal(report.gate, "passed");
  assert.deepEqual(report.parsed, { id: 7, title: "Hello" });
  assert.equal(report.ok, true);
});

test("blocks a 404 before attempting JSON parsing", async () => {
  const report = await inspectResponse(new Response('{"message":"Not found"}', {
    status: 404,
    headers: { "content-type": "application/json" }
  }));
  assert.equal(report.status, 404);
  assert.equal(report.gate, "blocked by HTTP status");
  assert.equal(report.parsed, null);
});

test("handles 204 No Content without parsing an empty body", async () => {
  const report = await inspectResponse(new Response(null, { status: 204 }));
  assert.equal(report.status, 204);
  assert.equal(report.ok, true);
  assert.equal(report.gate, "no content to decode");
  assert.equal(report.parsed, null);
});

test("blocks HTML when the HTTP status is successful", async () => {
  const report = await inspectResponse(new Response("<h1>Not JSON</h1>", {
    status: 200,
    headers: { "content-type": "text/html" }
  }));
  assert.equal(report.gate, "blocked by content type");
  assert.equal(report.parsed, null);
});

test("reports malformed JSON separately from response failures", async () => {
  const report = await inspectResponse(new Response('{"unfinished":}', {
    status: 200,
    headers: { "content-type": "application/json" }
  }));
  assert.equal(report.gate, "invalid JSON");
  assert.ok(report.parseError.length > 0);
  assert.equal(report.parsed, null);
});

test("parses valid JSON text", () => {
  assert.deepEqual(parseJsonText('{"name":"Abinash","active":true}'), { name: "Abinash", active: true });
});

test("throws a syntax error for malformed JSON text", () => {
  assert.throws(() => parseJsonText('{"name":}'), SyntaxError);
});

test("an abort signal cancels a pending delay", async () => {
  const controller = new AbortController();
  const pending = waitWithAbort(1000, controller.signal);
  controller.abort();
  await assert.rejects(pending, error => error.name === "AbortError");
});

test("a completed delay resolves normally", async () => {
  const controller = new AbortController();
  await waitWithAbort(5, controller.signal);
});

test("requires an AbortSignal for a cancellable delay", async () => {
  await assert.rejects(waitWithAbort(5), TypeError);
});
