#!/usr/bin/env node
// 从 Numerologist_skills 仓库拉 references MD，重新生成
// lib/references/{qimen,ziwei}.ts。运行：`node scripts/fetch-references.mjs`
// 可选环境变量：REFS_REPO（默认 marymai88/Numerologist_skills）、REFS_REF（分支或提交，默认仓库默认分支）、GITHUB_TOKEN（私有仓库时需要）、
// REFS_LOCAL_DIR（本地 Numerologist_skills 克隆目录；设置后直接读本地文件，不走网络）
import { writeFileSync, mkdirSync, readFileSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, "..");
const REPO = process.env.REFS_REPO || "marymai88/Numerologist_skills";
const REF = process.env.REFS_REF;

async function fetchFile(path) {
  if (process.env.REFS_LOCAL_DIR) {
    return readFileSync(resolve(process.env.REFS_LOCAL_DIR, path), "utf-8");
  }
  const query = REF ? `?ref=${encodeURIComponent(REF)}` : "";
  const r = await fetch(`https://api.github.com/repos/${REPO}/contents/${path}${query}`, {
    headers: {
      Accept: "application/vnd.github+json",
      ...(process.env.GITHUB_TOKEN ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {}),
    },
  });
  if (!r.ok) throw new Error(`failed to fetch ${path}: ${r.status}`);
  const data = await r.json();
  return Buffer.from(data.content, "base64").toString("utf-8");
}

async function genModule(outFile, header, files) {
  let content = `// ${header}\n// DO NOT EDIT BY HAND.\n`;
  for (const f of files) {
    const name = f.replace(/\.md$/, "").toUpperCase().replace(/-/g, "_");
    const md = await fetchFile(`${outFile === "qimen.ts" ? "qimen-dunjia" : "ziwei-doushu"}/references/${f}`);
    const body = md.split("\n").slice(1).join("\n").replace(/`/g, "\\`");
    content += `\nexport const ${name} = \`\n${body}\n\`;\n`;
  }
  mkdirSync(resolve(ROOT, "lib/references"), { recursive: true });
  writeFileSync(resolve(ROOT, `lib/references/${outFile}`), content);
  console.log(`wrote lib/references/${outFile} (${content.length} bytes)`);
}

await genModule("qimen.ts", `Auto-generated from ${REPO}/qimen-dunjia/references/*.md`, [
  "ruleset-mainline.md",
  "geju.md",
  "yongshen.md",
  "interview.md",
  "examples.md",
]);

await genModule("ziwei.ts", `Auto-generated from ${REPO}/ziwei-doushu/references/*.md`, [
  "calculation.md",
  "stars.md",
  "sihua.md",
  "patterns.md",
  "cong-tam-framework.md",
  "dan-y-mau.md",
]);

console.log("done");