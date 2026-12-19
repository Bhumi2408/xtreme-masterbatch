import { site } from "@/lib/data";
import { EnquiryForm } from "@/components/Enquiry";
import { NavigateNext } from "@/components/ui";

export const metadata = {
  title: "Contact Us",
  description:
    "Contact Xtreme Machines, Mundka, New Delhi for Masterbatch Compounding Lines, Dispersion Kneaders and Single Shaft Shredders. Call +91 981-032-2070 or email info@xtrememachines.in.",
};

export default function ContactPage() {
  return (
    <>
      <section className="cpage enq">
        <div className="wrap">
          <h1 className="cpage__h reveal">Contact Us</h1>
          <p className="cpage__q reveal">Have A Question About Our Products Or Services?</p>
          <h2 className="cpage__t reveal">Submit Your Enquiry</h2>
          <p className="cpage__p reveal">
            Our team of experts is here to assist you. Fill out our quick enquiry form and let us know how we can help you
            achieve progress.
          </p>
          <EnquiryForm />
        </div>
      </section>

      <section className="sec sec--grey">
        <div className="wrap">
          <h2 className="t-big t-center reveal">For Sales And Service Support</h2>
          <div className="cinfo reveal">
            <div>
              <h4>Sales &amp; Service</h4>
              {site.phones.map((p, i) => (
                <a key={p} href={`tel:${site.phoneLinks[i]}`}>
                  {p}
                </a>
              ))}
              <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer">
                WhatsApp Us
              </a>
            </div>
            <div>
              <h4>Email</h4>
              <a href={`mailto:${site.email}`}>{site.email}</a>
              <h4 style={{ marginTop: 18 }}>Follow Us</h4>
              <a href={site.facebook} target="_blank" rel="noopener noreferrer">
                Facebook
              </a>
              <a href={site.youtube} target="_blank" rel="noopener noreferrer">
                YouTube
              </a>
            </div>
            <div>
              <h4>Head Office &amp; Factory</h4>
              <p>{site.address}</p>
            </div>
          </div>
        </div>
      </section>

      <iframe
        className="map"
        title="Xtreme Machines location map"
        src={`https://maps.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&z=15&output=embed`}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />

      <NavigateNext items={["masterbatch", "machinery", "about", "awards"]} />
    </>
  );
}
