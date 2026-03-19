import { ArrowRight, Search, Zap, BarChart } from "lucide-react";

export function Pipeline() {
  return (
    <section id="pipeline" className="py-24 px-8 max-w-[1000px] mx-auto">
      <div className="text-sm font-bold text-violet-400 uppercase tracking-widest mb-4">The Pipeline</div>
      <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">From upload to insights in 8 minutes</h2>
      <p className="text-xl text-gray-400 mb-16">Three parallel Claude AI tasks run the moment your file lands. No human in the loop.</p>
      
      <div className="relative border-l border-white/10 ml-5 py-4 flex flex-col gap-12">
        <div className="relative pl-10">
          <div className="absolute left-[-22px] top-0 w-11 h-11 bg-[#0a0e17] border border-white/10 rounded-full flex items-center justify-center text-teal-400">
             <Search size={20} />
          </div>
          <div className="text-sm font-mono text-gray-500 mb-1">0:00</div>
          <h3 className="text-xl font-bold mb-2">File Upload</h3>
          <p className="text-gray-400">.xlsx / .csv up to 50MB. Signed URL to Supabase Storage.</p>
        </div>

        <div className="relative pl-10">
          <div className="absolute left-[-22px] top-0 w-11 h-11 bg-[#0a0e17] border border-white/10 rounded-full flex items-center justify-center text-teal-400">
             <BarChart size={20} />
          </div>
          <div className="text-sm font-mono text-gray-500 mb-1">0:30</div>
          <h3 className="text-xl font-bold mb-2">Schema Detection</h3>
          <p className="text-gray-400">Python worker detects column types, null %, KPI candidates.</p>
        </div>

        <div className="relative pl-10">
          <div className="absolute left-[-22px] top-0 w-11 h-11 bg-[#0a0e17] border border-white/10 rounded-full flex items-center justify-center text-teal-400">
             <Zap size={20} />
          </div>
          <div className="text-sm font-mono text-gray-500 mb-1">1:00</div>
          <h3 className="text-xl font-bold mb-2">Claude AI Analysis</h3>
          <p className="text-gray-400">3 parallel tasks: sector detection, layout construction, narrative generation.</p>
        </div>

        <div className="relative pl-10">
          <div className="absolute left-[-22px] top-0 w-11 h-11 bg-[#0a0e17] border border-white/10 rounded-full flex items-center justify-center text-teal-400">
             <ArrowRight size={20} />
          </div>
          <div className="text-sm font-mono text-gray-500 mb-1">8:00</div>
          <h3 className="text-xl font-bold mb-2">Live Dashboard</h3>
          <p className="text-gray-400">Interactive charts, KPI cards, and AI narrative — ready to share.</p>
        </div>
      </div>
    </section>
  );
}
