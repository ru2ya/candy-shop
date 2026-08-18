import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import {
  CATEGORIES,
  deserializeCategories,
  deserializeProducts,
  PRODUCTS,
  serializeCategories,
  serializeProducts,
  type Category,
  type Product,
  type StoredCategory,
  type StoredProduct,
} from '../data/products'

const PRODUCTS_KEY = 'sweetspot-products-v1'
const CATEGORIES_KEY = 'sweetspot-categories-v1'

function load<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch {
    return fallback
  }
}

interface CatalogContextValue {
  products: Product[]
  categories: Category[]
  categoryMap: Record<string, Category>
  getProduct: (id?: string) => Product | undefined
  getFeatured: () => Product[]
  relatedProducts: (product: Product) => Product[]
  addProduct: (product: Product) => void
  updateProduct: (id: string, product: Product) => void
  deleteProduct: (id: string) => void
  addCategory: (category: Category) => void
  updateCategory: (id: string, category: Category) => void
  deleteCategory: (id: string) => void
  resetCatalog: () => void
}

const CatalogContext = createContext<CatalogContextValue | null>(null)

export function CatalogProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState<Product[]>(() =>
    deserializeProducts(load<StoredProduct[]>(PRODUCTS_KEY, serializeProducts(PRODUCTS))),
  )
  const [categories, setCategories] = useState<Category[]>(() =>
    deserializeCategories(load<StoredCategory[]>(CATEGORIES_KEY, serializeCategories(CATEGORIES))),
  )

  useEffect(() => {
    try {
      localStorage.setItem(PRODUCTS_KEY, JSON.stringify(serializeProducts(products)))
    } catch {
      /* ignore quota errors */
    }
  }, [products])

  useEffect(() => {
    try {
      localStorage.setItem(CATEGORIES_KEY, JSON.stringify(serializeCategories(categories)))
    } catch {
      /* ignore quota errors */
    }
  }, [categories])

  const categoryMap = useMemo(
    () => Object.fromEntries(categories.map((c) => [c.id, c])),
    [categories],
  )

  const getProduct = useCallback(
    (id?: string) => products.find((p) => p.id === id),
    [products],
  )
  const getFeatured = useCallback(() => products.filter((p) => p.featured), [products])
  const relatedProducts = useCallback(
    (product: Product) => products.filter((p) => p.category === product.category && p.id !== product.id),
    [products],
  )

  const addProduct = useCallback((product: Product) => {
    setProducts((prev) => [product, ...prev])
  }, [])
  const updateProduct = useCallback((id: string, product: Product) => {
    setProducts((prev) => prev.map((p) => (p.id === id ? product : p)))
  }, [])
  const deleteProduct = useCallback((id: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== id))
  }, [])

  const addCategory = useCallback((category: Category) => {
    setCategories((prev) => [...prev, category])
  }, [])
  const updateCategory = useCallback((id: string, category: Category) => {
    setCategories((prev) => prev.map((c) => (c.id === id ? category : c)))
  }, [])
  const deleteCategory = useCallback((id: string) => {
    setCategories((prev) => prev.filter((c) => c.id !== id))
  }, [])

  const resetCatalog = useCallback(() => {
    setProducts(deserializeProducts(serializeProducts(PRODUCTS)))
    setCategories(deserializeCategories(serializeCategories(CATEGORIES)))
  }, [])

  const value: CatalogContextValue = {
    products,
    categories,
    categoryMap,
    getProduct,
    getFeatured,
    relatedProducts,
    addProduct,
    updateProduct,
    deleteProduct,
    addCategory,
    updateCategory,
    deleteCategory,
    resetCatalog,
  }

  return <CatalogContext.Provider value={value}>{children}</CatalogContext.Provider>
}

export function useCatalog(): CatalogContextValue {
  const ctx = useContext(CatalogContext)
  if (!ctx) throw new Error('useCatalog must be used within a CatalogProvider')
  return ctx
}