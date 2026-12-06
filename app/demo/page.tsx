/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { img } from "@/lib/site";

const items = [
  { slug: "hojear", title: "Hojear", note: "Una revista a pantalla completa. Pasas fotos con la rueda, deslizando o tocando el borde.", src: "della_01" },
  { slug: "capitulos", title: "Capítulos", note: "Cada sesión es un capítulo. Al bajar, las fotos se destapan una encima de otra.", src: "u13post_13" },
  { slug: "indice", title: "Índice", note: "Solo nombres. Al mover el ratón, las fotos de cada sesión van apareciendo detrás.", src: "flor_4271" },
];

export default function DemoIndex() {
  return (
    <main className="demo-home">
      <h1>Tres formas de recorrer tu book</h1>
      <p>Prueba cada una en el móvil y en el ordenador. Dime cuál te engancha, o qué mezclarías.</p>
      <ol>
        {items.map((d, i) => (
          <li key={d.slug}>
            <Link href={`/demo/${d.slug}`}>
              <img src={img(d.src, 800)} alt="" width={800} height={1200} />
              <span className="demo-home__n num">{i + 1}</span>
              <strong>{d.title}</strong>
              <span>{d.note}</span>
            </Link>
          </li>
        ))}
      </ol>
      <Link className="demo-home__back" href="/">Ver la web actual</Link>
    </main>
  );
}
