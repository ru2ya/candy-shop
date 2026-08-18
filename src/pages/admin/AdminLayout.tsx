import { NavLink, Link, useNavigate } from 'react-router-dom'
import type { ReactNode } from 'react'
import { BsBoxSeam, BsTags, BsReceipt, BsBoxArrowRight, BsGlobe2, BsLayoutSidebar } from 'react-icons/bs'
import { logoutAdmin } from '../../lib/adminAuth'
import { cn } from '../../lib/cn'

const NAV = [
  { to: '/admin/products', label: 'Produits', icon: BsBoxSeam },
  { to: '/admin/categories', label: 'Catégories', icon: BsTags },
  { to: '/admin/orders', label: 'Commandes', icon: BsReceipt },
]

export function AdminLayout({ children }: { children: ReactNode }) {
  const navigate = useNavigate()

  const handleLogout = () => {
    logoutAdmin()
    navigate('/admin', { replace: true })
  }

  return (
    <main className="flex min-h-screen bg-roast-50">
      <aside className="hidden w-64 shrink-0 flex-col border-r-2 border-roast-200 bg-roast-900 p-5 lg:flex">
        <Link to="/" className="flex items-center gap-2">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-amber-400 to-amber-300 text-xl text-roast-900 shadow-candy">
            <BsLayoutSidebar />
          </span>
          <div>
            <p className="font-display text-lg font-extrabold leading-none text-white">BRNUTS</p>
            <p className="text-xs font-bold uppercase tracking-wider text-amber-400">Admin</p>
          </div>
        </Link>

        <nav className="mt-8 space-y-1">
          {NAV.map((item) => {
            const Icon = item.icon
            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  cn(
                    'flex items-center gap-3 rounded-2xl px-4 py-3 font-display text-sm font-bold transition',
                    isActive
                      ? 'bg-amber-400 text-roast-900 shadow-candy'
                      : 'text-white/70 hover:bg-white/10 hover:text-white',
                  )
                }
              >
                <Icon className="text-lg" /> {item.label}
              </NavLink>
            )
          })}
        </nav>

        <div className="mt-auto space-y-1">
          <Link
            to="/"
            className="flex items-center gap-3 rounded-2xl px-4 py-3 font-display text-sm font-bold text-white/70 transition hover:bg-white/10 hover:text-white"
          >
            <BsGlobe2 className="text-lg" /> Voir le site
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-2xl px-4 py-3 font-display text-sm font-bold text-white/70 transition hover:bg-white/10 hover:text-white"
          >
            <BsBoxArrowRight className="text-lg" /> Déconnexion
          </button>
        </div>
      </aside>

      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2 overflow-x-auto border-b-2 border-roast-200 bg-white px-4 py-3 lg:hidden">
          {NAV.map((item) => {
            const Icon = item.icon
            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  cn(
                    'flex shrink-0 items-center gap-2 rounded-full px-4 py-2 font-display text-sm font-bold transition',
                    isActive
                      ? 'bg-roast-600 text-white'
                      : 'border-2 border-roast-200 bg-white text-cocoa',
                  )
                }
              >
                <Icon /> {item.label}
              </NavLink>
            )
          })}
          <button
            type="button"
            onClick={handleLogout}
            className="flex shrink-0 items-center gap-2 rounded-full border-2 border-roast-200 bg-white px-4 py-2 font-display text-sm font-bold text-cocoa"
          >
            <BsBoxArrowRight /> Quitter
          </button>
        </div>
        <div className="p-5 sm:p-8">{children}</div>
      </div>
    </main>
  )
}