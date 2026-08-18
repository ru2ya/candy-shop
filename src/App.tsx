import { lazy, Suspense, useEffect, useState } from 'react'
import { BrowserRouter, Routes, Route, useLocation, Navigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { CartProvider } from './context/CartContext'
import { CatalogProvider } from './context/CatalogContext'
import { Header } from './components/Header'
import { Footer } from './components/Footer'
import { ScrollToTop } from './components/ScrollToTop'
import { Loader } from './components/Loader'
import { PageTransition } from './components/PageTransition'
import { EASE } from './lib/animations'
import { initSmoothScroll } from './lib/scroll'
import { isAdminAuthed } from './lib/adminAuth'

const Home = lazy(() => import('./pages/Home').then((m) => ({ default: m.Home })))
const Shop = lazy(() => import('./pages/Shop').then((m) => ({ default: m.Shop })))
const ProductDetail = lazy(() =>
  import('./pages/ProductDetail').then((m) => ({ default: m.ProductDetail })),
)
const Cart = lazy(() => import('./pages/Cart').then((m) => ({ default: m.Cart })))
const Checkout = lazy(() => import('./pages/Checkout').then((m) => ({ default: m.Checkout })))
const Confirmation = lazy(() =>
  import('./pages/Confirmation').then((m) => ({ default: m.Confirmation })),
)
const Contact = lazy(() => import('./pages/Contact').then((m) => ({ default: m.Contact })))
const AdminLogin = lazy(() =>
  import('./pages/admin/AdminLogin').then((m) => ({ default: m.AdminLogin })),
)
const AdminProducts = lazy(() =>
  import('./pages/admin/AdminProducts').then((m) => ({ default: m.AdminProducts })),
)
const AdminCategories = lazy(() =>
  import('./pages/admin/AdminCategories').then((m) => ({ default: m.AdminCategories })),
)
const AdminOrders = lazy(() =>
  import('./pages/admin/AdminOrders').then((m) => ({ default: m.AdminOrders })),
)

function AdminGate({ children }: { children: React.ReactNode }) {
  return isAdminAuthed() ? <>{children}</> : <AdminLogin />
}

function PageLoader() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center">
      <span className="flex items-center gap-2 font-display text-lg font-bold text-roast-600">
        <span className="h-5 w-5 animate-spin rounded-full border-2 border-roast-200 border-t-roast-600" />
        Préparation en cours…
      </span>
    </div>
  )
}

function Shell() {
  const location = useLocation()
  const isAdmin = location.pathname.startsWith('/admin')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const cleanup = initSmoothScroll()
    const t = setTimeout(() => setLoading(false), 800)
    return () => {
      clearTimeout(t)
      cleanup()
    }
  }, [])

  return (
    <AnimatePresence mode="wait">
      {loading ? (
        <Loader key="loader" />
      ) : (
        <motion.div
          key="app"
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: EASE }}
        >
          <ScrollToTop />
          <div className="flex min-h-screen flex-col">
            {!isAdmin && <Header />}
            <Suspense fallback={<PageLoader />}>
              <AnimatePresence mode="wait">
                <Routes location={location} key={location.pathname}>
                <Route
                  path="/"
                  element={
                    <PageTransition>
                      <Home />
                    </PageTransition>
                  }
                />
                <Route
                  path="/shop"
                  element={
                    <PageTransition>
                      <Shop />
                    </PageTransition>
                  }
                />
                <Route
                  path="/product/:id"
                  element={
                    <PageTransition>
                      <ProductDetail />
                    </PageTransition>
                  }
                />
                <Route
                  path="/cart"
                  element={
                    <PageTransition>
                      <Cart />
                    </PageTransition>
                  }
                />
                <Route
                  path="/checkout"
                  element={
                    <PageTransition>
                      <Checkout />
                    </PageTransition>
                  }
                />
                <Route
                  path="/confirmation/:orderNumber"
                  element={
                    <PageTransition>
                      <Confirmation />
                    </PageTransition>
                  }
                />
                <Route
                  path="/contact"
                  element={
                    <PageTransition>
                      <Contact />
                    </PageTransition>
                  }
                />
                <Route
                  path="/admin"
                  element={
                    <AdminGate>
                      <Navigate to="/admin/products" replace />
                    </AdminGate>
                  }
                />
                <Route
                  path="/admin/products"
                  element={
                    <AdminGate>
                      <AdminProducts />
                    </AdminGate>
                  }
                />
                <Route
                  path="/admin/categories"
                  element={
                    <AdminGate>
                      <AdminCategories />
                    </AdminGate>
                  }
                />
                <Route
                  path="/admin/orders"
                  element={
                    <AdminGate>
                      <AdminOrders />
                    </AdminGate>
                  }
                />
                <Route
                  path="*"
                  element={
                    <PageTransition>
                      <Home />
                    </PageTransition>
                  }
                />
              </Routes>
              </AnimatePresence>
            </Suspense>
            {!isAdmin && <Footer />}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <CatalogProvider>
        <CartProvider>
          <Shell />
        </CartProvider>
      </CatalogProvider>
    </BrowserRouter>
  )
}