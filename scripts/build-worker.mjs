import { readdir, readFile, writeFile } from "node:fs/promises";
const chunks = await readdir("out/_next/static", { recursive: true });
const assets = chunks.filter(file => /\.(js|css|woff2)$/.test(file))
  .map(file => "/_next/static/" + file.replaceAll("\\", "/"));
const build = (await readFile(".next/BUILD_ID", "utf8")).trim();
const worker = await readFile("scripts/worker.js", "utf8");
await writeFile("out/sw.js", "const BUILD = " + JSON.stringify(build) + ";\nconst ASSETS = " + JSON.stringify(assets) + ";\n" + worker);
