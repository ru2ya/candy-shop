import { useMemo } from 'react'
import { Link, useParams } from 'react-router-dom'
import { BsCheckCircleFill, BsReceipt, BsTruck, BsCartFill } from 'react-icons/bs'
import { MdStorefront } from 'react-icons/md'
import { formatPrice } from '../data/products'
import { useCatalog } from '../context/CatalogContext'
import { Confetti } from '../components/Confetti'
import { Reveal } from '../components/Reveal'

interface OrderRecord {
  number: string
  placedAt: string
  customer: { name: string; email: string; fulfillment: string }
  lines: { productId: string; sizeId: string; flavorId: string; qty: number; grams?: number }[]
  total: number
}

function load(orderNumber: string): OrderRecord | null {
  try {
    const raw = localStorage.getItem('sweetspot-orders')
    if (!raw) return null
    const orders = JSON.parse(raw) as OrderRecord[]
    return orders.find((o) => o.number === orderNumber) ?? null
  } catch {
    return null
  }
}

export function Confirmation() {
  const { orderNumber } = useParams()
  const { getProduct } = useCatalog()
  const order = useMemo(() => load(orderNumber ?? ''), [orderNumber])

  if (!order) {
    return (
      <main className="mx-auto max-w-2xl px-6 py-24 text-center">
        <span className="mx-auto flex h-28 w-28 animate-float items-center justify-center rounded-3xl bg-roast-100 text-5xl text-roast-400 shadow-soft">
          <BsReceipt />
        </span>
        <h1 className="mt-6 font-display text-4xl font-extrabold text-cocoa">Commande introuvable</h1>
        <p className="mt-3 text-cocoa-soft">
          Nous n'avons pas trouvé ce numéro de commande. Vérifiez le lien ou revenez au rayon.
        </p>
        <Link
          to="/shop"
          className="mt-8 inline-block rounded-full bg-roast-600 px-10 py-4 font-display text-lg font-bold text-white shadow-candy hover:bg-roast-700"
        >
          Retour au rayon
        </Link>
      </main>
    )
  }

  const placed = new Date(order.placedAt)

  return (
    <main>
      <Confetti count={50} />
      <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
        <Reveal direction="up" amount={0.3}>
        <div className="animate-sprinkle text-center">
          <span className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-emerald-400 to-emerald-500 text-4xl text-white shadow-candy">
            <BsCheckCircleFill />
          </span>
          <h1 className="mt-6 font-display text-4xl font-extrabold tracking-tight text-cocoa sm:text-5xl">
            Commande reçue — merci, {order.customer.name.split(' ')[0]} !
          </h1>
          <p className="mt-3 text-lg text-cocoa-soft">
            Votre sac de snacks est en cours de préparation. Une confirmation arrive à{' '}
            <span className="font-bold text-roast-600">{order.customer.email}</span>.
          </p>
        </div>
        </Reveal>

        <Reveal direction="up" delay={0.1} amount={0.15}>
        <div className="mt-10 rounded-3xl border-2 border-roast-100 bg-white p-6 shadow-candy sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-dashed border-roast-200 pb-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-wide text-cocoa-soft">
                Numéro de commande
              </p>
              <p className="font-display text-2xl font-extrabold text-roast-600">{order.number}</p>
            </div>
            <div className="text-right">
              <p className="text-xs font-bold uppercase tracking-wide text-cocoa-soft">Passée le</p>
              <p className="font-display font-bold text-cocoa">
                {placed.toLocaleDateString()} · {placed.toLocaleTimeString()}
              </p>
            </div>
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl bg-roast-50 p-4">
              <p className="text-xs font-bold uppercase tracking-wide text-cocoa-soft">Récupération</p>
              <p className="mt-1 flex items-center gap-2 font-bold text-cocoa">
                {order.customer.fulfillment === 'pickup' ? (
                  <>
                    <MdStorefront className="text-roast-600" /> Retrait à la boutique
                  </>
                ) : (
                  <>
                    <BsTruck className="text-roast-600" /> Livraison
                  </>
                )}
              </p>
              <p className="text-sm text-cocoa-soft">Bouira, Cité 70 Logements</p>
            </div>
            <div className="rounded-2xl bg-amber-100 p-4">
              <p className="text-xs font-bold uppercase tracking-wide text-cocoa-soft">
                Prochaines étapes
              </p>
              <p className="mt-1 text-sm font-semibold text-cocoa">
                On vous appellera pour confirmer votre heure. Payez à{' '}
                {order.customer.fulfillment === 'pickup' ? 'la récupération' : 'la livraison'}.
              </p>
            </div>
          </div>

          <h2 className="mt-6 font-display text-lg font-extrabold text-cocoa">Vos gourmandises</h2>
          <ul className="mt-3 space-y-3">
            {order.lines.map((line) => {
              const product = getProduct(line.productId)
              if (!product) return null
              const size = product.sizes.find((s) => s.id === line.sizeId)
              const weighted = Boolean(product.weighted)
              const price = weighted
                ? Math.round(((line.grams ?? 0) * (product.pricePer100g ?? 0)) / 100)
                : size?.price ?? 0
              const Icon = product.icon
              return (
                <li
                  key={`${line.productId}-${line.sizeId}-${line.grams ?? ''}`}
                  className="flex items-center gap-3"
                >
                  <span className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-roast-200 via-roast-100 to-amber-200 text-2xl text-roast-700">
                    {product.image ? (
                      <img
                        src={product.image}
                        alt={product.name}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <Icon />
                    )}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-bold text-cocoa">{product.name}</p>
                    <p className="text-xs text-cocoa-soft">
                      {weighted
                        ? `${line.grams}g ${line.flavorId ? `· ${product.flavors.find((f) => f.id === line.flavorId)?.label ?? ''}` : ''}`
                        : `${size?.label} × ${line.qty}`}
                    </p>
                  </div>
                  <span className="text-sm font-bold text-cocoa">{formatPrice(price * line.qty)}</span>
                </li>
              )
            })}
          </ul>

          <div className="mt-6 flex justify-between border-t-2 border-dashed border-roast-200 pt-4">
            <span className="font-display font-extrabold text-cocoa">
              Total à payer à la récupération
            </span>
            <span className="font-display text-2xl font-extrabold text-roast-600">
              {formatPrice(order.total + (order.customer.fulfillment === 'delivery' ? 608 : 0))}
            </span>
          </div>
        </div>
        </Reveal>

        <Reveal direction="up" delay={0.2} amount={0.2}>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-roast-700 to-roast-600 px-8 py-4 font-display text-lg font-bold text-white shadow-candy transition hover:-translate-y-0.5 active:scale-95"
          >
            <BsCartFill /> Commander plus de snacks
          </Link>
          <Link
            to="/"
            className="rounded-full border-2 border-roast-300 bg-white px-8 py-4 font-display text-lg font-bold text-roast-600 transition hover:bg-roast-50"
          >
            Retour à l'accueil
          </Link>
        </div>
        </Reveal>
      </div>
    </main>
  )
}