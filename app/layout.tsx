import React from "react";
import Link from "next/link";
import "./globals.css";

export const metadata = {
  title: "Subrat | Data Engineer Portfolio",
  description: "Top-tier Data Engineering Portfolio",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white antialiased">
        <div className="min-h-screen flex flex-col">
          {/* Header */}
          <header className="sticky top-0 z-50 border-b border-slate-800/50 backdrop-blur-md bg-slate-950/80">
            <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
              <Link href="/" className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
                Subrat
              </Link>
              <div className="hidden md:flex gap-8">
                <Link href="/" className="hover:text-blue-400 transition">Home</Link>
                <Link href="/blog" className="hover:text-blue-400 transition">Blog</Link>
                <a href="#projects" className="hover:text-blue-400 transition">Projects</a>
                <a href="#contact" className="hover:text-blue-400 transition">Contact</a>
              </div>
            </nav>
          </header>

          {/* Main Content */}
          <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
            {children}
          </main>

          {/* Footer */}
          <footer className="border-t border-slate-800/50 bg-slate-950/50 mt-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-center text-slate-400">
              <p>© 2025 Subrat. Built with Next.js & Tailwind CSS.</p>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
