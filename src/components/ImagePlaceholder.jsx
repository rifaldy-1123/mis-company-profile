export default function ImagePlaceholder({
  src,
  alt = "",
  label,
  ratio = "aspect-video",
  className = "",
}) {
  if (src) {
    return (
      <div
        className={`w-full ${ratio} overflow-hidden rounded-xl border border-slate-200 bg-slate-50 shadow-sm ${className}`}
      >
        <img
          src={src}
          alt={alt || label}
          className="h-full w-full object-cover"
          loading="lazy"
        />
      </div>
    );
  }

  return (
    <div
      className={`w-full ${ratio} rounded-xl border border-dashed border-slate-300 bg-slate-50/90 flex flex-col items-center justify-center p-6 text-center ${className}`}
    >
      <div className="mb-2.5 inline-flex items-center gap-1.5 rounded-md border border-[#0891b2]/25 bg-white px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#061d3b]">
        <span className="h-1.5 w-1.5 rounded-full bg-[#d97706]" />
        Asset Slot
      </div>
      <p className="text-sm font-semibold text-[#061d3b] max-w-xs">{label}</p>
      <p className="text-xs text-slate-500 mt-1">
        Placeholder — isi <code className="text-slate-700">src</code> di
        companyData.js
      </p>
    </div>
  );
}
