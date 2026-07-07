"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

export default function JoinQuiz() {
  const router = useRouter();

  const [studentName, setStudentName] = useState("");
  const [quizCode, setQuizCode] = useState("");
  const [loading, setLoading] = useState(false);

  const handleJoin = async () => {
    if (!studentName.trim() || !quizCode.trim()) {
      alert("Please fill all fields.");
      return;
    }

    try {
      setLoading(true);

      const { data, error } = await supabase
        .from("quizzes")
        .select("*")
        .eq("quiz_code", quizCode.toUpperCase())
        .single();

      if (error || !data) {
        alert("Invalid Quiz Code");
        return;
      }

      localStorage.setItem("studentName", studentName);
      localStorage.setItem("quizId", data.id);

      router.push(`/quiz/${data.id}`);
    } catch (error: any) {
      console.error(error);
      alert(error.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 via-indigo-700 to-purple-800 flex items-center justify-center px-4 py-8">

      <div className="w-full max-w-md bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl shadow-2xl p-6 sm:p-8">

        <div className="text-center mb-8">

          <h1 className="text-4xl font-bold text-white">
            Join Quiz
          </h1>

          <p className="text-gray-200 mt-2">
            Enter your name and quiz code to begin.
          </p>

        </div>

        <div className="space-y-5">

          <div>

            <label className="block text-white mb-2 font-medium">
              Student Name
            </label>

            <input
              type="text"
              placeholder="Enter your name"
              value={studentName}
              onChange={(e) => setStudentName(e.target.value)}
              className="w-full rounded-xl px-4 py-3 bg-white text-gray-800 outline-none focus:ring-4 focus:ring-blue-300"
            />

          </div>

          <div>

            <label className="block text-white mb-2 font-medium">
              Quiz Code
            </label>

            <input
              type="text"
              placeholder="Enter Quiz Code"
              value={quizCode}
              onChange={(e) =>
                setQuizCode(e.target.value.toUpperCase())
              }
              className="w-full rounded-xl px-4 py-3 bg-white text-gray-800 uppercase outline-none focus:ring-4 focus:ring-blue-300"
            />

          </div>

          <button
            onClick={handleJoin}
            disabled={loading}
            className="w-full bg-yellow-400 text-black py-3 rounded-xl font-bold text-lg hover:bg-yellow-300 transition duration-300 disabled:bg-gray-400"
          >
            {loading ? "Joining Quiz..." : "Join Quiz"}
          </button>

        </div>

        <div className="text-center mt-8">

          <Link
            href="/"
            className="text-gray-200 hover:text-white underline"
          >
            ← Back to Home
          </Link>

        </div>

      </div>

    </div>
  );
}