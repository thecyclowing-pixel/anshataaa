import React from 'react'
import { Outlet, Link, useLocation } from 'react-router-dom'
import { Menu, X, ArrowRight } from 'lucide-react'

const links = [
  { to: '/', label: 'Home' },
  { to: '/case-studies', label: 'Case Studies' },
  { to: '/blog', label: 'Blog' },
  { to: '/careers', label: 'Careers' },
]

const Logo = () => (
  <div className="flex items-center gap-3">
    <img src="/anshata-logo.png" alt="ANSHATA IT SOLUTIONS LLP" className="h-9 w-auto" onError={(e)=>e.currentTarget.style.display='none'} />
    <span className="text-xl md:text-2xl font-extrabold tracking-wide text-primary">ANSHATA</span>
  </div>
)

export default function App() {
  const [open, setOpen] = React.useState(false)
  const location = useLocation()

  React.useEffect(()=>{ setOpen(false) }, [location.pathname])

  return (
    <div className="min-h-screen bg-bgsoft text-ink">
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-slate-200/60 backdrop-blur bg-white/80">
        <div className="mx-auto max-w-7xl px-4 md:px-8 h-16 flex items-center justify-between">
          <Link to="/"><Logo /></Link>
          <nav className="hidden md:flex items-center gap-6">
            {links.map(l => (
              <Link key={l.to} to={l.to} className={`text-sm font-medium transition ${location.pathname===l.to ? 'text-slate-900' : 'text-slate-600 hover:text-slate-900'}`}>
                {l.label}
              </Link>
            ))}
            <a href="#contact" className="btn-primary">Get Quote <ArrowRight size={16} /></a>
          </nav>
          <button className="md:hidden p-2 rounded-xl border border-slate-200" onClick={()=>setOpen(!open)} aria-label="Toggle Menu">
            {open ? <X /> : <Menu />}
          </button>
        </div>
        {open && (
          <div className="md:hidden bg-white border-t border-slate-200">
            <div className="mx-auto max-w-7xl px-4 md:px-8 py-3 flex flex-col gap-1">
              {links.map(l => (
                <Link key={l.to} to={l.to} className={`text-left py-3 px-2 rounded-lg ${location.pathname===l.to ? 'bg-slate-50' : 'hover:bg-slate-50'}`}>
                  {l.label}
                </Link>
              ))}
              <a href="#contact" className="btn-primary">Get Quote <ArrowRight size={16} /></a>
            </div>
          </div>
        )}
      </header>
      <main className="pt-16">
        <Outlet />
      </main>
      <footer className="py-10 mt-16 bg-white border-t border-slate-200">
        <div className="mx-auto max-w-7xl px-4 md:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-sm text-slate-600">© {new Date().getFullYear()} ANSHATA IT SOLUTIONS LLP. All rights reserved.</div>
          <div className="flex items-center gap-6 text-sm">
            <a href="#" className="hover:underline">Privacy</a>
            <a href="#" className="hover:underline">Terms</a>
            <a href="#home" className="hover:underline">Back to top</a>
          </div>
        </div>
      </footer>
    </div>
  )
}
