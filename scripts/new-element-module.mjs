#!/usr/bin/env node
/**
 * Scaffolds a new flat module under packages/element (src + test + index export).
 * Usage: node scripts/new-element-module.mjs <kebab-name>
 *   yarn element:new <kebab-name>
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.join(__dirname, "..");
const ELEMENT_ROOT = path.join(REPO_ROOT, "packages", "element");
const SRC_DIR = path.join(ELEMENT_ROOT, "src");
const TESTS_DIR = path.join(ELEMENT_ROOT, "tests");
const INDEX_FILE = path.join(SRC_DIR, "index.ts");

const KEBAB_RE = /^[a-z][a-z0-9]*(-[a-z0-9]+)*$/;

function fail(msg) {
  console.error(msg);
  process.exit(1);
}

const raw = process.argv[2];
if (!raw) {
  fail(
    "Usage: yarn element:new <kebab-name>\nExample: yarn element:new my-feature-helpers",
  );
}

const base = raw.trim();
if (!KEBAB_RE.test(base)) {
  fail(
    `Invalid module name "${raw}". Use kebab-case (lowercase letters, digits, hyphens), e.g. my-feature-helpers.`,
  );
}

const srcFile = path.join(SRC_DIR, `${base}.ts`);
const testFile = path.join(TESTS_DIR, `${base}.test.ts`);

if (fs.existsSync(srcFile)) {
  fail(`Already exists: ${path.relative(REPO_ROOT, srcFile)}`);
}

const exportLine = `export * from "./${base}";`;

const indexSource = fs.readFileSync(INDEX_FILE, "utf8");
const lines = indexSource.split(/\r?\n/);

let exportEnd = -1;
for (let i = 0; i < lines.length; i++) {
  if (/^export \* from "\.\//.test(lines[i])) {
    exportEnd = i;
  }
}

if (exportEnd === -1) {
  fail(`Could not find export lines in ${path.relative(REPO_ROOT, INDEX_FILE)}`);
}

const existingExports = lines.filter((l) => /^export \* from "\.\//.test(l));
if (existingExports.includes(exportLine)) {
  fail(`Export already present in index.ts: ${exportLine}`);
}

// Append after the last `export * from "./..."` to preserve intentional ordering
// (this file is not strictly alphabetical end-to-end).
const newIndex = [
  ...lines.slice(0, exportEnd + 1),
  exportLine,
  ...lines.slice(exportEnd + 1),
].join("\n");

const pascal = base
  .split("-")
  .map((p) => p.charAt(0).toUpperCase() + p.slice(1))
  .join("");

const srcBody = `/**
 * TODO: Document this module.
 */

/** Temporary scaffold export — replace with real APIs. */
export function ping${pascal}(): "pong" {
  return "pong";
}
`;

const testBody = `import { describe, expect, it } from "vitest";

import { ping${pascal} } from "../src/${base}";

describe("${base}", () => {
  it("scaffold responds", () => {
    expect(ping${pascal}()).toBe("pong");
  });
});
`;

fs.writeFileSync(srcFile, srcBody, "utf8");
fs.writeFileSync(testFile, testBody, "utf8");
fs.writeFileSync(INDEX_FILE, newIndex.endsWith("\n") ? newIndex : `${newIndex}\n`, "utf8");

console.log(`Created ${path.relative(REPO_ROOT, srcFile)}`);
console.log(`Created ${path.relative(REPO_ROOT, testFile)}`);
console.log(`Updated ${path.relative(REPO_ROOT, INDEX_FILE)}`);
