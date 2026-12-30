import { companyData } from "../data/companyData";

export default function Footer() {
  const { brand, contact } = companyData;

  return (
    <footer className="bg-[#061d3b] text-slate-300 border-t-4 border-[#d97706]">
      <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-sm">
        <div>
          <p className="font-bold text-white">{brand.fullName}</p>
          <p className="text-xs text-slate-400 mt-1">{brand.tagline}</p>
        </div>

        <div className="text-xs text-slate-400 sm:text-right">
          <p>{contact.email}</p>
          <p className="mt-1">
            © {new Date().getFullYear()} {brand.shortName}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
