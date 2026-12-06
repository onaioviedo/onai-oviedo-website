/* eslint-disable @next/next/no-img-element */
import { Italiana, Gilda_Display, Marcellus, Cinzel, Forum, Jost, Julius_Sans_One, Tenor_Sans, Josefin_Sans, Raleway } from "next/font/google";
import DemoBar from "../DemoBar";

const italiana = Italiana({ subsets: ["latin"], weight: "400" });
const gilda = Gilda_Display({ subsets: ["latin"], weight: "400" });
const marcellus = Marcellus({ subsets: ["latin"], weight: "400" });
const cinzel = Cinzel({ subsets: ["latin"], weight: ["400"] });
const forum = Forum({ subsets: ["latin"], weight: "400" });
const jost = Jost({ subsets: ["latin"], weight: ["200", "300"] });
const julius = Julius_Sans_One({ subsets: ["latin"], weight: "400" });
const tenor = Tenor_Sans({ subsets: ["latin"], weight: "400" });
const josefin = Josefin_Sans({ subsets: ["latin"], weight: ["100", "200"] });
const raleway = Raleway({ subsets: ["latin"], weight: ["200"] });

// kind: line = mixed case on one line, caps = spaced capitals, split = name left / surname right
const options = [
  { n: "3", name: "Italiana", note: "La que te gustó: fina, alta, recta.", font: italiana.className, kind: "line" },
  { n: "3B", name: "Gilda Display", note: "Más contraste, aire de revista, sigue siendo recta.", font: gilda.className, kind: "line" },
  { n: "3C", name: "Marcellus", note: "Inspirada en las inscripciones romanas. Sobria y con presencia.", font: marcellus.className, kind: "split" },
  { n: "3D", name: "Cinzel", note: "Solo mayúsculas romanas, muy de casa de moda.", font: cinzel.className, kind: "caps" },
  { n: "3E", name: "Forum", note: "Clásica y estrecha, más silenciosa que Italiana.", font: forum.className, kind: "line" },
  { n: "4", name: "Jost Light", note: "La que te gustó: recta, espaciada, mínima.", font: jost.className, kind: "caps", w: 300 },
  { n: "4B", name: "Jost ExtraLight", note: "Igual pero aún más fina y más grande.", font: jost.className, kind: "caps big", w: 200 },
  { n: "4C", name: "Julius Sans One", note: "Mayúsculas anchas y finas, muy de firma de moda.", font: julius.className, kind: "caps" },
  { n: "4D", name: "Tenor Sans", note: "Sin remates pero con un punto clásico. Elegante en minúsculas.", font: tenor.className, kind: "split" },
  { n: "4E", name: "Josefin Sans Thin", note: "Geométrica y finísima, estilo años 20.", font: josefin.className, kind: "caps big", w: 100 },
  { n: "4F", name: "Raleway ExtraLight", note: "Fina y limpia, con algo más de carácter en las letras.", font: raleway.className, kind: "caps", w: 200 },
];

export default function Page() {
  return (
    <>
      <DemoBar current="nombre" dark />
      <main className="names">
        {options.map((o) => (
          <section key={o.n} className="names__opt">
            <img src="/img/hero/della_05-2000.webp" alt="" />
            <h1 className={`names__h ${o.kind.split(" ").map((k) => `names__h--${k}`).join(" ")} ${o.font}`} style={o.w ? { fontWeight: o.w } : undefined}>
              <span>Onai</span> <span>Oviedo</span>
            </h1>
            <p className="names__label">{o.n} · {o.name}<br /><small>{o.note}</small></p>
          </section>
        ))}
      </main>
    </>
  );
}
