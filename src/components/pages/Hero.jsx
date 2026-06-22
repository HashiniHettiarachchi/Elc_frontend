export default function Hero() {
  return (
    <section className="bg-[#0d1f3c] py-16 px-6 text-center">
      <p className="text-[#4a90d9] text-xs font-semibold tracking-widest uppercase mb-4">
        Welcome To Our Product Catalogue
      </p>
      <h1 className="text-white text-5xl font-bold flex justify-center gap-10 mb-4">
        <span>Electrical</span>
        <span>Electronics</span>
        <span>Furnitures</span>
      </h1>
      <p className="text-gray-400 text-sm max-w-md mx-auto mb-8">
        Browse our complete range of products with full specifications. Contact us
        for pricing and availability.
      </p>
      <div className="flex justify-center gap-4">
        <button className="bg-[#2563eb] hover:bg-blue-700 text-white px-6 py-2.5 rounded-full text-sm font-medium transition-colors">
          Browse Products
        </button>
        <button className="border border-gray-500 hover:border-gray-300 text-gray-300 hover:text-white px-6 py-2.5 rounded-full text-sm font-medium transition-colors">
          Advanced search
        </button>
      </div>
    </section>
  );
}