import { useParams, Link } from 'react-router-dom';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';

export default function ProductDetails() {
  // 1. أداة تجلب المتغيرات من رابط الصفحة
  const { id } = useParams(); 
  const { addToCart } = useCart();
  
  // 2. البحث عن المنتج: الرابط يعطينا الـ id كنص (String)، لذلك نستخدم parseInt لتحويله لرقم (Number)
  const product = products.find((p) => p.id === parseInt(id));

  // 3. تأمين الصفحة: ماذا لو كتب المستخدم رقماً غير موجود في الرابط؟
  if (!product) {
    return (
      <div className="text-center mt-20">
        <h2 className="text-3xl font-bold text-red-600 mb-4">المنتج غير موجود!</h2>
        <Link to="/" className="text-blue-600 hover:underline">العودة للرئيسية</Link>
      </div>
    );
  }

  // 4. عرض تفاصيل المنتج
  return (
    <div className="container mx-auto max-w-5xl">
      <Link to="/" className="text-blue-600 hover:underline mb-6 inline-block font-bold">
        &larr; العودة للرئيسية
      </Link>
      
      <div className="bg-white rounded-2xl shadow-lg p-6 md:p-12 flex flex-col md:flex-row gap-10 items-center">
        {/* قسم الصورة */}
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full md:w-1/2 h-96 object-cover rounded-xl shadow-md" 
        />
        
        {/* قسم التفاصيل */}
        <div className="flex flex-col justify-center w-full md:w-1/2">
          <span className="text-sm text-blue-600 font-bold tracking-wider bg-blue-100 px-3 py-1 rounded-full w-max">
            {product.category}
          </span>
          <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mt-4">{product.name}</h1>
          <p className="text-slate-600 text-lg mt-6 leading-relaxed">
            {product.description}
          </p>
          <div className="text-4xl font-black text-slate-900 mt-8">
            {product.price} <span className="text-xl">ج.م</span>
          </div>
          
          <button 
            onClick={() => addToCart(product)}
            className="mt-8 bg-blue-600 hover:bg-slate-900 text-white py-4 px-8 rounded-lg font-bold text-lg transition-colors shadow-lg cursor-pointer"
          >
            أضف إلى السلة
          </button>
        </div>
      </div>
    </div>
  );
}