import { createContext, useState, useContext, useEffect } from 'react';

// 1. إنشاء المحطة المركزية
const CartContext = createContext();

// 2. إنشاء المزود (Provider) الذي سيغلف التطبيق
export function CartProvider({ children }) {
  // حالة السلة: تبدأ كمصفوفة فارغة
  const [cartItems, setCartItems] = useState(() => {
    // محاولة استرجاع السلة من التخزين المحلي عند تحميل الصفحة
    const savedCart = localStorage.getItem('tech-store-cart');
    return savedCart ? JSON.parse(savedCart) : [];
  }
);
useEffect(() => {
    // حفظ السلة في التخزين المحلي عند أي تغيير
    localStorage.setItem('tech-store-cart', JSON.stringify(cartItems));
  }, [cartItems]);

  // دالة إضافة منتج للسلة
  const addToCart = (product) => {
    setCartItems((prevItems) => {
      // هل المنتج موجود بالفعل في السلة？
      const existingItem = prevItems.find((item) => item.id === product.id);
      
      if (existingItem) {
        // إذا كان موجوداً، نزيد الكمية فقط
        return prevItems.map((item) =>
          item.id === product.id 
            ? { ...item, quantity: item.quantity + 1 } 
            : item
        );
      }
      // إذا لم يكن موجوداً، نضيفه كمنتج جديد مع كمية = 1
      return [...prevItems, { ...product, quantity: 1 }];
    });
  };

  // دالة حذف منتج من السلة
  const removeFromCart = (productId) => {
    setCartItems((prevItems) => prevItems.filter((item) => item.id !== productId));
  };
  const clearCart = () => {
    setCartItems([]);
  }
  // الداتا والدوال التي نريد مشاركتها مع باقي التطبيق
  const value = {
    cartItems,
    addToCart,
    removeFromCart,
    clearCart
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
}

// 3. دالة مساعدة لتسهيل استخدام السلة في أي ملف آخر
export const useCart = () => {
  return useContext(CartContext);
};