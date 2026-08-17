import { BsCartFill, BsArrowRight } from 'react-icons/bs'
import { CATEGORY_MAP, formatPrice, type Product } from '../data/products'
import { useCart } from '../context/CartContext'
import { ProductImage } from './ProductImage'
import { Link } from 'react-router-dom'
import { cn } from '../lib/cn'

interface ProductCardProps {
  product: Product
  className?: string
}

export function ProductCard({ product, className }: ProductCardProps) {
  const { add } = useCart()
  const defaultSize = product.sizes[0]
  const defaultFlavor = product.flavors[0]
  const categoryLabel = CATEGORY_MAP[product.category]?.label ?? product.category

  return (
    <Link
      to={`/product/${product.id}`}
      className={cn(
        'group relative flex flex-col overflow-hidden rounded-3xl border-2 border-roast-100 bg-white shadow-soft transition duration-300 hover:-translate-y-1.5 hover:shadow-candy',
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
          onClick={(e) => {
            e.preventDefault()
            add(product, defaultSize.id, defaultFlavor.id)
          }}
          className="absolute bottom-3 right-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-roast-600 text-xl text-white shadow-candy transition duration-300 hover:bg-roast-700 hover:animate-rubber active:scale-90"
        >
          <BsCartFill />
        </button>
      </div>

      <div className="flex flex-1 flex-col gap-2 p-5">
        <div className="flex items-center gap-2">
          <span className="rounded-full bg-roast-50 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide text-roast-600">
            {categoryLabel}
          </span>
        </div>
        <h3 className="font-display text-lg font-bold leading-snug text-cocoa transition group-hover:text-roast-600">
          {product.name}
        </h3>
        <p className="line-clamp-2 text-sm text-cocoa-soft">{product.tagline}</p>
        <div className="mt-auto flex items-end justify-between pt-2">
          <div>
            <p className="text-[11px] font-semibold text-cocoa-soft">{defaultSize.label}</p>
            <p className="font-display text-xl font-bold text-roast-600">
              {formatPrice(defaultSize.price)}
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