import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function EducationPage() {
  return (
    <section className="w-full py-20 px-6" style={{ backgroundColor: "#f0f8ff" }}>
      <div className="max-w-6xl mx-auto">

        {/* Back to Home Button */}
        <div className="mb-6 text-center">
          <Button asChild variant="secondary">
            <Link href="/">⬅ Back to Home</Link>
          </Button>
        </div>

        {/* Gradient Header */}
        <div
          className="rounded-3xl p-10 text-center shadow-xl mb-16"
          style={{
            background: "linear-gradient(to right, #0197b2, #ffd5d9)",
          }}
        >
          <h1 className="text-5xl font-extrabold text-white drop-shadow-lg">
            Education
          </h1>
          <p className="text-white/90 mt-3 text-lg">
            My academic journey and achievements
          </p>
        </div>

        {/* TIMELINE - Landscape Layout */}
        <div className="flex flex-col md:flex-row md:space-x-8 space-y-12 md:space-y-0 justify-center">
          {/* ITEM 1 */}
          <div className="bg-white rounded-3xl shadow-lg p-8 text-center flex-1">
            <img
              src="/matalipni.jpg"
              alt="School Logo"
              className="w-24 h-24 rounded-2xl shadow mx-auto mb-4"
            />
            <h2 className="text-2xl font-bold text-gray-800">Matalipni Elementary School</h2>
            <p className="text-gray-500 text-sm mb-2">2011-2018</p>

            <Button asChild variant="outline" className="mt-4">
              <a href="#achievement-elementary">View Achievements</a>
            </Button>

            <h3 id="achievement-elementary" className="text-xl font-semibold text-gray-700 mt-4 mb-2">
              Achievement
            </h3>
            <p className="text-gray-600">🏆 Elementary School Valedictorian</p>
          </div>

          {/* ITEM 2 */}
          <div className="bg-white rounded-3xl shadow-lg p-8 text-center flex-1">
            <img
              src="/carahigh.jpg"
              alt="High School Logo"
              className="w-24 h-24 rounded-2xl shadow mx-auto mb-4"
            />
            <h2 className="text-2xl font-bold text-gray-800">Cararayan National High School</h2>
            <p className="text-gray-600 font-semibold mt-1">CSS Strand</p>
            <p className="text-gray-500 text-sm mb-2">2018 – 2024</p>

            <Button asChild variant="outline" className="mt-4">
              <a href="#achievement-highschool">View Achievements</a>
            </Button>

            <h3 id="achievement-highschool" className="text-xl font-semibold text-gray-700 mt-4 mb-2">
              Achievement
            </h3>
            <p className="text-gray-600">🏆 Best in ICT</p>
          </div>

          {/* ITEM 3 */}
          <div className="bg-white rounded-3xl shadow-lg p-8 text-center flex-1">
            <img
              src="/ncf.jpg"
              alt="Junior High Logo"
              className="w-24 h-24 rounded-2xl shadow mx-auto mb-4"
            />
            <h2 className="text-2xl font-bold text-gray-800">Naga College Foundation Inc.</h2>
            <p className="text-gray-600 font-semibold mt-1">Bachelor Of Science In Information Technology</p>
            <p className="text-gray-500 text-sm mb-2">2024 – Present</p>

            <Button asChild variant="outline" className="mt-4">
              <a href="#achievement-college">View Achievements</a>
            </Button>

            <h3 id="achievement-college" className="text-xl font-semibold text-gray-700 mt-4 mb-2">
              Achievement
            </h3>
            <p className="text-gray-600">🏆 Dean's List 2025</p>
          </div>
        </div>
      </div>
    </section>
  );
}




