import Link from "next/link";

export default function Header() {
  return (
    <header className="w-full flex items-center justify-between py-4 px-8 bg-white">
      <div className="flex items-center gap-2">
        <img src="/Icon.png" alt="logo" className="h-6" />
        <h1 className="text-xl font-semibold">Nexcent</h1>
      </div>

      <nav className="flex items-center gap-8 text-gray-600">
        <Link href="/">Home</Link>
        <Link href="/features">Features</Link>
        <Link href="/community">Community</Link>
        <Link href="/blog">Blog</Link>
        <Link href="/pricing">Pricing</Link>
        <Link
          href="/register"
          className="bg-green-600 text-white px-5 py-2 rounded-md hover:bg-green-700"
        >
          Register Now →
        </Link>
      </nav>
    </header>
  );
}
