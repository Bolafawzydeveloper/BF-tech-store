import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

// المكون يستقبل "product" كخصائص (Props) من الصفحة الرئيسية
export default function ProductCard({ product }) {
  // استدعاء دالة الإضافة من المحطة المركزية للسلة
  const { addToCart } = useCart();

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 flex flex-col">
      <Link to={`/product/${product.id}`} className="block">
      {/* صورة المنتج */}
      <img src={product.image} alt={product.name} className="w-full h-56 object-cover" />
      </Link>
      
      <div className="p-4 flex flex-col flex-grow">
        {/* التصنيف */}
        <span className="text-xs text-blue-600 font-bold uppercase tracking-wider">{product.category}</span>
        <Link to={`/product/${product.id}`} className="block">
        {/* اسم المنتج ووصفه */}
        <h3 className="mt-2 text-lg font-bold text-slate-800 hover:text-blue-600 transition-colors">
          {product.name}
        </h3>
        </Link>
        <p className="mt-2 text-slate-600 text-sm line-clamp-2">{product.description}</p>
        
        <div className="mt-4 flex items-center justify-between">
          {/* السعر */}
          <span className="text-xl font-black text-slate-900">{product.price} ج.م</span>
          
          {/* زر الإضافة للسلة مرتبط بالدالة */}
          <button 
            onClick={() => addToCart(product)}
            className="bg-slate-900 hover:bg-blue-600 text-white px-4 py-2 rounded-md font-medium transition-colors cursor-pointer"
          >
            أضف للسلة
          </button>
        </div>
      </div>
    </div>
  );
}