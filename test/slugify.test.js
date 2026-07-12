const { test } = require("node:test");
const assert = require("node:assert");
const { slugify } = require("../src/slugify");

// Passing-but-incomplete: only checks spaces become dashes, never checks case.
test("replaces spaces with dashes", () => {
  assert.strictEqual(slugify("foo bar").includes("-"), true);
});

test("strips leading and trailing separators", () => {
  assert.strictEqual(slugify("  hi  "), "hi");
});
