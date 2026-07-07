"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function ResultPage() {
  const router = useRouter();

  const [studentName, setStudentName] = useState("");
  const [score, setScore] = useState(0);
  const [totalQuestions, setTotalQuestions] = useState(0);

  useEffect(() => {
    const name = localStorage.getItem("studentName");
    const quizScore = localStorage.getItem("score");
    const total = localStorage.getItem("totalQuestions");

    if (!name || !quizScore || !total) {
      router.push("/");
      return;
    }

    setStudentName(name);
    setScore(Number(quizScore));
    setTotalQuestions(Number(total));
  }, [router]);

  const percentage =
    totalQuestions === 0
      ? 0
      : Math.round((score / totalQuestions) * 100);

  let message = "";
  let color = "";

  if (percentage >= 80) {
    message = "Outstanding Performance! 🎉";
    color = "text-green-600";
  } else if (percentage >= 60) {
    message = "Great Job! 👏";
    color = "text-blue-600";
  } else if (percentage >= 40) {
    message = "Good Effort 👍";
    color = "text-yellow-500";
  } else {
    message = "Keep Practicing 💪";
    color = "text-red-500";
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 via-indigo-700 to-purple-800 flex items-center justify-center px-4 py-10">

      <div className="w-full max-w-lg bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl shadow-2xl p-8 text-center">

        <div className="text-7xl mb-4">
          🏆
        </div>

        <h1 className="text-4xl font-bold text-white">
          Quiz Completed
        </h1>

        <p className="text-gray-200 mt-2">
          Congratulations on completing your quiz!
        </p>

        <div className="bg-white rounded-3xl mt-8 p-8">

          <h2 className="text-2xl font-bold text-blue-700">
            {studentName}
          </h2>

          <div className="mt-8">

            <p className="text-gray-500 text-lg">
              Your Score
            </p>

            <h1 className="text-6xl font-extrabold text-green-600 mt-2">
              {score}/{totalQuestions}
            </h1>

          </div>

          <div className="mt-8">

            <div className="flex justify-between mb-2">

              <span className="font-semibold">
                Percentage
              </span>

              <span className="font-bold">
                {percentage}%
              </span>

            </div>

            <div className="w-full bg-gray-200 rounded-full h-5">

              <div
                className="bg-green-500 h-5 rounded-full transition-all duration-700"
                style={{
                  width: `${percentage}%`,
                }}
              />

            </div>

          </div>

          <h3 className={`text-2xl font-bold mt-8 ${color}`}>
            {message}
          </h3>

        </div>

        <div className="grid gap-4 mt-8">

          <button
            onClick={() => router.push("/join")}
            className="bg-yellow-400 text-black py-4 rounded-xl font-bold hover:bg-yellow-300 transition"
          >
            Take Another Quiz
          </button>

          <button
            onClick={() => router.push("/")}
            className="bg-white text-blue-700 py-4 rounded-xl font-bold hover:bg-gray-200 transition"
          >
            Back to Home
          </button>

        </div>

      </div>

    </div>
  );
}