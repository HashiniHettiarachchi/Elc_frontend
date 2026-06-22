const categories = [
  {
    icon: "🔌",
    name: "Electrical",
    desc: "Wiring, breakers, switches",
    count: "312 Products",
  },
  {
    icon: "🖥️",
    name: "Electronic",
    desc: "Laptops, monitors, printers",
    count: "589 Products",
  },
  {
    icon: "🛋️",
    name: "Furnitures",
    desc: "Desks, chairs, tables",
    count: "347 Products",
  },
];

export default function Categories() {
  return (
    <section className="bg-[#f0f4f8] py-10 px-6">
      <p className="text-xs font-semibold text-gray-500 uppercase tracking-widest mb-6">
        Browse Categories
      </p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {categories.map((cat) => (
          <div
            key={cat.name}
            className="bg-white rounded-xl p-6 flex items-center gap-5 shadow-sm hover:shadow-md transition-shadow cursor-pointer border border-gray-100"
          >
            <div className="w-14 h-14 bg-gray-100 rounded-lg flex items-center justify-center text-2xl flex-shrink-0">
              {cat.icon}
            </div>
            <div>
              <h3 className="font-semibold text-gray-800 text-base">{cat.name}</h3>
              <p className="text-gray-500 text-xs mb-1">{cat.desc}</p>
              <p className="text-[#2563eb] text-xs font-semibold">{cat.count}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}