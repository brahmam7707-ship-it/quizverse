"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

interface Attempt {
  id: string;
  student_name: string;
  score: number;
  submitted_at: string;
  quiz_id: string;
}

interface Quiz {
  id: string;
  title: string;
}

export default function ResultsPage() {
  const [attempts, setAttempts] = useState<Attempt[]>([]);
  const [quizTitles, setQuizTitles] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchResults();
  }, []);

  const fetchResults = async () => {
    try {
      const { data: attemptsData, error: attemptsError } = await supabase
        .from("attempts")
        .select("*")
        .order("submitted_at", { ascending: false });

      if (attemptsError) throw attemptsError;

      const { data: quizzesData, error: quizzesError } = await supabase
        .from("quizzes")
        .select("id,title");

      if (quizzesError) throw quizzesError;

      const titles: Record<string, string> = {};

      quizzesData?.forEach((quiz: Quiz) => {
        titles[quiz.id] = quiz.title;
      });

      setQuizTitles(titles);
      setAttempts(attemptsData || []);
    } catch (error: any) {
      console.error(error);
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex justify-center items-center text-2xl">
        Loading Results...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-10">

      <div className="max-w-7xl mx-auto bg-white rounded-xl shadow-xl p-8">

        <h1 className="text-4xl font-bold text-blue-600 mb-8">
          Student Results
        </h1>

        {attempts.length === 0 ? (
          <h2 className="text-xl text-red-600">
            No Attempts Found
          </h2>
        ) : (
          <table className="w-full border-collapse">

            <thead>

              <tr className="bg-blue-600 text-white">

                <th className="p-4">Student</th>
                <th className="p-4">Quiz</th>
                <th className="p-4">Score</th>
                <th className="p-4">Submitted At</th>

              </tr>

            </thead>

            <tbody>

              {attempts.map((attempt) => (

                <tr
                  key={attempt.id}
                  className="border-b text-center hover:bg-gray-50"
                >

                  <td className="p-4 font-semibold">
                    {attempt.student_name}
                  </td>

                  <td className="p-4">
                    {quizTitles[attempt.quiz_id] || "Unknown Quiz"}
                  </td>

                  <td className="p-4 font-bold text-green-600">
                    {attempt.score}
                  </td>

                  <td className="p-4">
                    {new Date(attempt.submitted_at).toLocaleString()}
                  </td>

                </tr>

              ))}

            </tbody>

          </table>
        )}

      </div>

    </div>
  );
}