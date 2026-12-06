/*
  Everything Onai may want to change lives here.
  - Reorder the book by moving lines up or down (strongest photos first).
  - `wide: true` makes a horizontal photo take two columns.
  - `feature: true` shows that photo full width on phones.
  - Keep the grid even: on computers, portrait photos + 2 per wide photo should add up to a multiple of 3.
  - After re-measuring, update `stats` and `measuredOn`.
*/

export type Photo = { src: string; w: number; h: number; alt: string; credit: string; wide?: boolean; feature?: boolean };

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
  credits: ["Dellacroce", "Unlucky13", "Floriach"],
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

export const img = (src: string, size: 800 | 1600) => `/img/book/${src}-${size}.webp`;
