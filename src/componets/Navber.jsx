
"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { FiShoppingCart } from "react-icons/fi";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`w-full sticky top-0 z-50 transition-colors duration-300 ${scrolled ? "bg-black text-white shadow-lg" : "bg-white text-black shadow"}`}
    >
      <div className="max-w-7xl mx-auto px-4 flex justify-between items-center py-4">
        <div className="text-2xl font-bold text-yellow-600 tracking-widest font-serif">
          <Link href="/">TISSOT</Link>
        </div>
        <ul className="flex gap-8 text-lg font-medium">
          <li>
            <Link href="/" className="relative hover:text-yellow-400 after:absolute after:left-0 after:-bottom-1 after:w-full after:h-0.5 after:bg-yellow-400 after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-300 after:origin-left">
              Home
            </Link>
          </li>
          <li>
            <Link href="#collection" className="relative hover:text-yellow-400 after:absolute after:left-0 after:-bottom-1 after:w-full after:h-0.5 after:bg-yellow-400 after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-300 after:origin-left">
              Collection
            </Link>
          </li>
          <li>
            <Link href="#about" className="relative hover:text-yellow-400 after:absolute after:left-0 after:-bottom-1 after:w-full after:h-0.5 after:bg-yellow-400 after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-300 after:origin-left">
              About
            </Link>
          </li>
          <li>
            <Link href="#contact" className="relative hover:text-yellow-400 after:absolute after:left-0 after:-bottom-1 after:w-full after:h-0.5 after:bg-yellow-400 after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-300 after:origin-left">
              Contact
            </Link>
          </li>
        </ul>
        <div className="flex items-center">
          <Link href="/cart" className="ml-6">
            <FiShoppingCart className="w-7 h-7 text-yellow-500 hover:text-yellow-400 transition" />
          </Link>
        </div>
      </div>
    </nav>
  );
}
