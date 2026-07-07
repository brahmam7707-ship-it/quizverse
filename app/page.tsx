"use client";

import Link from "next/link";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 via-indigo-700 to-purple-800 text-white">

      {/* Navbar */}
      <nav className="flex flex-col sm:flex-row justify-between items-center px-6 md:px-10 py-6 gap-4">
        <h1 className="text-3xl md:text-4xl font-extrabold tracking-wide">
          QuizVerse
        </h1>

        <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
          <Link
            href="/auth/login"
            className="bg-white text-blue-600 text-center px-6 py-3 rounded-xl font-semibold hover:bg-gray-200 transition duration-300"
          >
            Teacher Login
          </Link>

          <Link
            href="/auth/signup"
            className="bg-yellow-400 text-black text-center px-6 py-3 rounded-xl font-semibold hover:bg-yellow-300 transition duration-300"
          >
            Teacher Signup
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="flex flex-col items-center justify-center text-center px-6 py-16 md:py-24">

        <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight">
          Welcome to
          <br />
          <span className="text-yellow-300">
            QuizVerse
          </span>
        </h2>

        <p className="mt-6 max-w-3xl text-base sm:text-lg md:text-xl text-gray-200">
          Create quizzes, share quiz codes with students,
          conduct online exams, and view results instantly.
          A modern quiz platform built for teachers and students.
        </p>

        <div className="flex flex-col sm:flex-row gap-5 mt-10 w-full sm:w-auto">

          <Link
            href="/auth/login"
            className="bg-white text-blue-700 px-8 py-4 rounded-xl font-bold text-lg hover:scale-105 transition text-center shadow-lg"
          >
            Teacher Login
          </Link>

          <Link
            href="/join"
            className="bg-yellow-400 text-black px-8 py-4 rounded-xl font-bold text-lg hover:scale-105 transition text-center shadow-lg"
          >
            Join Quiz
          </Link>

        </div>

      </section>

      {/* Features */}
      <section className="px-6 md:px-10 pb-20">

        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          Why Choose QuizVerse?
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          <div className="bg-white text-black rounded-2xl p-8 shadow-xl hover:scale-105 transition">

            <div className="text-5xl mb-5">
              📚
            </div>

            <h3 className="text-2xl font-bold mb-4">
              Create Quizzes
            </h3>

            <p className="text-gray-600">
              Easily create unlimited quizzes with multiple-choice questions in minutes.
            </p>

          </div>

          <div className="bg-white text-black rounded-2xl p-8 shadow-xl hover:scale-105 transition">

            <div className="text-5xl mb-5">
              🎓
            </div>

            <h3 className="text-2xl font-bold mb-4">
              Student Friendly
            </h3>

            <p className="text-gray-600">
              Students simply enter a quiz code and begin their exam instantly.
            </p>

          </div>

          <div className="bg-white text-black rounded-2xl p-8 shadow-xl hover:scale-105 transition">

            <div className="text-5xl mb-5">
              📊
            </div>

            <h3 className="text-2xl font-bold mb-4">
              Instant Results
            </h3>

            <p className="text-gray-600">
              View student scores immediately after quiz submission.
            </p>

          </div>

        </div>

      </section>

      {/* Footer */}
      <footer className="border-t border-white/20 py-6 text-center text-gray-200 px-4">
        <p className="text-sm md:text-base">
          © 2026 QuizVerse • Built with ❤️ using Next.js & Supabase by brahmam
        </p>
      </footer>

    </div>
  );
}