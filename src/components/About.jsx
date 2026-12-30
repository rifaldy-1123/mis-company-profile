import { companyData } from "../data/companyData";
import ImagePlaceholder from "./ImagePlaceholder";

export default function About() {
  const { about } = companyData;

  return (
    <section
      id="about"
      className="bg-white py-20 lg:py-24 border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-5 order-2 lg:order-1">
          <ImagePlaceholder
            src={about.image.src}
            label={about.image.label}
            ratio={about.image.ratio}
          />
        </div>

        <div className="lg:col-span-7 order-1 lg:order-2">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0891b2]">
            {about.eyebrow}
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#061d3b]">
            {about.title}
          </h2>
          <div className="mt-1 h-1 w-14 rounded-full bg-[#d97706]" />

          <div className="mt-6 space-y-4 text-slate-600 leading-relaxed">
            {about.paragraphs.map((text, i) => (
              <p key={i}>{text}</p>
            ))}
          </div>

          <div className="mt-8 grid sm:grid-cols-2 gap-3">
            {about.highlights.map((item) => (
              <div
                key={item}
                className="flex items-center gap-3 px-4 py-3 rounded-lg bg-slate-50 border border-slate-200 text-sm font-medium text-[#061d3b]"
              >
                <span className="h-2 w-2 rounded-full bg-[#ea580c] shrink-0" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
