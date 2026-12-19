import Image from "next/image";
import Link from "next/link";
import { EnquireButton, EnquiryForm } from "./Enquiry";

/* Cosmos "showroom" product section: italic title, subtitle, product on podium, two buttons */
export function ShowSection({ id, title, sub, img, cut = false, href, product }) {
  return (
    <section className="show" id={id}>
      <h2 className="show__title reveal">{title}</h2>
      <p className="show__sub reveal">{sub}</p>
      <div className="show__stage reveal">
        <div className={cut ? "show__img show__img--cut" : "show__img"}>
          <Image src={img} alt={title} fill sizes="(max-width: 640px) 92vw, 600px" />
        </div>
        <div className="podium">
          <span className="podium__side" />
          <span className="podium__top" />
          <div className="show__btns">
            <EnquireButton product={product || title} title={`Enquire: ${title}`} />
            <Link href={href} className="b-learn">
              Learn More
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export function IsoBadge({ size = 78 }) {
  return (
    <svg className="badge" width={size} height={size} viewBox="0 0 100 100" role="img" aria-label="ISO 9001:2000 Certified">
      <defs>
        <path id="isoArcTop" d="M18 50a32 32 0 0 1 64 0" />
        <path id="isoArcBot" d="M16 50a34 34 0 0 0 68 0" />
      </defs>
      <circle cx="50" cy="50" r="48" fill="#1d4e9e" />
      <circle cx="50" cy="50" r="42" fill="none" stroke="#fff" strokeWidth="1.5" />
      <circle cx="50" cy="50" r="24" fill="#fff" />
      <text fontSize="9" fontWeight="700" fill="#fff" fontFamily="Arial" letterSpacing="1">
        <textPath href="#isoArcTop" startOffset="50%" textAnchor="middle">CERTIFIED</textPath>
      </text>
      <text fontSize="9" fontWeight="700" fill="#fff" fontFamily="Arial" letterSpacing="1">
        <textPath href="#isoArcBot" startOffset="50%" textAnchor="middle">CERTIFIED</textPath>
      </text>
      <text x="50" y="49" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1d4e9e" fontFamily="Arial">ISO</text>
      <text x="50" y="61" textAnchor="middle" fontSize="10" fontWeight="700" fill="#1d4e9e" fontFamily="Arial">9001</text>
    </svg>
  );
}

export function EnquirySection({ product = "" }) {
  return (
    <section className="enq" id="enquiry">
      <div className="wrap">
        <p className="enq__q reveal">Have a question about our products or services?</p>
        <h2 className="enq__t reveal">Submit Your Enquiry</h2>
        <p className="enq__p reveal">
          Our team of experts is here to assist you. Fill out our quick enquiry form and let us know how we can help you
          achieve progress.
        </p>
        <EnquiryForm defaultProduct={product} />
      </div>
    </section>
  );
}

export function CTable({ data, rowHead = false }) {
  return (
    <div className="ctable reveal">
      <table>
        <thead>
          <tr>
            {data.head.map((h) => (
              <th key={h} scope="col">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.rows.map((r) => (
            <tr key={r[0]}>
              {r.map((c, i) =>
                i === 0 && rowHead ? (
                  <th key={i} scope="row">
                    {c}
                  </th>
                ) : (
                  <td key={i}>{c}</td>
                )
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const nextCards = {
  about: { href: "/about-us", title: "About Xtreme Machines", text: "Read in detail about our journey since 1982.", img: "/images/infrastructure_companyAlbum.webp" },
  masterbatch: { href: "/masterbatch-compounding-line", title: "Masterbatch Line", text: "Explore our flagship filler & masterbatch compounding lines.", img: "/images/home-2ndImage.jpg" },
  machinery: { href: "/machinery", title: "Our Machinery", text: "Dispersion kneaders, shredders and die face cutters.", img: "/images/disperdion-kneader_image.webp" },
  contact: { href: "/contact-us", title: "Contact Us", text: "Finding location or contact numbers to reach out?", img: "/images/mission12.webp" },
  awards: { href: "/about-us#awards", title: "Awards & Media", text: "All great innovations begin with a spark.", img: "/images/award1.webp" },
};

export function NavigateNext({ items }) {
  return (
    <section className="nnext">
      <div className="wrap">
        <h2 className="t-big t-center reveal">Where would you like to navigate next?</h2>
        <p className="t-sub t-center reveal" style={{ marginTop: 8 }}>
          Click any option below to know more about Xtreme Machines!
        </p>
        <div className="nnext__grid">
          {items.map((k) => {
            const c = nextCards[k];
            return (
              <Link key={k} href={c.href} className="nn reveal">
                <div className="nn__img">
                  <Image src={c.img} alt="" fill sizes="(max-width: 860px) 50vw, 25vw" />
                </div>
                <div className="nn__b">
                  <h3>{c.title}</h3>
                  <p>{c.text}</p>
                  <span>Click to Know More</span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
