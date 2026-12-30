// src/components/Values.jsx
import { companyData } from "../data/companyData";
import Reveal from "./Reveal";

export default function Values() {
  const { values } = companyData;

  return (
    <section
      id="values"
      className="relative overflow-hidden bg-[#061d3b] text-white py-20 lg:py-24 border-y border-[#0891b2]/25"
    >
      <div className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-[#0891b2]/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[#d97706]/15 blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-6">
        <Reveal className="max-w-2xl mb-12">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-cyan-300">
            {values.eyebrow}
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-white">
            {values.title}
          </h2>
          <p className="mt-2 text-slate-300">{values.subtitle}</p>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {values.items.map((item, index) => (
            <Reveal key={item.id} delay={index * 70}>
              <div className="h-full rounded-xl bg-white/[0.06] hover:bg-white/[0.1] border border-white/15 hover:border-[#f59e0b]/70 p-6 transition duration-300 hover:-translate-y-1">
                <div className="flex items-center justify-between gap-3 mb-4">
                  <span className="inline-flex items-center px-3 py-1 rounded-md bg-[#f59e0b] text-[#061d3b] text-xs font-extrabold uppercase tracking-wider">
                    {item.title}
                  </span>
                  <span className="text-xs font-mono text-cyan-300/80">
                    0{index + 1}
                  </span>
                </div>
                <p className="text-sm text-slate-200 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
