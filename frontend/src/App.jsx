import { useEffect, useContext } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Collection from './pages/Collection'
import About from './pages/About'
import Product from './pages/Product'
import Cart from './pages/Cart'
import Login from './pages/Login'
import PlaceOrder from './pages/PlaceOrder'
import Orders from './pages/Orders'
import Contact from './pages/Contact'
import Profile from './pages/Profile'
import Onboarding from './pages/Onboarding'
import Wishlist from './pages/Wishlist'
import OrderDetail from './pages/OrderDetail'
import OrderSuccess from './pages/OrderSuccess'
import AdminDashboard from './pages/AdminDashboard'
import FAQ from './pages/FAQ'
import NotFound from './pages/NotFound'
import DemoBanner from './components/DemoBanner'
import Footer from './components/Footer'
import Toast from './components/Toast'
import { ShopContext } from './context/ShopContext'

const ScrollToTop = () => {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

const ToastContainer = () => {
  const { toasts, removeToast } = useContext(ShopContext)
  return (
    <div className="toast-container">
      {toasts.map((toast) => (
        <Toast
          key={toast.id}
          message={toast.message}
          type={toast.type}
          duration={toast.duration}
          onClose={() => removeToast(toast.id)}
        />
      ))}
    </div>
  )
}

const App = () => {
  return (
    <div className="min-h-screen liquid-glass-canvas">
      <a href="#main-content" className="skip-to-content">
        Skip to main content
      </a>
      <DemoBanner />
      <ScrollToTop />
      <ToastContainer />
      <Navbar />
      <main id="main-content">
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/collection' element={<Collection />} />
          <Route path='/about' element={<About />} />
          <Route path='/contact' element={<Contact />} />
          <Route path='/product/:productId' element={<Product />} />
          <Route path='/cart' element={<Cart />} />
          <Route path='/login' element={<Login />} />
          <Route path='/place-order' element={<PlaceOrder />} />
          <Route path='/orders' element={<Orders />} />
          <Route path='/orders/:orderId' element={<OrderDetail />} />
          <Route path='/order-success' element={<OrderSuccess />} />
          <Route path='/profile' element={<Profile />} />
          <Route path='/onboarding' element={<Onboarding />} />
          <Route path='/wishlist' element={<Wishlist />} />
          <Route path='/admin' element={<AdminDashboard />} />
          <Route path='/faq' element={<FAQ />} />
          <Route path='*' element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default App