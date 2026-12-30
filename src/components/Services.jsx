import { companyData } from "../data/companyData";
import ImagePlaceholder from "./ImagePlaceholder";
import Reveal from "./Reveal";

export default function Services() {
  const { services } = companyData;

  return (
    <section
      id="services"
      className="relative bg-[#eef3f8] py-20 lg:py-24 border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-6">
        <Reveal className="max-w-2xl mb-12">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0891b2]">
            {services.eyebrow}
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#061d3b]">
            {services.title}
          </h2>
          <p className="mt-2 text-slate-600">{services.subtitle}</p>
        </Reveal>

        <div className="grid lg:grid-cols-3 gap-8">
          {services.categories.map((cat, idx) => (
            <Reveal key={cat.id} delay={idx * 90}>
              <article className="group relative h-full overflow-hidden rounded-2xl bg-white border border-slate-200/90 p-6 flex flex-col shadow-xs transition-all duration-300 ease-out hover:-translate-y-2 hover:border-[#061d3b]/40 hover:shadow-xl hover:shadow-[#061d3b]/10">
                {/* Garis aksen atas yang melebar saat hover */}
                <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#061d3b] via-[#0891b2] to-[#d97706] origin-left scale-x-30 transition-transform duration-300 group-hover:scale-x-100" />

                {/* Frame gambar dengan zoom halus */}
                <div className="overflow-hidden rounded-xl mb-5">
                  <ImagePlaceholder
                    src={cat.imageSrc}
                    label={cat.imageLabel}
                    ratio="aspect-[16/9]"
                    className="transition-transform duration-500 ease-out group-hover:scale-[1.03] group-hover:border-[#0891b2]/50"
                  />
                </div>

                <div className="flex items-center justify-between gap-2 mb-2">
                  <h3 className="text-lg font-bold text-[#061d3b] transition-colors duration-200 group-hover:text-[#0891b2]">
                    {cat.title}
                  </h3>
                  <span className="inline-flex h-7 min-w-7 items-center justify-center rounded-md bg-slate-100 px-2 text-xs font-mono font-bold text-[#061d3b] transition-colors duration-200 group-hover:bg-[#061d3b] group-hover:text-[#f59e0b]">
                    {cat.code}
                  </span>
                </div>

                <p className="text-sm text-slate-500 mb-5 leading-relaxed">
                  {cat.summary}
                </p>

                <ul className="space-y-2 text-sm text-slate-700 border-t border-slate-100 pt-4 mt-auto">
                  {cat.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2.5 rounded-md px-1.5 py-1 -mx-1.5 transition-colors duration-200 hover:bg-slate-50 hover:text-[#061d3b]"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-[#d97706] shrink-0 transition-transform duration-200 group-hover:scale-125 group-hover:bg-[#ea580c]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
