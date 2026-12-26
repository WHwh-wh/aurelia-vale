// Aurelia Vale — make.fun entry point (Node 22).
// Copies the playable game and screenshots into out/ and writes
// dossier.json describing the entry for the judge.
//
// NOTE: vendor/makefun-game.ts must be copied unchanged from the
// competition kit's starter/ directory before submission. When it
// is present, this file hands the dossier to its buildDossier()
// exactly as the starter's main.ts does; until then it writes an
// equivalent dossier.json itself so the entry can be play-tested.
import { cpSync, existsSync, mkdirSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const out = join(root, "out");
mkdirSync(out, { recursive: true });

cpSync(join(root, "game"), join(out, "game"), { recursive: true });
if (existsSync(join(root, "screenshots"))) {
  cpSync(join(root, "screenshots"), join(out, "screenshots"), { recursive: true });
}

const screenshots = existsSync(join(root, "screenshots"))
  ? readdirSync(join(root, "screenshots")).filter((f) => /\.(png|jpe?g|webp)$/i.test(f)).sort()
  : [];

const dossier = {
  title: "Aurelia Vale — an open-world adventure",
  summary:
    "A complete original open-world game in one static HTML file (Canvas 2D, no network requests). " +
    "Cross a hand-built vale of village, coast, forest, desert and snowpeak on foot or on horseback: " +
    "a four-quest main story (deliver a letter to the lighthouse, gather star-crystals in the crystal cave, " +
    "light the Frostpeak shrine, return for the lantern festival), a dotted quest route drawn in-world and on " +
    "the minimap, a full world map (M) with named landmarks, NPCs to talk to, click-to-set waypoints, " +
    "a day/night cycle with dawn, sunset and fireflies, and sprint/stamina, coins and crystal counters.",
  howToPlay:
    "Open game/index.html in desktop Chrome. WASD/arrows move, Shift sprints, E talks/interacts, " +
    "F mounts your horse (3x speed), M opens the world map, click sets a waypoint. " +
    "Follow the golden dotted route to the quest marker.",
  screenshots: screenshots.map((f) => `screenshots/${f}`),
  entry: "game/index.html",
};

const vendorPath = join(root, "vendor", "makefun-game.ts");
if (existsSync(vendorPath)) {
  // Hand the dossier to the kit library, as the starter does.
  const kit = await import(vendorPath);
  if (typeof kit.buildDossier === "function") {
    const built = await kit.buildDossier(dossier);
    writeFileSync(join(out, "dossier.json"), JSON.stringify(built ?? dossier, null, 2));
  } else {
    writeFileSync(join(out, "dossier.json"), JSON.stringify(dossier, null, 2));
  }
} else {
  console.warn(
    "vendor/makefun-game.ts not found — copy it unchanged from the kit starter before submitting."
  );
  writeFileSync(join(out, "dossier.json"), JSON.stringify(dossier, null, 2));
}
console.log(`Aurelia Vale: wrote ${join(out, "dossier.json")} with ${screenshots.length} screenshots.`);
