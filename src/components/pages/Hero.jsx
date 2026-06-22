export default function Hero() {
  return (
    <section className="bg-[#0d1f3c] py-12 px-4 text-center">
      <p className="text-[#4a90d9] text-xs font-semibold tracking-widest uppercase mb-4">
        Welcome To Our Product Catalogue
      </p>

      {/* On mobile: stacked vertically. On md+: side by side */}
      <div className="flex flex-col md:flex-row justify-center items-center gap-1 md:gap-8 mb-5">
        <h1 className="text-white text-4xl md:text-5xl font-bold">Electrical</h1>
        <h1 className="text-white text-4xl md:text-5xl font-bold">Electronics</h1>
        <h1 className="text-white text-4xl md:text-5xl font-bold">Furnitures</h1>
      </div>

      <p className="text-gray-400 text-sm max-w-xs mx-auto mb-8 leading-relaxed">
        Browse our complete range of products with full specifications. Contact us
        for pricing and availability.
      </p>

      <div className="flex flex-col sm:flex-row justify-center gap-3 px-4">
        <button className="bg-[#2563eb] hover:bg-blue-700 text-white px-8 py-3 rounded-full text-sm font-medium transition-colors">
          Browse Products
        </button>
        <button className="border border-gray-500 hover:border-gray-300 text-gray-300 hover:text-white px-8 py-3 rounded-full text-sm font-medium transition-colors">
          Advanced search
        </button>
      </div>
    </section>
  );
}