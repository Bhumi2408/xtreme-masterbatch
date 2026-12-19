import Image from "next/image";
import Link from "next/link";
import { lines, site } from "@/lib/data";
import { EnquireButton } from "./Enquiry";
import Icon from "./Icon";
import FooterSubscribe from "./FooterSubscribe";

export default function Footer() {
  return (
    <footer>
      <section className="pre">
        <div className="wrap pre__grid">
          <div>
            <p className="partner">
              <small>YOUR PARTNER IN</small>
              <strong>
                COMPOUNDING
                <svg width="62" height="34" viewBox="0 0 62 34" aria-hidden="true">
                  <path d="M0 0h14l17 17-17 17H0l17-17z" fill="var(--red)" />
                  <path d="M28 0h14l17 17-17 17H28l17-17z" fill="currentColor" />
                </svg>
              </strong>
            </p>
            <div className="pre__contact">
              <a href={`mailto:${site.email}`}>
                <span className="ico">
                  <Icon name="mail" size={12} strokeWidth={2} />
                </span>
                {site.email}
              </a>
              <a href={`tel:${site.phoneLinks[0]}`}>
                <span className="ico">
                  <Icon name="phone" size={12} strokeWidth={2} />
                </span>
                {site.phones[0]}
              </a>
              <a href={`tel:${site.phoneLinks[1]}`}>
                <span className="ico">
                  <Icon name="phone" size={12} strokeWidth={2} />
                </span>
                {site.phones[1]}
              </a>
            </div>
          </div>
          <div className="pre__addr">
            <Icon name="pin" size={22} strokeWidth={2} />
            <div>
              <h4>Head Office &amp; Manufacturing Unit</h4>
              <p>
                Plot No. 72/6, Khasra No. 72/9/2/1,
                <br />
                Metro Pillar #485, Swarn Park, Mundka,
                <br />
                Rohtak Road, New Delhi - 110 041
              </p>
            </div>
          </div>
          <div className="pre__addr">
            <Icon name="globe" size={22} strokeWidth={2} />
            <div>
              <h4>Global Network</h4>
              <p>
                Spain, Dubai, Saudi Arabia, Venezuela, Iraq, Jordan, South Africa, Kenya, Nigeria, Nepal and
                Bangladesh.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="ftr">
        <div className="wrap ftr__grid">
          <div>
            <div className="ftr__logo">
              <Image src="/images/logo-white.png" alt="Xtreme Machines" fill sizes="190px" />
            </div>
            <FooterSubscribe />
            <p className="ftr__follow">Follow us on</p>
            <div className="ftr__social">
              <a href={site.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                <Icon name="facebook" size={20} />
              </a>
              <a href={site.youtube} target="_blank" rel="noopener noreferrer" aria-label="YouTube">
                <Icon name="youtube" size={20} />
              </a>
              <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
                <Icon name="whatsapp" size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4>Compounding Lines</h4>
            <ul>
              {lines.map((l) => (
                <li key={l.id}>
                  <Link href={`/masterbatch-compounding-line#${l.id}`}>{l.name.replace(" Compounding", "")}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4>Machinery</h4>
            <ul>
              <li><Link href="/machinery#dispersion-kneader">Dispersion Kneader</Link></li>
              <li><Link href="/machinery#single-shaft-shredder">Single Shaft Shredder</Link></li>
              <li><Link href="/machinery#die-face-cutter">Die Face Cutter</Link></li>
              <li><Link href="/masterbatch-compounding-line#specs">Machine Specs</Link></li>
            </ul>
          </div>

          <div>
            <h4>Industries</h4>
            <ul>
              <li><Link href="/#industries">Bio Polymer</Link></li>
              <li><Link href="/#industries">Bags &amp; Packaging</Link></li>
              <li><Link href="/#industries">PVC Cable Compounding</Link></li>
              <li><Link href="/#industries">Footwear &amp; Soles</Link></li>
              <li><Link href="/#industries">Pipe &amp; Tank Industries</Link></li>
              <li><Link href="/#industries">Injection Moulding</Link></li>
            </ul>
          </div>

          <div>
            <h4>About Us</h4>
            <ul>
              <li><Link href="/about-us">Our Story</Link></li>
              <li><Link href="/about-us#infrastructure">Infrastructure</Link></li>
              <li><Link href="/about-us#awards">Awards</Link></li>
              <li><Link href="/about-us#clients">Clients</Link></li>
              <li><Link href="/contact-us">Contact Us</Link></li>
            </ul>
            <div className="ftr__btns">
              <EnquireButton className="ftr__visit" product="Factory Visit" title="Book a Visit to our Factory">
                Book A Visit
              </EnquireButton>
              <EnquireButton className="ftr__quote" title="Request a Quote">
                Request Quote
              </EnquireButton>
            </div>
          </div>
        </div>
        <div className="ftr__bar">
          <div className="wrap">
            <span>XTREME MACHINES © 2026. All Rights Reserved.</span>
            <span>
              Powered &amp; Maintained by{" "}
              <a href="https://www.cybertricksmedia.com/" target="_blank" rel="noopener noreferrer">
                Bharat Bizmart
              </a>
            </span>
          </div>
        </div>
      </section>
    </footer>
  );
}
