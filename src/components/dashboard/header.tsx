import { Search, Bell, User } from "lucide-react";
import { createClient } from '@/lib/supabase/server'

export async function Header() {
  const supabase = await createClient()
  
  const { data: { user } } = await supabase.auth.getUser()
  
  let profileName = "Platform Overview";
  
  if (user) {
    const { data } = await supabase.from('profiles').select('full_name').eq('id', user.id).single()
    const profile = data as any
    if (profile?.full_name) {
      profileName = `Welcome back, ${profile.full_name.split(' ')[0]}`
    }
  }

  return (
    <header className="h-16 border-b border-white/10 bg-[#0a0e17]/50 backdrop-blur-md flex items-center justify-between px-8 sticky top-0 z-40 shrink-0">
      <div className="text-lg font-bold">{profileName}</div>
      <div className="flex items-center gap-5 text-gray-400">
        <button className="hover:text-white transition-colors"><Search size={20} /></button>
        <button className="hover:text-white transition-colors relative">
          <Bell size={20} />
          <span className="absolute top-0 right-0 w-2 h-2 bg-teal-500 rounded-full border border-[#0a0e17]"></span>
        </button>
        <div className="w-8 h-8 rounded-full bg-teal-500/20 text-teal-400 flex items-center justify-center border border-teal-500/50 cursor-pointer hover:bg-teal-500/30 transition-colors">
          <User size={16} />
        </div>
      </div>
    </header>
  );
}
