// Turn a string into a URL slug.
// slugify("Hello World") should return "hello-world".
function slugify(input) {
  return String(input)
    .toLowerCase()
    .trim()
    .replace(/[^a-zA-Z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

module.exports = { slugify };
