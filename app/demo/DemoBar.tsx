import Link from "next/link";

const demos = [
  ["hojear", "1 · Hojear"],
  ["capitulos", "2 · Capítulos"],
  ["indice", "3 · Índice"],
  ["nombre", "Tipografía"],
] as const;

/** Small switcher shown only on the concept demos (not part of the real site). */
export default function DemoBar({ current, dark = false }: { current: string; dark?: boolean }) {
  return (
    <nav className={`demobar${dark ? " demobar--dark" : ""}`} aria-label="Ejemplos">
      {demos.map(([slug, label]) => (
        <Link key={slug} href={`/demo/${slug}`} aria-current={slug === current ? "page" : undefined}>{label}</Link>
      ))}
    </nav>
  );
}
