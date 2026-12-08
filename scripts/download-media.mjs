import { mkdir, writeFile } from "node:fs/promises";
import media from "../src/data/media.json" with { type: "json" };

await mkdir("public/images", { recursive: true });
let downloaded = 0;
let failed = 0;

async function download(asset) {
  try {
    const response = await fetch(asset.url, { redirect: "follow" });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const bytes = new Uint8Array(await response.arrayBuffer());
    await writeFile(`public/images/${asset.file}`, bytes);
    downloaded += 1;
    console.log(`Downloaded ${asset.file}`);
  } catch (error) {
    failed += 1;
    console.warn(`Could not download ${asset.file}: ${error.message}`);
  }
}

for (let i = 0; i < media.length; i += 5) {
  await Promise.all(media.slice(i, i + 5).map(download));
}
console.log(`Media download complete: ${downloaded} downloaded, ${failed} unavailable.`);
