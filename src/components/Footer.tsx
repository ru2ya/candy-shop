import { Link } from 'react-router-dom'
import { BsInstagram, BsTiktok } from 'react-icons/bs'
import { useCatalog } from '../context/CatalogContext'
import { Reveal } from './Reveal'
import { cn } from '../lib/cn'

const SOCIALS = [
  {
    Icon: BsInstagram,
    label: 'Instagram',
    href: 'https://www.instagram.com/br_nuts_10/',
    linkClass: 'text-cocoa hover:bg-roast-100 hover:text-roast-700',
  },
  {
    Icon: BsTiktok,
    label: 'TikTok',
    href: 'https://www.tiktok.com/@brnuts10',
    linkClass: 'text-teal-500 hover:bg-teal-50 hover:text-teal-600',
  },
]

export function Footer() {
  const { categories } = useCatalog()
  return (
    <footer className="mt-auto border-t-2 border-roast-100 bg-gradient-to-b from-cream to-roast-100">
      <Reveal direction="up" amount={0.05}>
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link to="/" className="flex items-center gap-2">
            <img
              src="/logo.jpg"
              alt="BRNUTS logo"
              className="h-11 w-auto rounded-xl object-contain shadow-candy"
            />
            <span className="font-display text-2xl font-extrabold tracking-tight">
              <span className="text-gradient">br</span>
              <span className="text-cocoa">nuts</span>
            </span>
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-cocoa-soft">
            Votre coin snack du quartier : noix fraîchement torréfiées, Takis, chips croquantes et
            boissons fraîches. Prenez un sac, commandez en ligne, récupérez vite fait.
          </p>
        </div>

        <div>
          <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-roast-600">
            Boutique
          </h3>
          <ul className="mt-4 space-y-2">
            {categories.map((c) => (
              <li key={c.id}>
                <Link
                  to={`/shop?category=${c.id}`}
                  className="text-sm text-cocoa-soft transition hover:text-roast-600"
                >
                  {c.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-roast-600">
            Explorer
          </h3>
          <ul className="mt-4 space-y-2">
            {[
              { to: '/', label: 'Accueil' },
              { to: '/shop', label: 'Tous les snacks' },
              { to: '/cart', label: 'Votre panier' },
              { to: '/contact', label: 'Contact' },
            ].map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="text-sm text-cocoa-soft transition hover:text-roast-600">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-roast-600">
            Nous trouver
          </h3>
          <ul className="mt-4 space-y-2 text-sm text-cocoa-soft">
            <li>Bouira, Cité 70 Logements</li>
            <li>0558 87 37 13</li>
          </ul>
          <div className="mt-4 flex gap-2">
            {SOCIALS.map((s) => {
              const Icon = s.Icon
              return (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className={cn(
                    'flex h-10 w-10 items-center justify-center rounded-2xl border-2 border-roast-200 bg-white text-lg transition',
                    s.linkClass,
                  )}
                >
                  <Icon />
                </a>
              )
            })}
          </div>
        </div>
        </div>

        <div className="flex flex-col items-center gap-2 border-t border-roast-200/60 px-6 py-5 text-center text-xs text-cocoa-soft">
          <p>© {new Date().getFullYear()} BRNUTS Snack Co. — Tous droits réservés. Croquez responsablement.</p>
          <Link to="/admin" className="font-bold text-cocoa-soft/70 transition hover:text-roast-600">
            Espace admin
          </Link>
        </div>
      </Reveal>
    </footer>
  )
}