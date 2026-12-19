import Image from "next/image";
import { kneaderGallery, kneaderPlastic, kneaderRubber, shredderGallery, xmdkImages, xmdkSpecs, xsssImages, xsssSpecs } from "@/lib/data";
import { EnquireButton } from "@/components/Enquiry";
import { FeatureSlider, Gallery, SpecTabs } from "@/components/client-ui";
import { CTable, EnquirySection, NavigateNext } from "@/components/ui";

export const metadata = {
  title: "Dispersion Kneader & Single Shaft Shredder",
  description:
    "Dispersion Kneader (Pneumatic/Hydraulic) 5–200 Ltrs and Single Shaft Shredder 100–2000 kg/hr with D2 alloy steel blades. Die Face Cutters in Air & Water. Manufactured by Xtreme Machines, New Delhi.",
};

/* XSSS table is attribute-by-model; turn it into model rows for the spec tabs */
const xsssByModel = {
  head: ["Model", ...xsssSpecs.rows.map((r) => r[0])],
  rows: xsssSpecs.head.slice(1).map((model, c) => [model, ...xsssSpecs.rows.map((r) => r[c + 1])]),
};

const kneaderSlides = [
  { title: "Counter-Rotating Rotors", img: "/images/dispersion_gallery9.webp", text: "A pair of counter-rotating rotors creates high shear forces that break down aggregates and evenly distribute fillers like carbon black, oils and other additives." },
  { title: "Hydraulic Tilting 120°–140°", img: "/images/dispersion_gallery7.webp", text: "The mixing chamber tilts hydraulically for fast, complete discharge of every batch." },
  { title: "Precise Temperature Control", img: "/images/dispersion_gallery1.webp", text: "Automatic temperature control maintains optimal processing temperatures to prevent material degradation." },
  { title: "Built for Continuous Duty", img: "/images/dispersion_gallery6.webp", text: "Robust construction handles high torque and continuous operation with long-lasting performance and minimal maintenance." },
  { title: "Customizable Capacities", img: "/images/dispersion_gallery4.webp", text: "Mixing capacities from 5 to 200 Ltrs, with adjustable rotor speed and variable load capacities for every production need." },
];

const shredderSlides = [
  { title: "Versatility", img: "/images/single_shift_img1.webp", text: "Tears through a wide range of materials — plastic, timber, paper, metal and more — suitable for recycling, manufacturing and waste industries." },
  { title: "D2 Alloy Steel Blades", img: "/images/single_shift_img5.webp", text: "Blades of high-grade Alloy Steel D2 provide exceptional cutting strength — capable of handling 600–800 tons per blade set." },
  { title: "Energy Efficiency", img: "/images/single_shift_img2.webp", text: "Relying on a single rotating shaft, it consumes less energy than machines that need multiple shafts or motors." },
  { title: "Uniform Output Size", img: "/images/single_shift_img7.webp", text: "Powerful torque and an optimised rotor ensure uniform shredding, higher throughput and better material recovery." },
  { title: "Easy Maintenance", img: "/images/single_shift_img6.webp", text: "A simple but powerful design with fewer components that need regular upkeep — reducing downtime and operating cost." },
];

const shredderApps = [
  { title: "Recycling", img: "/images/single_shift_img1.webp" },
  { title: "Waste Management", img: "/images/single_shift_img7.webp" },
  { title: "Scrap Processing", img: "/images/single_shift_img4.webp" },
  { title: "Lumps & Rigid Plastic", img: "/images/single_shift_img2.webp" },
];

export default function MachineryPage() {
  return (
    <>
      {/* ===== HERO (two machines on the showroom floor) ===== */}
      <section className="phero">
        <div className="phero__floor" />
        <h1 className="phero__t">
          <b>Processing</b> Machinery
        </h1>
        <p className="phero__s">Dispersion Kneaders · Single Shaft Shredders · Die Face Cutters</p>
        <div className="phero__duo">
          <div>
            <div className="phero__img is-cut">
              <Image src="/images/h-kneader.webp" alt="Xtreme Dispersion Kneader" fill preload sizes="(max-width: 760px) 92vw, 540px" />
            </div>
            <h3>Dispersion Kneader</h3>
            <div className="btns">
              <EnquireButton product="Dispersion Kneader" title="Enquire: Dispersion Kneader" />
              <a href="#dispersion-kneader" className="b-learn">
                View Product
              </a>
            </div>
          </div>
          <div>
            <div className="phero__img is-cut">
              <Image src="/images/h-shredder.webp" alt="Xtreme Single Shaft Shredder" fill preload sizes="(max-width: 760px) 92vw, 540px" />
            </div>
            <h3>Single Shaft Shredder</h3>
            <div className="btns">
              <EnquireButton product="Single Shaft Shredder" title="Enquire: Single Shaft Shredder" />
              <a href="#single-shaft-shredder" className="b-learn">
                View Product
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ===== DISPERSION KNEADER ===== */}
      <section className="dark" id="dispersion-kneader">
        <div className="wrap">
          <h2 className="t-big t-center reveal">Dispersion Kneader</h2>
          <p className="t-center reveal" style={{ marginTop: 6, color: "#ccc" }}>
            Pneumatic / Hydraulic · 5 to 200 Ltrs
          </p>
          <div className="ov" style={{ marginTop: 40 }}>
            <div className="ov__txt reveal">
              <p>
                Our Dispersion Kneader is specially designed for the efficient dispersion and uniform mixing of a wide
                range of materials, including Reclaim Rubber, Natural and Synthetic Rubber, EVA, and various engineering
                plastics.
              </p>
              <p>
                It ensures consistent material quality by thoroughly blending raw materials, fillers and additives while
                maintaining optimal processing temperatures to prevent degradation. Its versatile design makes it ideal
                for rubber and plastic compounding, reclaimed rubber processing and high-performance compounds for
                automotive, footwear and industrial applications.
              </p>
              <div className="btns btns--left" style={{ marginTop: 30 }}>
                <EnquireButton className="b-solid" product="Dispersion Kneader" title="Request Brochure: Dispersion Kneader">
                  Request Brochure
                </EnquireButton>
              </div>
            </div>
            <div className="ov__img reveal">
              <Image src="/images/disperdion-kneader_image.webp" alt="Dispersion Kneader" fill sizes="(max-width: 860px) 100vw, 50vw" />
            </div>
          </div>
          <FeatureSlider items={kneaderSlides} />
        </div>
      </section>

      <section className="specs">
        <div className="wrap">
          <h2 className="t-big t-center reveal">Machine Specs</h2>
          <SpecTabs table={xmdkSpecs} images={xmdkImages} cut />
          <CTable data={xmdkSpecs} />
        </div>
      </section>

      <section className="sec sec--grey">
        <div className="wrap">
          <h2 className="t-big t-center reveal">Applications</h2>
          <div className="gcards" style={{ gridTemplateColumns: "1fr 1fr", width: "100%" }}>
            <div className="gcard reveal">
              <h3>Plastic Industries</h3>
              <ul style={{ margin: "14px 0 0", paddingLeft: 18, fontSize: 15, lineHeight: 1.8 }}>
                {kneaderPlastic.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
            <div className="gcard reveal">
              <h3>Rubber Industries</h3>
              <ul style={{ margin: "14px 0 0", paddingLeft: 18, fontSize: 15, lineHeight: 1.8 }}>
                {kneaderRubber.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
          </div>
          <div style={{ marginTop: 50 }}>
            <Gallery images={kneaderGallery} alt="Dispersion Kneader" cols={3} />
          </div>
        </div>
      </section>

      {/* ===== SINGLE SHAFT SHREDDER ===== */}
      <section className="dark" id="single-shaft-shredder">
        <div className="wrap">
          <h2 className="t-big t-center reveal">Single Shaft Shredder</h2>
          <p className="t-center reveal" style={{ marginTop: 6, color: "#ccc" }}>
            Lumps Shredder · 100 to 2000 Kg/Hr
          </p>
          <div className="ov" style={{ marginTop: 40 }}>
            <div className="ov__txt reveal">
              <p>
                A Single Shaft Shredder is the smarter choice for efficient waste management and recycling. Designed to
                shred materials like PP, PC, HDPE, Nylon, LLDPE and PET in the form of lumps or any other hard and rigid
                plastic waste, it ensures consistent output size and high throughput.
              </p>
              <p>
                Its blades are specially made of high-grade Alloy Steel D2, providing exceptional cutting strength and
                long-lasting performance — capable of handling 600–800 tons per blade set. This reduces maintenance costs
                and increases operational efficiency.
              </p>
              <div className="btns btns--left" style={{ marginTop: 30 }}>
                <EnquireButton className="b-solid" product="Single Shaft Shredder" title="Request Brochure: Single Shaft Shredder">
                  Request Brochure
                </EnquireButton>
              </div>
            </div>
            <div className="ov__img reveal">
              <Image src="/images/single_shift_img.webp" alt="Single Shaft Shredder" fill sizes="(max-width: 860px) 100vw, 50vw" />
            </div>
          </div>
          <FeatureSlider items={shredderSlides} />
        </div>
      </section>

      <section className="specs">
        <div className="wrap">
          <h2 className="t-big t-center reveal">Machine Specs</h2>
          <SpecTabs table={xsssByModel} images={xsssImages} cut />
          <CTable data={xsssSpecs} rowHead />
        </div>
      </section>

      <section className="addf" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <h2 className="t-big t-center reveal" style={{ marginBottom: 40 }}>
            Applications of Single Shaft Shredder
          </h2>
          <div className="addf__grid">
            {shredderApps.map((f) => (
              <div key={f.title} className="addf__it reveal">
                <div className="addf__img">
                  <Image src={f.img} alt={f.title} fill sizes="(max-width: 860px) 50vw, 25vw" />
                </div>
                <h3>{f.title}</h3>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 50 }}>
            <Gallery images={shredderGallery} alt="Single Shaft Shredder" />
          </div>
        </div>
      </section>

      {/* ===== DIE FACE CUTTER ===== */}
      <section className="built sec--grey" id="die-face-cutter">
        <div className="wrap built__grid">
          <div className="reveal">
            <h2>Die Face Cutter — Air &amp; Water</h2>
            <p>
              The die face cutter is the final stage of every Xtreme pelletizing line, cutting the melt into uniform
              granules right at the die. Smaller XMPL models use an Air Cutter, while higher capacity lines use Under
              Water cutting.
            </p>
            <p>
              We also provide the Die Face Cutter separately in Air &amp; Water on demand — ideal for upgrading an existing
              extruder for filler or masterbatch production.
            </p>
            <div className="btns btns--left">
              <EnquireButton className="b-solid" product="Die Face Cutter (Air / Water)" title="Enquire: Die Face Cutter" />
              <EnquireButton className="b-solid b-black" product="Factory Visit" title="Book a Visit to our Factory">
                Book A Visit
              </EnquireButton>
            </div>
          </div>
          <div className="built__img reveal">
            <Image src="/images/mission3.webp" alt="Pelletizing line with die face cutter" fill sizes="(max-width: 860px) 100vw, 50vw" />
          </div>
        </div>
      </section>

      <EnquirySection product="Dispersion Kneader" />
      <NavigateNext items={["masterbatch", "about", "awards", "contact"]} />
    </>
  );
}
