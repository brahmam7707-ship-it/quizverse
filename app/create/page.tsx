"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { saveQuiz } from "@/services/quizService";

export default function CreateQuiz() {
  const router = useRouter();

  const [quiz, setQuiz] = useState({
    title: "",
    subject: "",
    description: "",
    duration: "",
  });

  const [loading, setLoading] = useState(false);

  const handleNext = async () => {
    if (
      !quiz.title.trim() ||
      !quiz.subject.trim() ||
      !quiz.description.trim() ||
      !quiz.duration
    ) {
      alert("Please fill all fields.");
      return;
    }

    if (Number(quiz.duration) <= 0) {
      alert("Duration must be greater than 0.");
      return;
    }

    try {
      setLoading(true);

      const savedQuiz = await saveQuiz({
        title: quiz.title,
        subject: quiz.subject,
        description: quiz.description,
        duration: Number(quiz.duration),
      });

      if (!savedQuiz) {
        throw new Error("Quiz could not be created.");
      }

      localStorage.setItem("quizId", savedQuiz.id);

      alert("🎉 Quiz created successfully!");

      router.push("/create/questions");
    } catch (error: any) {
      console.error(error);
      alert(error.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 via-indigo-700 to-purple-800 flex items-center justify-center px-4 py-10">

      <div className="w-full max-w-2xl bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl shadow-2xl p-6 sm:p-10">

        <div className="text-center mb-10">

          <h1 className="text-4xl font-bold text-white">
            🎯 Create New Quiz
          </h1>

          <p className="text-gray-200 mt-3">
            Fill in the quiz details before adding questions.
          </p>

        </div>

        <div className="space-y-6">

          <div>

            <label className="block text-white font-medium mb-2">
              Quiz Title
            </label>

            <input
              type="text"
              placeholder="Enter quiz title"
              value={quiz.title}
              onChange={(e) =>
                setQuiz({
                  ...quiz,
                  title: e.target.value,
                })
              }
              className="w-full rounded-xl px-4 py-3 bg-white text-gray-800 outline-none focus:ring-4 focus:ring-blue-300"
            />

          </div>

          <div>

            <label className="block text-white font-medium mb-2">
              Subject
            </label>

            <input
              type="text"
              placeholder="Enter subject"
              value={quiz.subject}
              onChange={(e) =>
                setQuiz({
                  ...quiz,
                  subject: e.target.value,
                })
              }
              className="w-full rounded-xl px-4 py-3 bg-white text-gray-800 outline-none focus:ring-4 focus:ring-blue-300"
            />

          </div>

          <div>

            <label className="block text-white font-medium mb-2">
              Description
            </label>

            <textarea
              rows={4}
              placeholder="Write a short description"
              value={quiz.description}
              onChange={(e) =>
                setQuiz({
                  ...quiz,
                  description: e.target.value,
                })
              }
              className="w-full rounded-xl px-4 py-3 bg-white text-gray-800 outline-none resize-none focus:ring-4 focus:ring-blue-300"
            />

          </div>

          <div>

            <label className="block text-white font-medium mb-2">
              Duration (Minutes)
            </label>

            <input
              type="number"
              min={1}
              placeholder="Enter quiz duration"
              value={quiz.duration}
              onChange={(e) =>
                setQuiz({
                  ...quiz,
                  duration: e.target.value,
                })
              }
              className="w-full rounded-xl px-4 py-3 bg-white text-gray-800 outline-none focus:ring-4 focus:ring-blue-300"
            />

          </div>

          <button
            onClick={handleNext}
            disabled={loading}
            className="w-full bg-yellow-400 text-black py-4 rounded-xl text-lg font-bold hover:bg-yellow-300 transition duration-300 disabled:bg-gray-400"
          >
            {loading ? "Creating Quiz..." : "Continue →"}
          </button>

        </div>

        <div className="text-center mt-8">

          <Link
            href="/dashboard"
            className="text-gray-200 hover:text-white underline"
          >
            ← Back to Dashboard
          </Link>

        </div>

      </div>

    </div>
  );
}