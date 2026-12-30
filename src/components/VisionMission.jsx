import { companyData } from "../data/companyData";

export default function VisionMission() {
  const { visionMission } = companyData;

  return (
    <section
      id="vision-mission"
      className="bg-slate-50/70 py-20 lg:py-24 border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#0891b2]">
            {visionMission.eyebrow}
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#061d3b]">
            {visionMission.title}
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white rounded-xl border border-slate-200 border-t-4 border-t-[#061d3b] p-8 shadow-xs">
            <h3 className="text-xl font-bold text-[#061d3b] mb-3">
              {visionMission.vision.title}
            </h3>
            <p className="text-slate-600 text-base leading-relaxed">
              {visionMission.vision.content}
            </p>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 border-t-4 border-t-[#d97706] p-8 shadow-xs">
            <h3 className="text-xl font-bold text-[#061d3b] mb-3">
              {visionMission.mission.title}
            </h3>
            <ul className="space-y-3 text-slate-600 text-base leading-relaxed">
              {visionMission.mission.items.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#ea580c] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
