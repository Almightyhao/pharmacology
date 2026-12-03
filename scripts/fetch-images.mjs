// Runs automatically before `npm run dev` and `npm run build`.
//  1. Downloads the Higgsfield-generated illustrations into public/images/ (WebP).
// Files that already exist are skipped, so committed files are never overwritten.
import { mkdir, readFile, access } from "node:fs/promises"
import path from "node:path"
import { fileURLToPath } from "node:url"
import sharp from "sharp"

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)))
const exists = (p) => access(p).then(() => true, () => false)
let failed = 0

async function download(url) {
  const res = await fetch(url)
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  return Buffer.from(await res.arrayBuffer())
}

// 1. Higgsfield illustrations
const imagesTs = await readFile(path.join(root, "src/data/images.ts"), "utf8")
const cdn = imagesTs.match(/HIGGSFIELD_CDN = "([^"]+)"/)[1]
const generated = [...imagesTs.matchAll(/^\s+"?([\w-]+)"?: "(hf_[^"]+)"/gm)].map((m) => [m[1], m[2]])
await mkdir(path.join(root, "public/images"), { recursive: true })
await Promise.all(
  generated.map(async ([key, file]) => {
    const out = path.join(root, "public/images", `${key}.webp`)
    if (await exists(out)) return
    try {
      const buf = await download(cdn + file)
      await sharp(buf).resize({ width: 1600, withoutEnlargement: true }).webp({ quality: 80 }).toFile(out)
      console.log(`  ✓ images/${key}.webp`)
    } catch (e) {
      failed++
      console.warn(`  ✗ images/${key}: ${e.message}`)
    }
  }),
)

if (failed) console.warn(`[images] ${failed} file(s) could not be downloaded — the site still builds, those slots show text cards.`)
else console.log("[images] illustrations ready in public/images/")
