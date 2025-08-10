"use client";
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/effect-fade";
import { EffectFade, Autoplay } from "swiper/modules";
import { motion } from "framer-motion";

const heroImages = [
  "/img1.avif",
  "/img2.avif",
  "/img4.avif",
  "/imgf.avif",
  "/photo-1522312346375-d1a52e2b99b3.avif",
];

export default function HeroSwiper() {
  return (
    <section className="relative w-full h-[400px] md:h-[600px] overflow-hidden mb-12">
      <Swiper
        modules={[EffectFade, Autoplay]}
        effect="fade"
        autoplay={{ delay: 3500, disableOnInteraction: false }}
        loop
        className="w-full h-full shadow-2xl"
      >
        {heroImages.map((img, i) => (
          <SwiperSlide key={i}>
            <div className="absolute inset-0 z-10 bg-gradient-to-r from-black/70 via-black/50 to-transparent"></div>
            <motion.img
              src={img}
              alt={`واجهة ${i + 1}`}
              className="w-full h-full object-cover bg-cover"
              initial={{ scale: 1.1, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1 }}
              style={{ position: 'relative', zIndex: 5 }}
            />
            <div className="absolute inset-0 z-20 flex items-center">
              <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12 w-full">
                <div className="max-w-2xl">
                  <h2 className="text-yellow-400 text-lg font-medium mb-4 tracking-wider uppercase">
                    واجهة متجر الساعات
                  </h2>
                  <h1 className="text-white text-5xl md:text-7xl font-bold mb-6 leading-tight">
                    متجر الساعات الفاخرة
                  </h1>
                  <p className="text-gray-300 text-xl mb-8 leading-relaxed">
                    اكتشف تشكيلتنا المميزة من الساعات السويسرية الأصلية
                  </p>
                  <button className="bg-yellow-500 hover:bg-yellow-400 text-black font-bold py-4 px-8 transition-all duration-300 transform hover:scale-105 uppercase tracking-wider">
                    تسوق الآن
                  </button>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
      {/* نقاط التنقل */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-30 flex space-x-3">
        {heroImages.map((_, index) => (
          <button
            key={index}
            className={`w-3 h-3 rounded-full transition-all duration-300 bg-white/50`}
          />
        ))}
      </div>
      {/* أسهم التنقل */}
      <button
        className="absolute left-8 top-1/2 transform -translate-y-1/2 z-30 text-white hover:text-yellow-400 transition-colors"
      >
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
        </svg>
      </button>
      <button
        className="absolute right-8 top-1/2 transform -translate-y-1/2 z-30 text-white hover:text-yellow-400 transition-colors"
      >
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
        </svg>
      </button>
      {/* مؤشر السحب */}
      <div className="absolute bottom-8 right-8 z-30 text-white animate-bounce">
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
}
