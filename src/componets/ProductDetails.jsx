"use client";
import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import { Navigation } from "swiper/modules";
import { motion } from "framer-motion";
import { FiStar } from "react-icons/fi";

const comments = [
  { name: "محمد", rating: 5, text: "ساعة رائعة جداً، جودة ممتازة وشحن سريع!" },
  { name: "سارة", rating: 4, text: "التصميم جميل جداً، أنصح بها." },
  { name: "خالد", rating: 5, text: "خدمة العملاء ممتازة والتوصيل سريع." },
];

export default function ProductDetails({ product, onClose }) {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="w-full min-h-screen bg-gradient-to-br from-gray-100 via-white to-gray-100 py-6 px-0 flex justify-center items-center">
      <div className="bg-white rounded s w-[98vw] max-w-[1800px] min-h-[80vh] p-4 md:p-10 flex flex-col md:flex-row gap-12 relative overflow-y-auto">
        {/* معرض الصور */}
        <div className="md:w-1/2 w-full flex flex-col items-center">
          <div className="w-full mb-6">
            <Swiper
              modules={[Navigation]}
              navigation
              spaceBetween={30}
              slidesPerView={1}
              onSlideChange={(swiper) => setActiveIndex(swiper.activeIndex)}
              className="rounded-  bg-gray-50"
            >
              {product.images.map((img, i) => (
                <SwiperSlide key={i}>
                  <img src={img} alt={product.name} className="w-full h-[700px] object-cover bg-cover rounded-3xl bg-gray-100" />
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
          {/* Thumbnails */}
          <div className="flex gap-3 justify-center mt-2">
            {product.images.map((img, i) => (
              <img
                key={i}
                src={img}
                alt={product.name}
                className={`w-16 h-16 object-contain rounded-xl border-2 cursor-pointer ${activeIndex === i ? 'border-yellow-500' : 'border-gray-200'}`}
                onClick={() => setActiveIndex(i)}
              />
            ))}
          </div>
        </div>
        {/* معلومات المنتج */}
        <div className="md:w-1/2 w-full flex flex-col justify-between">
          {/* زر الرجوع */}
          {onClose && (
            <button onClick={onClose} className="absolute top-6 right-6 text-gray-500 hover:text-black text-3xl font-bold bg-gray-100 rounded-full w-12 h-12 flex items-center justify-center shadow-lg">←</button>
          )}
          <div className="mb-8">
            <h2 className="text-4xl font-bold text-gray-900 mb-3 font-serif">{product.name}</h2>
            <div className="flex items-center gap-4 mb-3">
              <span className="text-lg text-gray-500 font-semibold">{product.brand || 'ماركة فاخرة'}</span>
              <span className="text-3xl font-bold text-yellow-600 bg-yellow-100 px-6 py-3 rounded-2xl shadow-lg">{product.price?.toLocaleString()} ر.س</span>
            </div>
            <p className="text-xl text-gray-700 mb-3">{product.description}</p>
            {/* مميزات المنتج */}
            <ul className="list-disc list-inside text-gray-700 mb-6 space-y-2">
              <li>ضد الماء</li>
              <li>زجاج مقاوم للخدش</li>
              <li>تصميم عصري فاخر</li>
              <li>ضمان سنتين</li>
            </ul>
            <div className="flex gap-4 mb-8">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-yellow-500 text-white px-8 py-3 rounded-2xl text-lg font-bold shadow-lg hover:bg-yellow-600 transition-colors"
              >
                إضافة للسلة
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-black text-white px-8 py-3 rounded-2xl text-lg font-bold shadow-lg hover:bg-gray-900 transition-colors"
              >
                شراء الآن
              </motion.button>
            </div>
          </div>
          {/* معلومات الشحن والدفع */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            <div className="bg-gray-50 rounded-2xl p-6 text-center shadow-lg">
              <h4 className="font-bold text-gray-800 mb-2 text-lg">الشحن والتسليم</h4>
              <p className="text-gray-600 text-base">شحن سريع لجميع مناطق المملكة خلال 2-5 أيام عمل.</p>
            </div>
            <div className="bg-gray-50 rounded-2xl p-6 text-center shadow-lg">
              <h4 className="font-bold text-gray-800 mb-2 text-lg">الدفع الآمن</h4>
              <p className="text-gray-600 text-base">خيارات دفع متعددة (بطاقة، مدى، تحويل بنكي، دفع عند الاستلام).</p>
            </div>
            <div className="bg-gray-50 rounded-2xl p-6 text-center shadow-lg">
              <h4 className="font-bold text-gray-800 mb-2 text-lg">الضمان</h4>
              <p className="text-gray-600 text-base">ضمان سنتين على جميع الساعات الأصلية.</p>
            </div>
          </div>
          {/* التعليقات والتقييم */}
          <div className="mb-6">
            <h4 className="font-bold text-gray-800 mb-6 text-xl">آراء العملاء</h4>
            <div className="space-y-5">
              {comments.map((c, i) => (
                <div key={i} className="bg-white rounded-2xl shadow-lg p-5 flex items-center gap-6">
                  <div className="flex gap-1 text-yellow-500">
                    {[...Array(c.rating)].map((_, idx) => <FiStar key={idx} />)}
                  </div>
                  <div>
                    <div className="font-bold text-gray-900 text-lg">{c.name}</div>
                    <div className="text-gray-700 text-base">{c.text}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
