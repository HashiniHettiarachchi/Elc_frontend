export default function Footer() {
  return (
    <footer className="bg-[#0a1628] text-gray-400 px-6 py-10">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8 max-w-6xl mx-auto">

        {/* Brand */}
        <div>
          <h4 className="text-white font-bold text-base mb-2">ElectroCatalogue</h4>
          <p className="text-sm leading-relaxed">
            Sri Lanka Trusted Product Information platform for electronics, electricals etc.
          </p>
        </div>

        {/* Products */}
        <div>
          <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-3">Products</h4>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-white transition-colors">Electrical</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Electronic</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Furnitures</a></li>
          </ul>
        </div>

        {/* Company */}
        <div>
          <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-3">Company</h4>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-white transition-colors">About us</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Download Catalogue</a></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-3">Contact</h4>
          <ul className="space-y-2 text-sm">
            <li>+94 10 123 6782</li>
            <li>info@abc.lk</li>
            <li>Colombo, Sri Lanka</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-gray-700 mt-8 pt-4 text-center text-xs text-gray-600">
        © {new Date().getFullYear()} ElectroCatalogue. All rights reserved.
      </div>
    </footer>
  );
}