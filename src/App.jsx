import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Cart from './pages/Cart'; // استدعاء صفحة السلة 
import { CartProvider } from './context/CartContext'; // استدعاء المزود
import Header from './components/Head'; // استدعاء الهيدر
import Footer from './components/Foot';
import Home from './pages/Home';
import ProductDetails from './pages/ProductDetails';
import Checkout from './pages/Checkout';
import { Analytics } from "@vercel/analytics/react"

export default function App() {
  return (
    // تغليف التطبيق بالكامل بالمزود لكي تعمل السلة في كل مكان
    <CartProvider>
      <Router>
        <div className="flex flex-col min-h-screen bg-slate-50">
          <Header />
          <main className="flex-grow container mx-auto px-4 py-8">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/product/:id" element={<ProductDetails />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/checkout" element={<Checkout />} />
            </Routes>
          </main>
          <Footer />
          <Analytics />
        </div>
      </Router>
    </CartProvider>
  );
}
