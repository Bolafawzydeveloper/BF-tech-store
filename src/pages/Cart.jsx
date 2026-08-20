import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function Cart() {
  // استدعاء المنتجات ودالة الحذف من المحطة المركزية
  const { cartItems, removeFromCart } = useCart();

  // حساب السعر الإجمالي باستخدام دالة reduce
  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity, 
    0
  );

  // إذا كانت السلة فارغة، نعرض هذه الشاشة
  if (cartItems.length === 0) {
    return (
      <div className="text-center py-20">
        <h2 className="text-3xl font-bold text-slate-800 mb-6">سلة المشتريات فارغة</h2>
        <Link to="/" className="bg-blue-600 hover:bg-slate-900 text-white px-8 py-3 rounded-lg font-bold transition-colors">
          تصفح المنتجات
        </Link>
      </div>
    );
  }

  // إذا كان هناك منتجات، نعرضها في قائمة
  return (
    <div className="container mx-auto max-w-4xl py-8">
      <h1 className="text-3xl font-bold text-slate-900 mb-8 border-b pb-4">سلة المشتريات</h1>
      
      <div className="flex flex-col gap-6">
        {cartItems.map((item) => (
          <div key={item.id} className="flex items-center justify-between bg-white p-4 rounded-xl shadow-sm border border-slate-100">
            
            <div className="flex items-center gap-4">
              <img src={item.image} alt={item.name} className="w-24 h-24 object-cover rounded-md" />
              <div>
                <h3 className="text-lg font-bold text-slate-800">{item.name}</h3>
                <p className="text-slate-500">الكمية: {item.quantity}</p>
              </div>
            </div>

            <div className="flex flex-col items-end gap-4">
              <span className="text-xl font-black text-slate-900">{item.price * item.quantity} ج.م</span>
              <button 
                onClick={() => removeFromCart(item.id)}
                className="text-red-500 hover:text-red-700 font-bold text-sm cursor-pointer"
              >
                حذف المنتج
              </button>
            </div>
            
          </div>
        ))}
      </div>

      {/* قسم الإجمالي وزر الدفع */}
      <div className="mt-10 bg-slate-900 text-white p-6 rounded-xl flex justify-between items-center shadow-lg">
        <div>
          <p className="text-slate-300 text-sm">الإجمالي النهائي</p>
          <p className="text-3xl font-black">{totalPrice} ج.م</p>
        </div>
        <Link to="/checkout" className="bg-blue-600 hover:bg-blue-500 px-8 py-3 rounded-lg font-bold text-lg transition-colors shadow-md cursor-pointer">
          إتمام الطلب
        </Link>
      </div>
    </div>
  );
}