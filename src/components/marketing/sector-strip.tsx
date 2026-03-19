export function SectorStrip() {
  return (
    <div className="border-y border-white/5 bg-white/[0.02] overflow-hidden py-4">
      <div className="flex flex-col md:flex-row items-center gap-6 px-8 max-w-[1200px] mx-auto justify-center">
        <span className="text-sm font-bold text-gray-400 uppercase tracking-widest flex-shrink-0">Works for</span>
        <div className="flex flex-wrap justify-center gap-x-8 gap-y-4">
          {["Hospitality", "Logistics", "Retail", "Healthcare", "Professional Services", "Manufacturing"].map((sector) => (
            <span key={sector} className="text-gray-300 font-medium whitespace-nowrap">{sector}</span>
          ))}
        </div>
      </div>
    </div>
  );
}
