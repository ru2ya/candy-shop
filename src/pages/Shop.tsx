import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { BsSearch } from 'react-icons/bs'
import { ProductCard } from '../components/ProductCard'
import { Reveal } from '../components/Reveal'
import { Stagger, StaggerItem } from '../components/Stagger'
import { useCatalog } from '../context/CatalogContext'
import { cn } from '../lib/cn'

type SortKey = 'featured' | 'price-asc' | 'price-desc' | 'rating'

const SORT_OPTIONS: { key: SortKey; label: string }[] = [
  { key: 'featured', label: 'En vedette' },
  { key: 'price-asc', label: 'Prix : croissant' },
  { key: 'price-desc', label: 'Prix : décroissant' },
  { key: 'rating', label: 'Mieux notés' },
]

export function Shop() {
  const { products: catalogProducts, categories, categoryMap } = useCatalog()
  const [params, setParams] = useSearchParams()
  const category = params.get('category') ?? 'all'
  const [sort, setSort] = useState<SortKey>('featured')
  const [query, setQuery] = useState('')

  const setCategory = (value: string) => {
    if (value === 'all') params.delete('category')
    else params.set('category', value)
    setParams(params, { replace: true })
  }

  const products = useMemo(() => {
    const list = catalogProducts.filter((p) => {
      if (category !== 'all' && p.category !== category) return false
      if (query.trim()) {
        const q = query.toLowerCase()
        const haystack = `${p.name} ${p.tagline} ${p.description}`.toLowerCase()
        if (!haystack.includes(q)) return false
      }
      return true
    })
    const sorted = [...list]
    const defaultPrice = (p: (typeof catalogProducts)[number]) =>
      p.weighted ? p.pricePer100g ?? 0 : p.sizes[0].price
    switch (sort) {
      case 'price-asc':
        sorted.sort((a, b) => defaultPrice(a) - defaultPrice(b))
        break
      case 'price-desc':
        sorted.sort((a, b) => defaultPrice(b) - defaultPrice(a))
        break
      case 'rating':
        sorted.sort((a, b) => b.rating - a.rating)
        break
      default:
        sorted.sort((a, b) => Number(b.featured ?? false) - Number(a.featured ?? false))
    }
    return sorted
  }, [catalogProducts, category, sort, query])

  const activeCategory = category === 'all' ? null : categoryMap[category] ?? null

  return (
    <main>
      <section className="relative overflow-hidden border-b-2 border-roast-100 bg-gradient-to-r from-roast-100 via-amber-100 to-emerald-100">
        <div className="pointer-events-none absolute -right-8 top-0 h-44 w-44 rounded-full bg-white/60 blur-2xl" />
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16">
          <Reveal direction="up">
            <h1 className="font-display text-4xl font-extrabold tracking-tight text-cocoa sm:text-5xl">
              Le rayon <span className="text-gradient">BRNUTS</span>
            </h1>
            <p className="mt-3 max-w-xl text-lg text-cocoa-soft">
              {activeCategory
                ? `${activeCategory.label} — ${activeCategory.blurb.toLowerCase()}`
                : 'Noix, Takis, chips et boissons. Tout ce qu’on stocke de croustillant, dans un seul panier.'}
            </p>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        {/* Controls */}
        <Reveal direction="up" amount={0.1}>
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setCategory('all')}
              className={cn(
                'flex items-center gap-2 whitespace-nowrap rounded-full px-4 py-2.5 font-display text-sm font-bold transition',
                category === 'all'
                  ? 'bg-roast-600 text-white shadow-candy'
                  : 'border-2 border-roast-200 bg-white text-cocoa hover:bg-roast-50',
              )}
            >
              <BsSearch /> Tout
            </button>
            {categories.map((c) => {
              const Icon = c.icon
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setCategory(c.id)}
                  className={cn(
                    'flex items-center gap-2 whitespace-nowrap rounded-full px-4 py-2.5 font-display text-sm font-bold transition',
                    category === c.id
                      ? 'bg-roast-600 text-white shadow-candy'
                      : 'border-2 border-roast-200 bg-white text-cocoa hover:bg-roast-50',
                  )}
                >
                  <Icon /> {c.label}
                </button>
              )
            })}
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <label className="relative">
              <BsSearch className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-cocoa-soft" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Rechercher dans le rayon..."
                className="field pl-11"
              />
            </label>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortKey)}
              className="field cursor-pointer font-display font-bold text-cocoa"
              aria-label="Trier les produits"
            >
              {SORT_OPTIONS.map((o) => (
                <option key={o.key} value={o.key}>
                  Trier : {o.label}
                </option>
              ))}
            </select>
          </div>
          </div>
        </Reveal>

        {/* Result count */}
        <Reveal direction="up" delay={0.05} amount={0.1}>
          <p className="mt-6 text-sm font-semibold text-cocoa-soft">
            {products.length === 1
              ? `1 produit`
              : `${products.length} produits`}
            {category !== 'all' && activeCategory ? ` dans ${activeCategory.label}` : ''}
          </p>
        </Reveal>

        {/* Grid */}
        {products.length > 0 ? (
          <Stagger
            className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
            stagger={0.06}
            amount={0.05}
          >
            {products.map((p) => (
              <StaggerItem key={p.id}>
                <ProductCard product={p} />
              </StaggerItem>
            ))}
          </Stagger>
        ) : (
          <Reveal>
            <div className="mt-10 rounded-3xl border-2 border-dashed border-roast-300 bg-roast-50 p-14 text-center">
            <span className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl bg-white text-4xl text-roast-400 shadow-soft">
              <BsSearch />
            </span>
            <h3 className="mt-4 font-display text-2xl font-bold text-cocoa">Aucun résultat</h3>
            <p className="mt-2 text-cocoa-soft">
              Essayez un autre mot-clé — ou prenez tout le rayon avec « Tout ».
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('')
                setCategory('all')
              }}
              className="mt-6 rounded-full bg-roast-600 px-8 py-3 font-display font-bold text-white shadow-candy transition hover:bg-roast-700"
            >
              Effacer les filtres
            </button>
          </div>
          </Reveal>
        )}
      </section>
    </main>
  )
}