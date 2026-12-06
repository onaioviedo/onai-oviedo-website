/* eslint-disable @next/next/no-img-element -- photos are pre-optimized WebP with srcset */
import { site } from "@/lib/site";
import Nav from "./components/Nav";
import Story from "./components/Story";
import { ArrowUp, Download } from "./components/Icons";

const COMP = "/onai-oviedo-compcard.pdf";

export default function Home() {
  const mail = `mailto:${site.contact.email}?subject=${encodeURIComponent(`Booking — ${site.name}`)}`;
  return (
    <>
      <Nav />
      <main className="story">
        <Story comp={COMP} />

        <section className="panel" id="digitals" aria-labelledby="digi-title">
          <div className="panel__head">
            <h2 id="digi-title">Digitals</h2>
            <p>Unretouched, natural light</p>
          </div>
          <div className="strip" tabIndex={0} aria-label="Digitals, scroll sideways">
            {site.digitals.map((d) => (
              <figure key={d.src}>
                <img
                  src={`/img/digitals/${d.src}-600.webp`}
                  srcSet={`/img/digitals/${d.src}-600.webp 600w, /img/digitals/${d.src}-1200.webp 1200w`}
                  sizes="(min-width: 900px) 24vw, 66vw"
                  width={1200}
                  height={1600}
                  alt={d.alt}
                  loading="lazy"
                  decoding="async"
                />
              </figure>
            ))}
          </div>
        </section>

        <section className="panel" id="measurements" aria-labelledby="stats-title">
          <div className="panel__head">
            <h2 id="stats-title">Measurements</h2>
            <p>Measured {site.measuredOn}</p>
          </div>
          <dl className="stats">
            {site.stats.map(([k, v]) => (
              <div key={k}><dt>{k}</dt><dd className="num">{v}</dd></div>
            ))}
          </dl>
          <a className="btn" href={COMP} download><Download /> Comp card (PDF)</a>
        </section>

        <section className="panel contact" id="contact" aria-labelledby="contact-title">
          <div className="panel__head">
            <h2 id="contact-title">Contact</h2>
            <p>Bookings direct, {site.city}</p>
          </div>
          <div className="contact__body">
            <a className="contact__mail" href={mail}>{site.contact.email}</a>
            <a className="contact__ig" href={`https://www.instagram.com/${site.instagram}/`} rel="noopener" target="_blank">Instagram @{site.instagram}</a>
            <p className="contact__credits">Worked with {site.credits.join(", ")}</p>
          </div>
          <footer className="footer">
            <p>© {new Date().getFullYear()} {site.name}. Images belong to their photographers and brands.</p>
            <a href="#top">Back to top <ArrowUp /></a>
          </footer>
        </section>
      </main>
    </>
  );
}
