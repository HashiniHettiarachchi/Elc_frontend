export default function TopBar() {
  return (
    <div className="bg-[#0a1628] text-gray-300 text-sm py-2 px-6 flex justify-between items-center border-b border-gray-700">
      <div className="flex items-center gap-6">
        <span>Mon-Fri 8am–6pm</span>
        <span className="text-gray-500">|</span>
        <span>+94 10 123 6782</span>
        <span className="text-gray-500">|</span>
        <span>info@abc.lk</span>
      </div>
      <span>Colombo, Sri Lanka</span>
    </div>
  );
}