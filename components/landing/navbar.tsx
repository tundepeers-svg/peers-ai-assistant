import Link from "next/link";
import { APP } from "@/lib/constants";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b bg-white/80 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <Link href="/" className="text-xl font-bold">
          {APP.shortName}
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          <Link href="/">Home</Link>
          <Link href="/features">Features</Link>
          <Link href="/pricing">Pricing</Link>
          <Link href="/about">About</Link>
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/login"
            className="rounded-lg border px-4 py-2 text-sm"
          >
            Sign In
          </Link>

          <Link
            href="/register"
            className="rounded-lg bg-black px-4 py-2 text-sm text-white"
          >
            Get Started
          </Link>
        </div>
      </div>
    </header>
  );
}