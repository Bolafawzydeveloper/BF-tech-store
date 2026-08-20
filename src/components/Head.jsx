import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext'; // استدعاء دالة السلة

export default function Header() {
  // جلب المنتجات الموجودة في السلة من المحطة المركزية
  const { cartItems } = useCart();
  
  // حساب إجمالي كمية المنتجات
  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header className="bg-slate-900 text-white shadow-md">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold tracking-wider text-blue-400">
          BF-Digital
        </Link>
        <nav className="flex gap-6 font-medium">
          <Link to="/" className="hover:text-blue-300 transition-colors">الرئيسية</Link>
          {/* عرض العدد الديناميكي هنا */}
          <Link to="/cart" className="hover:text-blue-300 transition-colors">
            السلة ({totalItems})
          </Link>
        </nav>
      </div>
    </header>
  );
}