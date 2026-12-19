import Image from "next/image";
import { applications, lines, missionGallery, xmplImages, xmplSpecs } from "@/lib/data";
import { EnquireButton } from "@/components/Enquiry";
import { Carousel, FeatureSlider, Gallery, SpecTabs } from "@/components/client-ui";
import { CTable, EnquirySection, NavigateNext } from "@/components/ui";
import Icon from "@/components/Icon";

export const metadata = {
  title: "Filler & Masterbatch Compounding Line (25–1200 Kg/Hr)",
  description:
    "Kneader based Filler & Masterbatch Compounding Line for Calcium, Talc and Sodium fillers in PP, PE, LLDPE, PVC, TPR, EVA, PBAT, PLA and PBS. XMPL series 25–1200 kg/hr with air or under water die face cutter.",
};

const stages = [
  {
    title: "Dispersion Kneader",
    img: "/images/disperdion-kneader_image.webp",
    text: "Polymer, filler and pigment are batch-mixed in the kneader under high shear forces from counter-rotating rotors, with precise temperature control for uniform dispersion.",
  },
  {
    title: "Feeding Conveyor",
    img: "/images/mission2.webp",
    text: "The hydraulically tilted kneader discharges the hot compound onto the conveyor, which carries it straight into the extruder hopper.",
  },
  {
    title: "Taper Twin Screw Extruder",
    img: "/images/mission4.webp",
    text: "A taper twin screw force feeder with AC variable drive and 4 / 6 point PID temperature control pushes the melt through the die.",
  },
  {
    title: "Die Face Cutter",
    img: "/images/mission1.webp",
    text: "Uniform granules are cut right at the die face — Air Cutter on smaller models and Under Water cutting on higher capacity lines.",
  },
  {
    title: "Cyclone Cooling & Silo",
    img: "/images/mission6.webp",
    text: "Granules are air-conveyed through stainless steel cyclones, cooled and collected, ready for packing.",
  },
];

const features = [
  { title: "Kneader Based Batch Mixing", img: "/images/dispersion_gallery3.webp" },
  { title: "Taper Twin Screw Force Feeder", img: "/images/mission7.webp" },
  { title: "Air / Under Water Die Face Cutter", img: "/images/mission8.webp" },
  { title: "SS Cyclones & Collection Silo", img: "/images/mission11.webp" },
];

export default function MasterbatchPage() {
  return (
    <>
      {/* ===== HERO ===== */}
      <section className="phero">
        <div className="phero__floor" />
        <h1 className="phero__t">
          <b>Masterbatch</b> Compounding Line
        </h1>
        <p className="phero__s">Kneader Based Filler &amp; Masterbatch Pelletizing Lines · 25 – 1200 Kg/Hr</p>
        <div className="phero__img phero__img--cut">
          <Image src="/images/m-xmpl.webp" alt="Xtreme kneader based filler & masterbatch compounding line" fill preload sizes="(max-width: 760px) 92vw, 900px" />
        </div>
        <div className="btns">
          <EnquireButton product="Filler Masterbatch Compounding Line" title="Enquire: Masterbatch Compounding Line" />
          <a href="#specs" className="b-learn">
            View Specs
          </a>
        </div>
      </section>

      {/* ===== MACHINE OVERVIEW (dark) ===== */}
      <section className="dark">
        <div className="wrap">
          <h2 className="t-big t-center reveal">Machine Overview</h2>
          <div className="ov" style={{ marginTop: 40 }}>
            <div className="ov__txt reveal">
              <p>
                A kneader-based pelletizing line is an advanced solution designed to deliver high-quality, uniform and
                efficient compounding results for a wide range of polymers and filler masterbatches.
              </p>
              <p>
                These systems are particularly suitable for Pelletizing Lines or Compounding Lines for Calcium, Talc and
                Sodium-based Filler &amp; Masterbatches used in polymers like PP, PE, LLDPE, PVC, TPR, EVA, and even
                bio-polymers such as PBAT, PLA and PBS.
              </p>
              <p>
                Capacities available: 25, 50, 100, 150, 200, 350, 700 and 1200 Kg/Hr. We also provide the Die Face Cutter
                separately in Air &amp; Water on demand.
              </p>
              <div className="btns btns--left" style={{ marginTop: 30 }}>
                <EnquireButton className="b-solid" product="Filler Masterbatch Compounding Line" title="Request Brochure & Quote">
                  Request Brochure
                </EnquireButton>
              </div>
            </div>
            <div className="ov__img reveal">
              <Image src="/images/expertise_img4.webp" alt="Filler masterbatch machine" fill sizes="(max-width: 860px) 100vw, 50vw" />
            </div>
          </div>
          <FeatureSlider items={stages} />
        </div>
      </section>

      {/* ===== ADDITIONAL FEATURES ===== */}
      <section className="addf">
        <div className="wrap">
          <h2 className="t-big t-center reveal" style={{ marginBottom: 40 }}>
            Additional Features
          </h2>
          <div className="addf__grid">
            {features.map((f) => (
              <div key={f.title} className="addf__it reveal">
                <div className="addf__img">
                  <Image src={f.img} alt={f.title} fill sizes="(max-width: 860px) 50vw, 25vw" />
                </div>
                <h3>{f.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== MACHINE SPECS ===== */}
      <section className="specs" id="specs">
        <div className="wrap">
          <h2 className="t-big t-center reveal">Machine Specs</h2>
          <SpecTabs table={xmplSpecs} images={xmplImages} cut />
          <div className="btns" style={{ marginTop: 50 }}>
            <EnquireButton className="b-solid" product="Factory Visit" title="Book a Visit to our Factory">
              Book a Visit to Our Factory
            </EnquireButton>
          </div>
          <CTable data={xmplSpecs} />
        </div>
      </section>

      {/* ===== APPLICATIONS ===== */}
      <section className="apps" id="applications">
        <div className="wrap">
          <h2 className="t-big t-center reveal" style={{ marginBottom: 40 }}>
            Products made with our Masterbatch Lines
          </h2>
          <Carousel cols={4} bare>
            {applications.map((a) => (
              <div key={a.name} className="apps__it">
                <div className="apps__box">
                  <Icon name={a.icon} strokeWidth={1.2} />
                </div>
                <h3>{a.name}</h3>
              </div>
            ))}
          </Carousel>
        </div>
      </section>

      {/* ===== COMPOUNDING LINES (dark architecture rows) ===== */}
      <section className="arch" id="lines">
        <div className="wrap">
          <h2 className="t-big t-center t-light reveal" style={{ marginBottom: 40 }}>
            Compounding Line Range
          </h2>
          {lines.map((l) => (
            <div key={l.id} id={l.id} className="arch__row reveal">
              <div className={l.cut ? "arch__img arch__img--cut" : "arch__img"}>
                <Image src={l.cut || l.img} alt={l.name} fill sizes="(max-width: 860px) 100vw, 50vw" />
              </div>
              <div className="arch__txt">
                <h3>{l.name}</h3>
                <p>{l.text}</p>
                <div className="btns btns--left" style={{ marginTop: 22 }}>
                  <EnquireButton className="b-solid" product={l.name} title={`Enquire: ${l.name}`} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ===== BUILT FOR ===== */}
      <section className="built">
        <div className="wrap built__grid">
          <div className="reveal">
            <h2>Built for Filler &amp; Masterbatch</h2>
            <p>
              Xtreme Machines is a leading manufacturer of advanced compounding lines for a big range of industries. Our
              machines are designed to deliver superior performance, efficiency and reliability, helping businesses
              achieve higher productivity with minimum downtime.
            </p>
            <p>
              Whether you are looking for PVC compounding solutions or specialised machines for bio-based polymers,
              Xtreme Machines has the right technology for you — engineered, manufactured and tested in-house in New
              Delhi.
            </p>
            <div className="btns btns--left">
              <EnquireButton className="b-solid" product="Filler Masterbatch Compounding Line" title="Enquire: Masterbatch Compounding Line" />
              <EnquireButton className="b-solid b-black" product="Factory Visit" title="Book a Visit to our Factory">
                Book A Visit
              </EnquireButton>
            </div>
          </div>
          <div className="built__img reveal">
            <Image src="/images/expertise_img3.webp" alt="Xtreme masterbatch line in factory" fill sizes="(max-width: 860px) 100vw, 50vw" />
          </div>
        </div>
      </section>

      {/* ===== INSTALLATIONS ===== */}
      <section className="sec sec--grey">
        <div className="wrap">
          <h2 className="t-big t-center reveal" style={{ marginBottom: 40 }}>
            Lines Installed by Xtreme Machines
          </h2>
          <Gallery images={missionGallery} alt="Masterbatch compounding line" />
        </div>
      </section>

      <EnquirySection product="Filler Masterbatch Compounding Line" />
      <NavigateNext items={["about", "machinery", "awards", "contact"]} />
    </>
  );
}
