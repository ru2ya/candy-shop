import { useState } from 'react'
import { BsPlus, BsX, BsTrash } from 'react-icons/bs'
import {
  iconForKey,
  PRODUCT_ICONS,
  type Product,
  type SizeOption,
} from '../../data/products'
import { cn } from '../../lib/cn'

export const GRADIENTS = [
  'from-roast-300 via-amber-300 to-roast-100',
  'from-amber-400 via-amber-300 to-roast-200',
  'from-roast-400 via-roast-300 to-amber-300',
  'from-amber-300 via-amber-200 to-roast-200',
  'from-amber-300 via-cream to-emerald-200',
  'from-cream via-amber-200 to-roast-200',
  'from-amber-200 via-cream to-roast-200',
  'from-emerald-200 via-cream to-amber-100',
]

export const BADGES = ['Meilleure vente', 'Nouveau', 'Tendance'] as const

const inputCls =
  'field !py-2.5 text-sm'
const labelCls = 'block text-xs font-extrabold uppercase tracking-wide text-cocoa-soft'

interface ProductFormProps {
  initial: Product | null
  categoryIds: string[]
  onSave: (product: Product) => void
  onClose: () => void
}

export function ProductForm({ initial, categoryIds, onSave, onClose }: ProductFormProps) {
  const isEdit = Boolean(initial)
  const [product, setProduct] = useState<Product>(
    () =>
      initial ?? {
        id: '',
        name: '',
        tagline: '',
        description: '',
        category: categoryIds[0] ?? '',
        icon: iconForKey('peanut'),
        iconKey: 'peanut',
        gradient: GRADIENTS[0],
        sizes: [{ id: 'single', label: 'Unitaire', price: 100 }],
        flavors: [{ id: 'nature', label: 'Nature' }],
        weighted: false,
        rating: 4.5,
        reviews: 0,
        ingredients: '',
        allergens: [],
        featured: false,
      },
  )

  const set = <K extends keyof Product>(key: K, value: Product[K]) =>
    setProduct((p) => ({ ...p, [key]: value }))

  const setSize = (index: number, patch: Partial<SizeOption>) =>
    setProduct((p) => ({
      ...p,
      sizes: p.sizes.map((s, i) => (i === index ? { ...s, ...patch } : s)),
    }))

  const addSize = () =>
    setProduct((p) => ({
      ...p,
      sizes: [...p.sizes, { id: `size-${Date.now()}-${p.sizes.length}`, label: '', price: 100 }],
    }))

  const setFlavor = (index: number, label: string) =>
    setProduct((p) => ({
      ...p,
      flavors: p.flavors.map((f, i) => (i === index ? { ...f, label } : f)),
    }))

  const setAllergen = (index: number, value: string) =>
    setProduct((p) => ({
      ...p,
      allergens: p.allergens.map((a, i) => (i === index ? value : a)),
    }))

  const valid = product.name.trim().length > 0 && product.category.length > 0

  const submit = () => {
    if (!valid) return
    const id =
      product.id ||
      `${product.name.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')}-${Date.now().toString(36)}`
    onSave({ ...product, id })
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-roast-900/60 p-4 backdrop-blur-sm sm:p-8"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl rounded-3xl bg-white p-6 shadow-candy sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          <h2 className="font-display text-2xl font-extrabold text-cocoa">
            {isEdit ? 'Modifier le produit' : 'Nouveau produit'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer"
            className="flex h-10 w-10 items-center justify-center rounded-2xl border-2 border-roast-200 text-cocoa-soft transition hover:bg-roast-50 hover:text-roast-600"
          >
            <BsX className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label className={labelCls}>Nom *</label>
            <input
              className={cn(inputCls, 'mt-1.5')}
              value={product.name}
              onChange={(e) => set('name', e.target.value)}
              placeholder="Ex. Cacahuètes épicées"
            />
          </div>

          <div>
            <label className={labelCls}>Catégorie *</label>
            <select
              className={cn(inputCls, 'mt-1.5 cursor-pointer font-bold')}
              value={product.category}
              onChange={(e) => set('category', e.target.value)}
            >
              {categoryIds.map((id) => (
                <option key={id} value={id}>
                  {id}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className={labelCls}>Badge</label>
            <select
              className={cn(inputCls, 'mt-1.5 cursor-pointer font-bold')}
              value={product.badge ?? ''}
              onChange={(e) => set('badge', (e.target.value || undefined) as Product['badge'])}
            >
              <option value="">Aucun</option>
              {BADGES.map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>
          </div>

          <div className="sm:col-span-2">
            <label className={labelCls}>Slogan</label>
            <input
              className={cn(inputCls, 'mt-1.5')}
              value={product.tagline}
              onChange={(e) => set('tagline', e.target.value)}
              placeholder="Petite phrase d'accroche"
            />
          </div>

          <div className="sm:col-span-2">
            <label className={labelCls}>Description</label>
            <textarea
              className={cn(inputCls, 'mt-1.5 min-h-24 resize-y')}
              value={product.description}
              onChange={(e) => set('description', e.target.value)}
            />
          </div>

          <div>
            <label className={labelCls}>Image URL (optionnel)</label>
            <input
              className={cn(inputCls, 'mt-1.5')}
              value={product.image ?? ''}
              onChange={(e) => set('image', e.target.value || undefined)}
              placeholder="/mon-produit.png"
            />
          </div>

          <div>
            <label className={labelCls}>Dégradé</label>
            <select
              className={cn(inputCls, 'mt-1.5 cursor-pointer font-bold')}
              value={product.gradient}
              onChange={(e) => set('gradient', e.target.value)}
            >
              {GRADIENTS.map((g) => (
                <option key={g} value={g}>
                  {g}
                </option>
              ))}
            </select>
          </div>

          <div className="sm:col-span-2">
            <label className={labelCls}>Icône</label>
            <div className="mt-1.5 flex flex-wrap gap-2">
              {Object.entries(PRODUCT_ICONS).map(([key, Icon]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => {
                    set('iconKey', key)
                    set('icon', Icon)
                  }}
                  className={cn(
                    'flex h-11 w-11 items-center justify-center rounded-2xl border-2 text-xl transition',
                    product.iconKey === key
                      ? 'border-roast-600 bg-roast-50 text-roast-600'
                      : 'border-roast-200 bg-white text-cocoa-soft hover:border-roast-400',
                  )}
                >
                  <Icon />
                </button>
              ))}
            </div>
          </div>

          <div className="sm:col-span-2 rounded-2xl border-2 border-roast-100 bg-roast-50 p-4">
            <label className="flex cursor-pointer items-center gap-3">
              <input
                type="checkbox"
                checked={Boolean(product.weighted)}
                onChange={(e) => set('weighted', e.target.checked)}
                className="h-5 w-5 accent-roast-600"
              />
              <span className="font-display font-bold text-cocoa">
                Vendu au poids (grammes)
              </span>
            </label>
            {product.weighted ? (
              <div className="mt-4">
                <label className={labelCls}>Prix par 100g (DA)</label>
                <input
                  type="number"
                  min={1}
                  className={cn(inputCls, 'mt-1.5 max-w-48')}
                  value={product.pricePer100g ?? 0}
                  onChange={(e) => set('pricePer100g', Math.max(1, Number(e.target.value)))}
                />
              </div>
            ) : (
              <div className="mt-4">
                <div className="flex items-center justify-between">
                  <span className={labelCls}>Formats & prix (DA)</span>
                  <button
                    type="button"
                    onClick={addSize}
                    className="flex items-center gap-1 rounded-full bg-roast-600 px-3 py-1.5 text-xs font-bold text-white transition hover:bg-roast-700"
                  >
                    <BsPlus /> Format
                  </button>
                </div>
                <div className="mt-2 space-y-2">
                  {product.sizes.map((s, i) => (
                    <div key={s.id} className="flex items-center gap-2">
                      <input
                        className={cn(inputCls, 'flex-1')}
                        value={s.label}
                        onChange={(e) => setSize(i, { label: e.target.value })}
                        placeholder="Format · 100g"
                      />
                      <input
                        type="number"
                        min={1}
                        className={cn(inputCls, 'w-28')}
                        value={s.price}
                        onChange={(e) => setSize(i, { price: Math.max(1, Number(e.target.value)) })}
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setProduct((p) => ({ ...p, sizes: p.sizes.filter((_, j) => j !== i) }))
                        }
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border-2 border-roast-200 text-cocoa-soft transition hover:border-red-300 hover:text-red-500"
                        aria-label="Supprimer le format"
                      >
                        <BsTrash />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="sm:col-span-2">
            <label className={labelCls}>Types / saveurs</label>
            <div className="mt-1.5 space-y-2">
              {product.flavors.map((f, i) => (
                <div key={f.id} className="flex items-center gap-2">
                  <input
                    className={cn(inputCls, 'flex-1')}
                    value={f.label}
                    onChange={(e) => setFlavor(i, e.target.value)}
                    placeholder="Ex. Nature"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setProduct((p) => ({ ...p, flavors: p.flavors.filter((_, j) => j !== i) }))
                    }
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border-2 border-roast-200 text-cocoa-soft transition hover:border-red-300 hover:text-red-500"
                    aria-label="Supprimer la saveur"
                  >
                    <BsTrash />
                  </button>
                </div>
              ))}
              <button
                type="button"
                onClick={() =>
                  setProduct((p) => ({
                    ...p,
                    flavors: [...p.flavors, { id: `flavor-${Date.now()}`, label: '' }],
                  }))
                }
                className="flex items-center gap-1 rounded-full border-2 border-roast-200 px-3 py-1.5 text-xs font-bold text-roast-600 transition hover:bg-roast-50"
              >
                <BsPlus /> Ajouter une saveur
              </button>
            </div>
          </div>

          <div>
            <label className={labelCls}>Note</label>
            <input
              type="number"
              min={0}
              max={5}
              step={0.1}
              className={cn(inputCls, 'mt-1.5')}
              value={product.rating}
              onChange={(e) => set('rating', Number(e.target.value))}
            />
          </div>

          <div>
            <label className={labelCls}>Nombre d'avis</label>
            <input
              type="number"
              min={0}
              className={cn(inputCls, 'mt-1.5')}
              value={product.reviews}
              onChange={(e) => set('reviews', Number(e.target.value))}
            />
          </div>

          <div className="sm:col-span-2">
            <label className={labelCls}>Ingrédients</label>
            <textarea
              className={cn(inputCls, 'mt-1.5 min-h-20 resize-y')}
              value={product.ingredients}
              onChange={(e) => set('ingredients', e.target.value)}
            />
          </div>

          <div className="sm:col-span-2">
            <label className={labelCls}>Allergènes</label>
            <div className="mt-1.5 space-y-2">
              {product.allergens.map((a, i) => (
                <div key={i} className="flex items-center gap-2">
                  <input
                    className={cn(inputCls, 'flex-1')}
                    value={a}
                    onChange={(e) => setAllergen(i, e.target.value)}
                    placeholder="Ex. Contient des fruits à coque"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setProduct((p) => ({
                        ...p,
                        allergens: p.allergens.filter((_, j) => j !== i),
                      }))
                    }
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border-2 border-roast-200 text-cocoa-soft transition hover:border-red-300 hover:text-red-500"
                    aria-label="Supprimer l'allergène"
                  >
                    <BsTrash />
                  </button>
                </div>
              ))}
              <button
                type="button"
                onClick={() => setProduct((p) => ({ ...p, allergens: [...p.allergens, ''] }))}
                className="flex items-center gap-1 rounded-full border-2 border-roast-200 px-3 py-1.5 text-xs font-bold text-roast-600 transition hover:bg-roast-50"
              >
                <BsPlus /> Ajouter un allergène
              </button>
            </div>
          </div>

          <label className="flex cursor-pointer items-center gap-3 sm:col-span-2">
            <input
              type="checkbox"
              checked={Boolean(product.featured)}
              onChange={(e) => set('featured', e.target.checked)}
              className="h-5 w-5 accent-roast-600"
            />
            <span className="font-display font-bold text-cocoa">Mettre en avant sur l'accueil</span>
          </label>
        </div>

        <div className="mt-8 flex flex-wrap justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border-2 border-roast-200 px-6 py-3 font-display font-bold text-cocoa transition hover:bg-roast-50"
          >
            Annuler
          </button>
          <button
            type="button"
            onClick={submit}
            disabled={!valid}
            className="rounded-full bg-gradient-to-r from-roast-600 to-roast-500 px-8 py-3 font-display font-bold text-white shadow-candy transition hover:-translate-y-0.5 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40"
          >
            {isEdit ? 'Enregistrer' : 'Créer le produit'}
          </button>
        </div>
      </div>
    </div>
  )
}