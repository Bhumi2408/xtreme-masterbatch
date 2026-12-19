export const site = {
  name: "Xtreme Machines",
  tagline: "Compounding Lines for Filler & Masterbatches",
  phones: ["+91 981-032-2070", "+91 987-330-0087"],
  phoneLinks: ["+919810322070", "+919873300087"],
  email: "info@xtrememachines.in",
  whatsapp: "919810322070",
  address:
    "Plot No. 72/6, Khasra No. 72/9/2/1, Metro Pillar #485, Swarn Park, Mundka, Rohtak Road, New Delhi 110 041 (India)",
  mapQuery: "Swarn Park, Mundka, Rohtak Road, New Delhi 110041",
  facebook: "https://www.facebook.com/people/Xtreme-Machines/61561599418906/",
  youtube: "https://www.youtube.com/@xtrememachines134",
};

export const nav = [
  {
    href: "/about-us",
    label: "About Us",
    children: [
      { href: "/about-us", label: "About Xtreme Machines" },
      { href: "/about-us#infrastructure", label: "Infrastructure" },
      { href: "/about-us#awards", label: "Achievements & Awards" },
      { href: "/about-us#clients", label: "Our Clients" },
    ],
  },
  {
    href: "/masterbatch-compounding-line",
    label: "Masterbatch Line",
    children: [
      { href: "/masterbatch-compounding-line", label: "Filler & Masterbatch Line" },
      { href: "/masterbatch-compounding-line#lines", label: "PVC Compounding Line" },
      { href: "/masterbatch-compounding-line#lines", label: "Corn Starch & Bio Polymer" },
      { href: "/masterbatch-compounding-line#lines", label: "EVA / TPR / PE Lines" },
      { href: "/masterbatch-compounding-line#specs", label: "Machine Specs" },
    ],
  },
  {
    href: "/machinery",
    label: "Machinery",
    children: [
      { href: "/machinery#dispersion-kneader", label: "Dispersion Kneader" },
      { href: "/machinery#single-shaft-shredder", label: "Single Shaft Shredder" },
      { href: "/machinery#die-face-cutter", label: "Die Face Cutter" },
    ],
  },
  { href: "/#industries", label: "Industries" },
  { href: "/contact-us", label: "Contact Us" },
];

export const polymers = ["LLDPE", "LDPE", "HDPE", "PP", "PE", "PVC", "TPR", "EVA", "PBAT", "PLA", "PBS", "Corn Starch"];

export const fillers = ["Calcium Carbonate", "Talc", "Sodium Based"];

export const capacities = [25, 50, 100, 150, 200, 350, 700, 1200];

/* Compounding line variants (from xtrememachines.in home page) */
export const lines = [
  {
    id: "filler-masterbatch-line",
    name: "Filler Masterbatch Compounding Line",
    short: "Calcium, Talc & Sodium filler masterbatch",
    img: "/images/expertise_img4.webp",
    cut: "/images/m-filler.webp",
    text: "A kneader-based pelletizing line that delivers high-quality, uniform and efficient compounding for Calcium, Talc and Sodium based filler masterbatches used in PP, PE, LLDPE, PVC, TPR, EVA and bio-polymers such as PBAT, PLA and PBS.",
  },
  {
    id: "pvc-compounding-line",
    name: "PVC Compounding Line",
    short: "Cables, pipes & profiles",
    img: "/images/mission4.webp",
    cut: "/images/m-pvc.webp",
    text: "Designed for the most demanding production environments, our PVC Compounding Line ensures precise mixing and compounding of PVC materials with consistent quality. Ideal for cables, pipes and profiles, with automatic temperature control and high-torque mixing for enhanced efficiency.",
  },
  {
    id: "corn-starch-compounding-line",
    name: "Corn Starch Compounding Line",
    short: "Biodegradable plastics",
    img: "/images/mission6.webp",
    cut: "/images/m-corn.webp",
    text: "Corn starch is a key ingredient in bio-based polymers and biodegradable plastics. Our line blends corn starch with additives to produce green materials that break down more easily in the environment — a promising alternative to traditional plastics.",
  },
  {
    id: "bio-polymer-filler-compounding",
    name: "Bio Polymer Filler Compounding Machine",
    short: "PLA, PBAT & bio-based resins",
    img: "/images/mission10.webp",
    cut: "/images/m-bio.webp",
    text: "Built for biodegradable materials like PLA, PBAT and other bio-based resins, this machine integrates the latest technology for precise compounding — helping manufacturers achieve high-quality production while adhering to environmental regulations.",
  },
  {
    id: "eva-filler-compounding-line",
    name: "EVA Filler Compounding Line",
    short: "Shoe soles, foam & adhesives",
    img: "/images/mission5.webp",
    cut: "/images/m-eva.webp",
    text: "Tailored for compounding ethylene vinyl acetate (EVA) resins used in shoe soles, foam products and adhesives. Excellent dispersion and consistency, advanced control systems and energy-efficient operation that minimises waste.",
  },
  {
    id: "tpr-filler-compounding-line",
    name: "TPR Filler Compounding Line",
    short: "Footwear, automotive & tubing",
    img: "/images/mission2.webp",
    cut: "/images/m-tpr.webp",
    text: "Engineered for thermoplastic rubber (TPR), ensuring optimal mixing and dispersion of fillers and additives. Ideal for footwear, automotive parts and flexible tubing — delivering superior flexibility, durability and performance.",
  },
  {
    id: "pe-filler-compounding-line",
    name: "PE Filler Compounding Line",
    short: "Packaging, construction & consumer goods",
    img: "/images/mission11.webp",
    cut: "/images/m-pe.webp",
    text: "Specifically designed for polyethylene (PE) with precise mixing and consistent quality for packaging, construction and consumer goods. Energy efficient and able to handle large production volumes while reducing operational costs.",
  },
  {
    id: "zhfr-cable-filler-machine",
    name: "ZHFR Cable Filler Machine",
    short: "Zero halogen flame retardant cables",
    img: "/images/mission3.webp",
    cut: "/images/m-zhfr.webp",
    text: "Designed for zero halogen flame retardant (ZHFR) cable applications. Precise control over the compounding process meets stringent safety and environmental regulations, resulting in superior flame resistance and durability.",
  },
];

export const applications = [
  { name: "Bio Polymer", icon: "leaf" },
  { name: "Non Woven Bags", icon: "bag" },
  { name: "Carry Bags", icon: "bag" },
  { name: "Woven Sack Bags", icon: "sack" },
  { name: "Garbage Bags", icon: "bin" },
  { name: "Tarpaulins", icon: "tarp" },
  { name: "Engineering Plastics", icon: "gear" },
  { name: "PVC Cable Compounding", icon: "cable" },
  { name: "PVC Footwear & Soles", icon: "shoe" },
  { name: "Pipe Industries", icon: "pipe" },
  { name: "Tank Industries", icon: "tank" },
  { name: "Injection Moulding", icon: "mould" },
];

export const processSteps = [
  { title: "Dispersion Kneader", text: "Polymer, filler and pigment are batch-mixed under high shear with precise temperature control." },
  { title: "Feeding Conveyor", text: "The hot kneaded dough is tilted out and carried to the extruder hopper by the conveyor." },
  { title: "Taper Twin Screw Extruder", text: "Force feeding by the taper twin screw with AC variable drive and 4/6 point PID heating." },
  { title: "Die Face Cutter", text: "Uniform granules are cut at the die face — Air cutter or Under Water as per the model." },
  { title: "Cyclone Cooling & Silo", text: "Granules are air-conveyed through cyclones, cooled and collected ready for packing." },
];

export const xmplSpecs = {
  head: ["Model", "Kneader Capacity", "Screw Dia.", "L/D Ratio", "Main Motor", "Taper Twin Screw Motor", "Die Face Cutter", "Temperature Control", "Total HP", "Space Req. (mts.)", "Production Kg/Hr"],
  rows: [
    ["XMPL-25", "5 Ltrs", "45mm", "20/1", "5HP", "3 HP AC Variable", "Air Cutter", "4 Point PID", "20HP", "1.5 x 3.0", "25-50"],
    ["XMPL-70", "15 Ltrs", "60mm", "20/1", "10HP", "5 HP AC Variable", "Air Cutter", "4 Point PID", "50HP", "2 x 4.5", "60-100"],
    ["XMPL-100", "25 Ltrs", "75mm", "20/1", "20HP", "7.5 HP AC Variable", "Under Water", "4 Point PID", "75HP", "2.5 x 7", "80-150"],
    ["XMPL-150", "35 Ltrs", "90mm", "20/1", "25HP", "7.5 HP AC Variable", "Under Water", "4 Point PID", "100HP", "3 x 9", "120-200"],
    ["XMPL-300", "55 Ltrs", "100mm", "20/1", "30HP", "10 HP AC Variable", "Under Water", "4 Point PID", "140HP", "4 x 10", "170-300"],
    ["XMPL-350", "75 Ltrs", "110mm", "20/1", "30HP", "15 HP AC Variable", "Under Water", "4 Point PID", "160HP", "4 x 10", "225-350"],
    ["XMPL-450", "100 Ltrs", "120mm", "20/1", "40HP", "20 HP AC Variable", "Under Water", "4 Point PID", "200HP", "4.5 x 12", "300-500"],
    ["XMPL-700", "125 Ltrs", "140mm", "20/1", "50HP", "25 HP AC Variable", "Under Water", "4 Point PID", "260HP", "4.5 x 15", "350-750"],
    ["XMPL-900", "150 Ltrs", "150mm", "20/1", "60HP", "30 HP AC Variable", "Under Water", "6 Point PID", "300HP", "5.5 x 16", "600-900"],
    ["XMPL-1200", "200 Ltrs", "170mm", "20/1", "75HP", "40 HP AC Variable", "Under Water", "6 Point PID", "360HP", "5.5 x 25", "700-1200"],
  ],
};

// Transparent machine image for each XMPL model, same order as xmplSpecs.rows
export const xmplImages = xmplSpecs.rows.map((r) => `/images/spec-xmpl-${r[0].split("-")[1]}.webp`);

export const xmdkSpecs = {
  head: ["Model", "Mixing Capacity", "Power Required", "Tilting Type / Cylinder", "Tilting Angle", "Hyd. Power Pack", "Temperature Control", "Space Req. (mts.)"],
  rows: [
    ["XMDK-5", "5 Ltrs", "10 HP", "Hydraulic", "120°-140°", "2 HP", "Automatic", "0.75 x 1.25"],
    ["XMDK-15", "15 Ltrs", "20 HP", "Hydraulic", "120°-140°", "2 HP", "Automatic", "1.25 x 2"],
    ["XMDK-25", "25 Ltrs", "40 HP", "Hydraulic", "120°-140°", "3 HP", "Automatic", "1.2 x 2"],
    ["XMDK-35", "35 Ltrs", "60 HP", "Hydraulic", "120°-140°", "5 HP", "Automatic", "1.2 x 2"],
    ["XMDK-55", "55 Ltrs", "75 HP", "Hydraulic", "120°-140°", "5 HP", "Automatic", "1.5 x 2.5"],
    ["XMDK-75", "75 Ltrs", "100 HP", "Hydraulic", "120°-140°", "5 HP", "Automatic", "1.8 x 2.8"],
    ["XMDK-100", "100 Ltrs", "125 HP", "Hydraulic", "120°-140°", "7.5 HP", "Automatic", "2 x 3"],
    ["XMDK-125", "125 Ltrs", "150 HP", "Hydraulic", "120°-140°", "10 HP", "Automatic", "2 x 3.3"],
    ["XMDK-150", "150 Ltrs", "180 HP", "Hydraulic", "120°-140°", "12.5 HP", "Automatic", "2.3 x 3.3"],
    ["XMDK-200", "200 Ltrs", "270 HP", "Hydraulic", "120°-140°", "15 HP", "Automatic", "3 x 3.5"],
  ],
};

// Transparent machine image for each XMDK model, same order as xmdkSpecs.rows
export const xmdkImages = xmdkSpecs.rows.map((r) => `/images/spec-xmdk-${r[0].split("-")[1]}.webp`);

export const xsssSpecs = {
  head: ["Type", "XSSS600", "XSSS850", "XSSS1200", "XSSS1500", "XSSS1800"],
  rows: [
    ["Feed Opening (mm)", "600 x 700", "850 x 1500", "1200 x 1600", "1500 x 1600", "1800 x 1700"],
    ["Rotor Diameter (mm)", "310", "390", "456", "456", "490"],
    ["Rotor Speed (RPM)", "74 - 100", "74 - 100", "74 - 100", "74 - 100", "74 - 100"],
    ["Drive Capacity (kW)", "15", "37", "55", "75", "110"],
    ["Screen Size (mm)", "25 - 50", "20 - 100", "40 - 100", "40 - 100", "40 - 100"],
    ["Ram Feed Drive (kW)", "1.5", "3.5", "5.5", "5.5", "7.5"],
    ["Space Required (mm)", "1500 x 1500", "1800 x 2000", "2000 x 2500", "2000 x 3000", "2000 x 3500"],
    ["Weight (kg)", "3000", "4500", "6500", "8000", "11000"],
    ["Electrical Panel", "Independent", "Independent", "Independent", "Independent", "Independent"],
    ["Motors (Make)", "ABB / CG / Siemens", "ABB / CG / Siemens", "ABB / CG / Siemens", "ABB / CG / Siemens", "ABB / CG / Siemens"],
  ],
};

// Transparent spec-tab image per XSSS model (same order as xsssSpecs.head).
// XSSS1200 reuses the shredder cut-out from the "Other Range" section.
const xsssImageFor = {
  XSSS600: "/images/spec-xsss-600.webp",
  XSSS850: "/images/spec-xsss-850.webp",
  XSSS1200: "/images/r-shredder.webp",
  XSSS1500: "/images/spec-xsss-1500.webp",
  XSSS1800: "/images/spec-xsss-1800.webp",
};
export const xsssImages = xsssSpecs.head.slice(1).map((model) => xsssImageFor[model]);

export const kneaderPlastic = [
  "PP / EVA / PVC / TPR / Foam & Sandal",
  "PVC Artificial Leather",
  "PVC Floor Tile",
  "PVC Sheet",
  "Automobile PVC Accessories",
  "PE for Cable Industries",
  "HIPS / ABS",
  "Compounding & Masterbatches",
  "PVC / EVA Toys",
  "LDPE / LLDPE / HDPE",
  "Battery & Plastic Blends",
  "Reclaim Plastic",
  "Pencil Industry",
];

export const kneaderRubber = [
  "Rubber Sole, Heel & Pad for Shoes",
  "Rubber Sponge & Rubber Sandal",
  "Tyre & Tube for Bicycle, Motorcycle & Automobile",
  "Rain Boot, Rain Coat & Rubber Boot",
  "Automobile Rubber Accessories",
  "Marine Fenders",
  "V Belt & Conveyor Belt",
  "Sports Ball & Balloons",
  "Printer Roller & Rice Roller",
  "O Ring and Oil Seal",
  "Milk Nipple & Rubber Toys",
  "Reclaim Rubber, etc.",
];

export const countries = ["Spain", "Dubai", "Saudi Arabia", "Venezuela", "Iraq", "Jordan", "South Africa", "Kenya", "Nigeria", "Nepal", "Bangladesh"];

export const usp = [
  { title: "Experienced R&D Department", text: "A diligent R&D team carries out regular market research and analysis to keep every machine up to date.", icon: "flask" },
  { title: "Good Financial Position & TQM", text: "Total Quality Management backed by a stable, long-standing business since 1982.", icon: "shield" },
  { title: "Large Product Line", text: "Compounding lines, dispersion kneaders, single shaft shredders and die face cutters — all under one roof.", icon: "grid" },
  { title: "Large Production Capacity", text: "In-house manufacturing unit outfitted with cutting-edge technology and advanced machinery.", icon: "factory" },
  { title: "Customized Solutions", text: "Capacities, cutters and configurations engineered to your polymer, filler and output needs.", icon: "tune" },
  { title: "Services After Sales", text: "Installation support, spares and service so your line keeps running with minimum downtime.", icon: "wrench" },
];

export const quality = [
  { title: "Stringent Quality Control", text: "Rigorous quality control at every stage of production — from raw material inspection to final product testing — so only products meeting the highest standards are released." },
  { title: "Continuous Improvement Culture", text: "Employees are encouraged to identify areas for enhancement and implement corrective actions, constantly refining processes to stay ahead of industry benchmarks." },
  { title: "Customer Feedback Integration", text: "Customer feedback is systematically collected and analysed, and those insights are built into our quality management so products meet or exceed expectations." },
  { title: "Supplier Quality Assurance", text: "We work closely with suppliers to ensure the quality of raw materials and components. Only trusted suppliers who consistently meet our standards are retained." },
  { title: "Regulatory Compliance", text: "We adhere to all relevant regulatory requirements and industry standards for engineering machines, proactively updating processes as regulations change." },
];

export const awards = [
  { img: "/images/award1.webp", title: "MSME Times Excellence Awards 2023" },
  { img: "/images/award7.webp", title: "Plastindia 2003" },
  { img: "/images/award3.webp", title: "Plexpo India 2010" },
  { img: "/images/award8.webp", title: "Vibrant Plexpo 2013" },
  { img: "/images/award6.webp", title: "Plastasia 2017" },
  { img: "/images/award4.webp", title: "Asia Rubber Expo" },
  { img: "/images/award5.webp", title: "Plastasia Certificate" },
  { img: "/images/award9.webp", title: "Plastindia Foundation" },
  { img: "/images/award2.webp", title: "Institute of Quality Improvement" },
];

export const clients = Array.from({ length: 56 }, (_, i) => `/images/client${i + 1}.webp`);

export const missionGallery = Array.from({ length: 12 }, (_, i) => `/images/mission${i + 1}.webp`);
export const kneaderGallery = Array.from({ length: 9 }, (_, i) => `/images/dispersion_gallery${i + 1}.webp`);
export const shredderGallery = Array.from({ length: 7 }, (_, i) => `/images/single_shift_img${i + 1}.webp`);
export const warehouseGallery = [
  "/images/warehouse1.webp",
  "/images/warehouse2.webp",
  "/images/warehouse3.webp",
  "/images/warehouse4.webp",
  "/images/warehouse_companyAlbum.webp",
  "/images/infrastructure_companyAlbum.webp",
];
export const packagingGallery = Array.from({ length: 6 }, (_, i) => `/images/packaging${i + 1}.webp`);
