import { companyData } from "../data/companyData";
import ImagePlaceholder from "./ImagePlaceholder";
import Reveal from "./Reveal";

export default function Hero() {
  const { hero } = companyData;

  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-white mis-grid-soft border-b border-slate-200 min-h-[calc(100svh-5rem)] flex items-center py-10 lg:py-12"
    >
      {/* Aksen blok navy tipis di sisi kanan desktop */}
      <div className="pointer-events-none hidden lg:block absolute top-0 right-0 h-full w-[24%] bg-[#061d3b]/[0.05] border-l border-[#061d3b]/10" />

      <div className="relative w-full max-w-7xl mx-auto px-6 grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        <Reveal className="lg:col-span-7">
          {/* <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#061d3b] text-cyan-200 text-xs font-semibold mb-4">
            <span className="h-2 w-2 rounded-full bg-[#f59e0b] mis-dot-live" />
            {hero.eyebrow}
          </div> */}

          <h1 className="text-3xl sm:text-4xl xl:text-5xl font-bold tracking-tight text-[#061d3b] leading-[1.12]">
            {hero.title}
          </h1>

          <p className="mt-4 text-base lg:text-lg text-slate-600 leading-relaxed max-w-2xl">
            {hero.subtitle}
          </p>

          <div className="mt-6 flex flex-wrap gap-3.5">
            <a
              href="#contact"
              className="px-6 py-3 rounded-lg bg-[#061d3b] hover:bg-[#021124] text-white font-semibold text-sm transition border-b-2 border-[#d97706]"
            >
              {hero.ctaPrimary}
            </a>
            <a
              href="#services"
              className="px-6 py-3 rounded-lg bg-white hover:bg-slate-50 text-[#061d3b] border border-slate-300 font-semibold text-sm transition"
            >
              {hero.ctaSecondary}
            </a>
          </div>

          <dl className="mt-8 pt-6 border-t border-slate-200 grid grid-cols-3 gap-6 max-w-xl">
            {hero.pillars.map((pillar) => (
              <div key={pillar.label}>
                <dt className="text-xs uppercase tracking-wider text-slate-500">
                  {pillar.label}
                </dt>
                <dd className="mt-1 text-sm font-semibold text-[#061d3b]">
                  {pillar.value}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal delay={120} className="lg:col-span-5">
          <div className="p-2.5 rounded-2xl bg-[#061d3b] shadow-md">
            <ImagePlaceholder
              src={hero.image.src}
              label={hero.image.label}
              ratio="aspect-[16/10] max-h-[380px] lg:max-h-[420px]"
              className="!border-cyan-400/35 !bg-[#021124] [&_p:first-of-type]:!text-white [&_p:last-of-type]:!text-slate-300"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
