import { useMemo, useState } from 'react'
import { BsTrash, BsBoxArrowUpRight } from 'react-icons/bs'
import { formatPrice } from '../../data/products'
import { useCatalog } from '../../context/CatalogContext'
import { AdminLayout } from './AdminLayout'
import { cn } from '../../lib/cn'

type OrderStatus = 'nouvelle' | 'en-cours' | 'prete' | 'terminee' | 'annulee'

const STATUSES: { key: OrderStatus; label: string; cls: string }[] = [
  { key: 'nouvelle', label: 'Nouvelle', cls: 'bg-blue-100 text-blue-700' },
  { key: 'en-cours', label: 'En cours', cls: 'bg-amber-100 text-amber-700' },
  { key: 'prete', label: 'Prête', cls: 'bg-emerald-100 text-emerald-700' },
  { key: 'terminee', label: 'Terminée', cls: 'bg-roast-100 text-roast-700' },
  { key: 'annulee', label: 'Annulée', cls: 'bg-red-100 text-red-700' },
]

interface OrderRecord {
  number: string
  placedAt: string
  customer: {
    name: string
    email: string
    phone?: string
    fulfillment: string
    address?: string
    notes?: string
  }
  lines: { productId: string; sizeId: string; flavorId: string; qty: number; grams?: number }[]
  total: number
}

const STATUSES_KEY = 'sweetspot-order-statuses'

function loadOrders(): OrderRecord[] {
  try {
    const raw = localStorage.getItem('sweetspot-orders')
    return raw ? (JSON.parse(raw) as OrderRecord[]) : []
  } catch {
    return []
  }
}

function loadStatuses(): Record<string, OrderStatus> {
  try {
    const raw = localStorage.getItem(STATUSES_KEY)
    return raw ? (JSON.parse(raw) as Record<string, OrderStatus>) : {}
  } catch {
    return {}
  }
}

export function AdminOrders() {
  const { getProduct } = useCatalog()
  const [orders, setOrders] = useState<OrderRecord[]>(loadOrders)
  const [statuses, setStatuses] = useState<Record<string, OrderStatus>>(loadStatuses)
  const [expanded, setExpanded] = useState<string | null>(null)
  const [filter, setFilter] = useState<OrderStatus | 'toutes'>('toutes')

  const setStatus = (number: string, status: OrderStatus) => {
    const next = { ...statuses, [number]: status }
    setStatuses(next)
    localStorage.setItem(STATUSES_KEY, JSON.stringify(next))
  }

  const removeOrder = (number: string) => {
    const next = orders.filter((o) => o.number !== number)
    setOrders(next)
    localStorage.setItem('sweetspot-orders', JSON.stringify(next))
  }

  const filtered = useMemo(
    () =>
      [...orders]
        .sort((a, b) => b.placedAt.localeCompare(a.placedAt))
        .filter((o) => filter === 'toutes' || (statuses[o.number] ?? 'nouvelle') === filter),
    [orders, statuses, filter],
  )

  return (
    <AdminLayout>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-3xl font-extrabold text-cocoa">Commandes</h1>
          <p className="mt-1 text-sm text-cocoa-soft">{orders.length} commandes enregistrées</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setFilter('toutes')}
            className={cn(
              'rounded-full px-4 py-2 font-display text-xs font-bold transition',
              filter === 'toutes' ? 'bg-roast-600 text-white' : 'border-2 border-roast-200 bg-white text-cocoa',
            )}
          >
            Toutes
          </button>
          {STATUSES.map((s) => (
            <button
              key={s.key}
              type="button"
              onClick={() => setFilter(s.key)}
              className={cn(
                'rounded-full px-4 py-2 font-display text-xs font-bold transition',
                filter === s.key ? 'bg-roast-600 text-white' : 'border-2 border-roast-200 bg-white text-cocoa',
              )}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 space-y-4">
        {filtered.length === 0 ? (
          <p className="rounded-3xl border-2 border-dashed border-roast-200 bg-white p-12 text-center text-cocoa-soft">
            Aucune commande ici pour le moment.
          </p>
        ) : (
          filtered.map((o) => {
            const status = statuses[o.number] ?? 'nouvelle'
            const statusMeta = STATUSES.find((s) => s.key === status) ?? STATUSES[0]
            const open = expanded === o.number
            return (
              <div key={o.number} className="rounded-3xl border-2 border-roast-100 bg-white p-5 shadow-soft">
                <div className="flex flex-wrap items-center gap-4">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-display font-extrabold text-cocoa">{o.number}</span>
                      <span
                        className={cn('rounded-full px-2.5 py-0.5 text-[11px] font-extrabold', statusMeta.cls)}
                      >
                        {statusMeta.label}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-cocoa-soft">
                      {new Date(o.placedAt).toLocaleString('fr-FR')} · {o.customer.name} ·{' '}
                      {o.customer.fulfillment === 'delivery' ? 'Livraison' : 'Retrait'} ·{' '}
                      {formatPrice(o.total)}
                    </p>
                  </div>

                  <select
                    value={status}
                    onChange={(e) => setStatus(o.number, e.target.value as OrderStatus)}
                    className="cursor-pointer rounded-xl border-2 border-roast-200 bg-white px-3 py-2 font-display text-sm font-bold text-cocoa focus:outline-none"
                    aria-label="Statut de la commande"
                  >
                    {STATUSES.map((s) => (
                      <option key={s.key} value={s.key}>
                        {s.label}
                      </option>
                    ))}
                  </select>

                  <button
                    type="button"
                    onClick={() => setExpanded(open ? null : o.number)}
                    aria-label="Détails"
                    className="flex h-10 w-10 items-center justify-center rounded-xl border-2 border-roast-200 text-cocoa transition hover:border-roast-400 hover:bg-roast-50 hover:text-roast-600"
                  >
                    <BsBoxArrowUpRight className={cn('transition', open && 'rotate-90')} />
                  </button>

                  <button
                    type="button"
                    onClick={() => removeOrder(o.number)}
                    aria-label="Supprimer la commande"
                    className="flex h-10 w-10 items-center justify-center rounded-xl border-2 border-roast-200 text-cocoa transition hover:border-red-300 hover:bg-red-50 hover:text-red-500"
                  >
                    <BsTrash />
                  </button>
                </div>

                {open && (
                  <div className="mt-5 grid gap-6 border-t-2 border-dashed border-roast-200 pt-5 lg:grid-cols-2">
                    <div>
                      <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-cocoa-soft">
                        Client
                      </h3>
                      <dl className="mt-2 space-y-1 text-sm text-cocoa">
                        <div className="flex justify-between gap-4">
                          <dt className="text-cocoa-soft">Nom</dt>
                          <dd className="font-semibold">{o.customer.name}</dd>
                        </div>
                        <div className="flex justify-between gap-4">
                          <dt className="text-cocoa-soft">Téléphone</dt>
                          <dd className="font-semibold">{o.customer.phone ?? '—'}</dd>
                        </div>
                        <div className="flex justify-between gap-4">
                          <dt className="text-cocoa-soft">Email</dt>
                          <dd className="truncate font-semibold">{o.customer.email}</dd>
                        </div>
                        {o.customer.fulfillment === 'delivery' && (
                          <div className="flex justify-between gap-4">
                            <dt className="text-cocoa-soft">Adresse</dt>
                            <dd className="text-right font-semibold">{o.customer.address ?? '—'}</dd>
                          </div>
                        )}
                        {o.customer.notes && (
                          <div className="flex justify-between gap-4">
                            <dt className="text-cocoa-soft">Notes</dt>
                            <dd className="text-right font-semibold">{o.customer.notes}</dd>
                          </div>
                        )}
                      </dl>
                    </div>

                    <div>
                      <h3 className="font-display text-sm font-extrabold uppercase tracking-wide text-cocoa-soft">
                        Articles
                      </h3>
                      <ul className="mt-2 space-y-2">
                        {o.lines.map((line, i) => {
                          const product = getProduct(line.productId)
                          return (
                            <li key={i} className="flex items-center justify-between gap-3 text-sm">
                              <span className="font-semibold text-cocoa">
                                {product?.name ?? line.productId}
                                <span className="block text-xs text-cocoa-soft">
                                  {line.grams
                                    ? `${line.grams}g`
                                    : `${line.qty} × ${formatPrice(
                                        product?.sizes.find((s) => s.id === line.sizeId)?.price ?? 0,
                                      )}`}
                                </span>
                              </span>
                              <span className="font-bold text-roast-600">
                                {line.grams
                                  ? formatPrice(
                                      ((line.grams ?? 0) * (product?.pricePer100g ?? 0)) / 100,
                                    )
                                  : formatPrice(
                                      (product?.sizes.find((s) => s.id === line.sizeId)?.price ?? 0) *
                                        line.qty,
                                    )}
                              </span>
                            </li>
                          )
                        })}
                      </ul>
                      <p className="mt-3 flex justify-between border-t-2 border-dashed border-roast-200 pt-3 font-display font-extrabold text-cocoa">
                        <span>Total</span>
                        <span className="text-roast-600">{formatPrice(o.total)}</span>
                      </p>
                    </div>
                  </div>
                )}
              </div>
            )
          })
        )}
      </div>
    </AdminLayout>
  )
}