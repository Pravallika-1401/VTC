import React from "react";
import AOS from "aos";
import "aos/dist/aos.css";

// Brand Logos
import polycab from "../assets/polycab.png";
import schneider from "../assets/schneider.png";
import precision from "../assets/precision.png";
import astral from "../assets/astral.png";
import geberit from "../assets/geberit.png";
import century from "../assets/century.png";
import simpol from "../assets/simpolo.png";
import mapei from "../assets/mapei.png";
import kohler from "../assets/kohler.png";
import franke from "../assets/franke.png";
import cera from "../assets/cera.png";
import racold from "../assets/racold.png";
import ionexchange from "../assets/ionexchange.png";
import vguard from "../assets/vguard.png";
import grundfos from "../assets/grundfos.png";
import brp from "../assets/brp.png";
import rn from "../assets/rn.png";
import nikolas from "../assets/nikolas.png";

// Trusted Logos
import varun from "../assets/varun.png";
import mvvbuilders from "../assets/mvvbuilders.png";
import karlan from "../assets/karlan.png";
import navaratna from "../assets/navaratna.png";
import abhiram from "../assets/abhiram.png";
import chalamaji from "../assets/chalamaji.png";
import apgovt from "../assets/apgovt.png";
import lansum from "../assets/lansum.png";
import radisson from "../assets/radisson.png";
import mkbuilders from "../assets/mkbuilders.png";
import iim from "../assets/iim.png";

export default function CollectionDisplayPage() {
  React.useEffect(() => {
    AOS.init({ duration: 800, easing: "ease-in-out", once: true });
  }, []);

  const collections = [
    {
      title: "ELECTRICAL",
      gradient: "from-[#e6f0ff] to-[#f0f8ff]",
      brands: [
        { name: "Schneider Electric", logo: schneider },
        { name: "Polycab", logo: polycab },
        { name: "RN", logo: rn },
      ],
      products: ["Switches", "Wires", "MCBs", "Home Automation"],
    },
    {
      title: "DOORS, TILES & TILE ADHESIVES",
      gradient: "from-[#fff1e6] to-[#ffe9d6]",
      brands: [
        { name: "Century Doors", logo: century },
        { name: "Simpolo", logo: simpol },
        { name: "Mapei", logo: mapei },
      ],
      products: ["Doors", "Tiles", "Tile Adhesives", "Waterproofing"],
    },
    {
      title: "PLUMBING",
      gradient: "from-[#e6fff4] to-[#dcfdfd]",
      brands: [
        { name: "Astral Pipes", logo: astral },
        { name: "Geberit", logo: geberit },
        { name: "Precision", logo: precision },
        { name: "BRP", logo: brp },
      ],
      products: ["PVC Pipes", "CPVC Pipes", "Plumbing Systems", "Valves"],
    },
    {
      title: "SANITARYWARE & KITCHENWARE",
      gradient: "from-[#f5e6ff] to-[#ebe2ff]",
      brands: [
        { name: "Kohler", logo: kohler },
        { name: "Franke", logo: franke },
        { name: "Cera", logo: cera },
        { name: "Nikolas", logo: nikolas },
      ],
      products: ["Kitchen Sinks", "Toilet Systems", "Granite Tops", "Dispensers"],
    },
    {
      title: "APPLIANCES",
      gradient: "from-[#fff4d6] to-[#fff8e6]",
      brands: [
        { name: "Racold", logo: racold },
        { name: "Ion Exchange", logo: ionexchange },
        { name: "V-Guard", logo: vguard },
        { name: "Grundfos", logo: grundfos },
      ],
      products: ["Water Heaters", "Purifiers", "Softeners", "Pumps"],
    },
  ];

  const trusted = [
    varun, mvvbuilders, karlan, navaratna, abhiram, chalamaji,
    apgovt, lansum, radisson, mkbuilders, iim,
  ];

  return (
    <section className="py-12 px-6 md:px-12">

      {/* Title */}
      <h1 className="text-center text-4xl font-bold text-[#0b2343] mb-10">
        Our Brands
      </h1>

      {/* Top Scrolling Marquee */}
      <div className="overflow-hidden py-4">
        <div className="marquee flex items-center gap-10">
          {[...collections.flatMap((c) => c.brands), ...collections.flatMap((c) => c.brands)].map((b, i) => (
            <img key={i} src={b.logo} className="h-14 object-contain opacity-90 hover:opacity-100 transition" />
          ))}
        </div>
      </div>

      {/* Product Sections */}
      {collections.map((section, idx) => (
        <div key={idx}
          data-aos="fade-up"
          className={`mt-12 p-8 rounded-2xl shadow-lg bg-gradient-to-br ${section.gradient}
          transition transform hover:-translate-y-2 hover:shadow-xl duration-300`}
        >
          <h2 className="text-center text-2xl font-bold text-[#0b2343] mb-6">{section.title}</h2>

          {/* Fixed Logo Row */}
          <div className="flex justify-center gap-8 flex-wrap mb-5">
            {section.brands.map((brand, i) => (
              <img key={i} src={brand.logo} className="h-14 object-contain" />
            ))}
          </div>

          {/* Products in One Row */}
          <ul className="flex justify-center flex-wrap gap-8 text-[#0b2343] font-semibold text-lg">
            {section.products.map((p, i) => (
              <li key={i}>{p}</li>
            ))}
          </ul>
        </div>
      ))}

      {/* Trusted By */}
      <h2 className="text-center text-3xl font-semibold text-[#0b2343] mt-16">
        Trusted By
      </h2>

      <div className="overflow-hidden py-6">
        <div className="marquee flex items-center gap-12">
          {[...trusted, ...trusted].map((logo, i) => (
            <img key={i} src={logo} className="h-14 object-contain opacity-90 hover:opacity-100 transition" />
          ))}
        </div>
      </div>
    </section>
  );
}
