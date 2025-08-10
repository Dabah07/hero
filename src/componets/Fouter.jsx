export default function Footer() {
  return (
    <footer className="w-full bg-black text-white flex flex-col items-center py-8 px-8 mt-12">
      <div className="text-xl font-bold text-yellow-600 mb-2 tracking-widest font-serif">TISSOT</div>
      <div className="flex gap-8 mb-2">
        <a href="#collection" className="hover:text-yellow-600 transition">Collection</a>
        <a href="#about" className="hover:text-yellow-600 transition">About</a>
        <a href="#contact" className="hover:text-yellow-600 transition">Contact</a>
      </div>
      <div className="text-sm text-gray-400 mt-2">&copy; {new Date().getFullYear()} Tissot. All rights reserved.</div>
    </footer>
  );
}
