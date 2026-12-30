import { useState } from "react";
import { companyData } from "../data/companyData";
import Reveal from "./Reveal";

function PartnerCard({ partner }) {
  const [imgError, setImgError] = useState(false);
  const showLogo = partner.logo && !imgError;

  return (
    <div
      title={partner.name}
      className="group relative flex items-center justify-center rounded-2xl bg-white border border-slate-200/90 px-4 py-5 h-24 shadow-xs transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#061d3b]/40 hover:shadow-lg hover:shadow-[#061d3b]/10 overflow-hidden"
    >
      <div className="absolute inset-x-0 bottom-0 h-0.5 bg-gradient-to-r from-[#061d3b] via-[#0891b2] to-[#d97706] origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100" />

      {showLogo ? (
        <img
          src={partner.logo}
          alt={partner.name}
          onError={() => setImgError(true)}
          className="w-full h-full max-h-14 object-contain mix-blend-multiply contrast-125 grayscale opacity-85 transition-all duration-300 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105"
        />
      ) : (
        <span className="text-sm font-extrabold tracking-widest text-[#061d3b]/80 transition-colors duration-200 group-hover:text-[#061d3b]">
          {partner.short || partner.name}
        </span>
      )}
    </div>
  );
}

export default function Partners() {
  const { partners } = companyData;

  return (
    <section
      id="partners"
      className="bg-white py-20 lg:py-24 border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-6">
        <Reveal className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0891b2]">
              {partners.eyebrow}
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#061d3b]">
              {partners.title}
            </h2>
          </div>
          <p className="text-sm text-slate-500 max-w-md md:text-right">
            {partners.subtitle}
          </p>
        </Reveal>

        <Reveal delay={100}>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {partners.items.map((partner) => (
              <PartnerCard key={partner.name} partner={partner} />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
