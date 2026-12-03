import { lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import UserLayout from './components/UserLayout'
import ProtectedRoute from './components/ProtectedRoute'
import { FeedbackProvider } from './components/ui/Feedback'
import Home from './pages/Home'
import Shop from './pages/Shop'
import ItemDetail from './pages/ItemDetail'
import Favorites from './pages/Favorites'
import About from './pages/About'
import Contact from './pages/Contact'
import Terms from './pages/Terms'
import Privacy from './pages/Privacy'
import FAQ from './pages/FAQ'

// The admin panel is code-split so shoppers never download it (or the chart library).
const AdminLayout = lazy(() => import('./components/AdminLayout'))
const AdminLogin = lazy(() => import('./pages/admin/AdminLogin'))
const Dashboard = lazy(() => import('./pages/admin/Dashboard'))
const Products = lazy(() => import('./pages/admin/Products'))
const Inventory = lazy(() => import('./pages/admin/Inventory'))
const SoldItems = lazy(() => import('./pages/admin/SoldItems'))
const ProfitsLosses = lazy(() => import('./pages/admin/ProfitsLosses'))

const AdminFallback = () => <div className="grid min-h-screen place-items-center text-text-muted" role="status">Loading…</div>

export default function App() {
  return (
    <FeedbackProvider>
      <BrowserRouter>
        <Suspense fallback={<AdminFallback />}>
          <Routes>
            <Route element={<UserLayout />}>
              <Route path="/" element={<Home />} />
              <Route path="/shop" element={<Shop />} />
              <Route path="/item/:id" element={<ItemDetail />} />
              <Route path="/favorites" element={<Favorites />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/terms" element={<Terms />} />
              <Route path="/privacy" element={<Privacy />} />
              <Route path="/faq" element={<FAQ />} />
            </Route>

            <Route path="/admin/login" element={<AdminLogin />} />
            <Route path="/admin" element={<ProtectedRoute><AdminLayout /></ProtectedRoute>}>
              <Route index element={<Dashboard />} />
              <Route path="inventory" element={<Inventory />} />
              <Route path="products" element={<Products />} />
              <Route path="sold" element={<SoldItems />} />
              <Route path="profits" element={<ProfitsLosses />} />
            </Route>

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </FeedbackProvider>
  )
}
