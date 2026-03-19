import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { login } from '@/app/actions/auth'

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ message: string }>
}) {
  const params = await searchParams
  const message = params.message
  
  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden bg-[#05070a]">
      <div className="blob blob-1"></div>
      <div className="blob blob-2"></div>
      
      <div className="glass-card w-full max-w-md p-8 md:p-10 relative z-10 animate-in fade-in zoom-in-95 duration-500">
        <div className="text-center mb-10">
          <Link href="/" className="text-2xl font-extrabold tracking-tight bg-gradient-to-br from-white to-gray-400 bg-clip-text text-transparent mb-2 inline-block">
            Avelion Insights
          </Link>
          <h1 className="text-3xl font-bold mt-4 mb-2 text-white">Welcome back</h1>
          <p className="text-gray-400">Log in to your account to continue</p>
        </div>
        
        <form className="space-y-6" action={login}>
          {message && <div className="text-red-400 text-sm font-medium bg-red-400/10 border border-red-400/20 p-3 rounded-lg">{message}</div>}
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-300" htmlFor="email">Email</label>
            <input 
              id="email" 
              name="email"
              type="email" 
              placeholder="you@company.com" 
              required
              className="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-gray-600 focus:outline-none focus:ring-2 focus:ring-teal-500/50 focus:border-teal-500/50 transition-all"
            />
          </div>
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <label className="text-sm font-medium text-gray-300" htmlFor="password">Password</label>
              <Link href="/login" className="text-sm text-teal-400 hover:text-teal-300 transition-colors">Forgot password?</Link>
            </div>
            <input 
              id="password" 
              name="password"
              type="password" 
              placeholder="••••••••" 
              required
              className="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-gray-600 focus:outline-none focus:ring-2 focus:ring-teal-500/50 focus:border-teal-500/50 transition-all"
            />
          </div>
          
          <button type="submit" className="w-full bg-gradient-to-br from-teal-500 to-violet-500 hover:from-teal-400 hover:to-violet-400 text-white px-5 py-3.5 rounded-lg font-medium transition-all shadow-[0_4px_14px_rgba(20,184,166,0.2)] flex justify-center items-center gap-2 group mt-2">
            Sign In <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </form>
        
        <div className="mt-8 text-center text-gray-400 text-sm">
          Don't have an account? <Link href="/signup" className="text-teal-400 hover:text-teal-300 font-medium transition-colors">Sign up</Link>
        </div>
      </div>
    </div>
  )
}
