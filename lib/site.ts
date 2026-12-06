/*
  Everything Onai may want to change lives here.
  - Reorder the book by moving lines up or down (strongest photos first).
  - `wide: true` makes a horizontal photo take two columns.
  - `feature: true` shows that photo full width on phones.
  - Keep the grid even: on computers, portrait photos + 2 per wide photo should add up to a multiple of 3.
  - After re-measuring, update `stats` and `measuredOn`.
*/

export type Photo = { src: string; w: number; h: number; alt: string; credit: string; wide?: boolean; feature?: boolean; hd?: boolean };

export const site = {
  name: "Onai Oviedo",
  city: "Barcelona",
  instagram: "oniicsss",
  measuredOn: "January 2026",
  heightCm: 181,
  shoeEu: 44,
  // Direct contact (onai's choice, Dec 2026). Empty email = card points to Instagram DMs.
  contact: {
    email: "oviedo.onai@gmail.com" as string,
  },
  // Cover photo (full screen at the top). pos = which point of the photo stays in view on phones.
  cover: { src: "cc_02", w: 3200, h: 2400, pos: "44% 30%", alt: "Onai Oviedo in a red puffer, hood up, on concrete stairs (Coldculture)" },
  // Smaller photos that appear one by one over the cover. x/y/w = position and width in % of the screen
  // (desktop); m = same on phones (only the first 4 show on phones).
  highlights: [
    { src: "gng_06", x: 3, y: 12, w: 12, m: [2, 9, 23] },
    { src: "gods_02", x: 83, y: 9, w: 13, m: [75, 9, 23] },
    { src: "dos_01", x: 14, y: 40, w: 10, m: [3, 47, 27] },
    { src: "coldculture_01", x: 68, y: 33, w: 15, m: [62, 50, 35] },
    { src: "gng_09", x: 86, y: 44, w: 10 },
    { src: "gods_05", x: 26, y: 7, w: 8 },
    { src: "dos_04", x: 3, y: 50, w: 9 },
    { src: "gng_01", x: 60, y: 6, w: 8 },
  ] as { src: string; x: number; y: number; w: number; m?: [number, number, number] }[],
  credits: ["Coldculture", "GNG.LA", "Gods", "Dosantimed", "Unlucky13", "Floriach", "Dellacroce"],
  stats: [
    ["Height", "181 cm / 5'11\""],
    ["Chest", "93 cm"],
    ["Waist", "89.5 cm"],
    ["Hips", "96.5 cm"],
    ["Clothing", "M / 38"],
    ["Shoes", "44 EU"],
    ["Hair", "Brown, locs"],
    ["Eyes", "Brown"],
    ["Based in", "Barcelona"],
  ] as [string, string][],
  book: [
    // Coldculture (Sep 2026)
    { src: "coldculture_02", w: 2400, h: 1800, alt: "Red puffer, hood up, sitting on concrete stairs", credit: "Coldculture", wide: true, hd: true },
    { src: "coldculture_01", w: 2400, h: 1920, alt: "Carrying a framed painting through a dark basement", credit: "Coldculture", wide: true, hd: true },
    { src: "coldculture_04", w: 2400, h: 1920, alt: "Beige fleece and plaid trousers on a stairwell, with two other models", credit: "Coldculture", wide: true, hd: true },
    { src: "coldculture_03", w: 2400, h: 1350, alt: "Carrying a framed painting out of a freight lift", credit: "Coldculture", wide: true, hd: true },
    // GNG.LA (Nov 2026)
    { src: "gng_01", w: 2400, h: 3000, alt: "Black GANG hoodie against a dark shutter", credit: "GNG.LA", hd: true },
    { src: "gng_06", w: 2400, h: 3000, alt: "Red sunglasses, green G.N.G sweatshirt", credit: "GNG.LA", hd: true },
    { src: "gng_02", w: 2400, h: 3000, alt: "Grey sweatshirt and light jeans, leaning back", credit: "GNG.LA", hd: true },
    { src: "gng_03", w: 2400, h: 3200, alt: "Lying on a white mattress in a two-tone track jacket", credit: "GNG.LA", hd: true },
    { src: "gng_05", w: 2400, h: 3000, alt: "Black GNG tee by a caravan", credit: "GNG.LA", hd: true },
    { src: "gng_07", w: 2400, h: 3000, alt: "Hand over the face, against a white brick wall", credit: "GNG.LA", hd: true },
    { src: "gng_08", w: 2400, h: 3200, alt: "Olive hoodie, red sunglasses, concrete wall", credit: "GNG.LA", hd: true },
    { src: "gng_09", w: 2400, h: 3000, alt: "Black tee and brown trousers against red brick", credit: "GNG.LA", hd: true },
    // Gods (Sep 2026)
    { src: "gods_02", w: 2400, h: 3000, alt: "Portrait in a dark denim jacket, white wall", credit: "Gods", hd: true },
    { src: "gods_05", w: 2400, h: 3000, alt: "Crouched in full denim, head resting on the arms", credit: "Gods", hd: true },
    { src: "gods_06", w: 2400, h: 3000, alt: "Full length in a dark denim set", credit: "Gods", hd: true },
    { src: "gods_04", w: 2400, h: 3000, alt: "From behind, denim jacket with Gods logo, locs flying", credit: "Gods", hd: true },
    { src: "gods_01", w: 2400, h: 3000, alt: "Shirtless, crouched, in dark jeans", credit: "Gods", hd: true },
    { src: "gods_03", w: 1295, h: 1727, alt: "Sitting on the floor in an open denim jacket", credit: "Gods" },
    // Dosantimed (Oct 2026)
    { src: "dos_01", w: 2400, h: 3600, alt: "Close portrait in a blue tee against a metal shutter", credit: "Dosantimed", hd: true },
    { src: "dos_04", w: 2400, h: 3000, alt: "Camo-lined hood, close-up", credit: "Dosantimed", hd: true },
    { src: "dos_06", w: 2400, h: 3000, alt: "Crouching in camo and red trousers by a gate", credit: "Dosantimed", hd: true },
    { src: "dos_03", w: 2400, h: 3000, alt: "Camo jacket and red trousers against a shutter", credit: "Dosantimed", hd: true },
    { src: "dos_08", w: 2400, h: 3000, alt: "Mid-step in red trousers, warm sunlight", credit: "Dosantimed", hd: true },
    // Earlier work
    { src: "flor_4259", w: 1600, h: 2388, alt: "Portrait in a green Floriach zip hoodie against leaves", credit: "Floriach", feature: true },
    { src: "della_01", w: 1600, h: 2400, alt: "Leaning on a post in a hay barn, striped shirt", credit: "Dellacroce" },
    { src: "u13post_09", w: 1600, h: 2000, alt: "Sitting on a dark stairwell, all-white outfit", credit: "Unlucky13" },
    { src: "flor_4271", w: 1600, h: 2388, alt: "Close portrait in a black cap and green hoodie", credit: "Floriach" },
    { src: "della_03", w: 1600, h: 2400, alt: "Standing in a doorway, striped shirt and jeans", credit: "Dellacroce" },
    { src: "u13post_13", w: 1600, h: 2413, alt: "White suit against a dark tiled wall", credit: "Unlucky13" },
    { src: "flor_4267", w: 1600, h: 1072, alt: "Two-shot by an iron gate at dusk", credit: "Floriach", wide: true },
    { src: "della_02", w: 1600, h: 2400, alt: "Next to a horse and rider, striped shirt", credit: "Dellacroce" },
    { src: "u13post_10", w: 1600, h: 2413, alt: "Seated in white, holding flowers, warm light", credit: "Unlucky13" },
    { src: "flor_4268", w: 1600, h: 2388, alt: "Sitting on grass, camo shorts, flash", credit: "Floriach" },
    { src: "u13post_04", w: 1600, h: 2413, alt: "Close-up with warm flash, eyes closed", credit: "Unlucky13" },
    { src: "u13post_01", w: 832, h: 1248, alt: "Warm flash, red-stained white trousers, a hand over the face", credit: "Unlucky13" },
    { src: "u13post_02", w: 1248, h: 832, alt: "Low light portrait on black, white jacket", credit: "Unlucky13", wide: true },
  ] as Photo[],
  digitals: [
    { src: "pola_4186", alt: "Digital: face, front" },
    { src: "pola_4196", alt: "Digital: three-quarter" },
    { src: "pola_4202", alt: "Digital: profile" },
    { src: "pola_4189", alt: "Digital: waist up" },
    { src: "pola_4199", alt: "Digital: full length, three-quarter" },
    { src: "pola_4192", alt: "Digital: full length, front" },
    { src: "pola_4205", alt: "Digital: full length, profile" },
  ],
};

/** Book photos grouped by shoot, in order of first appearance. */
export const shoots = site.book.reduce<{ name: string; photos: Photo[] }[]>((acc, p) => {
  const s = acc.find((x) => x.name === p.credit);
  if (s) s.photos.push(p);
  else acc.push({ name: p.credit, photos: [p] });
  return acc;
}, []);

export const img = (src: string, size: 800 | 1600 | 2400) => `/img/book/${src}-${size}.webp`;
