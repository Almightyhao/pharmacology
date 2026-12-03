/* -------------------------------------------------------------------------- */
/*  Every illustration on the site was generated with Higgsfield (Z Image).   */
/*  `npm run images` (run automatically before dev/build) downloads them      */
/*  from Higgsfield's CDN into public/images/ and converts them to WebP.      */
/*  Commit public/images/ so the site never depends on the CDN.               */
/* -------------------------------------------------------------------------- */

export const HIGGSFIELD_CDN = "https://d8j0ntlcm91z4.cloudfront.net/user_3J8T9ggpWGZhYJ0gtQ93QjiNYjb/"

export const generatedImages = {
  "island-port": "hf_20261203_170339_f8a28b89-81f5-47ad-b8a5-e4b39fc00252.png",
  archipelago: "hf_20261128_155828_c4edc12c-103b-4ac4-84ac-fd2296c4aec6.png",
  "island-welcome": "hf_20261128_155854_6265c73f-1f82-4b00-b09e-d7dc9f495fb5.png",
  "island-faculty": "hf_20261128_160003_928ed5a8-41d6-4852-b512-0690aabebd8e.png",
  "island-academy": "hf_20261128_160048_d9db9ee6-79d5-46b9-8463-79bb845c4eea.png",
  "island-advisor": "hf_20261128_160243_f9deacdc-ca45-428e-9223-752a92960cee.png",
  "island-seminar": "hf_20261128_160302_275b90df-63e2-49cc-ad67-8d81c7526610.png",
  "island-labs": "hf_20261128_160322_d63e1d4e-7ddf-4843-b2ff-3ebe2ba72bf5.png",
  "island-treasure": "hf_20261128_160454_c709b376-3f0d-446a-93fc-ce745282225e.png",
  "island-gate": "hf_20261128_160519_006cc792-321d-4d17-a5da-577f59ad280c.png",
  dawn: "hf_20261128_160547_3900cf71-75d4-4c10-b587-804b46632a8b.png",
} as const

export type ImageKey = keyof typeof generatedImages

/** URL of a generated image, relative to the site root (works on GitHub Pages sub-paths). */
export function img(key: ImageKey) {
  return `${import.meta.env.BASE_URL}images/${key}.webp`
}

/** URL of one of your own photos in public/photos/. */
export function photo(path: string) {
  return `${import.meta.env.BASE_URL}${path.split("/").map(encodeURIComponent).join("/")}`
}
