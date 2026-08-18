import { useState } from 'react'
import { BsPlus, BsPencil, BsTrash } from 'react-icons/bs'
import { PRODUCT_ICONS, type Category } from '../../data/products'
import { useCatalog } from '../../context/CatalogContext'
import { AdminLayout } from './AdminLayout'
import { cn } from '../../lib/cn'

const inputCls = 'field !py-2.5 text-sm'
const labelCls = 'block text-xs font-extrabold uppercase tracking-wide text-cocoa-soft'

export function AdminCategories() {
  const { categories, products, addCategory, updateCategory, deleteCategory } = useCatalog()
  const [editing, setEditing] = useState<Category | null>(null)
  const [creating, setCreating] = useState(false)
  const [confirmId, setConfirmId] = useState<string | null>(null)

  const formOpen = creating || Boolean(editing)

  const countFor = (id: string) => products.filter((p) => p.category === id).length

  return (
    <AdminLayout>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-3xl font-extrabold text-cocoa">Catégories</h1>
          <p className="mt-1 text-sm text-cocoa-soft">{categories.length} catégories</p>
        </div>
        <button
          type="button"
          onClick={() => setCreating(true)}
          className="flex items-center gap-2 rounded-full bg-gradient-to-r from-roast-600 to-roast-500 px-6 py-3 font-display font-bold text-white shadow-candy transition hover:-translate-y-0.5 active:scale-95"
        >
          <BsPlus className="text-xl" /> Nouvelle catégorie
        </button>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((c) => {
          const Icon = c.icon
          const count = countFor(c.id)
          return (
            <div
              key={c.id}
              className="flex flex-col rounded-3xl border-2 border-roast-100 bg-white p-5 shadow-soft"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-roast-100 to-amber-100 text-2xl text-roast-700">
                  <Icon />
                </span>
                <div className="min-w-0">
                  <p className="truncate font-display font-bold text-cocoa">{c.label}</p>
                  <p className="text-xs font-semibold text-cocoa-soft">
                    {count} produit{count === 1 ? '' : 's'}
                  </p>
                </div>
              </div>
              <p className="mt-3 line-clamp-2 flex-1 text-sm text-cocoa-soft">{c.blurb}</p>
              <div className="mt-4 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setEditing(c)}
                  aria-label={`Modifier ${c.label}`}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border-2 border-roast-200 text-cocoa transition hover:border-roast-400 hover:bg-roast-50 hover:text-roast-600"
                >
                  <BsPencil />
                </button>
                {confirmId === c.id ? (
                  <div className="flex items-center gap-2 rounded-xl border-2 border-red-200 bg-red-50 px-3 py-1.5">
                    <span className="text-xs font-bold text-red-600">Supprimer ?</span>
                    <button
                      type="button"
                      onClick={() => {
                        deleteCategory(c.id)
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
                    onClick={() => setConfirmId(c.id)}
                    aria-label={`Supprimer ${c.label}`}
                    className="flex h-10 w-10 items-center justify-center rounded-xl border-2 border-roast-200 text-cocoa transition hover:border-red-300 hover:bg-red-50 hover:text-red-500"
                  >
                    <BsTrash />
                  </button>
                )}
              </div>
            </div>
          )
        })}
      </div>

      {formOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-roast-900/60 p-4 backdrop-blur-sm sm:p-8"
          onClick={() => {
            setCreating(false)
            setEditing(null)
          }}
        >
          <CategoryForm
            initial={editing}
            onSave={(category) => {
              if (editing) updateCategory(editing.id, category)
              else addCategory(category)
              setCreating(false)
              setEditing(null)
            }}
            onClose={() => {
              setCreating(false)
              setEditing(null)
            }}
          />
        </div>
      )}
    </AdminLayout>
  )
}

function CategoryForm({
  initial,
  onSave,
  onClose,
}: {
  initial: Category | null
  onSave: (category: Category) => void
  onClose: () => void
}) {
  const [id, setId] = useState(initial?.id ?? '')
  const [label, setLabel] = useState(initial?.label ?? '')
  const [blurb, setBlurb] = useState(initial?.blurb ?? '')
  const [iconKey, setIconKey] = useState(initial?.iconKey ?? 'peanut')

  const valid = label.trim().length > 0 && id.trim().length > 0

  const submit = () => {
    if (!valid) return
    const finalId =
      id.trim() ||
      label.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-')
    onSave({
      id: finalId,
      label: label.trim(),
      blurb: blurb.trim(),
      icon: PRODUCT_ICONS[iconKey],
      iconKey,
    })
  }

  return (
    <div
      className="w-full max-w-md rounded-3xl bg-white p-6 shadow-candy sm:p-8"
      onClick={(e) => e.stopPropagation()}
    >
      <h2 className="font-display text-2xl font-extrabold text-cocoa">
        {initial ? 'Modifier la catégorie' : 'Nouvelle catégorie'}
      </h2>

      <div className="mt-6 space-y-4">
        <div>
          <label className={labelCls}>Libellé *</label>
          <input
            className={cn(inputCls, 'mt-1.5')}
            value={label}
            onChange={(e) => setLabel(e.target.value)}
            placeholder="Ex. Grignotines"
          />
        </div>
        <div>
          <label className={labelCls}>Identifiant (slug)</label>
          <input
            className={cn(inputCls, 'mt-1.5')}
            value={id}
            onChange={(e) => setId(e.target.value)}
            placeholder="gringnotines"
          />
        </div>
        <div>
          <label className={labelCls}>Description courte</label>
          <input
            className={cn(inputCls, 'mt-1.5')}
            value={blurb}
            onChange={(e) => setBlurb(e.target.value)}
            placeholder="Ex. Tout ce qui croustille"
          />
        </div>
        <div>
          <label className={labelCls}>Icône</label>
          <div className="mt-1.5 flex flex-wrap gap-2">
            {Object.entries(PRODUCT_ICONS).map(([key, Icon]) => (
              <button
                key={key}
                type="button"
                onClick={() => setIconKey(key)}
                className={cn(
                  'flex h-11 w-11 items-center justify-center rounded-2xl border-2 text-xl transition',
                  iconKey === key
                    ? 'border-roast-600 bg-roast-50 text-roast-600'
                    : 'border-roast-200 bg-white text-cocoa-soft hover:border-roast-400',
                )}
              >
                <Icon />
              </button>
            ))}
          </div>
        </div>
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
          {initial ? 'Enregistrer' : 'Créer'}
        </button>
      </div>
    </div>
  )
}