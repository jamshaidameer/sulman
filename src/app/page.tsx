"use client";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-200 flex flex-col items-center justify-center px-6">
      {/* Hero Section */}
      <section className="text-center max-w-3xl">
        <h1 className="text-5xl font-extrabold text-gray-800 mb-6">
          Grow Your Business with <span className="text-blue-600">Next.js</span>
        </h1>
        <p className="text-lg text-gray-600 mb-8">
          We help startups and companies build modern, scalable, and fast web
          applications using the latest technologies.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={() => alert("Get Started clicked!")}
            className="px-8 py-4 rounded-xl font-semibold shadow-md bg-blue-600 text-white hover:bg-blue-700 transition duration-300"
          >
            🚀 Get Started
          </button>

          <button
            onClick={() => alert("Learn More clicked!")}
            className="px-8 py-4 rounded-xl font-semibold shadow-md bg-gray-100 text-gray-800 hover:bg-gray-200 transition duration-300"
          >
            📘 Learn More
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-20 text-gray-500 text-sm">
        © {new Date().getFullYear()} Your Company. All rights reserved.
      </footer>
    </main>
  );
}
