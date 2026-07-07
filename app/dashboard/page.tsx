"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

interface Quiz {
  id: string;
  title: string;
  subject: string;
  description: string;
  duration: number;
  quiz_code: string;
  teacher_id: string;
  created_at: string;
}

interface Attempt {
  id: string;
  quiz_id: string;
  student_name: string;
  score: number;
}

export default function DashboardPage() {
  const router = useRouter();

  const [quizzes, setQuizzes] = useState<Quiz[]>([]);
  const [attempts, setAttempts] = useState<Attempt[]>([]);

  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchDashboard();
  }, []);

  async function fetchDashboard() {
    try {
      setLoading(true);

      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        router.push("/auth/login");
        return;
      }

      const { data: quizData, error: quizError } = await supabase
        .from("quizzes")
        .select("*")
        .eq("teacher_id", user.id)
        .order("created_at", { ascending: false });

      if (quizError) throw quizError;

      setQuizzes(quizData || []);

      const ids =
        quizData?.map((quiz) => quiz.id) ?? [];

      if (ids.length > 0) {
        const { data: attemptData, error: attemptError } =
          await supabase
            .from("attempts")
            .select("*")
            .in("quiz_id", ids);

        if (attemptError) throw attemptError;

        setAttempts(attemptData || []);
      } else {
        setAttempts([]);
      }
    } catch (error: any) {
      console.error(error);
      alert(error.message);
    } finally {
      setLoading(false);
    }
  }

  async function deleteQuiz(id: string) {
    const ok = confirm(
      "Are you sure you want to delete this quiz?"
    );

    if (!ok) return;

    try {
      await supabase
        .from("questions")
        .delete()
        .eq("quiz_id", id);

      await supabase
        .from("attempts")
        .delete()
        .eq("quiz_id", id);

      const { error } = await supabase
        .from("quizzes")
        .delete()
        .eq("id", id);

      if (error) throw error;

      fetchDashboard();
    } catch (error: any) {
      alert(error.message);
    }
  }

  function copyCode(code: string) {
    navigator.clipboard.writeText(code);

    alert("Quiz code copied.");
  }

  const filteredQuizzes = useMemo(() => {
    return quizzes.filter((quiz) => {
      return (
        quiz.title
          .toLowerCase()
          .includes(search.toLowerCase()) ||
        quiz.subject
          .toLowerCase()
          .includes(search.toLowerCase()) ||
        quiz.quiz_code
          .toLowerCase()
          .includes(search.toLowerCase())
      );
    });
  }, [search, quizzes]);

  const totalStudents = new Set(
    attempts.map((a) => a.student_name)
  ).size;

  const totalAttempts = attempts.length;

  if (loading) {
    return (
      <div className="min-h-screen flex justify-center items-center text-2xl font-bold">
        Loading Dashboard...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100">

      {/* Header */}

      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white">

        <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col md:flex-row justify-between gap-5">

          <div>

            <h1 className="text-4xl font-bold">
              Teacher Dashboard
            </h1>

            <p className="opacity-90 mt-2">
              Welcome back 👋
            </p>

          </div>

          <div className="flex flex-wrap gap-3">

            <Link
              href="/create"
              className="bg-white text-blue-700 font-bold px-6 py-3 rounded-xl hover:bg-gray-200"
            >
              + Create Quiz
            </Link>

            <button
              onClick={async () => {
                await supabase.auth.signOut();
                router.push("/");
              }}
              className="bg-red-500 px-6 py-3 rounded-xl hover:bg-red-600"
            >
              Logout
            </button>

          </div>

        </div>

      </div>

      <div className="max-w-7xl mx-auto p-6">

        {/* Statistics */}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">

          <div className="bg-white rounded-2xl shadow-lg p-6">

            <h2 className="text-gray-500">
              Total Quizzes
            </h2>

            <h1 className="text-4xl font-bold text-blue-600 mt-3">
              {quizzes.length}
            </h1>

          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6">

            <h2 className="text-gray-500">
              Total Attempts
            </h2>

            <h1 className="text-4xl font-bold text-green-600 mt-3">
              {totalAttempts}
            </h1>

          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6">

            <h2 className="text-gray-500">
              Students
            </h2>

            <h1 className="text-4xl font-bold text-purple-600 mt-3">
              {totalStudents}
            </h1>

          </div>

        </div>

        {/* Search */}

        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">

          <input
            type="text"
            placeholder="Search quizzes..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            className="w-full border rounded-xl p-4"
          />

        </div>
                {/* Desktop Table */}

        <div className="hidden lg:block bg-white rounded-2xl shadow-lg overflow-hidden">

          <table className="w-full">

            <thead className="bg-blue-600 text-white">

              <tr>

                <th className="p-4 text-left">Title</th>

                <th className="p-4 text-left">Subject</th>

                <th className="p-4 text-center">Quiz Code</th>

                <th className="p-4 text-center">Duration</th>

                <th className="p-4 text-center">Attempts</th>

                <th className="p-4 text-center">Actions</th>

              </tr>

            </thead>

            <tbody>

              {filteredQuizzes.length === 0 ? (

                <tr>

                  <td
                    colSpan={6}
                    className="text-center p-8 text-gray-500"
                  >
                    No quizzes found.
                  </td>

                </tr>

              ) : (

                filteredQuizzes.map((quiz) => {

                  const attemptCount = attempts.filter(
                    (a) => a.quiz_id === quiz.id
                  ).length;

                  return (

                    <tr
                      key={quiz.id}
                      className="border-b hover:bg-gray-50"
                    >

                      <td className="p-4 font-semibold">
                        {quiz.title}
                      </td>

                      <td className="p-4">
                        {quiz.subject}
                      </td>

                      <td className="p-4 text-center font-bold text-blue-600">
                        {quiz.quiz_code}
                      </td>

                      <td className="p-4 text-center">
                        {quiz.duration} mins
                      </td>

                      <td className="p-4 text-center">
                        {attemptCount}
                      </td>

                      <td className="p-4">

                        <div className="flex justify-center gap-2 flex-wrap">

                          <button
                            onClick={() =>
                              copyCode(quiz.quiz_code)
                            }
                            className="bg-green-500 text-white px-3 py-2 rounded-lg hover:bg-green-600"
                          >
                            Copy
                          </button>
<button
  onClick={() =>
    router.push(`/dashboard/edit/${quiz.id}`)
  }
  className="bg-yellow-500 text-white px-3 py-2 rounded-lg hover:bg-yellow-600"
>
  Edit
</button>
                          <button
                            onClick={() =>
                              router.push(
                                `/dashboard/results/${quiz.id}`
                              )
                            }
                            className="bg-blue-600 text-white px-3 py-2 rounded-lg hover:bg-blue-700"
                          >
                            Results
                          </button>

                          <button
                            onClick={() =>
                              deleteQuiz(quiz.id)
                            }
                            className="bg-red-500 text-white px-3 py-2 rounded-lg hover:bg-red-600"
                          >
                            Delete
                          </button>

                        </div>

                      </td>

                    </tr>

                  );

                })

              )}

            </tbody>

          </table>

        </div>
                {/* Mobile Cards */}

        <div className="lg:hidden space-y-6">

          {filteredQuizzes.length === 0 ? (

            <div className="bg-white rounded-2xl shadow-lg p-8 text-center text-gray-500">
              No quizzes found.
            </div>

          ) : (

            filteredQuizzes.map((quiz) => {

              const attemptCount = attempts.filter(
                (a) => a.quiz_id === quiz.id
              ).length;

              return (

                <div
                  key={quiz.id}
                  className="bg-white rounded-2xl shadow-lg p-6"
                >

                  <h2 className="text-2xl font-bold text-blue-700">
                    {quiz.title}
                  </h2>

                  <div className="mt-4 space-y-2 text-gray-700">

                    <p>
                      <span className="font-semibold">
                        Subject:
                      </span>{" "}
                      {quiz.subject}
                    </p>

                    <p>
                      <span className="font-semibold">
                        Quiz Code:
                      </span>{" "}
                      <span className="text-blue-600 font-bold">
                        {quiz.quiz_code}
                      </span>
                    </p>

                    <p>
                      <span className="font-semibold">
                        Duration:
                      </span>{" "}
                      {quiz.duration} mins
                    </p>

                    <p>
                      <span className="font-semibold">
                        Attempts:
                      </span>{" "}
                      {attemptCount}
                    </p>

                  </div>

                  <div className="grid grid-cols-3 gap-3 mt-6">

                    <button
                      onClick={() =>
                        copyCode(quiz.quiz_code)
                      }
                      className="bg-green-500 text-white py-3 rounded-xl hover:bg-green-600"
                    >
                      Copy
                    </button>

                    <button
                      onClick={() =>
                        router.push(
                          `/dashboard/results/${quiz.id}`
                        )
                      }
                      className="bg-blue-600 text-white py-3 rounded-xl hover:bg-blue-700"
                    >
                      Results
                    </button>

                    <button
                      onClick={() =>
                        deleteQuiz(quiz.id)
                      }
                      className="bg-red-500 text-white py-3 rounded-xl hover:bg-red-600"
                    >
                      Delete
                    </button>

                  </div>

                </div>

              );

            })

          )}

        </div>

      </div>

    </div>

  );
}