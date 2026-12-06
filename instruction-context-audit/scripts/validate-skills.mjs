#!/usr/bin/env node
/**
 * Validate skill directories (sibling folders with SKILL.md) under repo root.
 * Usage: node instruction-context-audit/scripts/validate-skills.mjs [root]
 */

import fs from "node:fs";
import path from "node:path";

const REPO_ROOT = path.resolve(process.argv[2] ?? process.cwd());

const ALLOWED_KEYS = new Set([
  "name",
  "description",
  "license",
  "allowed-tools",
  "metadata",
  "compatibility",
]);

function listSkillDirs() {
  return fs
    .readdirSync(REPO_ROOT, { withFileTypes: true })
    .filter((d) => d.isDirectory() && !d.name.startsWith(".") && d.name !== "node_modules")
    .map((d) => path.join(REPO_ROOT, d.name))
    .filter((dir) => fs.existsSync(path.join(dir, "SKILL.md")));
}

function parseFrontmatter(content) {
  if (!content.startsWith("---\n")) return { error: "No YAML frontmatter found" };
  const end = content.indexOf("\n---", 4);
  if (end === -1) return { error: "Invalid frontmatter format" };
  const block = content.slice(4, end);
  const frontmatter = {};
  let key = null;
  let lines = [];

  const flush = () => {
    if (!key) return;
    const raw = lines.join("\n").trim();
    frontmatter[key] =
      (raw.startsWith('"') && raw.endsWith('"')) || (raw.startsWith("'") && raw.endsWith("'"))
        ? raw.slice(1, -1)
        : raw;
    key = null;
    lines = [];
  };

  for (const line of block.split("\n")) {
    const m = /^([a-zA-Z0-9_-]+):\s*(.*)$/.exec(line);
    if (m && !line.startsWith(" ")) {
      flush();
      key = m[1];
      lines = [m[2]];
    } else if (key) lines.push(line);
  }
  flush();
  return { frontmatter };
}

function validate(skillDir) {
  const folder = path.basename(skillDir);
  const skillMd = path.join(skillDir, "SKILL.md");
  const content = fs.readFileSync(skillMd, "utf8");
  const parsed = parseFrontmatter(content);
  if (parsed.error) return { ok: false, folder, message: parsed.error };

  const fm = parsed.frontmatter;
  for (const k of Object.keys(fm)) {
    if (!ALLOWED_KEYS.has(k)) return { ok: false, folder, message: `Unexpected key: ${k}` };
  }

  const name = String(fm.name ?? "").trim();
  const desc = String(fm.description ?? "").trim();
  if (!name) return { ok: false, folder, message: "Missing name" };
  if (name !== folder) return { ok: false, folder, message: `name '${name}' != folder '${folder}'` };
  if (!/^[a-z0-9-]+$/.test(name) || name.length > 64) return { ok: false, folder, message: "Invalid name" };
  if (!desc || desc.length > 1024) return { ok: false, folder, message: "Invalid description" };
  if (desc.includes("<") || desc.includes(">")) return { ok: false, folder, message: "Description has <>" };

  const lineCount = content.split("\n").length;
  if (lineCount > 500) return { ok: false, folder, message: `${lineCount} lines (max 500)` };

  return { ok: true, folder, message: "OK" };
}

let failed = 0;
for (const dir of listSkillDirs()) {
  const r = validate(dir);
  console.log(`${r.ok ? "OK" : "FAIL"}\t${r.folder}\t${r.message}`);
  if (!r.ok) failed++;
}
process.exit(failed ? 1 : 0);