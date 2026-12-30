import { companyData } from "../data/companyData";
import Reveal from "./Reveal";

export default function Contact() {
  const { brand, contact } = companyData;
  const maps = contact.maps || {};

  const iframeSrc =
    maps.embedSrc ||
    `https://www.google.com/maps?q=${encodeURIComponent(
      maps.query || contact.address,
    )}&output=embed`;

  const externalUrl =
    maps.externalUrl ||
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      maps.query || contact.address,
    )}`;

  return (
    <section
      id="contact"
      className="bg-[#eef3f8] py-20 lg:py-24 border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-12 gap-12 items-stretch">
        <Reveal className="lg:col-span-5 flex flex-col justify-center">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0891b2]">
            {contact.eyebrow}
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#061d3b]">
            {contact.title}
          </h2>
          <p className="mt-3 text-slate-600">{contact.subtitle}</p>

          <div className="mt-8 space-y-4">
            <div className="p-5 rounded-xl bg-white border border-slate-200 shadow-xs transition hover:border-[#061d3b]/35">
              <p className="text-xs font-bold uppercase tracking-wider text-[#d97706] mb-1">
                Alamat Kantor
              </p>
              <p className="text-sm text-slate-700 leading-relaxed">
                {contact.address}
              </p>
              <a
                href={externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 mt-3 text-xs font-semibold text-[#061d3b] hover:text-[#ea580c] transition"
              >
                Buka di Google Maps
                <span aria-hidden="true">↗</span>
              </a>
            </div>

            <div className="p-5 rounded-xl bg-white border border-slate-200 shadow-xs transition hover:border-[#0891b2]/45">
              <p className="text-xs font-bold uppercase tracking-wider text-[#0891b2] mb-1">
                Email Resmi
              </p>
              <a
                href={`mailto:${contact.email}`}
                className="text-sm font-semibold text-[#061d3b] hover:text-[#ea580c] transition"
              >
                {contact.email}
              </a>
            </div>
          </div>
        </Reveal>

        <Reveal delay={120} className="lg:col-span-7">
          <div className="h-full min-h-[340px] lg:min-h-[440px] rounded-2xl bg-white p-2 border border-slate-200 shadow-sm overflow-hidden">
            <iframe
              title={`Peta Lokasi ${brand.fullName}`}
              src={iframeSrc}
              className="w-full h-full min-h-[324px] lg:min-h-[424px] rounded-xl border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
