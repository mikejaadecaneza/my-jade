import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gray-100 text-gray-900 p-6">

        {/* Main Section */}
        <main className="relative flex flex-col items-center justify-center min-h-screen p-6 rounded-xl text-white text-center overflow-hidden">

          {/* Gradient Background */}
          <div className="absolute inset-0 -z-10" style={{
            background: "linear-gradient(135deg, #1e3a8a, #6366f1, #a78bfa)"
          }}></div>

          {/* Floating Decorative Shapes */}
          <div className="absolute top-10 left-10 w-40 h-40 bg-yellow-400 blur-3xl opacity-30 rounded-full animate-pulse"></div>
          <div className="absolute bottom-10 right-10 w-52 h-52 bg-cyan-400 blur-3xl opacity-25 rounded-full animate-spin-slow"></div>
          <div className="absolute top-1/3 right-1/4 w-32 h-32 bg-purple-400 blur-2xl opacity-20 rounded-full animate-pulse"></div>

          {/* Centered Navigation as H1 with Black Color */}
          <nav className="flex gap-8 mb-12 z-30 flex-wrap justify-center">
            <h1 className="text-2xl md:text-3xl font-bold text-black hover:text-gray-700 transition-colors duration-300">
              <Link href="/">Home</Link>
            </h1>
            <h1 className="text-2xl md:text-3xl font-bold text-black hover:text-gray-700 transition-colors duration-300">
              <Link href="/about">About</Link>
            </h1>
            <h1 className="text-2xl md:text-3xl font-bold text-black hover:text-gray-700 transition-colors duration-300">
              <Link href="/education">Education</Link>
            </h1>
            <h1 className="text-2xl md:text-3xl font-bold text-black hover:text-gray-700 transition-colors duration-300">
              <Link href="/contact">Contact</Link>
            </h1>
          </nav>

          {/* Heading */}
          <h1 className="text-7xl md:text-8xl font-extrabold mb-6 drop-shadow-lg">
            Welcome to My Portfolio
          </h1>

          <h2 className="text-2xl md:text-3xl mb-8 max-w-2xl drop-shadow">
            Explore my projects and learn more about me!
          </h2>

          {/* Profile Image */}
          <Image
            src="/jade.png"
            width={350}
            height={550}
            alt="Profile Picture"
            className="rounded-full shadow-2xl border-4 border-white z-10"
          />

          {/* Button */}
          <div className="mt-20">
            <Button asChild>
              <Link href="/about">Learn More About Me</Link>
            </Button>
          </div>
        </main>

        {children}

      </body>
    </html>
  );
}





