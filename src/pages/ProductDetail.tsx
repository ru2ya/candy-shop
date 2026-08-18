import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { BsCartFill, BsStarFill, BsInfoCircle, BsSearch } from 'react-icons/bs'
import {
  formatPrice,
  WEIGHT_DEFAULT_GRAMS,
  WEIGHT_MAX_GRAMS,
  WEIGHT_MIN_GRAMS,
  WEIGHT_SIZE_ID,
} from '../data/products'
import { useCart } from '../context/CartContext'
import { useCatalog } from '../context/CatalogContext'
import { ProductImage } from '../components/ProductImage'
import { ProductCard } from '../components/ProductCard'
import { QuantityPicker } from '../components/QuantityPicker'
import { Reveal } from '../components/Reveal'
import { Stagger, StaggerItem } from '../components/Stagger'
import { cn } from '../lib/cn'

export function ProductDetail() {
  const { id } = useParams()
  const { categoryMap, getProduct, relatedProducts } = useCatalog()
  const product = getProduct(id ?? '')
  const { add } = useCart()

  const [sizeId, setSizeId] = useState(product?.sizes[0]?.id ?? '')
  const [flavorId, setFlavorId] = useState(product?.flavors[0].id ?? '')
  const [qty, setQty] = useState(1)
  const [grams, setGrams] = useState(WEIGHT_DEFAULT_GRAMS)
  const [added, setAdded] = useState(false)

  useEffect(() => {
    if (!product) return
    window.scrollTo({ top: 0 })
    setSizeId(product.sizes[0]?.id ?? '')
    setFlavorId(product.flavors[0].id)
    setQty(1)
    setGrams(WEIGHT_DEFAULT_GRAMS)
    setAdded(false)
  }, [product])

  if (!product) {
    return (
      <main className="mx-auto max-w-3xl px-6 py-24 text-center">
        <span className="mx-auto flex h-24 w-24 items-center justify-center rounded-3xl bg-roast-100 text-5xl text-roast-400">
          <BsSearch />
        </span>
        <h1 className="mt-4 font-display text-3xl font-extrabold text-cocoa">
          Ce snack a disparu
        </h1>
        <p className="mt-2 text-cocoa-soft">
          Nous n'avons pas trouvé cet article. Il est peut-être déjà épuisé.
        </p>
        <Link
          to="/shop"
          className="mt-6 inline-block rounded-full bg-roast-600 px-8 py-3 font-display font-bold text-white shadow-candy hover:bg-roast-700"
        >
          Retour au rayon
        </Link>
      </main>
    )
  }

  const category = categoryMap[product.category]
  const size = product.sizes.find((s) => s.id === sizeId) ?? product.sizes[0]
  const weighted = Boolean(product.weighted)
  const weightedPrice = Math.round((grams * (product.pricePer100g ?? 0)) / 100)

  const handleAdd = () => {
    if (weighted) add(product, WEIGHT_SIZE_ID, flavorId, 1, grams)
    else add(product, size.id, flavorId, qty)
    setAdded(true)
    window.setTimeout(() => setAdded(false), 1600)
  }

  return (
    <main>
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <nav className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm font-semibold text-cocoa-soft">
          <Link to="/" className="hover:text-roast-600">Accueil</Link>
          <span>›</span>
          <Link to="/shop" className="hover:text-roast-600">Boutique</Link>
          <span>›</span>
          <Link to={`/shop?category=${product.category}`} className="hover:text-roast-600">
            {category?.label ?? product.category}
          </Link>
          <span>›</span>
          <span className="min-w-0 truncate text-cocoa">{product.name}</span>
        </nav>

        <div key={product.id} className="mt-6 grid gap-10 lg:grid-cols-2">
          <Reveal direction="left" amount={0.2}>
            <ProductImage
              icon={product.icon}
              gradient={product.gradient}
              image={product.image}
              alt={product.name}
              size="lg"
              className="shadow-candy"
            />
          </Reveal>

          <Reveal direction="right" amount={0.2}>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-roast-50 px-3 py-1 text-xs font-bold uppercase tracking-wide text-roast-600">
                {category.label}
              </span>
              {product.badge && (
                <span className="rounded-full bg-gradient-to-r from-roast-600 to-roast-500 px-3 py-1 text-xs font-extrabold uppercase tracking-wide text-white">
                  {product.badge}
                </span>
              )}
            </div>

            <h1 className="mt-3 break-words font-display text-3xl font-extrabold tracking-tight text-cocoa sm:text-4xl lg:text-5xl">
              {product.name}
            </h1>
            <p className="mt-2 text-lg text-cocoa-soft">{product.tagline}</p>

            <div className="mt-3 flex items-center gap-2">
              <BsStarFill className="text-amber-400" />
              <span className="font-display font-bold text-cocoa">{product.rating.toFixed(1)}</span>
              <span className="text-sm text-cocoa-soft">· {product.reviews} avis</span>
            </div>

            <p className="mt-5 leading-relaxed text-cocoa-soft">{product.description}</p>

            {/* Flavor */}
            {product.flavors.length > 1 && (
              <div className="mt-8">
                <h2 className="font-display text-sm font-extrabold uppercase tracking-wide text-cocoa-soft">
                  Saveur
                </h2>
                <div className="mt-3 flex flex-wrap gap-2">
                  {product.flavors.map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setFlavorId(f.id)}
                      className={cn(
                        'rounded-full px-5 py-2.5 font-display text-sm font-bold transition',
                        flavorId === f.id
                          ? 'bg-gradient-to-r from-roast-600 to-roast-500 text-white shadow-candy'
                          : 'border-2 border-roast-200 bg-white text-cocoa hover:bg-roast-50',
                      )}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Size / Weight */}
            {weighted ? (
              <div className="mt-8">
                <h2 className="font-display text-sm font-extrabold uppercase tracking-wide text-cocoa-soft">
                  Quantité en grammes
                </h2>
                <div className="mt-3 flex flex-wrap items-center gap-4">
                  <div className="inline-flex select-none items-center gap-1 rounded-2xl bg-roast-50 p-1">
                    <button
                      type="button"
                      onClick={() => setGrams((g) => Math.max(WEIGHT_MIN_GRAMS, g - 10))}
                      disabled={grams <= WEIGHT_MIN_GRAMS}
                      aria-label="Retirer 10 grammes"
                      className="flex h-11 w-11 items-center justify-center rounded-xl border-2 border-roast-200 bg-white font-display text-xl font-bold text-roast-600 transition hover:bg-roast-100 active:scale-90 disabled:cursor-not-allowed disabled:opacity-30"
                    >
                      −
                    </button>
                    <div className="flex items-center gap-1 px-1">
                      <input
                        type="number"
                        value={grams}
                        min={WEIGHT_MIN_GRAMS}
                        max={WEIGHT_MAX_GRAMS}
                        step={10}
                        onChange={(e) => {
                          const v = Number(e.target.value)
                          if (Number.isFinite(v)) setGrams(Math.min(WEIGHT_MAX_GRAMS, Math.max(WEIGHT_MIN_GRAMS, Math.round(v / 10) * 10 || WEIGHT_MIN_GRAMS)))
                        }}
                        className="w-20 bg-transparent text-center font-display text-lg font-bold text-cocoa tabular-nums focus:outline-none"
                        aria-label="Quantité en grammes"
                      />
                      <span className="font-display text-lg font-bold text-cocoa-soft">g</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setGrams((g) => Math.min(WEIGHT_MAX_GRAMS, g + 10))}
                      disabled={grams >= WEIGHT_MAX_GRAMS}
                      aria-label="Ajouter 10 grammes"
                      className="flex h-11 w-11 items-center justify-center rounded-xl border-2 border-roast-200 bg-white font-display text-xl font-bold text-roast-600 transition hover:bg-roast-100 active:scale-90 disabled:cursor-not-allowed disabled:opacity-30"
                    >
                      +
                    </button>
                  </div>
                  <div className="rounded-2xl bg-amber-100 px-4 py-2.5">
                    <p className="font-display text-lg font-extrabold text-roast-700">
                      {formatPrice(weightedPrice)}
                    </p>
                    <p className="text-xs font-semibold text-cocoa-soft">
                      {formatPrice(product.pricePer100g ?? 0)} / 100g
                    </p>
                  </div>
                </div>
                <p className="mt-3 text-xs font-semibold text-cocoa-soft">
                  Minimum : {WEIGHT_MIN_GRAMS}g · maximum : {WEIGHT_MAX_GRAMS}g
                </p>
              </div>
            ) : (
              <div className="mt-8">
                <h2 className="font-display text-sm font-extrabold uppercase tracking-wide text-cocoa-soft">
                  Format
                </h2>
                <div className="mt-3 grid gap-3 sm:grid-cols-3">
                  {product.sizes.map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setSizeId(s.id)}
                      className={cn(
                        'rounded-2xl border-2 p-4 text-left transition',
                        sizeId === s.id
                          ? 'border-roast-400 bg-roast-50 shadow-soft'
                          : 'border-roast-100 bg-white hover:border-roast-300',
                      )}
                    >
                      <span className={cn('block text-sm font-bold', sizeId === s.id ? 'text-roast-600' : 'text-cocoa')}>
                        {s.label}
                      </span>
                      <span className="mt-1 block font-display text-lg font-bold text-roast-600">
                        {formatPrice(s.price)}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Add to cart */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              {!weighted && <QuantityPicker value={qty} onChange={setQty} />}
              <button
                type="button"
                onClick={handleAdd}
                className={cn(
                  'flex flex-1 items-center justify-center gap-2 rounded-2xl px-8 py-3.5 font-display text-lg font-bold text-white shadow-candy transition duration-300 active:scale-95 sm:min-w-56 sm:flex-none',
                  added
                    ? 'bg-gradient-to-r from-emerald-500 to-emerald-400'
                    : 'bg-gradient-to-r from-roast-600 to-roast-500 hover:-translate-y-0.5 hover:shadow-lift',
                )}
              >
                <BsCartFill />
                {added
                  ? 'Ajouté au panier !'
                  : `Ajouter au panier · ${formatPrice(weighted ? weightedPrice : size.price * qty)}`}
              </button>
            </div>

            <Link
              to="/cart"
              className="mt-3 inline-block font-display text-sm font-bold text-roast-600 hover:text-roast-700"
            >
              Voir le panier →
            </Link>

            {/* Ingredients / allergens */}
            <div className="mt-8 rounded-2xl border-2 border-roast-100 bg-white p-5">
              <h2 className="flex items-center gap-2 font-display text-sm font-extrabold uppercase tracking-wide text-cocoa">
                <BsInfoCircle /> Ingrédients & allergènes
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-cocoa-soft">{product.ingredients}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {product.allergens.map((a) => (
                  <span
                    key={a}
                    className="rounded-full bg-amber-200 px-3 py-1 text-xs font-bold text-cocoa"
                  >
                    {a}
                  </span>
                ))}
              </div>
            </div>
          </div>
          </Reveal>
        </div>

        {/* Related */}
        <section className="mt-20">
          <Reveal direction="up">
            <h2 className="font-display text-2xl font-extrabold text-cocoa sm:text-3xl">
              Vous aimerez peut-être aussi
            </h2>
          </Reveal>
          <Stagger
            className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
            stagger={0.08}
            amount={0.08}
          >
            {relatedProducts(product).map((p) => (
              <StaggerItem key={p.id}>
                <ProductCard product={p} />
              </StaggerItem>
            ))}
          </Stagger>
        </section>
      </div>
    </main>
  )
}