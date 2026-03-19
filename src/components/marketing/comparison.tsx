import { Check, X } from "lucide-react";

export function Comparison() {
  return (
    <section id="compare" className="py-24 px-8 max-w-[1000px] mx-auto">
      <div className="text-center mb-16">
        <div className="text-sm font-bold text-violet-400 uppercase tracking-widest mb-4">Comparison</div>
        <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">Avelion vs the alternatives</h2>
        <p className="text-xl text-gray-400 max-w-[700px] mx-auto">Traditional BI tools require implementation time, SQL knowledge, and a data team. Avelion needs none of that.</p>
      </div>

      <div className="glass-card overflow-hidden rounded-2xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/10 bg-black/20 text-sm uppercase tracking-wider text-gray-400">
                <th className="p-5 font-semibold">Capability</th>
                <th className="p-5 font-semibold bg-teal-500/10 text-teal-300">Avelion Insights</th>
                <th className="p-5 font-semibold">Tableau / Power BI</th>
                <th className="p-5 font-semibold">Looker</th>
                <th className="p-5 font-semibold">Manual Reports</th>
              </tr>
            </thead>
            <tbody className="text-gray-300">
              <tr className="border-b border-white/5 hover:bg-white/5 transition-colors">
                <td className="p-5">Time to first insight</td>
                <td className="p-5 bg-teal-500/5 text-teal-400 font-semibold">8 minutes</td>
                <td className="p-5">Days–weeks</td>
                <td className="p-5">Weeks</td>
                <td className="p-5">Days</td>
              </tr>
              <tr className="border-b border-white/5 hover:bg-white/5 transition-colors">
                <td className="p-5">No SQL required</td>
                <td className="p-5 bg-teal-500/5 text-teal-400"><Check size={20} /></td>
                <td className="p-5 text-gray-600"><X size={20} /></td>
                <td className="p-5 text-gray-600"><X size={20} /></td>
                <td className="p-5 text-teal-400"><Check size={20} /></td>
              </tr>
              <tr className="border-b border-white/5 hover:bg-white/5 transition-colors">
                <td className="p-5">AI-generated narratives</td>
                <td className="p-5 bg-teal-500/5 text-teal-400"><Check size={20} /></td>
                <td className="p-5 text-gray-600"><X size={20} /></td>
                <td className="p-5 text-gray-600"><X size={20} /></td>
                <td className="p-5 text-gray-600"><X size={20} /></td>
              </tr>
              <tr className="border-b border-white/5 hover:bg-white/5 transition-colors">
                <td className="p-5">Sector-aware KPI detection</td>
                <td className="p-5 bg-teal-500/5 text-teal-400"><Check size={20} /></td>
                <td className="p-5 text-gray-600"><X size={20} /></td>
                <td className="p-5 text-gray-600"><X size={20} /></td>
                <td className="p-5 text-gray-600"><X size={20} /></td>
              </tr>
              <tr className="border-b border-white/5 hover:bg-white/5 transition-colors">
                <td className="p-5">Works from a spreadsheet</td>
                <td className="p-5 bg-teal-500/5 text-teal-400"><Check size={20} /></td>
                <td className="p-5 text-teal-400"><Check size={20} /></td>
                <td className="p-5 text-gray-600"><X size={20} /></td>
                <td className="p-5 text-teal-400"><Check size={20} /></td>
              </tr>
              <tr className="border-b border-white/5 hover:bg-white/5 transition-colors">
                <td className="p-5">No implementation fee</td>
                <td className="p-5 bg-teal-500/5 text-teal-400">Starter: free</td>
                <td className="p-5 text-gray-600"><X size={20} /></td>
                <td className="p-5 text-gray-600"><X size={20} /></td>
                <td className="p-5 text-teal-400"><Check size={20} /></td>
              </tr>
              <tr className="hover:bg-white/5 transition-colors">
                <td className="p-5">Starting price / mo</td>
                <td className="p-5 bg-teal-500/5 text-teal-400 font-semibold">$79</td>
                <td className="p-5">$70+ per user</td>
                <td className="p-5">$3,000+</td>
                <td className="p-5">Staff cost</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
