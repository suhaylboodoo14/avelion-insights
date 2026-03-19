import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { signup } from '@/app/actions/auth'

export default async function SignupPage({
  searchParams,
}: {
  searchParams: Promise<{ message: string }>
}) {
  const params = await searchParams
  const message = params.message
  
  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden bg-[#05070a]">
      <div className="blob blob-1" style={{ background: 'radial-gradient(circle, var(--primary), transparent 70%)', top: '-20%', left: '60%' }}></div>
      <div className="blob blob-2" style={{ background: 'radial-gradient(circle, var(--accent-1), transparent 70%)', top: '70%', left: '10%' }}></div>
      
      <div className="glass-card w-full max-w-md p-8 md:p-10 relative z-10 animate-in fade-in zoom-in-95 duration-500">
        <div className="text-center mb-10">
          <Link href="/" className="text-2xl font-extrabold tracking-tight bg-gradient-to-br from-white to-gray-400 bg-clip-text text-transparent mb-2 inline-block">
            Avelion Insights
          </Link>
          <h1 className="text-3xl font-bold mt-4 mb-2 text-white">Create an account</h1>
          <p className="text-gray-400">Enter your details to get started</p>
        </div>
        
        <form className="space-y-5" action={signup}>
          {message && <div className="text-red-400 text-sm font-medium bg-red-400/10 border border-red-400/20 p-3 rounded-lg">{message}</div>}
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-300" htmlFor="fullName">Full Name</label>
            <input 
              id="fullName" 
              name="fullName"
              type="text" 
              placeholder="Jane Doe" 
              required
              className="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-gray-600 focus:outline-none focus:ring-2 focus:ring-teal-500/50 focus:border-teal-500/50 transition-all"
            />
          </div>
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
            <label className="text-sm font-medium text-gray-300" htmlFor="password">Password</label>
            <input 
              id="password" 
              name="password"
              type="password" 
              placeholder="••••••••" 
              required
              className="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-gray-600 focus:outline-none focus:ring-2 focus:ring-teal-500/50 focus:border-teal-500/50 transition-all"
            />
          </div>
          
          <button type="submit" className="w-full bg-gradient-to-br from-violet-500 to-teal-500 hover:from-violet-400 hover:to-teal-400 text-white px-5 py-3.5 rounded-lg font-medium transition-all shadow-[0_4px_14px_rgba(139,92,246,0.2)] flex justify-center items-center gap-2 group mt-4">
            Create Account <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </form>
        
        <div className="mt-8 text-center text-gray-400 text-sm">
          Already have an account? <Link href="/login" className="text-teal-400 hover:text-teal-300 font-medium transition-colors">Log in</Link>
        </div>
      </div>
    </div>
  )
}
