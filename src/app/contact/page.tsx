import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function ContactPage() {
  return (
    <section className="w-full py-20 px-6" style={{ backgroundColor: "#f0f8ff" }}>
      <div className="max-w-3xl mx-auto">

        {/* Back to Home Button */}
        <div className="mb-6">
          <Button asChild variant="secondary">
            <Link href="/">⬅ Back to Home</Link>
          </Button>
        </div>

      
        <div
          className="rounded-3xl p-10 text-center shadow-xl mb-14"
          style={{
            background: "linear-gradient(to right, #FF6EC7, #7C3AED, #4F46E5)",
          }}
        >
          <h1 className="text-5xl font-extrabold text-white drop-shadow-lg">
            Contact Me
          </h1>
          <p className="text-white/90 mt-3 text-lg">
            Get in touch with me through the following platforms
          </p>
        </div>

    
        <div className="space-y-12">
          
          <div className="bg-white rounded-3xl shadow-lg p-8 text-center">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              Personal Contacts
            </h2>
            <p className="text-gray-500 text-sm mb-2">Facebook: Jade Caneza De Leon</p>
            <p className="text-gray-500 text-sm mb-2">Gmail: jaded9139@gmail.com</p>
            <p className="text-gray-500 text-sm mb-2">Contact Number: 09914582700</p>

            <Button asChild variant="outline" className="mt-4">
              <a href="#personal-achievements">View Achievements</a>
            </Button>

            <h3 id="personal-achievements" className="text-xl font-semibold text-gray-700 mt-4 mb-2">
              Achievement
            </h3>
            <p className="text-gray-600">🏆 Quick responder and reliable communicator</p>
          </div>

          {/* SOCIAL CONTACTS */}
          <div className="bg-white rounded-3xl shadow-lg p-8 text-center">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              Socials
            </h2>
            <p className="text-gray-500 text-sm mb-2">Telegram: Jade De Leon</p>
            <p className="text-gray-500 text-sm mb-2">Instagram: Jade Caneza</p>
            <p className="text-gray-500 text-sm mb-2">ShareIt: Jade</p>

            <Button asChild variant="outline" className="mt-4">
              <a href="#social-achievements">View Achievements</a>
            </Button>

            <h3 id="social-achievements" className="text-xl font-semibold text-gray-700 mt-4 mb-2">
              Achievement
            </h3>
            <p className="text-gray-600">🏆 Active and engaging on social platforms</p>
          </div>
        </div>
      </div>
    </section>
  );
}




