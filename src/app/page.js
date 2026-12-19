import Image from "next/image";
import Link from "next/link";
import { clients, lines } from "@/lib/data";
import { EnquireButton } from "@/components/Enquiry";
import { Carousel, Counter, HeroCover } from "@/components/client-ui";
import { EnquirySection, IsoBadge, ShowSection } from "@/components/ui";
import Icon from "@/components/Icon";

export const metadata = {
  title: { absolute: "Masterbatch Compounding Line Manufacturer in India | Xtreme Machines" },
};

const range = [
  { name: "Dispersion Kneader", img: "/images/r-kneader.webp", cut: true, href: "/machinery#dispersion-kneader" },
  { name: "Single Shaft Shredder", img: "/images/r-shredder.webp", cut: true, href: "/machinery#single-shaft-shredder" },
  { name: "Die Face Cutter", img: "/images/r-diefacecutter.webp", cut: true, href: "/machinery#die-face-cutter" },
  { name: "Pelletizing Line", img: "/images/r-pelletizing.webp", cut: true, href: "/masterbatch-compounding-line" },
];

const industries = [
  { name: "Bio Polymer", icon: "leaf" },
  { name: "Bags & Packaging", icon: "bag" },
  { name: "Woven Sacks & Tarpaulins", icon: "tarp" },
  { name: "PVC Cable Compounding", icon: "cable" },
  { name: "Footwear & Soles", icon: "shoe" },
  { name: "Pipe Industries", icon: "pipe" },
  { name: "Tank Industries", icon: "tank" },
  { name: "Injection Moulding", icon: "mould" },
];

const groups = Array.from({ length: 8 }, (_, g) => clients.slice(g * 7, g * 7 + 7));

export default function Home() {
  return (
    <>
      {/* ===== HERO ===== */}
      <section className="hero">
        <div className="hero__floor" />
        <div className="hero__text">
          <p className="hero__tag">Shaping the Future of Polymers by</p>
          <h1 className="hero__title">Building the Lines that Compound Your World</h1>
        </div>
        <HeroCover items={lines} />
      </section>

      {/* ===== ABOUT (full screen) ===== */}
      <section className="avid">
        <Image src="/images/expertise_img3.webp" alt="" fill sizes="100vw" className="avid__bg" />
        <div className="wrap">
          <p className="t-eyebrow reveal">About Us</p>
          <h2 className="t-big reveal">Leading Manufacturers of Filler &amp; Masterbatch Compounding Lines</h2>
          <div className="btns reveal">
            <Link href="/about-us" className="b-km b-km--light">
              Know More
            </Link>
            <EnquireButton className="b-tour" product="Factory Visit" title="Book a Visit to our Factory">
              Book a factory visit
            </EnquireButton>
          </div>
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

      {/* ===== PRODUCT SHOWROOM SECTIONS ===== */}
      {lines.map((l) => (
        <ShowSection
          key={l.id}
          title={l.name.replace(" Compounding", "")}
          sub={l.short}
          img={l.cut || l.img}
          cut={Boolean(l.cut)}
          product={l.name}
          href={`/masterbatch-compounding-line#${l.id}`}
        />
      ))}

      {/* ===== OTHER RANGE ===== */}
      <section className="range">
        <div className="wrap">
          <div className="head">
            <h2 className="t-big reveal">Our Other Range of Excellence</h2>
            <p className="t-sub reveal">High-tech Machinery for Unmatched Performance</p>
          </div>
          <Carousel>
            {range.map((r) => (
              <Link key={r.name} href={r.href} className="range__item">
                <div className={r.cut ? "range__img range__img--cut" : "range__img"}>
                  <Image src={r.img} alt={r.name} fill sizes="360px" />
                </div>
                <p className="range__name">{r.name}</p>
              </Link>
            ))}
          </Carousel>
        </div>
      </section>

      {/* ===== INDUSTRY FOOTPRINT ===== */}
      <section className="ind" id="industries">
        <div className="wrap">
          <p className="t-eyebrow reveal">Industry Footprint</p>
          <h2 className="t-big reveal">Powering Progress Across Industries</h2>
          <p className="t-sub reveal">Xtreme Machines is a proud partner to a wide range of plastic &amp; rubber industries.</p>
          <div className="btns reveal">
            <Link href="/masterbatch-compounding-line#applications" className="b-km">
              Know More
            </Link>
          </div>
        </div>
      </section>
      <section className="ind-band">
        <Image src="/images/warehouse4.webp" alt="" fill sizes="100vw" className="ind-band__bg" />
        <div className="wrap--wide ind-band__grid">
          {industries.map((it) => (
            <div key={it.name} className="ind-band__it reveal">
              <Icon name={it.icon} strokeWidth={1.8} />
              <p>{it.name}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ===== TECHNOLOGY (XMPL) ===== */}
      <section className="tech">
        <div className="wrap">
          <p className="tech__logo reveal">
            <b>xtreme</b>
            <span>XMPL</span>
            <em>Series</em>
          </p>
          <p className="t-eyebrow reveal">Kneader Based Pelletizing Technology for Filler &amp; Masterbatch Manufacturers</p>
          <h2 className="t-big reveal">Smart Engineering for Smarter Production</h2>
          <div className="btns reveal">
            <Link href="/masterbatch-compounding-line#specs" className="b-km">
              Know More
            </Link>
          </div>
          <div className="tech__img reveal">
            <Image src="/images/homebanner.jpeg" alt="Xtreme compounding line for filler and masterbatches" fill sizes="820px" />
          </div>
          <div className="tstats reveal">
            <div>
              <p className="tstat__n">
                1200 <small>Kg/Hr</small>
              </p>
              <p className="tstat__l">Maximum Production</p>
            </div>
            <div>
              <p className="tstat__n">20/1</p>
              <p className="tstat__l">L/D Ratio</p>
            </div>
            <div>
              <p className="tstat__n">
                6 <small>Point</small>
              </p>
              <p className="tstat__l">PID Temperature Control</p>
            </div>
            <div>
              <p className="tstat__n">
                10 <small>Models</small>
              </p>
              <p className="tstat__l">From 25 to 1200 Kg/Hr</p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== CLIENTS ===== */}
      <section className="clients">
        <div className="wrap">
          <div className="head">
            <h2 className="t-big reveal">Trusted by Industry Leaders</h2>
            <p className="t-sub reveal">See the brands that rely on Xtreme Machines for their compounding needs</p>
          </div>
          <Carousel bare>
            {groups.map((g, gi) => (
              <div key={gi} className="ccard">
                <div className="ccard__logo">
                  <Image src={g[0]} alt="Client logo" width={88} height={88} />
                </div>
                <div className="ccard__row">
                  {g.slice(1).map((src) => (
                    <div key={src}>
                      <Image src={src} alt="Client logo" width={90} height={56} />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </Carousel>
        </div>
      </section>

      <EnquirySection product="Filler Masterbatch Compounding Line" />
    </>
  );
}
