import { useState } from "react";

export default function Navbar() {
  const [active, setActive] = useState("Home");
  const [menuOpen, setMenuOpen] = useState(false);
  const links = ["Home", "Products", "Brands", "About Us", "Contacts"];

  return (
    <nav className="bg-[#0d1f3c] shadow-md">
      {/* Top row: logo + hamburger (mobile) / logo + search + links (desktop) */}
      <div className="flex items-center justify-between px-4 py-3">

        {/* Logo */}
        <div className="flex items-center gap-2 flex-shrink-0">
          <div className="w-9 h-9 bg-[#c0392b] rounded flex items-center justify-center">
            <span className="text-white font-bold text-base">E</span>
          </div>
          <div>
            <p className="text-[#4a90d9] font-bold text-sm leading-tight">ElectroCatalogue</p>
            <p className="text-gray-400 text-xs">product.Information System</p>
          </div>
        </div>

        {/* Desktop: search + nav links */}
        <div className="hidden md:flex items-center gap-6">
          <div className="flex items-center bg-[#1a2e4a] border border-gray-600 rounded px-3 py-1.5 w-48">
            <input
              type="text"
              placeholder="Search Product"
              className="bg-transparent text-gray-300 text-sm outline-none w-full placeholder-gray-500"
            />
            <svg className="w-4 h-4 text-gray-400 ml-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />
            </svg>
          </div>
          <ul className="flex items-center gap-5">
            {links.map((link) => (
              <li key={link}>
                <button
                  onClick={() => setActive(link)}
                  className={`text-sm font-medium transition-colors ${
                    active === link ? "text-white" : "text-gray-400 hover:text-gray-200"
                  }`}
                >
                  {link}
                  {active === link && <div className="h-0.5 bg-blue-400 mt-0.5 rounded-full" />}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Mobile: hamburger button */}
        <button
          className="md:hidden text-gray-300 p-1 flex-shrink-0"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile dropdown menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-gray-700 px-4 pt-3 pb-4">
          {/* Search bar */}
          <div className="flex items-center bg-[#1a2e4a] border border-gray-600 rounded px-3 py-2 mb-3">
            <input
              type="text"
              placeholder="Search Product"
              className="bg-transparent text-gray-300 text-sm outline-none w-full placeholder-gray-500"
            />
            <svg className="w-4 h-4 text-gray-400 ml-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />
            </svg>
          </div>
          {/* Nav links stacked */}
          <ul className="flex flex-col">
            {links.map((link) => (
              <li key={link}>
                <button
                  onClick={() => { setActive(link); setMenuOpen(false); }}
                  className={`w-full text-left px-3 py-2.5 text-sm font-medium rounded transition-colors ${
                    active === link
                      ? "text-white bg-[#1a3a6e]"
                      : "text-gray-400 hover:text-white hover:bg-[#1a2e4a]"
                  }`}
                >
                  {link}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
}