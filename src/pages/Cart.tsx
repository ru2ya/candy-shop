import { Link } from 'react-router-dom'
import { BsCartFill, BsTrash } from 'react-icons/bs'
import { formatPrice } from '../data/products'
import { useCart } from '../context/CartContext'
import { ProductImage } from '../components/ProductImage'
import { QuantityPicker } from '../components/QuantityPicker'
import { Reveal } from '../components/Reveal'
import { Stagger, StaggerItem } from '../components/Stagger'

export function Cart() {
  const { resolved, subtotal, count, setQty, remove, clear } = useCart()

  if (resolved.length === 0) {
    return (
      <main className="mx-auto max-w-2xl px-6 py-24 text-center">
        <Reveal direction="up" amount={0.3}>
          <div className="mx-auto flex h-28 w-28 animate-float items-center justify-center rounded-3xl bg-roast-100 text-6xl text-roast-400 shadow-soft">
            <BsCartFill />
          </div>
          <h1 className="mt-6 font-display text-4xl font-extrabold text-cocoa">
            Votre panier est vide
          </h1>
          <p className="mt-3 text-cocoa-soft">
            Pas de souci — le rayon est plein d'options croustillantes qui vous attendent.
          </p>
          <Link
            to="/shop"
            className="mt-8 inline-block rounded-full bg-gradient-to-r from-roast-700 to-roast-600 px-10 py-4 font-display text-lg font-bold text-white shadow-candy transition hover:-translate-y-0.5 active:scale-95"
          >
            Le remplir
          </Link>
        </Reveal>
      </main>
    )
  }

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <Reveal direction="up" amount={0.3}>
        <h1 className="font-display text-4xl font-extrabold tracking-tight text-cocoa">
          Votre panier
        </h1>
        <p className="mt-2 text-cocoa-soft">
          {count} {count === 1 ? 'article' : 'articles'} prêts à croquer.
        </p>
      </Reveal>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_360px]">
        {/* Lines */}
        <Stagger className="space-y-4" stagger={0.07} amount={0.05}>
          {resolved.map((line) => (
            <StaggerItem key={line.key}>
              <div
                className="flex flex-wrap items-center gap-4 rounded-3xl border-2 border-roast-100 bg-white p-4 shadow-soft"
              >
              <Link to={`/product/${line.product.id}`} className="shrink-0">
                <ProductImage
                  icon={line.product.icon}
                  gradient={line.product.gradient}
                  image={line.product.image}
                  alt={line.product.name}
                  size="sm"
                  className="h-24 w-24"
                />
              </Link>

              <div className="min-w-0 flex-1">
                <Link
                  to={`/product/${line.product.id}`}
                  className="font-display text-lg font-bold text-cocoa hover:text-roast-600"
                >
                  {line.product.name}
                </Link>
                <p className="mt-1 text-sm font-semibold text-cocoa-soft">
                  {line.sizeLabel}
                  {line.flavorLabel ? ` · ${line.flavorLabel}` : ''}
                </p>
                <p className="mt-1 font-display font-bold text-roast-600">
                  {formatPrice(line.lineTotal)}
                  <span className="ml-2 text-xs font-semibold text-cocoa-soft">
                    {line.grams
                      ? `à ${formatPrice(line.pricePer100g ?? 0)} / 100g`
                      : `${formatPrice(line.unitPrice)} chacun`}
                  </span>
                </p>
              </div>

              <div className="flex items-center gap-3">
                {line.grams ? (
                  <span className="rounded-2xl bg-roast-50 px-4 py-2.5 font-display text-sm font-bold text-cocoa">
                    {line.grams} g
                  </span>
                ) : (
                  <QuantityPicker
                    size="sm"
                    value={line.qty}
                    onChange={(v) => setQty(line.key, v)}
                    min={0}
                  />
                )}
                <button
                  type="button"
                  onClick={() => remove(line.key)}
                  aria-label={`Retirer ${line.product.name}`}
                  className="flex h-9 w-9 items-center justify-center rounded-xl border-2 border-roast-200 text-cocoa-soft transition hover:border-roast-400 hover:bg-roast-50 hover:text-roast-600"
                >
                  <BsTrash />
                </button>
              </div>
            </div>
            </StaggerItem>
          ))}

          <div className="text-right">
            <button
              type="button"
              onClick={clear}
              className="text-sm font-bold text-cocoa-soft underline-offset-4 transition hover:text-roast-600 hover:underline"
            >
              Vider le panier
            </button>
          </div>
        </Stagger>

        {/* Summary */}
        <Reveal direction="up" delay={0.1} amount={0.2}>
          <aside className="h-fit rounded-3xl border-2 border-roast-100 bg-white p-6 shadow-candy lg:sticky lg:top-32">
          <h2 className="font-display text-xl font-extrabold text-cocoa">Récapitulatif</h2>
          <dl className="mt-5 space-y-3 text-sm">
            <div className="flex justify-between">
              <dt className="text-cocoa-soft">Sous-total</dt>
              <dd className="font-bold text-cocoa">{formatPrice(subtotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-cocoa-soft">Retrait</dt>
              <dd className="font-bold text-emerald-600">Gratuit</dd>
            </div>
          </dl>
          <div className="mt-5 flex justify-between border-t-2 border-dashed border-roast-200 pt-4">
            <span className="font-display font-extrabold text-cocoa">Total</span>
            <span className="font-display text-2xl font-extrabold text-roast-600">
              {formatPrice(subtotal)}
            </span>
          </div>
          <p className="mt-3 rounded-2xl bg-amber-100 p-3 text-xs font-semibold text-cocoa">
            Pas de paiement en ligne — vous payez au retrait ou à la livraison. Moins de clics,
            plus de croquant.
          </p>
          <Link
            to="/checkout"
            className="mt-5 block rounded-full bg-gradient-to-r from-roast-700 to-roast-600 py-4 text-center font-display text-lg font-bold text-white shadow-candy transition hover:-translate-y-0.5 active:scale-95"
          >
            Paiement →
          </Link>
          <Link
            to="/shop"
            className="mt-3 block text-center font-display text-sm font-bold text-roast-600 hover:text-roast-700"
          >
            ← Continuer mes achats
          </Link>
        </aside>
        </Reveal>
      </div>
    </main>
  )
}