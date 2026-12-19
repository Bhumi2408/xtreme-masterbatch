import Image from "next/image";
import { awards, clients, countries, packagingGallery, quality, warehouseGallery } from "@/lib/data";
import { Carousel, Counter } from "@/components/client-ui";
import { EnquirySection, IsoBadge, NavigateNext } from "@/components/ui";

export const metadata = {
  title: "About Us – Rubber & Plastic Machinery Manufacturer Since 1982",
  description:
    "Xtreme Machines (formerly Kneader House, 1982) is an ISO 9001:2000 certified manufacturer & exporter of Filler Pelletizing Lines, Dispersion Kneaders, Single Shaft Shredders and Die Face Cutters, New Delhi.",
};

const infra = [
  { img: "/images/infrastructure_companyAlbum.webp", t: "Head Office, Mundka" },
  { img: "/images/expertise_img3.webp", t: "Production House" },
  ...warehouseGallery.slice(0, 4).map((img, i) => ({ img, t: `Warehouse ${i + 1}` })),
  ...packagingGallery.map((img, i) => ({ img, t: `Packaging & Dispatch ${i + 1}` })),
];

const pillars = [
  { h: "R&D", p: "A diligent R&D team carrying out regular market research and analysis." },
  { h: "TQM", p: "Total Quality Management backed by a stable business since 1982." },
  { h: "Range", p: "Compounding lines, kneaders, shredders and die face cutters under one roof." },
  { h: "Custom", p: "Capacities and configurations engineered to your polymer and output." },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="ihero">
        <Image src="/images/mission9.webp" alt="" fill preload sizes="100vw" className="ihero__bg" />
        <div className="wrap">
          <h1 className="reveal">In Service, Since 1982</h1>
          <p className="ihero__p reveal">
            At Xtreme Machines (formerly Kneader House), we pride ourselves on being at the forefront of innovation and
            technology in the production of engineering machines. An ISO 9001:2000 certified company, we are well-known
            Manufacturers and Exporters of Filler &amp; Masterbatch Compounding Lines, Dispersion Kneaders, Single Shaft
            Shredders and Die Face Cutters, with a strong clientele across India and the world.
          </p>
        </div>
        <div className="wrap--wide stats reveal">
          <div className="stat">
            <p className="stat__n">
              <Counter to={40} suffix="+" />
            </p>
            <p className="stat__l">Years of Experience</p>
          </div>
          <div className="stat">
            <p className="stat__n">
              <Counter to={1200} plain />
            </p>
            <p className="stat__l">Kg/Hr Maximum Line Capacity</p>
          </div>
          <div className="stat">
            <p className="stat__n">
              <Counter to={30} suffix="+" />
            </p>
            <p className="stat__l">Workforce Strength</p>
          </div>
          <div className="stat">
            <p className="stat__n">
              <Counter to={11} suffix="+" />
            </p>
            <p className="stat__l">Export Countries</p>
          </div>
          <div className="stat">
            <p className="stat__n">2000 Sq. Yd.</p>
            <p className="stat__l">Manufacturing Area</p>
          </div>
          <IsoBadge />
        </div>
      </section>

      {/* Countries */}
      <section className="borders">
        <div className="wrap">
          <h2 className="t-big reveal">Supplying Excellence Across Borders</h2>
          <p className="t-sub reveal" style={{ marginTop: 10 }}>
            Our compounding lines and machinery run in plants across the globe
          </p>
          <div className="borders__row reveal">
            {countries.map((c) => (
              <span key={c}>{c}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Clients */}
      <section className="sec sec--grey" id="clients">
        <div className="wrap">
          <div className="head">
            <p className="t-eyebrow reveal">Our Clients</p>
            <h2 className="t-big reveal">Global For Collective Progress</h2>
          </div>
          <div className="lgrid reveal">
            {clients.map((src, i) => (
              <div key={src} className="lgrid__it">
                <Image src={src} alt={`Client ${i + 1}`} width={160} height={80} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core values */}
      <section className="sec">
        <div className="wrap">
          <div className="head">
            <h2 className="t-big t-center reveal">Our Core Values</h2>
          </div>
          <div className="vcard reveal">
            <Image src="/images/warehouse_companyAlbum.webp" alt="" fill sizes="900px" className="vcard__bg" />
            <h3>Assured Quality</h3>
            <ul>
              {quality.map((q) => (
                <li key={q.title}>
                  <b>{q.title}</b> – {q.text.split(" — ")[0].split(". ")[0].replace(/\.$/, "")}.
                </li>
              ))}
            </ul>
          </div>
          <div className="mv">
            <div className="mv__it reveal">
              <h4>Mission</h4>
              <p>To lead globally in the Rubber and Plastic industry with top-notch production and services.</p>
            </div>
            <div className="mv__it reveal" id="infrastructure">
              <h4>Infrastructure &amp; Team</h4>
              <p>
                A 2000 Sq. Yards in-house manufacturing unit outfitted with cutting-edge technology, run by quality
                professionals with years of experience.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pillars */}
      <section className="sec sec--grey">
        <div className="wrap">
          <h2 className="t-big t-center reveal">Nurturing Growth With Xtreme Machines</h2>
          <div className="pillars">
            {pillars.map((p) => (
              <div key={p.h} className="pillar reveal">
                <h4>{p.h}</h4>
                <p>{p.p}</p>
              </div>
            ))}
          </div>
          <h2 className="t-big t-center reveal" style={{ marginTop: 70 }}>
            Built In-House, Delivered Worldwide
          </h2>
          <div className="gcards">
            <div className="gcard reveal">
              <h3>Production House</h3>
              <p>Every line is fabricated, assembled and trial-run in our own production house at Mundka, New Delhi.</p>
            </div>
            <div className="gcard reveal">
              <h3>Packaging &amp; Shipping</h3>
              <p>Machines are crated and packed for safe sea and road transport to customers in India and abroad.</p>
            </div>
            <div className="gcard reveal">
              <h3>Services After Sales</h3>
              <p>Installation support, spares and service so your line keeps running with minimum downtime.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Awards */}
      <section className="sec" id="awards">
        <div className="wrap">
          <div className="head">
            <p className="t-eyebrow reveal">Awards &amp; Media</p>
            <h2 className="t-big reveal">Recognised Across The Industry</h2>
          </div>
          <Carousel cols={4} bare>
            {awards.map((a) => (
              <div key={a.img} className="pcard pcard--tall">
                <div className="pcard__img">
                  <Image src={a.img} alt={a.title} fill sizes="(max-width: 760px) 80vw, 25vw" />
                </div>
                <p>{a.title}</p>
              </div>
            ))}
          </Carousel>
        </div>
      </section>

      {/* Infrastructure */}
      <section className="sec sec--grey">
        <div className="wrap">
          <div className="head">
            <p className="t-eyebrow reveal">Infrastructure</p>
            <h2 className="t-big reveal">Our Infrastructure</h2>
          </div>
          <Carousel cols={3} bare>
            {infra.map((it) => (
              <div key={it.img} className="pcard">
                <div className="pcard__img">
                  <Image src={it.img} alt={it.t} fill sizes="(max-width: 760px) 80vw, 33vw" />
                </div>
                <p>{it.t}</p>
              </div>
            ))}
          </Carousel>
        </div>
      </section>

      <EnquirySection />
      <NavigateNext items={["masterbatch", "machinery", "awards", "contact"]} />
    </>
  );
}
