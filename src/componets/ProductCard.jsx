import React from "react";
import { motion } from "framer-motion";
import { FiHeart, FiEye } from "react-icons/fi";
import { useRouter } from "next/navigation";

export default function ProductCard({ product, onClick }) {
  const router = useRouter();
  // متغيرات الحالة للأيقونات
  const [isWishlisted, setWishlisted] = React.useState(false);
  const [imageError, setImageError] = React.useState(false);

  const getImageSrc = () => imageError ? "/img1.avif" : product.images[0];
  const handleWishlist = (e) => {
    e.stopPropagation();
    setWishlisted((w) => !w);
  };
  const handleView = (e) => {
    e.stopPropagation();
    // يمكن إضافة منطق عرض صور المنتج هنا
  };
  const handleAddToCart = (e) => {
    e.stopPropagation();
    // منطق إضافة للسلة
  };

  const handleCardClick = () => {
    router.push(`/product/${product.id}`);
  };
  return (
    <motion.div
      whileHover={{ scale: 1.01 }}
      className="bg-white rounded-xl shadow-sm overflow-hidden transition-all duration-300 group max-w-lg w-[350px] "
      style={{ minHeight: 500 }}
      onClick={handleCardClick}
      role="button"
      tabIndex={0}
    >
  {/* صورة المنتج */}
  <div className="relative bg-white">
    <div className="aspect-square flex items-center justify-center">
      <img
        src={getImageSrc()}
        alt={product.name}
        onError={() => setImageError(true)}
        className="w-full h-full object-cover bg-cover transition-transform duration-500 group-hover:scale-105"
      />
    </div>

    {/* أزرار عائمة */}
    <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
      <div className="flex flex-col gap-2">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleWishlist}
          className="w-9 h-9 bg-white/80 rounded-full flex items-center justify-center shadow-sm hover:bg-white transition"
        >
          <FiHeart className={`w-4 h-4 ${isWishlisted ? 'text-red-500' : 'text-gray-600'}`} />
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleView}
          className="w-9 h-9 bg-white/80 rounded-full flex items-center justify-center shadow-sm hover:bg-white transition"
        >
          <FiEye className="w-4 h-4 text-gray-600" />
        </motion.button>
      </div>
    </div>
  </div>

  {/* محتوى البطاقة */}
  <div className="p-6 space-y-4 text-center">
    <h3 className="text-lg font-medium text-gray-900">{product.name}</h3>
    <p className="text-base text-gray-700">{product.price?.toLocaleString()} ر.س</p>
    <motion.button
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      onClick={handleAddToCart}
      className="w-full bg-black text-white py-3 text-sm font-medium tracking-wide rounded-xl hover:bg-gray-900 transition-colors"
    >
      شراء
    </motion.button>
  </div>
</motion.div>

  );
}
