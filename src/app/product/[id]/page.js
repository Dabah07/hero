"use client";
import products from "../../../componets/Product";
import ProductDetails from "../../../componets/ProductDetails";

export default function ProductPage({ params }) {
  const product = products.find(p => p.id === Number(params.id));
  if (!product) {
    return <div className="text-center py-20 text-xl text-red-600">المنتج غير موجود</div>;
  }
  return (
    <main className="bg-gradient-to-br from-yellow-50 via-white to-yellow-100 min-h-screen flex items-center justify-center">
      <ProductDetails product={product} onClose={() => window.history.back()} />
    </main>
  );
}
