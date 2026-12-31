const fs = require("fs");
const path = require("path");
const vm = require("vm");

const page = fs.readFileSync(path.join(__dirname, "tests.html"), "utf8");
const files = [...page.matchAll(/<script src="(.+?)">/g)].map(match => match[1]);

for (const file of files) {
  vm.runInThisContext(fs.readFileSync(path.join(__dirname, file), "utf8"), file);
}

const outcome = vm.runInThisContext("({ results: results, summary: summary() })");
for (const result of outcome.results) {
  console.log(result.text);
}
console.log(outcome.summary);

if (outcome.results.length === 0 || outcome.results.some(result => !result.passed)) {
  process.exit(1);
}
