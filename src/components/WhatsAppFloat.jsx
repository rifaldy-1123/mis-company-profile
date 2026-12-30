import { companyData } from "../data/companyData";

function buildWaUrl(number, message) {
  const cleanNumber = (number || "").replace(/\D/g, "");
  const query = message ? `?text=${encodeURIComponent(message)}` : "";
  return `https://wa.me/${cleanNumber}${query}`;
}

export default function WhatsAppFloat() {
  const wa = companyData.contact.whatsapp;
  if (!wa?.enabled || !wa?.number) return null;

  const href = buildWaUrl(wa.number, wa.defaultMessage);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={wa.label || "Chat WhatsApp"}
      className="fixed bottom-5 right-5 z-50 group flex flex-col items-center gap-1.5 focus:outline-none"
    >
      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-[#061d3b]/20 ring-4 ring-white transition duration-300 group-hover:-translate-y-1 group-hover:bg-[#1ebe5d]">
        {/* Icon WA */}
        <svg
          viewBox="0 0 32 32"
          className="h-7 w-7 fill-current"
          aria-hidden="true"
        >
          <path d="M16 3C8.82 3 3 8.82 3 16c0 2.3.6 4.54 1.74 6.52L3 29l6.67-1.72A12.93 12.93 0 0 0 16 29c7.18 0 13-5.82 13-13S23.18 3 16 3zm0 23.8c-2.06 0-4.08-.55-5.85-1.6l-.42-.25-3.96 1.02 1.06-3.86-.27-.44A10.74 10.74 0 0 1 5.2 16C5.2 10.05 10.05 5.2 16 5.2S26.8 10.05 26.8 16 21.95 26.8 16 26.8zm5.92-8.04c-.32-.16-1.92-.95-2.22-1.06-.3-.11-.52-.16-.74.16-.22.32-.85 1.06-1.04 1.28-.19.22-.38.24-.7.08-.32-.16-1.36-.5-2.6-1.6-.96-.86-1.61-1.92-1.8-2.24-.19-.32-.02-.49.14-.65.14-.14.32-.38.48-.57.16-.19.21-.32.32-.54.11-.22.05-.4-.03-.56-.08-.16-.74-1.78-1.01-2.44-.27-.64-.54-.55-.74-.56h-.63c-.22 0-.56.08-.85.4-.3.32-1.12 1.1-1.12 2.68s1.15 3.1 1.31 3.32c.16.22 2.26 3.45 5.48 4.84.77.33 1.36.53 1.83.68.77.24 1.47.21 2.02.13.62-.09 1.92-.78 2.19-1.54.27-.75.27-1.4.19-1.54-.08-.13-.3-.21-.62-.37z" />
        </svg>
      </span>
      <span className="rounded-full bg-[#061d3b] px-2.5 py-0.5 text-[11px] font-semibold text-white shadow-sm border border-white/15 transition group-hover:bg-[#d97706]">
        {wa.label}
      </span>
    </a>
  );
}
