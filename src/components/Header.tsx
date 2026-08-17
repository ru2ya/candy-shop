import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { BsCartFill, BsList, BsX } from 'react-icons/bs'
import { useCart } from '../context/CartContext'
import { cn } from '../lib/cn'
import { Marquee } from './Marquee'

const NAV = [
  { to: '/', label: 'Accueil' },
  { to: '/shop', label: 'Boutique' },
  { to: '/about', label: 'À propos' },
  { to: '/contact', label: 'Contact' },
]

const HEADER_TICKER = [
  'Torréfié frais chaque jour',
  'Takis',
  'Noix',
  'Chips',
  'Boissons fraîches',
  'Prêt en quelques minutes',
]

export function Header() {
  const { count } = useCart()
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50">
      <div className="overflow-hidden bg-gradient-to-r from-amber-400 to-amber-300 text-roast-900">
        <Marquee items={HEADER_TICKER} className="py-2" />
      </div>

      <div className="border-b-2 border-roast-100 bg-cream/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <Link to="/" className="flex items-center gap-2" onClick={() => setOpen(false)}>
            <img
              src="/logo.jpg"
              alt="BRNUTS logo"
              className="h-11 w-auto rounded-xl object-contain shadow-candy sm:h-12"
            />
            <span className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
              <span className="text-gradient">br</span>
              <span className="text-cocoa">nuts</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-1 md:flex">
            {NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  cn(
                    'rounded-full px-4 py-2 font-display text-sm font-bold transition hover:bg-roast-100 hover:text-roast-700',
                    isActive ? 'bg-roast-100 text-roast-700' : 'text-cocoa',
                  )
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              to="/cart"
              key={count}
              className={cn(
                'relative flex h-11 w-11 items-center justify-center rounded-2xl bg-roast-600 text-xl text-white shadow-candy transition hover:bg-roast-700 active:scale-90',
                count > 0 && 'animate-wiggle',
              )}
              aria-label={`Panier avec ${count} article${count > 1 ? 's' : ''}`}
            >
              <BsCartFill />
              {count > 0 && (
                <span className="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 animate-pop items-center justify-center rounded-full bg-amber-400 px-1 text-[11px] font-extrabold text-cocoa shadow-lift">
                  {count}
                </span>
              )}
            </Link>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="flex h-11 w-11 items-center justify-center rounded-2xl border-2 border-roast-200 text-cocoa transition hover:bg-roast-50 md:hidden"
              aria-label="Ouvrir le menu"
              aria-expanded={open}
            >
              {open ? <BsX className="h-6 w-6" /> : <BsList className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {open && (
          <nav className="animate-pop border-t-2 border-roast-100 bg-cream px-4 pb-4 pt-2 md:hidden">
            {NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  cn(
                    'block rounded-2xl px-4 py-3 font-display text-lg font-bold transition',
                    isActive ? 'bg-roast-100 text-roast-700' : 'text-cocoa hover:bg-roast-50',
                  )
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        )}
      </div>
    </header>
  )
}