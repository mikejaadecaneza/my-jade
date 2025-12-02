import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "My Portfolio",
  description: "Welcome to my personal web development portfolio",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gradient-to-br from-gray-100 via-white to-gray-50 text-gray-900 p-6">

        {/* Navigation */}
        <nav className="flex flex-wrap justify-center gap-8 mb-16 z-30">
          <Link
            href="/"
            className="text-xl font-bold text-black hover:text-blue-600 transition-colors duration-300"
          >
       
          </Link>
          <Link
            href="/about"
            className="text-xl font-bold text-black hover:text-blue-600 transition-colors duration-300"
          >
           
          </Link>
          <Link
            href="/education"
            className="text-xl font-bold text-black hover:text-blue-600 transition-colors duration-300"
          >
          
          </Link>
          <Link
            href="/contact"
            className="text-xl font-bold text-black hover:text-blue-600 transition-colors duration-300"
          >
         
          </Link>
        </nav>

        {/* Main content */}
        <main className="max-w-5xl mx-auto px-4">
          {children}
        </main>
      </body>
    </html>
  );
}

