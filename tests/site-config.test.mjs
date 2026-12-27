import assert from "node:assert/strict";
import test from "node:test";
import { getBasePath } from "../scripts/site-config.mjs";

test("does not add a path prefix for local builds", () => {
  assert.equal(getBasePath({ GITHUB_ACTIONS: "false" }), "");
});

test("uses the GitHub repository name as the Pages path prefix", () => {
  assert.equal(
    getBasePath({
      GITHUB_ACTIONS: "true",
      GITHUB_REPOSITORY: "owner/backgamon",
    }),
    "/backgamon",
  );
});

test("uses the project name when the repository environment is missing", () => {
  assert.equal(getBasePath({ GITHUB_ACTIONS: "true" }), "/backgamon");
});
