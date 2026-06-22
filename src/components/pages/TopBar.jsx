export default function TopBar() {
  return (
    <div className="bg-[#0a1628] text-gray-300 text-xs py-2 px-4 flex justify-between items-center border-b border-gray-700 overflow-hidden">
      {/* Mobile: only phone number | Desktop: all items */}
      <div className="flex items-center gap-2 sm:gap-4 min-w-0">
        <span className="hidden sm:inline whitespace-nowrap">Mon-Fri 8am–6pm</span>
        <span className="hidden sm:inline text-gray-500">|</span>
        <span className="whitespace-nowrap">+94 10 123 6782</span>
        <span className="hidden sm:inline text-gray-500">|</span>
        <span className="hidden sm:inline whitespace-nowrap">info@abc.lk</span>
      </div>
      <span className="whitespace-nowrap ml-4">Colombo, Sri Lanka</span>
    </div>
  );
}