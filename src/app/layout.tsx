import "./globals.css";
import Link from "next/link";
import { ReactNode } from "react";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-gradient-to-tr from-yellow-200 via-pink-200 to-purple-300">
        {/* Navbar */}
        <nav className="flex justify-between items-center p-6 bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg">
          <h1 className="text-3xl font-extrabold tracking-wide">DreamSite</h1>
          <div className="space-x-6 text-lg">
            <Link href="/" className="hover:text-yellow-300 transition">Home</Link>
            <Link href="/about" className="hover:text-yellow-300 transition">About</Link>
            <Link href="/contact" className="hover:text-yellow-300 transition">Contact</Link>
          </div>
        </nav>

        {/* Main Content */}
        <main className="flex-grow p-8">{children}</main>

        {/* Footer */}
        <footer className="bg-gradient-to-r from-pink-600 to-purple-600 text-white text-center p-6 mt-6 shadow-inner">
          <p className="text-sm md:text-base">
            © {new Date().getFullYear()} <span className="font-bold">DreamSite</span>. All Rights Reserved.
          </p>
        </footer>
      </body>
    </html>
  );
}
