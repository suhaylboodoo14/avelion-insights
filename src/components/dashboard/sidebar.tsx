import Link from "next/link";
import { LayoutDashboard, Database, Settings, LogOut } from "lucide-react";
import { logout } from "@/app/actions/auth";

export function Sidebar() {
  return (
    <aside className="w-64 border-r border-white/10 bg-[#0a0e17] flex-col hidden md:flex shrink-0">
      <div className="h-16 flex items-center px-6 border-b border-white/5 shrink-0">
        <Link href="/" className="text-xl font-extrabold tracking-tight bg-gradient-to-br from-white to-gray-400 bg-clip-text text-transparent">
          Avelion Insights
        </Link>
      </div>
      <div className="flex-1 py-6 px-4 space-y-2 overflow-y-auto">
        <Link href="/dashboard" className="flex items-center gap-3 px-3 py-2.5 bg-teal-500/10 text-teal-400 rounded-lg font-medium">
          <LayoutDashboard size={18} /> Dashboards
        </Link>
        <Link href="/sources" className="flex items-center gap-3 px-3 py-2.5 text-gray-400 hover:bg-white/5 hover:text-gray-200 rounded-lg font-medium transition-colors">
          <Database size={18} /> Data Sources
        </Link>
        <Link href="/settings" className="flex items-center gap-3 px-3 py-2.5 text-gray-400 hover:bg-white/5 hover:text-gray-200 rounded-lg font-medium transition-colors">
          <Settings size={18} /> Settings
        </Link>
      </div>
      <div className="p-4 border-t border-white/5 shrink-0">
        <form action={logout}>
          <button type="submit" className="flex w-full items-center gap-3 px-3 py-2.5 text-gray-400 hover:bg-white/5 hover:text-gray-200 rounded-lg font-medium transition-colors">
            <LogOut size={18} /> Log Out
          </button>
        </form>
      </div>
    </aside>
  );
}
