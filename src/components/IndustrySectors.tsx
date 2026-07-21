import Link from "next/link";

const SECTORS = [
  { title: "FMCG", href: "/industry-sectors/fmcg", icon: "fmcg.svg" },
  { title: "Retail", href: "/industry-sectors/retail", icon: "retail.svg" },
  { title: "Fashion & Lifestyle", href: "/industry-sectors/lifestyle", icon: "fashion-and-lifestyle.svg" },
  { title: "Chemicals", href: "/industry-sectors/chemicals", icon: "chemical.svg" },
  { title: "Perishables", href: "/industry-sectors/cold-chain-perishables", icon: "refregirated-goods.svg" },
  { title: "Automotive", href: "/industry-sectors/automotive", icon: "automotive.svg" },
  { title: "Pharma & Healthcare", href: "/industry-sectors/pharma-healthcare-logistics", icon: "pharma-and-healthcare.svg" },
  { title: "Technology", href: "/industry-sectors/technology", icon: "technology.svg" },
];

export function IndustrySectors() {
  return (
    <div className="mx-auto max-w-[1440px] px-6 md:px-8 py-12">
      <h2 className="font-heading text-3xl md:text-[40px] font-light text-[#141414]">
        Industry sectors
      </h2>
      <p className="mt-3 max-w-[700px] text-base text-[#141414]">
        Regardless of your industry, your commodity, or your key markets,
        Maersk offers global and local logistics solutions that enable small
        and large businesses to grow.
      </p>

      <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {SECTORS.map((sector) => (
          <Link
            key={sector.title}
            href={sector.href}
            className="flex flex-col items-center gap-3 rounded-lg p-4 text-center hover:bg-neutral-50 transition-colors"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/images/industries/${sector.icon}`} alt="" className="h-20 w-20 object-contain" />
            <span className="text-base text-[#141414]">{sector.title}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
