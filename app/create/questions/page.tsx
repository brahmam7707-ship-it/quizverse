"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { saveQuestions } from "@/services/questionService";

interface Question {
  question: string;
  optionA: string;
  optionB: string;
  optionC: string;
  optionD: string;
  answer: string;
}

export default function QuestionsPage() {
  const router = useRouter();

  const [questions, setQuestions] = useState<Question[]>([
    {
      question: "",
      optionA: "",
      optionB: "",
      optionC: "",
      optionD: "",
      answer: "",
    },
  ]);

  const [loading, setLoading] = useState(false);

  const handleChange = (
    index: number,
    field: keyof Question,
    value: string
  ) => {
    const updated = [...questions];
    updated[index][field] = value;
    setQuestions(updated);
  };

  const addQuestion = () => {
    setQuestions([
      ...questions,
      {
        question: "",
        optionA: "",
        optionB: "",
        optionC: "",
        optionD: "",
        answer: "",
      },
    ]);
  };

  const deleteQuestion = (index: number) => {
    if (questions.length === 1) {
      alert("At least one question is required.");
      return;
    }

    const updated = questions.filter((_, i) => i !== index);
    setQuestions(updated);
  };

  const handleSave = async () => {
    const quizId = localStorage.getItem("quizId");

    if (!quizId) {
      alert("Quiz ID not found.");
      return;
    }

    for (const q of questions) {
      if (
        !q.question.trim() ||
        !q.optionA.trim() ||
        !q.optionB.trim() ||
        !q.optionC.trim() ||
        !q.optionD.trim() ||
        !["A", "B", "C", "D"].includes(q.answer)
      ) {
        alert(
          "Please complete every question and use A, B, C or D as the correct answer."
        );
        return;
      }
    }

    try {
      setLoading(true);

      await saveQuestions(quizId, questions);

      alert("🎉 Quiz Created Successfully!");

      localStorage.removeItem("quizId");

      router.push("/dashboard");
    } catch (error: any) {
      console.error(error);
      alert(error.message || "Failed to save questions.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 via-indigo-700 to-purple-800 py-10 px-4">

      <div className="max-w-5xl mx-auto">

        <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl shadow-2xl p-6 md:p-10">

          <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-8">

            <div>

              <h1 className="text-4xl font-bold text-white">
                Add Questions
              </h1>

              <p className="text-gray-200 mt-2">
                Create your quiz by adding multiple-choice questions.
              </p>

            </div>

            <div className="bg-yellow-400 text-black px-5 py-3 rounded-xl font-bold">
              Total Questions: {questions.length}
            </div>

          </div>

          {questions.map((question, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-lg p-6 mb-8"
            >
              <div className="flex justify-between items-center mb-5">

                <h2 className="text-2xl font-bold text-blue-700">
                  Question {index + 1}
                </h2>

                {questions.length > 1 && (
                  <button
                    onClick={() => deleteQuestion(index)}
                    className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600"
                  >
                    Delete
                  </button>
                )}

              </div>

              <div className="space-y-4">

                <textarea
                  rows={3}
                  placeholder="Enter Question"
                  value={question.question}
                  onChange={(e) =>
                    handleChange(index, "question", e.target.value)
                  }
                  className="w-full border rounded-xl p-4 focus:ring-4 focus:ring-blue-300 outline-none resize-none"
                />

                <input
                  placeholder="Option A"
                  value={question.optionA}
                  onChange={(e) =>
                    handleChange(index, "optionA", e.target.value)
                  }
                  className="w-full border rounded-xl p-4"
                />

                <input
                  placeholder="Option B"
                  value={question.optionB}
                  onChange={(e) =>
                    handleChange(index, "optionB", e.target.value)
                  }
                  className="w-full border rounded-xl p-4"
                />

                <input
                  placeholder="Option C"
                  value={question.optionC}
                  onChange={(e) =>
                    handleChange(index, "optionC", e.target.value)
                  }
                  className="w-full border rounded-xl p-4"
                />

                <input
                  placeholder="Option D"
                  value={question.optionD}
                  onChange={(e) =>
                    handleChange(index, "optionD", e.target.value)
                  }
                  className="w-full border rounded-xl p-4"
                />

                <select
                  value={question.answer}
                  onChange={(e) =>
                    handleChange(index, "answer", e.target.value)
                  }
                  className="w-full border rounded-xl p-4"
                >
                  <option value="">Select Correct Answer</option>
                  <option value="A">Option A</option>
                  <option value="B">Option B</option>
                  <option value="C">Option C</option>
                  <option value="D">Option D</option>
                </select>

              </div>

            </div>
          ))}

          <div className="flex flex-col sm:flex-row gap-4">

            <button
              onClick={addQuestion}
              className="flex-1 bg-green-600 text-white py-4 rounded-xl font-bold hover:bg-green-700 transition"
            >
              + Add Another Question
            </button>

            <button
              onClick={handleSave}
              disabled={loading}
              className="flex-1 bg-yellow-400 text-black py-4 rounded-xl font-bold hover:bg-yellow-300 transition disabled:bg-gray-400"
            >
              {loading ? "Saving Quiz..." : "Save Quiz"}
            </button>

          </div>

          <div className="text-center mt-8">

            <Link
              href="/dashboard"
              className="text-white underline hover:text-yellow-300"
            >
              ← Back to Dashboard
            </Link>

          </div>

        </div>

      </div>

    </div>
  );
}