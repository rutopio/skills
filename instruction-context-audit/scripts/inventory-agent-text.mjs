#!/usr/bin/env node
/**
 * Inventory agent-facing markdown (.md) and Cursor rules (.mdc) under the current working directory (repo root).
 * Usage: node instruction-context-audit/scripts/inventory-agent-text.mjs [root]
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SKILL_ROOT = path.resolve(__dirname, "..");
const REPO_ROOT = path.resolve(process.argv[2] ?? process.cwd());

const SKIP_DIRS = new Set(["node_modules", ".git", "dist", "build", "coverage"]);

function kindFor(relPath) {
  const norm = relPath.replaceAll("\\", "/");
  if (norm.endsWith("/SKILL.md") || norm === "SKILL.md") return "skill";
  if (norm === "AGENTS.md") return "agents";
  if (norm.includes(".cursor/rules/")) return "cursor-rule";
  if (norm.includes("reference") && norm.endsWith(".md")) return "skill-reference";
  if (norm.endsWith(".md")) return "markdown";
  return "other";
}

function walk(dir, relBase, out) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    if (SKIP_DIRS.has(ent.name)) continue;
    const abs = path.join(dir, ent.name);
    const rel = relBase ? `${relBase}/${ent.name}` : ent.name;
    if (ent.isDirectory()) {
      walk(abs, rel, out);
      continue;
    }
    if (!/\.mdc?$/.test(ent.name)) continue;
    const stat = fs.statSync(abs);
    const content = fs.readFileSync(abs, "utf8");
    out.push({
      path: rel,
      bytes: stat.size,
      kind: kindFor(rel),
      lines: content.split("\n").length,
    });
  }
}

const rows = [];
walk(REPO_ROOT, "", rows);
rows.sort((a, b) => b.bytes - a.bytes);

console.log("path\tbytes\tlines\tkind");
for (const row of rows) {
  console.log(`${row.path}\t${row.bytes}\t${row.lines}\t${row.kind}`);
}

const reportPath = path.join(SKILL_ROOT, "reports");
fs.mkdirSync(reportPath, { recursive: true });
const stamp = new Date().toISOString().slice(0, 10);
const jsonPath = path.join(reportPath, `inventory-${stamp}.json`);
fs.writeFileSync(jsonPath, `${JSON.stringify(rows, null, 2)}\n`);
console.error(`Wrote ${jsonPath}`);