import { useState } from 'react';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';

export default function Home() {
  // 1. إنشاء حالة (State) لحفظ التصنيف النشط حالياً، ونبدأ بكلمة "الكل"
  const [activeCategory, setActiveCategory] = useState('الكل');

  // 2. مصفوفة تحتوي على التصنيفات التي نريد عرضها كأزرار
  const categories = ['الكل', 'كاميرات', 'ساعات ذكية', 'صوتيات', 'أجهزة فحص'];

  // 3. المنطق البرمجي للتصفية: 
  // إذا كان التصنيف "الكل"، نعرض كل المنتجات. 
  // وإلا، نبحث في المنتجات ونرجع فقط التي يطابق تصنيفها التصنيف النشط.
  const filteredProducts = activeCategory === 'الكل' 
    ? products 
    : products.filter((product) => product.category === activeCategory);

  return (
    <div className="py-4">
      {/* قسم الترحيب */}
      <div className="text-center mb-10 bg-slate-900 text-white py-12 rounded-2xl shadow-lg">
        <h1 className="text-4xl font-bold mb-4">أحدث الأجهزة الذكية</h1>
        <p className="text-slate-300 text-lg">تصفح مجموعتنا المميزة من الكاميرات، الساعات، والصوتيات</p>
      </div>

      {/* أزرار التصفية */}
      <div className="flex flex-wrap justify-center gap-4 mb-10">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={`px-6 py-2 rounded-full font-bold transition-all duration-300 ${
              activeCategory === category
                ? 'bg-blue-600 text-white shadow-md transform scale-105' // شكل الزر عند تحديده
                : 'bg-white text-slate-700 hover:bg-slate-200 shadow' // شكل الزر العادي
            }`}
          >
            {category}
          </button>
        ))}
      </div>
      
      {/* شبكة المنتجات (نستخدم المنتجات المفلترة بدلاً من كل المنتجات) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}