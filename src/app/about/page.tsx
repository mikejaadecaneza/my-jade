import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function AboutPage() {
  return (
    <section
      className="w-full py-20 px-6 relative overflow-hidden"
      style={{ background: "linear-gradient(135deg, #fef3c7, #bfdbfe)" }}
    >
    
      <div className="mb-10 text-center relative z-20">
        <Button
          asChild
          variant="secondary"
          className="hover:scale-105 transition-transform duration-300"
        >
          <Link href="/">⬅ Back to Home</Link>
        </Button>
      </div>

      <div className="absolute top-0 left-1/4 w-60 h-60 bg-pink-400 blur-3xl opacity-20 rounded-full animate-pulse"></div>
      <div className="absolute bottom-10 right-1/4 w-72 h-72 bg-purple-500 blur-3xl opacity-25 rounded-full animate-spin"></div>
      <div className="absolute top-1/2 right-1/3 w-40 h-40 bg-cyan-400 blur-2xl opacity-20 rounded-full animate-pulse"></div>
      <div className="absolute top-1/3 left-10 w-32 h-32 bg-yellow-300 blur-2xl opacity-25 rounded-full animate-pulse"></div>
      <div className="absolute bottom-20 left-1/3 w-48 h-48 bg-green-400 blur-2xl opacity-20 rounded-full animate-spin"></div>

    
      <div className="relative max-w-5xl mx-auto text-center mb-10 z-10">
        <h1 className="text-5xl md:text-6xl font-extrabold text-black drop-shadow-lg mb-8">
          About Me
        </h1>

        
        <div className="flex justify-center gap-6">
          <img src="/html.png" alt="HTML Logo" className="w-12 h-12 animate-bounce" />
          <img src="/ccs.webp" alt="CSS Logo" className="w-12 h-12 animate-pulse" />
          <img src="/js.png" alt="JS Logo" className="w-12 h-12 animate-bounce delay-200" />
        </div>
      </div>

      <div className="max-w-5xl mx-auto space-y-8 z-10">
        {[
          "Hi everyone! I'm Mike Jade Caneza, 18 years old, currently learning web development and building my personal portfolio. I love exploring how websites work and discovering new tools that bring ideas to life.",
          "My main focus right now is improving my skills in React, Tailwind CSS, and Next.js. I enjoy designing clean user interfaces and turning them into responsive, interactive experiences.",
          "As I continue learning, my goal is to create projects that showcase my growth, creativity, and passion for development. I'm excited to keep improving and building more meaningful digital experiences."
        ].map((paragraph, index) => (
          <div
            key={index}
            className="p-10 rounded-3xl shadow-2xl border border-white/20 backdrop-blur-sm text-white transition-transform duration-300 hover:scale-105 relative overflow-hidden"
            style={{
              background: "linear-gradient(135deg, #4f46e5, #3b82f6, #06b6d4)",
            }}
          >
         
            <img
              src="/logos/code.png"
              alt="Code Logo"
              className="absolute top-4 left-4 w-8 h-8 opacity-20 animate-spin"
            />
            <img
              src="/logos/laptop.png"
              alt="Laptop Logo"
              className="absolute bottom-4 right-4 w-8 h-8 opacity-20 animate-pulse"
            />

            {paragraph}
          </div>
        ))}
      </div>
    </section>
  );
}








