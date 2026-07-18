// Converts REF/*.png (1024px, ~400KB each) into public/refs/*.webp (512px, ~30KB)
// and writes public/refs.json with the list of files. Run: npm run build:refs
const fs = require("fs");
const path = require("path");
const sharp = require("sharp");

const ROOT = path.join(__dirname, "..");
const SRC = path.join(ROOT, "REF");
const OUT = path.join(ROOT, "public", "refs");
const SIZE = 512;

async function main() {
  fs.mkdirSync(OUT, { recursive: true });
  const files = fs.readdirSync(SRC).filter((f) => /\.(png|jpe?g|webp)$/i.test(f));
  const manifest = [];
  let done = 0;
  for (const file of files) {
    const outName = file.replace(/\.(png|jpe?g|webp)$/i, ".webp");
    const outPath = path.join(OUT, outName);
    if (!fs.existsSync(outPath)) {
      await sharp(path.join(SRC, file))
        .resize(SIZE, SIZE, { fit: "inside" })
        .webp({ quality: 82 })
        .toFile(outPath);
    }
    manifest.push(outName);
    if (++done % 100 === 0) console.log(`${done}/${files.length}`);
  }
  fs.writeFileSync(path.join(ROOT, "public", "refs.json"), JSON.stringify(manifest));
  console.log(`Done: ${manifest.length} refs -> public/refs/`);
}

main().catch((e) => { console.error(e); process.exit(1); });
