export default function CTABanner() {
  return (
    <section className="bg-[#1a3a6e] mx-6 mb-10 rounded-xl px-8 py-6 flex items-center justify-between">
      <div>
        <h3 className="text-white font-semibold text-lg mb-1">
          Need more information about product?
        </h3>
        <p className="text-gray-300 text-sm">
          Our team is ready to help with specifications, availability and quotations.
        </p>
      </div>
      <button className="bg-[#2563eb] hover:bg-blue-700 text-white px-6 py-2.5 rounded text-sm font-medium flex items-center gap-2 transition-colors flex-shrink-0 ml-8">
        Contact Us
        <span>→</span>
      </button>
    </section>
  );
}