import { BarChart, ArrowUpRight, Activity, Users, Database, FileText } from "lucide-react";
import Link from 'next/link';
import { createClient } from '@/lib/supabase/server';
import { uploadDataSource } from '@/app/actions/data';

export default async function DashboardPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  
  // ignore ts error, fetching any for quick map
  let dataSources: any[] = [];
  if (user) {
    const { data } = await supabase.from('data_sources').select('*').eq('user_id', user.id).order('created_at', { ascending: false });
    if (data) dataSources = data;
  }

  const kpis = [
    { title: "Total Revenue", value: "$124,563.00", change: "+14.5%", icon: <Activity size={20} /> },
    { title: "Active Users", value: "2,405", change: "+8.2%", icon: <Users size={20} /> },
    { title: "Data Processed", value: "156 GB", change: "+24.1%", icon: <Database size={20} /> },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500 w-full max-w-[1200px] mx-auto">
      <header className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
        <div>
          <h1 className="text-3xl font-bold mb-2">Dashboard</h1>
          <p className="text-gray-400">Welcome back. Here's what's happening today.</p>
        </div>
        <button className="bg-gradient-to-br from-teal-500 to-violet-500 hover:from-teal-400 hover:to-violet-400 text-white px-5 py-2.5 rounded-lg font-medium transition-all shadow-[0_4px_14px_rgba(20,184,166,0.2)] flex items-center gap-2">
          <BarChart size={18} /> Generate Report
        </button>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {kpis.map((kpi, i) => (
          <div key={i} className="glass-card p-6 border border-white/10 hover:border-teal-500/30 transition-colors">
            <div className="flex justify-between items-start mb-4">
              <div className="text-teal-400 p-2.5 bg-teal-500/10 rounded-xl">{kpi.icon}</div>
              <span className="flex items-center gap-1 text-emerald-400 text-sm font-medium bg-emerald-400/10 px-2 py-0.5 rounded">
                <ArrowUpRight size={14} /> {kpi.change}
              </span>
            </div>
            <div className="text-gray-400 text-sm font-medium mb-1">{kpi.title}</div>
            <div className="text-3xl font-bold tracking-tight">{kpi.value}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          <h2 className="text-xl font-bold">Your Data Sources</h2>
          {dataSources.length === 0 ? (
            <div className="glass-card p-8 h-64 flex flex-col items-center justify-center border-dashed border-2 border-white/10 text-gray-400 rounded-2xl">
              No data sources connected yet.
            </div>
          ) : (
            <div className="space-y-4">
              {dataSources.map((source) => (
                <div key={source.id} className="glass-card p-4 flex items-center justify-between border border-white/10 hover:border-teal-500/30 transition-colors rounded-xl">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-lg bg-teal-500/10 text-teal-400 flex items-center justify-center">
                      <FileText size={20} />
                    </div>
                    <div>
                      <div className="font-semibold">{source.name}</div>
                      <div className="text-sm text-gray-400">Status: <span className="text-teal-400">{source.status}</span> &middot; Sector: {source.sector}</div>
                    </div>
                  </div>
                  <Link href={`/dashboard/${source.id}`} className="bg-white/5 border border-white/10 px-4 py-2 rounded-lg text-sm font-medium hover:bg-white/10 transition">
                    View
                  </Link>
                </div>
              ))}
            </div>
          )}
        </div>

        <form action={uploadDataSource} className="glass-card p-8 h-80 flex flex-col items-center justify-center border-dashed border-2 border-white/20 hover:border-teal-500/40 hover:bg-teal-500/5 transition-all group rounded-2xl">
           <div className="w-16 h-16 rounded-full bg-teal-500/10 text-teal-400 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-teal-500/20 transition-all">
              <Database size={32} />
           </div>
           <h3 className="text-xl font-bold mb-2 text-white text-center">Connect a Data Source</h3>
           <input type="file" name="file" className="text-sm text-gray-400 mb-6 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-teal-500/10 file:text-teal-400 hover:file:bg-teal-500/20 w-full overflow-hidden" required accept=".csv,.xlsx" />
           <button type="submit" className="bg-white/5 border border-white/10 text-white px-6 py-2.5 rounded-lg font-medium hover:bg-white/10 transition-colors shadow-sm w-full mt-auto">
              Upload File
           </button>
        </form>
      </div>
    </div>
  );
}
