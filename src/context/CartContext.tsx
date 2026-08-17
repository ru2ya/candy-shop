import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { getProduct, type Product } from '../data/products'

export interface CartLine {
  productId: string
  sizeId: string
  flavorId: string
  qty: number
}

export interface ResolvedLine {
  key: string
  product: Product
  sizeLabel: string
  flavorLabel: string
  unitPrice: number
  qty: number
  lineTotal: number
}

export interface CustomerDetails {
  name: string
  email: string
  phone: string
  fulfillment: 'pickup' | 'delivery'
  address?: string
  notes?: string
}

export interface Order {
  number: string
  placedAt: string
  customer: CustomerDetails
  lines: CartLine[]
  total: number
}

const CART_KEY = 'sweetspot-cart'
const ORDERS_KEY = 'sweetspot-orders'

function loadCart(): CartLine[] {
  try {
    const raw = localStorage.getItem(CART_KEY)
    return raw ? (JSON.parse(raw) as CartLine[]) : []
  } catch {
    return []
  }
}

function saveCart(lines: CartLine[]) {
  localStorage.setItem(CART_KEY, JSON.stringify(lines))
}

function loadOrders(): Order[] {
  try {
    const raw = localStorage.getItem(ORDERS_KEY)
    return raw ? (JSON.parse(raw) as Order[]) : []
  } catch {
    return []
  }
}

interface CartContextValue {
  lines: CartLine[]
  count: number
  subtotal: number
  resolved: ResolvedLine[]
  add: (product: Product, sizeId: string, flavorId: string, qty?: number) => void
  remove: (key: string) => void
  setQty: (key: string, qty: number) => void
  clear: () => void
  placeOrder: (customer: CustomerDetails) => Order
}

const CartContext = createContext<CartContextValue | null>(null)

function lineKey(productId: string, sizeId: string, flavorId: string): string {
  return `${productId}::${sizeId}::${flavorId}`
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>(loadCart)

  useEffect(() => {
    saveCart(lines)
  }, [lines])

  const resolved = useMemo<ResolvedLine[]>(() => {
    return lines
      .map((line) => {
        const product = getProduct(line.productId)
        if (!product) return null
        const size = product.sizes.find((s) => s.id === line.sizeId) ?? product.sizes[0]
        const flavor = product.flavors.find((f) => f.id === line.flavorId)
        const unitPrice = size?.price ?? 0
        return {
          key: lineKey(line.productId, line.sizeId, line.flavorId),
          product,
          sizeLabel: size?.label ?? '',
          flavorLabel: flavor?.label ?? '',
          unitPrice,
          qty: line.qty,
          lineTotal: unitPrice * line.qty,
        } satisfies ResolvedLine
      })
      .filter((l): l is ResolvedLine => l !== null)
  }, [lines])

  const count = useMemo(() => lines.reduce((sum, l) => sum + l.qty, 0), [lines])
  const subtotal = useMemo(() => resolved.reduce((sum, l) => sum + l.lineTotal, 0), [resolved])

  const add = useCallback(
    (product: Product, sizeId: string, flavorId: string, qty = 1) => {
      const key = lineKey(product.id, sizeId, flavorId)
      setLines((prev) => {
        const existing = prev.find((l) => lineKey(l.productId, l.sizeId, l.flavorId) === key)
        if (existing) {
          return prev.map((l) =>
            lineKey(l.productId, l.sizeId, l.flavorId) === key
              ? { ...l, qty: Math.min(l.qty + qty, 99) }
              : l,
          )
        }
        return [...prev, { productId: product.id, sizeId, flavorId, qty }]
      })
    },
    [],
  )

  const remove = useCallback((key: string) => {
    setLines((prev) => prev.filter((l) => lineKey(l.productId, l.sizeId, l.flavorId) !== key))
  }, [])

  const setQty = useCallback((key: string, qty: number) => {
    setLines((prev) =>
      prev
        .map((l) =>
          lineKey(l.productId, l.sizeId, l.flavorId) === key
            ? { ...l, qty: Math.max(1, Math.min(qty, 99)) }
            : l,
        )
        .filter((l) => l.qty > 0),
    )
  }, [])

  const clear = useCallback(() => setLines([]), [])

  const placeOrder = useCallback(
    (customer: CustomerDetails): Order => {
      const number = `SS-${Math.random().toString(36).slice(2, 8).toUpperCase()}`
      const order: Order = {
        number,
        placedAt: new Date().toISOString(),
        customer,
        lines,
        total: subtotal,
      }
      const orders = loadOrders()
      orders.unshift(order)
      localStorage.setItem(ORDERS_KEY, JSON.stringify(orders))
      setLines([])
      return order
    },
    [lines, subtotal],
  )

  const value: CartContextValue = {
    lines,
    count,
    subtotal,
    resolved,
    add,
    remove,
    setQty,
    clear,
    placeOrder,
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within a CartProvider')
  return ctx
}

export { lineKey }