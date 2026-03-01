import Link from "next/link";

export default function Header() {
    return(
        <header className="w-full bg-[#0D1B4C] text-white">
      <div className="max-w-[1200px] mx-auto px-4 py-4 flex items-center justify-between">
        <div className="text-xl font-bold">PAPAN</div>

        <nav className="hidden md:flex gap-6 text-sm">
          <link href="/">Home</link>
          <Link href="/products">Products</Link>
          <Link href="/manufacturing">Manufacturing</Link>
          <Link href="/about">About</Link>
          <Link href="/support">Support</Link>
          <Link href="/blog">Blog</Link>
        </nav>

        <button className="bg-orange-500 px-4 py-2 rounded-md text-sm font-medium">
          Contact
        </button>
      </div>
    </header>
    );
}