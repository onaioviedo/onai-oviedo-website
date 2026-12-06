/* eslint-disable @next/next/no-img-element */
import { Bodoni_Moda, Cormorant_Garamond, Italiana, Jost } from "next/font/google";
import DemoBar from "../DemoBar";

const bodoni = Bodoni_Moda({ subsets: ["latin"], style: ["normal", "italic"], weight: ["400"] });
const cormorant = Cormorant_Garamond({ subsets: ["latin"], style: ["normal", "italic"], weight: ["300"] });
const italiana = Italiana({ subsets: ["latin"], weight: "400" });
const jost = Jost({ subsets: ["latin"], weight: ["300"] });

const options = [
  { n: 1, name: "Bodoni Moda", note: "Clásica de revista de moda, mucho contraste entre trazos finos y gruesos.", font: bodoni.className, kind: "stack" },
  { n: 2, name: "Cormorant Garamond", note: "Fina y ligera, con cursiva caligráfica. La más delicada.", font: cormorant.className, kind: "stack" },
  { n: 3, name: "Italiana", note: "Muy fina y alta, recta, sin cursiva. Elegante y discreta.", font: italiana.className, kind: "line" },
  { n: 4, name: "Jost Light", note: "Sin remates, recta y espaciada. La más minimalista.", font: jost.className, kind: "caps" },
];

export default function Page() {
  return (
    <>
      <DemoBar current="nombre" dark />
      <main className="names">
        {options.map((o) => (
          <section key={o.n} className="names__opt">
            <img src="/img/hero/della_05-2000.webp" alt="" />
            <h1 className={`names__h names__h--${o.kind} ${o.font}`}>
              {o.kind === "stack" ? (<><span>Onai</span><em>Oviedo</em></>) : (<><span>Onai</span> <span>Oviedo</span></>)}
            </h1>
            <p className="names__label"><span className="num">{o.n}</span> · {o.name}<br /><small>{o.note}</small></p>
          </section>
        ))}
      </main>
    </>
  );
}
