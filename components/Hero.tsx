import Link from "next/link";

export default function Hero() {
  return (
    <section className="min-h-screen bg-gradient-to-r from-blue-600 to-indigo-700 text-white flex items-center justify-center px-8">

      <div className="max-w-6xl grid md:grid-cols-2 gap-12 items-center">

        <div>

          <h1 className="text-6xl font-extrabold leading-tight">
            Create Amazing
            <br />
            Online Quizzes
          </h1>

          <p className="mt-6 text-xl text-blue-100">
            QuizVerse helps teachers create quizzes,
            students learn smarter, and schools
            analyze performance instantly.
          </p>

          <div className="mt-8 flex gap-5">

            <Link
  href="/create"
  className="bg-white text-blue-700 px-8 py-4 rounded-xl font-semibold hover:scale-105 transition"
>
  Create Quiz
</Link>
            <Link
  href="/join"
  className="border-2 border-white px-8 py-4 rounded-xl hover:bg-white hover:text-blue-700 transition"
>
  Join Quiz
</Link>

          </div>

        </div>

        <div className="flex justify-center">

          <div className="bg-white text-black rounded-3xl shadow-2xl p-10 w-96">

            <h2 className="text-3xl font-bold text-blue-600">
              Live Quiz
            </h2>

            <p className="mt-4">
              Subject: Mathematics
            </p>

            <p>Questions: 25</p>

            <p>Duration: 30 mins</p>

            <button className="mt-6 w-full bg-blue-600 text-white py-3 rounded-xl">
              Start Quiz
            </button>

          </div>

        </div>

      </div>

    </section>
  );
}