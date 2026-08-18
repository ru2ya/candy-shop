import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { BsTruck, BsReceipt, BsBell, BsCartFill, BsStars } from 'react-icons/bs'
import { MdStorefront } from 'react-icons/md'
import { formatPrice } from '../data/products'
import { useCart } from '../context/CartContext'
import { ProductImage } from '../components/ProductImage'
import { Reveal } from '../components/Reveal'
import { cn } from '../lib/cn'

interface FormState {
  name: string
  email: string
  phone: string
  fulfillment: 'pickup' | 'delivery'
  address: string
  pickupTime: string
  notes: string
}

type Errors = Partial<Record<keyof FormState, string>>

const EMPTY: FormState = {
  name: '',
  email: '',
  phone: '',
  fulfillment: 'pickup',
  address: '',
  pickupTime: '',
  notes: '',
}

export function Checkout() {
  const { resolved, subtotal, count, placeOrder } = useCart()
  const [form, setForm] = useState<FormState>(EMPTY)
  const [errors, setErrors] = useState<Errors>({})
  const [placing, setPlacing] = useState(false)
  const navigate = useNavigate()

  const hasItems = resolved.length > 0

  if (!hasItems && !placing) {
    return (
      <main className="mx-auto max-w-2xl px-6 py-24 text-center">
        <span className="mx-auto flex h-28 w-28 animate-float items-center justify-center rounded-3xl bg-roast-100 text-5xl text-roast-400 shadow-soft">
          <BsReceipt />
        </span>
        <h1 className="mt-6 font-display text-4xl font-extrabold text-cocoa">
          Rien à régler pour l'instant
        </h1>
        <p className="mt-3 text-cocoa-soft">
          Ajoutez d'abord un snack à votre panier, puis revenez ici.
        </p>
        <Link
          to="/shop"
          className="mt-8 inline-block rounded-full bg-roast-600 px-10 py-4 font-display text-lg font-bold text-white shadow-candy hover:bg-roast-700"
        >
          Aller au magasin
        </Link>
      </main>
    )
  }

  const set = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((f) => ({ ...f, [key]: value }))
    setErrors((e) => ({ ...e, [key]: undefined }))
  }

  const validate = (): boolean => {
    const next: Errors = {}
    if (form.name.trim().length < 2) next.name = 'Dites-nous votre nom'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = 'Saisissez un e-mail valide'
    if (form.phone.trim().replace(/\D/g, '').length < 7)
      next.phone = 'Saisissez un numéro de téléphone valide'
    if (form.fulfillment === 'delivery' && form.address.trim().length < 8)
      next.address = 'Saisissez votre adresse de livraison'
    if (!form.pickupTime.trim()) next.pickupTime = 'Choisissez une heure pour récupérer'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    setPlacing(true)
    // Small pause so the sparkle micro-interaction can breathe
    window.setTimeout(() => {
      const order = placeOrder({
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        fulfillment: form.fulfillment,
        address: form.fulfillment === 'delivery' ? form.address.trim() : undefined,
        notes: form.notes.trim() || undefined,
      })
      navigate(`/confirmation/${order.number}`, { replace: true })
    }, 700)
  }

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <h1 className="font-display text-4xl font-extrabold tracking-tight text-cocoa">
        Paiement
      </h1>
      <p className="mt-2 text-cocoa-soft">
        Pas de paiement en ligne — vous payez à {form.fulfillment === 'pickup' ? 'la récupération' : 'la livraison'}.
      </p>

      <form onSubmit={submit} className="mt-8 grid gap-8 lg:grid-cols-[1fr_380px]" noValidate>
        <div className="space-y-8">
          {/* Contact */}
          <Reveal direction="up" amount={0.15}>
          <section className="rounded-3xl border-2 border-roast-100 bg-white p-6 shadow-soft">
            <h2 className="font-display text-xl font-extrabold text-cocoa">1 · Qui commande ?</h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label htmlFor="name" className="mb-1.5 block text-sm font-bold text-cocoa">
                  Nom complet
                </label>
                <input
                  id="name"
                  type="text"
                  value={form.name}
                  onChange={(e) => set('name', e.target.value)}
                  placeholder="Croquant C. Boulanger"
                  className={cn('field', errors.name && '!border-roast-500')}
                />
                {errors.name && <p className="mt-1 text-xs font-bold text-roast-600">{errors.name}</p>}
              </div>
              <div>
                <label htmlFor="email" className="mb-1.5 block text-sm font-bold text-cocoa">
                  E-mail
                </label>
                <input
                  id="email"
                  type="email"
                  value={form.email}
                  onChange={(e) => set('email', e.target.value)}
                  placeholder="vous@email.com"
                  className={cn('field', errors.email && '!border-roast-500')}
                />
                {errors.email && <p className="mt-1 text-xs font-bold text-roast-600">{errors.email}</p>}
              </div>
              <div>
                <label htmlFor="phone" className="mb-1.5 block text-sm font-bold text-cocoa">
                  Téléphone
                </label>
                <input
                  id="phone"
                  type="tel"
                  value={form.phone}
                  onChange={(e) => set('phone', e.target.value)}
                  placeholder="(555) 015-2786"
                  className={cn('field', errors.phone && '!border-roast-500')}
                />
                {errors.phone && <p className="mt-1 text-xs font-bold text-roast-600">{errors.phone}</p>}
              </div>
            </div>
          </section>
          </Reveal>

          {/* Fulfillment */}
          <Reveal direction="up" delay={0.05} amount={0.15}>
          <section className="rounded-3xl border-2 border-roast-100 bg-white p-6 shadow-soft">
            <h2 className="font-display text-xl font-extrabold text-cocoa">2 · Comment vous le récupérez ?</h2>
            <div className="mt-5 grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => set('fulfillment', 'pickup')}
                className={cn(
                  'rounded-2xl border-2 p-4 text-center transition',
                  form.fulfillment === 'pickup'
                    ? 'border-roast-400 bg-roast-50'
                    : 'border-roast-100 bg-white hover:border-roast-300',
                )}
              >
                <MdStorefront className="mx-auto text-3xl text-roast-600" />
                <span className="mt-2 block font-display font-bold text-cocoa">Retrait</span>
                <span className="text-xs text-cocoa-soft">Gratuit · à la boutique</span>
              </button>
              <button
                type="button"
                onClick={() => set('fulfillment', 'delivery')}
                className={cn(
                  'rounded-2xl border-2 p-4 text-center transition',
                  form.fulfillment === 'delivery'
                    ? 'border-roast-400 bg-roast-50'
                    : 'border-roast-100 bg-white hover:border-roast-300',
                )}
              >
                <BsTruck className="mx-auto text-3xl text-roast-600" />
                <span className="mt-2 block font-display font-bold text-cocoa">Livraison</span>
                <span className="text-xs text-cocoa-soft">4,50 $ · à Bouira</span>
              </button>
            </div>

            <div className="mt-5 grid gap-4">
              <div>
                <label htmlFor="pickupTime" className="mb-1.5 block text-sm font-bold text-cocoa">
                  {form.fulfillment === 'pickup' ? 'Heure de retrait' : 'Heure de livraison souhaitée'}
                </label>
                <input
                  id="pickupTime"
                  type="datetime-local"
                  value={form.pickupTime}
                  onChange={(e) => set('pickupTime', e.target.value)}
                  className={cn('field', errors.pickupTime && '!border-roast-500')}
                />
                {errors.pickupTime && (
                  <p className="mt-1 text-xs font-bold text-roast-600">{errors.pickupTime}</p>
                )}
              </div>

              {form.fulfillment === 'delivery' && (
                <div className="animate-pop">
                  <label htmlFor="address" className="mb-1.5 block text-sm font-bold text-cocoa">
                    Adresse de livraison
                  </label>
                  <input
                    id="address"
                    type="text"
                    value={form.address}
                    onChange={(e) => set('address', e.target.value)}
                    placeholder="Rue, numéro, ville, code postal"
                    className={cn('field', errors.address && '!border-roast-500')}
                  />
                  {errors.address && (
                    <p className="mt-1 text-xs font-bold text-roast-600">{errors.address}</p>
                  )}
                </div>
              )}

              <div>
                <label htmlFor="notes" className="mb-1.5 block text-sm font-bold text-cocoa">
                  Notes de commande <span className="font-normal text-cocoa-soft">(facultatif)</span>
                </label>
                <textarea
                  id="notes"
                  rows={3}
                  value={form.notes}
                  onChange={(e) => set('notes', e.target.value)}
                  placeholder="Plus de piquant, pas de cacahuètes, diviser en deux sacs…"
                  className="field resize-none"
                />
              </div>
            </div>
          </section>
          </Reveal>
        </div>

        {/* Summary */}
        <Reveal direction="up" delay={0.1} amount={0.2}>
        <aside className="h-fit rounded-3xl border-2 border-roast-100 bg-white p-6 shadow-candy lg:sticky lg:top-32">
          <h2 className="font-display text-xl font-extrabold text-cocoa">Récapitulatif</h2>
          <ul className="mt-5 space-y-3">
            {resolved.map((line) => (
              <li key={line.key} className="flex items-center gap-3">
                <ProductImage
                  icon={line.product.icon}
                  gradient={line.product.gradient}
                  image={line.product.image}
                  alt={line.product.name}
                  size="sm"
                  className="h-14 w-14"
                />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-bold text-cocoa">{line.product.name}</p>
                  <p className="text-xs text-cocoa-soft">
                    {line.grams
                      ? `${line.grams}g à ${formatPrice(line.pricePer100g ?? 0)} / 100g`
                      : `${line.qty} × ${formatPrice(line.unitPrice)}`}
                  </p>
                </div>
                <span className="text-sm font-bold text-cocoa">{formatPrice(line.lineTotal)}</span>
              </li>
            ))}
          </ul>

          <dl className="mt-5 space-y-2 border-t-2 border-dashed border-roast-200 pt-4 text-sm">
            <div className="flex justify-between">
              <dt className="text-cocoa-soft">Sous-total</dt>
              <dd className="font-bold text-cocoa">{formatPrice(subtotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-cocoa-soft">
                {form.fulfillment === 'pickup' ? 'Retrait' : 'Livraison'}
              </dt>
              <dd className="font-bold text-emerald-600">
                {form.fulfillment === 'pickup' ? 'Gratuit' : '608 DA'}
              </dd>
            </div>
          </dl>
          <div className="mt-4 flex justify-between border-t-2 border-dashed border-roast-200 pt-4">
            <span className="font-display font-extrabold text-cocoa">Total</span>
            <span className="font-display text-2xl font-extrabold text-roast-600">
              {formatPrice(subtotal + (form.fulfillment === 'delivery' ? 608 : 0))}
            </span>
          </div>
          <p className="mt-3 flex gap-2 rounded-2xl bg-amber-100 p-3 text-xs font-semibold text-cocoa">
            <BsBell className="mt-0.5 shrink-0" />
            Votre confirmation et votre numéro de commande apparaissent à l'écran suivant. La
            boutique vous appelle pour confirmer dans l'heure.
          </p>
          <button
            type="submit"
            disabled={placing}
            className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-roast-700 to-roast-600 py-4 font-display text-lg font-bold text-white shadow-candy transition hover:-translate-y-0.5 active:scale-95 disabled:opacity-70 disabled:hover:translate-y-0"
          >
            {placing ? (
              <>
                <BsStars /> Préparation en cours…
              </>
            ) : (
              <>
                <BsCartFill /> Passer la commande · {count} article{count > 1 ? 's' : ''}
              </>
            )}
          </button>
          <Link
            to="/cart"
            className="mt-3 block text-center font-display text-sm font-bold text-roast-600 hover:text-roast-700"
          >
            ← Retour au panier
          </Link>
        </aside>
        </Reveal>
      </form>
    </main>
  )
}