import { Clock, Briefcase, LayoutDashboard, FileText, Users, MessageSquare } from "lucide-react";

export function Features() {
  const features = [
    {
      icon: <Clock size={28} className="text-teal-400" />,
      title: "10-Minute Turnaround",
      desc: "Stop waiting weeks for BI reports. Claude AI analyzes your data and generates actionable insights the moment the file lands."
    },
    {
      icon: <Briefcase size={28} className="text-teal-400" />,
      title: "Sector-Aware AI",
      desc: "Auto-detects your industry — hospitality, logistics, retail, healthcare — and applies the right KPI framework automatically."
    },
    {
      icon: <LayoutDashboard size={28} className="text-teal-400" />,
      title: "Live Interactive Dashboards",
      desc: "Charts, KPI cards, trend sparklines, and a natural language query bar — all generated from your data, no configuration needed."
    },
    {
      icon: <FileText size={28} className="text-teal-400" />,
      title: "AI Narratives",
      desc: "Every dashboard ships with an executive summary: period highlights, anomalies, and forward indicators — written by Claude."
    },
    {
      icon: <Users size={28} className="text-teal-400" />,
      title: "Team Sharing",
      desc: "Share dashboards with clients and teammates. Live links, no login required for viewers. PDF export on all paid plans."
    },
    {
      icon: <MessageSquare size={28} className="text-teal-400" />,
      title: "Natural Language Query",
      desc: "Ask your data plain-language questions. Powered by pgvector semantic search + Claude. Available on Scale and Agency tiers."
    }
  ];

  return (
    <section id="features" className="py-24 px-8 max-w-[1200px] mx-auto">
      <div className="text-center mb-16">
        <div className="text-sm font-bold text-violet-400 uppercase tracking-widest mb-4">Why Avelion</div>
        <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">BI without the overhead</h2>
        <p className="text-xl text-gray-400 max-w-[700px] mx-auto">No SQL. No data team. No 6-week implementation. Just your spreadsheet.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {features.map((f, i) => (
          <div key={i} className="glass-card p-8 transition-all hover:-translate-y-1 hover:border-teal-500/30 group">
            <div className="mb-6 inline-flex p-4 bg-white/5 rounded-2xl group-hover:bg-teal-500/10 transition-colors">
              {f.icon}
            </div>
            <h3 className="text-xl font-bold mb-4 text-white">{f.title}</h3>
            <p className="text-gray-400 leading-relaxed">{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
