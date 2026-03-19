import { ArrowLeft, Clock, FileText, Download, Activity } from 'lucide-react'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'
import { ReportView } from '@/components/dashboard/report-view'

// Await the entire params object before destructuring
export default async function DashboardDetail(props: { params: Promise<{ id: string }> }) {
  const params = await props.params;
  const id = params.id;
  
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) return notFound()

  // Fetch data source securely bound to the user
  const { data } = await supabase
    .from('data_sources')
    .select('*')
    .eq('id', id)
    .single()
    
  const dataSource = data as any

  if (!dataSource || dataSource.user_id !== user.id) return notFound()

  return (
    <div className="space-y-8 animate-in fade-in duration-500 w-full max-w-[1200px] mx-auto pb-24">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <Link href="/dashboard" className="p-2.5 bg-white/5 border border-white/10 hover:bg-white/10 rounded-xl transition-colors">
            <ArrowLeft size={20} />
          </Link>
          <div>
            <h1 className="text-2xl font-bold">{dataSource.name}</h1>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-gray-400 mt-1">
              <span className="flex items-center gap-1.5"><Clock size={14} className="text-gray-500" /> {new Date(dataSource.created_at).toLocaleDateString()}</span>
              <span className="flex items-center gap-1.5"><FileText size={14} className="text-gray-500" /> {dataSource.sector || 'Uncategorized'}</span>
              <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 ${
                dataSource.status === 'analyzing' ? 'bg-amber-500/10 border border-amber-500/20 text-amber-500' : 'bg-teal-500/10 border border-teal-500/20 text-teal-400'
              }`}>
                {dataSource.status === 'analyzing' && <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse"></span>}
                {dataSource.status}
              </span>
            </div>
          </div>
        </div>
        
        <button className="bg-white/5 border border-white/10 text-white px-5 py-2.5 rounded-lg font-medium hover:bg-white/10 transition-colors flex items-center justify-center gap-2 shadow-sm">
          <Download size={18} /> Export PDF
        </button>
      </div>

      {dataSource.status === 'analyzing' ? (
        <div className="glass-card p-12 flex flex-col items-center justify-center text-center h-[500px]">
          <div className="w-16 h-16 rounded-full bg-amber-500/10 flex items-center justify-center mb-6 relative">
            <div className="absolute inset-0 rounded-full border-2 border-amber-500/30 border-t-amber-500 animate-spin"></div>
            <Activity size={24} className="text-amber-500" />
          </div>
          <h2 className="text-2xl font-bold mb-3">Claude is analyzing your data...</h2>
          <p className="text-gray-400 max-w-md mx-auto mb-8">
            The AI engine is currently mapping your schema, identifying {dataSource.sector || 'key'} metrics, and generating the dashboard layout. This usually takes less than a minute.
          </p>
          <div className="w-full max-w-md bg-white/5 rounded-full h-2 overflow-hidden">
            <div className="bg-gradient-to-r from-amber-500 to-teal-500 h-full w-2/3 animate-pulse rounded-full"></div>
          </div>
        </div>
      ) : (
        <ReportView dataSourceId={dataSource.id} />
      )}
    </div>
  )
}
