/* eslint-disable @next/next/no-img-element -- photos are pre-optimized WebP with srcset */
import { site } from "@/lib/site";
import Nav from "./components/Nav";
import Book from "./components/Book";
import { ArrowUp, Download } from "./components/Icons";

const COMP = "/onai-oviedo-compcard.pdf";

export default function Home() {
  const mail = `mailto:${site.contact.email}?subject=${encodeURIComponent(`Booking — ${site.name}`)}`;
  return (
    <>
      <Nav />
      <main id="top">
        <section className="cover" aria-label="Cover">
          <figure className="cover__photo">
            <img
              src="/img/hero/della_05-1000.webp"
              srcSet="/img/hero/della_05-1000.webp 1000w, /img/hero/della_05-2000.webp 1800w"
              sizes="(min-width: 900px) 50vw, 100vw"
              width={1800}
              height={2700}
              alt="Onai Oviedo in a striped shirt in front of a horse paddock"
              fetchPriority="high"
            />
          </figure>
          <div className="cover__text">
            <h1 className="cover__name"><span>Onai</span><em>Oviedo</em></h1>
            <ul className="cover__facts" aria-label="Key facts">
              <li>{site.city}</li>
              <li><span className="num">{site.heightCm}</span> cm</li>
              <li><span className="num">{site.shoeEu}</span> EU shoe</li>
            </ul>
            <div className="cover__actions">
              <a className="btn btn--solid" href="#book">See the book</a>
              <a className="btn" href={COMP} download><Download /> Comp card</a>
            </div>
          </div>
        </section>

        <section className="section" id="book" aria-labelledby="book-title">
          <div className="section__head">
            <h2 id="book-title">Book</h2>
            <p className="section__note">Editorial work, 2026</p>
          </div>
          <Book photos={site.book} />
        </section>

        <section className="section section--tint" id="digitals" aria-labelledby="digi-title">
          <div className="section__head">
            <h2 id="digi-title">Digitals</h2>
            <p className="section__note">Unretouched, natural light</p>
          </div>
          <div className="strip" tabIndex={0} aria-label="Digitals, scroll sideways">
            {site.digitals.map((d) => (
              <figure key={d.src}>
                <img
                  src={`/img/digitals/${d.src}-600.webp`}
                  srcSet={`/img/digitals/${d.src}-600.webp 600w, /img/digitals/${d.src}-1200.webp 1200w`}
                  sizes="(min-width: 900px) 22vw, 60vw"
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

        <section className="section" id="stats" aria-labelledby="stats-title">
          <div className="section__head">
            <h2 id="stats-title">Stats</h2>
            <p className="section__note">Measured {site.measuredOn}</p>
          </div>
          <dl className="stats">
            {site.stats.map(([k, v]) => (
              <div key={k}><dt>{k}</dt><dd className="num">{v}</dd></div>
            ))}
          </dl>
          <a className="btn btn--solid" href={COMP} download><Download /> Download comp card (PDF)</a>
        </section>

        <section className="section contact" id="contact" aria-labelledby="contact-title">
          <div className="contact__about">
            <h2 id="contact-title">About</h2>
            <p className="lede">Barcelona-based model with an editorial, street-cast edge. At ease on set, in motion and on film.</p>
            <p className="credits">Worked with {site.credits.join(" · ")}</p>
          </div>
          <div className="contact__card">
            <h3>Bookings</h3>
            <p>Direct with {site.name}, {site.city}</p>
            {site.contact.email ? (
              <a className="contact__mail" href={mail}>{site.contact.email}</a>
            ) : (
              <a className="contact__mail" href={`https://ig.me/m/${site.instagram}`} rel="noopener" target="_blank">Message on Instagram</a>
            )}
            <a className="contact__ig" href={`https://www.instagram.com/${site.instagram}/`} rel="noopener" target="_blank">Instagram @{site.instagram}</a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <p>© {new Date().getFullYear()} {site.name}. Images belong to their photographers and brands.</p>
        <a href="#top">Back to top <ArrowUp /></a>
      </footer>
    </>
  );
}
