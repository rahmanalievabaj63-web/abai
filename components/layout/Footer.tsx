export default function Footer() {
  return (
    <footer className="bg-[#0D1B4C] text-white mt-16">
      <div className="max-w-[1200px] mx-auto px-4 py-12 grid md:grid-cols-3 gap-8">
        <div>
          <h3 className="font-bold text-lg mb-4">PAPAN TRAILERS</h3>
          <p className="text-sm opacity-80">
            Built for the long haul.
          </p>
        </div>

        <div>
          <h4 className="font-semibold mb-4">Company</h4>
          <ul className="text-sm space-y-2 opacity-80">
            <li>About</li>
            <li>Manufacturing</li>
            <li>Blog</li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-4">Support</h4>
          <ul className="text-sm space-y-2 opacity-80">
            <li>Contact</li>
            <li>Warranty</li>
            <li>Help Center</li>
          </ul>
        </div>
      </div>
    </footer>
  );
}