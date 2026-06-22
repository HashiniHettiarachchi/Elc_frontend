const products = [
  {
    category: "Electronics",
    name: "Galaxy Book Pro",
    brand: "Samsung",
    price: "Rs.185, 000",
    status: "In Stock",
    statusColor: "bg-green-500",
    icon: "💻",
  },
  {
    category: "Electricals",
    name: "MCB 63A Breaker",
    brand: "Samsung",
    price: "Rs.3, 500",
    status: "Limited",
    statusColor: "bg-orange-500",
    icon: "⚡",
  },
  {
    category: "Furniture",
    name: "Ergonomic Chair",
    brand: "Herman Miller",
    price: "Rs.85, 500",
    status: "In Stock",
    statusColor: "bg-green-500",
    icon: "🪑",
  },
  {
    category: "Electronics",
    name: "Laserjet Printer A4",
    brand: "HP",
    price: "Rs.42, 000",
    status: "Out Of Stock",
    statusColor: "bg-red-500",
    icon: "🖨️",
  },
];

export default function RecentProducts() {
  return (
    <section className="bg-[#f0f4f8] pb-10 px-6">
      <p className="text-xs font-semibold text-gray-500 uppercase tracking-widest mb-6">
        Recently Added Products
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5">
        {products.map((product) => (
          <div
            key={product.name}
            className="bg-white rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow border border-gray-100 flex flex-col"
          >
            {/* Badge */}
            <div className="flex justify-end mb-3">
              <span className={`${product.statusColor} text-white text-xs px-2 py-0.5 rounded-full font-medium`}>
                {product.status}
              </span>
            </div>

            {/* Product Icon */}
            <div className="flex justify-center items-center bg-gray-50 rounded-lg h-24 mb-4 text-4xl">
              {product.icon}
            </div>

            {/* Info */}
            <p className="text-[#2563eb] text-xs font-semibold mb-1">{product.category}</p>
            <p className="text-gray-800 font-semibold text-sm mb-0.5">{product.name}</p>
            <p className="text-gray-500 text-xs mb-1">{product.brand}</p>
            <p className="text-gray-800 font-bold text-sm mb-4">{product.price}</p>

            {/* Button */}
            <button
              disabled={product.status === "Out Of Stock"}
              className={`mt-auto w-full py-2 rounded text-xs font-semibold transition-colors ${
                product.status === "Out Of Stock"
                  ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                  : "bg-[#2563eb] hover:bg-blue-700 text-white"
              }`}
            >
              View Details
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}