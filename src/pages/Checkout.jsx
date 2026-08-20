import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';

export default function Checkout() {
  const { cartItems, clearCart } = useCart();
  const navigate = useNavigate(); // أداة لنقل المستخدم لصفحة أخرى برمجياً

  // حالة لحفظ بيانات النموذج
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    phone2: '',
    address: '',
    paymentMethod: 'الدفع عند الاستلام' // القيمة الافتراضية هي الدفع عند الاستلام
  });

  // دالة لتحديث البيانات عند الكتابة في الحقول
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // دالة تُنفذ عند الضغط على زر "تأكيد الطلب"
  const handleSubmit = (e) => {
    e.preventDefault(); // منع المتصفح من إعادة تحميل الصفحة
    
    // هنا في العادة نرسل البيانات للسيرفر، لكننا سنكتفي بإظهار رسالة نجاح
    alert(`شكراً لك يا ${formData.fullName}! تم استلام طلبك بنجاح وسيتصل بك المندوب قريباً.`);
    
    // توجيه العميل للصفحة الرئيسية بعد إتمام الطلب
    clearCart(); // مسح عناصر السلة
    navigate('/');
  };

  // حساب الإجمالي مرة أخرى لعرضه في الفاتورة المصغرة
  const totalPrice = cartItems.reduce((total, item) => total + item.price * item.quantity, 0);

  // إذا حاول المستخدم الدخول لصفحة الدفع والسلة فارغة
  if (cartItems.length === 0) {
    return (
      <div className="text-center py-20 text-2xl font-bold text-slate-800">
        عفواً، سلة المشتريات فارغة.
      </div>
    );
  }

  return (
    <div className="container mx-auto max-w-5xl py-8">
      <h1 className="text-3xl font-bold text-slate-900 mb-8">إتمام الطلب</h1>
      
      <div className="flex flex-col md:flex-row gap-10">
        
        {/* القسم الأول: نموذج البيانات */}
        <form onSubmit={handleSubmit} className="w-full md:w-2/3 bg-white p-6 rounded-xl shadow-md">
          <h2 className="text-xl font-bold mb-6">بيانات الشحن</h2>
          
          <div className="mb-4">
            <label className="block text-slate-700 font-bold mb-2">الاسم بالكامل</label>
            <input 
              type="text" 
              name="fullName"
              required
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600" 
            />
          </div>
          
          <div className="mb-4">
            <label className="block text-slate-700 font-bold mb-2">رقم الهاتف</label>
            <input 
              type="tel" 
              name="phone"
              required
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600" 
            />
          </div>
          
          <div className="mb-6">
            <label className="block text-slate-700 font-bold mb-2">عنوان التوصيل بالتفصيل</label>
            <textarea 
              name="address"
              required
              rows="3"
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600" 
            ></textarea>
          </div>

          <h2 className="text-xl font-bold mb-4 border-t pt-6">طريقة الدفع</h2>
          <div className="flex gap-6 mb-8">
            <label className="flex items-center gap-2 cursor-pointer">
              <input 
                type="radio" 
                name="paymentMethod" 
                value="cash"
                checked={formData.paymentMethod === 'cash'}
                onChange={handleChange}
              />
              <span>الدفع عند الاستلام</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input 
                type="radio" 
                name="paymentMethod" 
                value="card"
                onChange={handleChange}
              />
              <span>بطاقة الائتمان</span>
            </label>
          </div>

          <button type="submit" className="w-full bg-blue-600 hover:bg-slate-900 text-white font-bold py-3 rounded-lg transition-colors cursor-pointer">
            تأكيد الطلب
          </button>
        </form>

        {/* القسم الثاني: ملخص الطلب */}
        <div className="w-full md:w-1/3 bg-slate-50 p-6 rounded-xl border border-slate-200 h-max">
          <h2 className="text-xl font-bold mb-4">ملخص الطلب</h2>
          <div className="flex flex-col gap-4 mb-6">
            {cartItems.map(item => (
              <div key={item.id} className="flex justify-between text-sm">
                <span>{item.name} (x{item.quantity})</span>
                <span className="font-bold">{item.price * item.quantity} ج.م</span>
              </div>
            ))}
          </div>
          <div className="flex justify-between items-center border-t pt-4 text-xl font-black text-slate-900">
            <span>الإجمالي:</span>
            <span>{totalPrice} ج.م</span>
          </div>
        </div>

      </div>
    </div>
  );
}