import { useState } from 'react'
import { BsCartFill, BsArrowRight, BsCheck2 } from 'react-icons/bs'
import { formatPrice, WEIGHT_DEFAULT_GRAMS, WEIGHT_SIZE_ID, type Product } from '../data/products'
import { useCart } from '../context/CartContext'
import { useCatalog } from '../context/CatalogContext'
import { ProductImage } from './ProductImage'
import { Link } from 'react-router-dom'
import { cn } from '../lib/cn'

interface ProductCardProps {
  product: Product
  className?: string
}

export function ProductCard({ product, className }: ProductCardProps) {
  const { add } = useCart()
  const { categoryMap } = useCatalog()
  const [added, setAdded] = useState(false)
  const weighted = Boolean(product.weighted)
  const defaultSize = product.sizes[0]
  const defaultFlavor = product.flavors[0]
  const categoryLabel = categoryMap[product.category]?.label ?? product.category

  const quickAdd = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault()
    if (weighted) add(product, WEIGHT_SIZE_ID, defaultFlavor.id, 1, WEIGHT_DEFAULT_GRAMS)
    else add(product, defaultSize.id, defaultFlavor.id)
    setAdded(true)
    window.setTimeout(() => setAdded(false), 1400)
  }

  return (
    <Link
      to={`/product/${product.id}`}
      className={cn(
        'group relative flex h-full w-full flex-col overflow-hidden rounded-3xl border-2 border-roast-100 bg-white shadow-soft transition duration-300 hover:-translate-y-1.5 hover:shadow-candy',
        className,
      )}
    >
      {product.badge && (
        <span className="absolute left-4 top-4 z-10 rounded-full bg-gradient-to-r from-roast-600 to-roast-500 px-3 py-1 text-xs font-extrabold uppercase tracking-wide text-white shadow-lift animate-pop">
          {product.badge}
        </span>
      )}

      <div className="relative">
        <ProductImage
          icon={product.icon}
          gradient={product.gradient}
          image={product.image}
          alt={product.name}
        />
        <button
          type="button"
          aria-label={`Ajouter ${product.name} au panier`}
          onClick={quickAdd}
          className={cn(
            'absolute bottom-3 right-3 flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-2.5 font-display text-sm font-bold shadow-candy transition duration-300 active:scale-90',
            added
              ? 'bg-emerald-500 text-white'
              : 'bg-roast-600 text-white hover:bg-roast-700 hover:animate-rubber',
          )}
        >
          {added ? (
            <>
              <BsCheck2 /> Ajouté
            </>
          ) : (
            <>
              <BsCartFill /> Ajouter
            </>
          )}
        </button>
      </div>

      <div className="flex flex-1 flex-col gap-2 p-5">
        <div className="flex items-center gap-2">
          <span className="rounded-full bg-roast-50 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide text-roast-600">
            {categoryLabel}
          </span>
        </div>
        <h3 className="line-clamp-2 font-display text-lg font-bold leading-snug text-cocoa transition group-hover:text-roast-600">
          {product.name}
        </h3>
        <p className="line-clamp-2 text-sm text-cocoa-soft">{product.tagline}</p>
        <div className="mt-auto flex flex-wrap items-end justify-between gap-2 pt-2">
          <div className="min-w-0">
            <p className="text-[11px] font-semibold text-cocoa-soft">
              {weighted ? 'Vendu au poids' : defaultSize.label}
            </p>
            <p className="font-display text-xl font-bold text-roast-600">
              {weighted
                ? `${formatPrice(product.pricePer100g ?? 0)} / 100g`
                : formatPrice(defaultSize.price)}
            </p>
          </div>
          <span className="flex items-center gap-1 text-xs font-bold text-roast-500 opacity-0 transition group-hover:opacity-100">
            Details <BsArrowRight />
          </span>
        </div>
      </div>
    </Link>
  )
}