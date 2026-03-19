export function Hero() {
  return (
    <section className="flex flex-col lg:flex-row items-center justify-between py-24 px-8 lg:px-16 max-w-[1400px] mx-auto gap-16">
      <div className="flex-1 max-w-[600px] text-center lg:text-left">
        <div className="inline-block px-4 py-1.5 bg-violet-500/10 border border-violet-500/30 text-violet-300 rounded-full text-xs font-semibold mb-8 uppercase tracking-widest">
          v1.1 &middot; March 2026 &middot; AI-Powered
        </div>
        <h1 className="text-5xl lg:text-7xl font-extrabold leading-[1.1] mb-6 tracking-tight">
          Upload data.<br/>
          <span className="bg-gradient-to-br from-teal-500 to-violet-500 bg-clip-text text-transparent">Get insights in 10 minutes.</span>
        </h1>
        <p className="text-xl text-gray-400 mb-12 font-normal">
          No BI team. No waiting weeks for reports. Upload a spreadsheet and watch Claude AI build your live dashboard — narratives, KPIs, and all.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start items-center">
          <button className="bg-gradient-to-br from-teal-500 to-violet-500 text-white px-7 py-3.5 rounded-lg font-semibold text-base flex items-center gap-2 shadow-[0_4px_14px_rgba(20,184,166,0.4)] hover:-translate-y-0.5 hover:shadow-[0_6px_20px_rgba(20,184,166,0.6)] transition-all">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
            Upload Spreadsheet
          </button>
          <button className="bg-transparent text-gray-200 px-7 py-3.5 font-semibold text-base hover:text-teal-400 transition-colors">
            Watch Demo
          </button>
        </div>
      </div>
      
      <div className="glass-card flex-1 w-full max-w-[500px] h-[400px] flex flex-col overflow-hidden relative">
        <div className="absolute inset-0 rounded-2xl p-[1px] bg-gradient-to-br from-white/20 to-transparent pointer-events-none" style={{ mask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)", maskComposite: "exclude", WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)", WebkitMaskComposite: "xor" }}></div>
        <div className="py-4 px-6 border-b border-white/10 flex items-center bg-black/20">
          <div className="flex gap-1.5">
            <span className="w-3 h-3 rounded-full bg-red-500"></span>
            <span className="w-3 h-3 rounded-full bg-amber-500"></span>
            <span className="w-3 h-3 rounded-full bg-emerald-500"></span>
          </div>
          <div className="mx-auto text-sm text-gray-400 font-medium">Avelion AI Engine</div>
        </div>
        <div className="flex-1 flex flex-col items-center justify-center p-8">
          <div className="border-2 border-dashed border-white/20 rounded-xl w-full h-full flex flex-col items-center justify-center gap-4 text-gray-400 hover:border-teal-500 hover:bg-teal-500/5 hover:text-gray-200 transition-all cursor-pointer">
             <svg className="text-teal-500 opacity-80" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>
             <p>Drop .csv or .xlsx here</p>
          </div>
        </div>
      </div>
    </section>
  );
}
