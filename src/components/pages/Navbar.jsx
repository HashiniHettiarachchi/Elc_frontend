import { useState } from "react";

export default function Navbar() {
  const [active, setActive] = useState("Home");
  const links = ["Home", "Products", "Brands", "About Us", "Contacts"];

  return (
    <nav className="bg-[#0d1f3c] px-6 py-4 flex items-center justify-between shadow-md">
      {/* Logo */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-[#c0392b] rounded flex items-center justify-center">
          <span className="text-white font-bold text-lg">E</span>
        </div>
        <div>
          <p className="text-[#4a90d9] font-bold text-lg leading-tight">ElectroCatalogue</p>
          <p className="text-gray-400 text-xs">product.Information System</p>
        </div>
      </div>

      {/* Search */}
      <div className="flex items-center bg-[#1a2e4a] border border-gray-600 rounded px-3 py-2 w-64">
        <input
          type="text"
          placeholder="Search Product"
          className="bg-transparent text-gray-300 text-sm outline-none w-full placeholder-gray-500"
        />
        <svg className="w-4 h-4 text-gray-400 ml-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />
        </svg>
      </div>

      {/* Nav links */}
      <ul className="flex items-center gap-6">
        {links.map((link) => (
          <li key={link}>
            <button
              onClick={() => setActive(link)}
              className={`text-sm font-medium transition-colors ${
                active === link ? "text-white" : "text-gray-400 hover:text-gray-200"
              }`}
            >
              {link}
              {active === link && (
                <div className="h-0.5 bg-blue-400 mt-0.5 rounded-full" />
              )}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}