import { useState } from 'react'
import { BsPlus, BsPencil, BsTrash, BsStarFill, BsSearch } from 'react-icons/bs'
import { formatPrice, type Product } from '../../data/products'
import { useCatalog } from '../../context/CatalogContext'
import { ProductForm } from './ProductForm'
import { AdminLayout } from './AdminLayout'
import { cn } from '../../lib/cn'

export function AdminProducts() {
  const { products, categories, addProduct, updateProduct, deleteProduct } = useCatalog()
  const [query, setQuery] = useState('')
  const [editing, setEditing] = useState<Product | null>(null)
  const [creating, setCreating] = useState(false)
  const [confirmId, setConfirmId] = useState<string | null>(null)

  const categoryIds = categories.map((c) => c.id)
  const filtered = products.filter(
    (p) =>
      !query.trim() ||
      `${p.name} ${p.tagline} ${p.category}`.toLowerCase().includes(query.toLowerCase()),
  )

  const priceLabel = (p: Product) =>
    p.weighted ? `${formatPrice(p.pricePer100g ?? 0)} / 100g` : formatPrice(p.sizes[0]?.price ?? 0)

  const handleSave = (product: Product) => {
    if (editing) updateProduct(editing.id, product)
    else addProduct(product)
    setEditing(null)
    setCreating(false)
  }

  return (
    <AdminLayout>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-3xl font-extrabold text-cocoa">Produits</h1>
          <p className="mt-1 text-sm text-cocoa-soft">
            {products.length} produits · {categories.length} catégories
          </p>
        </div>
        <button
          type="button"
          onClick={() => setCreating(true)}
          className="flex items-center gap-2 rounded-full bg-gradient-to-r from-roast-600 to-roast-500 px-6 py-3 font-display font-bold text-white shadow-candy transition hover:-translate-y-0.5 active:scale-95"
        >
          <BsPlus className="text-xl" /> Nouveau produit
        </button>
      </div>

      <div className="mt-6">
        <label className="relative block max-w-sm">
          <BsSearch className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-cocoa-soft" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Rechercher un produit..."
            className="field pl-11"
          />
        </label>
      </div>

      <div className="mt-5 overflow-hidden rounded-3xl border-2 border-roast-100 bg-white shadow-soft">
        {filtered.length === 0 ? (
          <p className="p-10 text-center text-cocoa-soft">Aucun produit trouvé.</p>
        ) : (
          <ul className="divide-y-2 divide-roast-100">
            {filtered.map((p) => {
              const Icon = p.icon
              return (
                <li key={p.id} className="flex flex-wrap items-center gap-4 p-4">
                  <span
                    className={cn(
                      'flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br text-2xl text-roast-700',
                      p.gradient,
                    )}
                  >
                    {p.image ? (
                      <img src={p.image} alt={p.name} className="h-full w-full object-cover" />
                    ) : (
                      <Icon />
                    )}
                  </span>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="font-display font-bold text-cocoa">{p.name}</p>
                      {p.featured && (
                        <span className="flex items-center gap-1 rounded-full bg-amber-100 px-2 py-0.5 text-[11px] font-extrabold text-roast-700">
                          <BsStarFill /> Vedette
                        </span>
                      )}
                      {p.badge && (
                        <span className="rounded-full bg-roast-600 px-2 py-0.5 text-[11px] font-extrabold uppercase text-white">
                          {p.badge}
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 truncate text-sm text-cocoa-soft">
                      {p.category} · {p.weighted ? 'Au poids' : p.sizes.length + ' format(s)'} ·{' '}
                      {priceLabel(p)}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setEditing(p)}
                      aria-label={`Modifier ${p.name}`}
                      className="flex h-10 w-10 items-center justify-center rounded-xl border-2 border-roast-200 text-cocoa transition hover:border-roast-400 hover:bg-roast-50 hover:text-roast-600"
                    >
                      <BsPencil />
                    </button>
                    {confirmId === p.id ? (
                      <div className="flex items-center gap-2 rounded-xl border-2 border-red-200 bg-red-50 px-3 py-1.5">
                        <span className="text-xs font-bold text-red-600">Supprimer ?</span>
                        <button
                          type="button"
                          onClick={() => {
                            deleteProduct(p.id)
                            setConfirmId(null)
                          }}
                          className="rounded-lg bg-red-500 px-2.5 py-1 text-xs font-bold text-white transition hover:bg-red-600"
                        >
                          Oui
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmId(null)}
                          className="rounded-lg border border-red-300 px-2.5 py-1 text-xs font-bold text-red-600 transition hover:bg-red-100"
                        >
                          Non
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmId(p.id)}
                        aria-label={`Supprimer ${p.name}`}
                        className="flex h-10 w-10 items-center justify-center rounded-xl border-2 border-roast-200 text-cocoa transition hover:border-red-300 hover:bg-red-50 hover:text-red-500"
                      >
                        <BsTrash />
                      </button>
                    )}
                  </div>
                </li>
              )
            })}
          </ul>
        )}
      </div>

      {(creating || editing) && (
        <ProductForm
          initial={editing}
          categoryIds={categoryIds}
          onSave={handleSave}
          onClose={() => {
            setCreating(false)
            setEditing(null)
          }}
        />
      )}
    </AdminLayout>
  )
}