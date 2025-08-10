import React, { useState } from "react";
import ProductCard from "./ProductCard";
import { motion, AnimatePresence } from "framer-motion";
import products from "./Product";

export default function ProductsList() {
  const [selected, setSelected] = useState(null);
  return (
  <div className="max-w-max mx-auto px-20 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
      <AnimatePresence>
        {products.map((product) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 40 }}
            transition={{ duration: 0.5, delay: product.id * 0.1 }}
          >
            <ProductCard product={product} onClick={() => setSelected(product)} />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
