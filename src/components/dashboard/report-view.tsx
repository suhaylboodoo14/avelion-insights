import { BarChart, ArrowUpRight, ArrowDownRight, Sparkles, Activity } from 'lucide-react'

export function ReportView({ dataSourceId }: { dataSourceId: string }) {
  return (
    <div className="space-y-6">
      <div className="glass-card p-8 border border-teal-500/30 bg-teal-500/[0.03] relative overflow-hidden rounded-2xl shadow-[0_0_40px_rgba(20,184,166,0.05)]">
        <div className="absolute top-0 right-0 w-64 h-64 bg-teal-500/20 blur-[80px] -mt-20 -mr-20 pointer-events-none"></div>
        <h3 className="text-xl font-bold text-teal-400 mb-4 flex items-center gap-2.5">
          <Sparkles size={22} className="text-teal-400" /> Executive Summary
        </h3>
        <p className="text-gray-300 leading-relaxed text-base md:text-lg pr-8 font-medium">
          Based on the uploaded dataset, Q3 performance shows a robust upward trajectory across primary KPIs. 
          Customer acquisition costs (CAC) decreased by 12% while lifetime value (LTV) expanded by 8%. 
          The anomaly detected in week 4 correlates with the seasonal promotional campaign, indicating a higher than expected baseline retention.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
        {[
          { title: "Net ARR", value: "$4.2M", diff: "+12.1%", up: true },
          { title: "Active Churn", value: "2.4%", diff: "-0.8%", up: true },
          { title: "CAC", value: "$124", diff: "-12.0%", up: true },
          { title: "Sales Cycle", value: "42 Days", diff: "+4.1%", up: false },
        ].map((stat, i) => (
          <div key={i} className="glass-card p-6 border border-white/5 hover:border-white/10 transition-colors">
            <div className="flex items-center justify-between mb-3">
              <div className="text-gray-400 text-sm font-medium">{stat.title}</div>
              <div className={`text-xs font-bold px-2 py-0.5 rounded flex items-center gap-1 ${stat.up ? 'bg-emerald-500/10 text-emerald-400' : 'bg-rose-500/10 text-rose-400'}`}>
                {stat.up ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                {stat.diff}
              </div>
            </div>
            <div className="text-3xl font-extrabold tracking-tight text-white">{stat.value}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-card p-6 h-96 flex flex-col group hover:border-teal-500/20 transition-all border border-white/5">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-lg bg-violet-500/10 text-violet-400 flex items-center justify-center">
              <BarChart size={20} />
            </div>
            <h4 className="font-bold text-lg text-white">Revenue Attribution by Channel</h4>
          </div>
          <div className="flex-1 bg-black/20 rounded-xl flex items-center justify-center text-gray-500 relative overflow-hidden group-hover:bg-black/30 transition-colors">
            {/* Mock Chart Area */}
            <div className="flex items-end gap-3 h-3/4 w-3/4 justify-center border-b border-l border-white/10 pb-4 px-4">
              <div className="w-12 bg-teal-500/60 rounded-t-sm h-[40%]"></div>
              <div className="w-12 bg-violet-500/60 rounded-t-sm h-[70%]"></div>
              <div className="w-12 bg-blue-500/60 rounded-t-sm h-[30%]"></div>
              <div className="w-12 bg-amber-500/60 rounded-t-sm h-[90%]"></div>
              <div className="w-12 bg-rose-500/60 rounded-t-sm h-[50%]"></div>
            </div>
          </div>
        </div>
        
        <div className="glass-card p-6 h-96 flex flex-col group hover:border-teal-500/20 transition-all border border-white/5">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
              <Activity size={20} />
            </div>
            <h4 className="font-bold text-lg text-white">Cohort Retention Curve</h4>
          </div>
          <div className="flex-1 bg-black/20 rounded-xl flex items-center justify-center text-gray-500 relative overflow-hidden group-hover:bg-black/30 transition-colors">
            <svg viewBox="0 0 100 50" className="w-3/4 h-3/4 text-emerald-500/60 stroke-2 fill-none stroke-current" preserveAspectRatio="none">
              <path d="M0,5 Q10,20 20,25 T40,35 T60,40 T80,42 T100,43" strokeLinecap="round" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  )
}
