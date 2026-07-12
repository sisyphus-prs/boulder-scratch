const { test } = require("node:test");
const assert = require("node:assert");
const { slugify } = require("../src/slugify");

test("replaces spaces with dashes", () => {
  assert.strictEqual(slugify("foo bar").includes("-"), true);
});

test("strips leading and trailing separators", () => {
  assert.strictEqual(slugify("  hi  "), "hi");
});

test("converts mixed case to lowercase", () => {
  assert.strictEqual(slugify("Hello World"), "hello-world");
});
