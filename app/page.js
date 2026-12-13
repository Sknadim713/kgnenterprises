import TvHero from "../components/TvHero";
import BrandsMarquee from "../components/BrandsMarquee";
import ThreeTvStage from "../components/ThreeTvStage";
import ShowcaseGallery from "../components/ShowcaseGallery";
import FaultDiagnostics from "../components/FaultDiagnostics";
import ReviewQR from "../components/ReviewQR";
import { biz, services } from "../lib/config";

const wa = `https://wa.me/${biz.whatsapp}?text=${encodeURIComponent("Hello KGN Enterprises, my TV needs service.")}`;
const mapEmbed = `https://www.google.com/maps?q=${biz.lat},${biz.lng}&z=17&output=embed`;

export default function Home() {
  return (
    <main>
      <header className="top">
        <strong>KGN Enterprises</strong>
        <nav>
          <a href="#gallery">Gallery</a>
          <a href="#services">Services</a>
          <a href="#diagnostics">Faults</a>
          <a href="#visit">Visit us</a>
          <a href="#review">Review</a>
        </nav>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <h1>TV not turning on? We bring it back.</h1>
          <p>
            LED &amp; LCD TV service center in Kharadi, Pune. We repair, sell and supply parts,
            and we visit your home when the TV can&rsquo;t travel.
          </p>
          <div className="cta">
            <a className="btn solid" href={`tel:+91${biz.phone1}`}>Call {biz.phone1}</a>
            <a className="btn wa" href={wa} target="_blank" rel="noopener noreferrer">WhatsApp us</a>
          </div>
        </div>
        <TvHero />
      </section>

      <BrandsMarquee />

      <section className="three-band" aria-label="Interactive 3D TV showcase">
        <div className="section-shell">
          <ThreeTvStage />
        </div>
      </section>

      <ShowcaseGallery />

      <section id="services" className="band">
        <h2>What we do</h2>
        <ul className="rows">
          {services.map(([t, d]) => (
            <li key={t}><h3>{t}</h3><p>{d}</p></li>
          ))}
        </ul>
      </section>

      <FaultDiagnostics />

      <section id="visit" className="visit">
        <div>
          <h2>Find the shop</h2>
          <address>
            <strong>{biz.name}</strong><br />
            {biz.addressLines.map((l) => <span key={l}>{l}<br /></span>)}
          </address>
          <p className="lines">
            <a href={`tel:+91${biz.phone1}`}>{biz.phone1}</a><br />
            <a href={`tel:+91${biz.phone2}`}>{biz.phone2}</a><br />
            <a href={`mailto:${biz.email}`}>{biz.email}</a>
          </p>
          <a className="btn solid" href={biz.mapsUrl} target="_blank" rel="noopener noreferrer">Open in Google Maps</a>
        </div>
        <iframe title="KGN Enterprises on Google Maps" src={mapEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
      </section>

      <section id="review" className="band review">
        <div>
          <h2>Happy with our service?</h2>
          <p>Scan the code with your phone camera. It opens our Google listing, where you can leave a star rating and a short review. Your review shows publicly on Google.</p>
          <a className="btn solid" href={biz.reviewUrl} target="_blank" rel="noopener noreferrer">Rate us on Google</a>
        </div>
        <ReviewQR />
      </section>

      <footer>
        <p>&copy; {new Date().getFullYear()} {biz.name} &middot; LED LCD TV repair, Kharadi, Chandan Nagar, Pune 411014</p>
        <p className="dev-credit">
          Developed By{" "}
          <a
            href="https://www.linkedin.com/in/sknadeem713"
            target="_blank"
            rel="noopener noreferrer"
          >
            Shaikh Nadim
          </a>
        </p>
      </footer>

      <a className="float-wa" href={wa} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
        <svg viewBox="0 0 32 32" width="28" height="28" fill="#fff"><path d="M16 3a13 13 0 0 0-11 19.8L3 29l6.4-2A13 13 0 1 0 16 3Zm0 23.7a10.6 10.6 0 0 1-5.4-1.5l-.4-.2-3.8 1.2 1.2-3.7-.3-.4A10.7 10.7 0 1 1 16 26.700Zm5.9-8c-.3-.2-1.900-.9-2.200-1-.3-.1-.5-.2-.7.2l-1 1.200c-.2.200-.4.200-.7.100a8.700 8.700 0 0 1-4.300-3.800c-.3-.600.3-.5.900-1.700.1-.2 0-.4 0-.5l-1-2.300c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.100-.9.400-.3.300-1.200 1.200-1.200 2.900s1.200 3.300 1.400 3.500c.2.200 2.400 3.700 5.900 5.100 2.200.9 3 .9 4 .8.600-.1 1.900-.8 2.200-1.500.3-.8.300-1.400.2-1.500-.1-.2-.3-.3-.6-.4Z"/></svg>
      </a>
    </main>
  );
}
