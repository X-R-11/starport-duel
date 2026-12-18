// Starport Duel — entry point (Node 22+).
//   node main.ts           serve the game at http://localhost:4173
//   node main.ts --check   verify deliverables: files present, game fully offline
import { createServer } from "node:http";
import { readFileSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root: string = path.dirname(fileURLToPath(import.meta.url));
const gameFile: string = path.join(root, "game", "index.html");

function check(): number {
  const required: string[] = [
    "game/index.html", "main.ts", "LICENSE", "README.md",
    "screenshots/01-title.png", "screenshots/02-battle.png",
    "screenshots/03-draft.png", "screenshots/04-victory.png",
    "screenshots/05-defeat.png",
  ];
  let ok = true;
  for (const rel of required) {
    const present = existsSync(path.join(root, rel));
    console.log(`${present ? "OK  " : "MISS"} ${rel}`);
    if (!present) ok = false;
  }
  const html = readFileSync(gameFile, "utf8");
  const external = html.match(/https?:\/\/[^\s"'<>]+/g) ?? [];
  console.log(`Offline check: ${external.length} external URL(s) in game/index.html`);
  if (external.length > 0) ok = false;
  const cards = (html.match(/\["[A-Z][^"]+","(solar|aegis|void|circuit)"/g) ?? []).length;
  console.log(`Card pool: ${cards} cards across 4 suits`);
  console.log(ok ? "CHECK PASSED — Starport Duel is ready." : "CHECK FAILED");
  return ok ? 0 : 1;
}

if (process.argv.includes("--check")) {
  process.exit(check());
} else {
  const port = Number(process.env.PORT ?? 4173);
  createServer((_req, res) => {
    res.writeHead(200, { "content-type": "text/html; charset=utf-8" });
    res.end(readFileSync(gameFile));
  }).listen(port, () => {
    console.log(`Starport Duel at http://localhost:${port} (or just open game/index.html)`);
  });
}
