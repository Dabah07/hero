"use client";
import HeroSwiper from "../componets/HeroSwiper";
import ProductsList from "../componets/ProductsList";

export default function Home() {
  return (
    <main className="bg-gradient-to-br from-yellow-50 via-white to-yellow-100 ">
      <HeroSwiper />
      <section className="max-w-screen m-10 mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-yellow-600 mb-8 text-center font-serif">منتجاتنا</h2>
        <ProductsList />
      </section>
    </main>
  );
}
