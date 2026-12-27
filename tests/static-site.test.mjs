import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

test("the root page is a complete static guide", async () => {
  const html = await readFile(new URL("../index.html", import.meta.url), "utf8");

  assert.match(html, /<h1>Нарди: довідник гравця<\/h1>/);
  assert.match(html, /<script>/);
  assert.doesNotMatch(html, /<iframe\b/i);
});
