import Link from "next/link";

export function Navbar() {
  return (
    <nav className="glass-nav flex justify-between items-center py-6 px-8 md:px-16 sticky top-0 z-[100]">
      <div className="text-2xl font-extrabold tracking-tight bg-gradient-to-br from-white to-gray-400 bg-clip-text text-transparent">
        Avelion Insights
      </div>
      <div className="hidden md:flex gap-8 items-center">
        <Link href="#pipeline" className="text-[0.95rem] font-medium text-gray-100 hover:text-primary transition-colors">
          How It Works
        </Link>
        <Link href="#compare" className="text-[0.95rem] font-medium text-gray-100 hover:text-primary transition-colors">
          Compare
        </Link>
        <Link href="#pricing" className="text-[0.95rem] font-medium text-gray-100 hover:text-primary transition-colors">
          Pricing
        </Link>
        <Link href="/login" className="bg-white/5 border border-white/10 text-white px-6 py-2.5 rounded-lg font-medium hover:bg-white/10 transition-colors">
          Log In
        </Link>
      </div>
    </nav>
  );
}
