import assert from "node:assert/strict";
import fs from "node:fs";
import ts from "typescript";
import vm from "node:vm";

const source = fs.readFileSync("src/lib/dentray-api.ts", "utf8");
const code = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 }
}).outputText;
const context = { exports: {} };
vm.runInNewContext(code, context);
const parse = context.exports.parseDentRayGradioResponse;
assert.equal(parse({ data: [{ url: "https://example.invalid/overlay.png" }, { success: true }] }).success, true);
assert.equal(
  parse({ data: [null, JSON.stringify({ success: true, overlay: "data:image/png;base64,AA==" })] }).overlay,
  "data:image/png;base64,AA=="
);
for (const data of [null, {}, { data: [null, { success: false }] }, { data: [null, { success: true }] }]) {
  assert.throws(() => parse(data));
}
console.log("PASS: real frontend parser, Gradio tuple/JSON, malformed responses");
