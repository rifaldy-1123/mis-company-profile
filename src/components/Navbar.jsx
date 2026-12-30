// src/components/Navbar.jsx
import { useEffect, useState } from "react";
import { companyData } from "../data/companyData";

const navItems = [
  { label: "Tentang", href: "#about" },
  { label: "Visi & Misi", href: "#vision-mission" },
  { label: "Nilai", href: "#values" },
  { label: "Layanan", href: "#services" },
  { label: "Partner", href: "#partners" },
  { label: "Kontak", href: "#contact" },
];

export default function Navbar() {
  const { brand } = companyData;
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      setProgress(max > 0 ? (doc.scrollTop / max) * 100 : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between gap-4">
        <a href="#hero" className="flex items-center gap-3 min-w-0 group">
          {brand.logoSrc ? (
            <img
              src={brand.logoSrc}
              alt={brand.fullName}
              className="h-10 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
            />
          ) : (
            <div className="h-10 w-10 rounded-lg bg-[#061d3b] text-white font-bold text-sm flex items-center justify-center border-b-2 border-[#d97706] transition-transform duration-300 group-hover:scale-105 shrink-0">
              {brand.shortName}
            </div>
          )}
          <div className="leading-tight truncate">
            <p className="font-bold text-[#061d3b] text-sm truncate">
              {brand.fullName}
            </p>
            <p className="text-[11px] font-medium text-[#0891b2] truncate">
              {brand.tagline}
            </p>
          </div>
        </a>

        <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-600">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-1 hover:text-[#061d3b] transition-colors after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-full after:origin-left after:scale-x-0 after:bg-[#d97706] after:transition-transform after:duration-200 hover:after:scale-x-100"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href="#contact"
          className="shrink-0 px-4 py-2.5 rounded-lg bg-[#061d3b] hover:bg-[#021124] text-white text-sm font-semibold transition border-b-2 border-[#d97706]"
        >
          Hubungi Kami
        </a>
      </div>

      <div className="h-[2px] w-full bg-slate-100">
        <div
          className="h-full bg-gradient-to-r from-[#0891b2] via-[#f59e0b] to-[#ea580c] transition-[width] duration-150"
          style={{ width: `${progress}%` }}
        />
      </div>
    </header>
  );
}
