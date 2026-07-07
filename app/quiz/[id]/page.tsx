"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

interface Question {
  id: string;
  question: string;
  option_a: string;
  option_b: string;
  option_c: string;
  option_d: string;
  correct_answer: string;
}

export default function QuizPage() {
  const router = useRouter();
  const params = useParams();

  const quizId = params.id as string;

  const [questions, setQuestions] = useState<Question[]>([]);
  const [answers, setAnswers] = useState<Record<string, string>>({});

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const [duration, setDuration] = useState(0);
  const [timeLeft, setTimeLeft] = useState(0);

  useEffect(() => {
    if (quizId) {
      fetchQuiz();
    }
  }, [quizId]);

  useEffect(() => {
    if (timeLeft <= 0) return;

    const interval = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [timeLeft]);

  useEffect(() => {
    if (!loading && timeLeft === 0 && questions.length > 0) {
      submitQuiz();
    }
  }, [timeLeft]);

  async function fetchQuiz() {
    try {
      const { data: quiz, error: quizError } = await supabase
        .from("quizzes")
        .select("*")
        .eq("id", quizId)
        .single();

      if (quizError) throw quizError;

      setDuration(quiz.duration);
      setTimeLeft(quiz.duration * 60);

      const { data: questionData, error: questionError } =
        await supabase
          .from("questions")
          .select("*")
          .eq("quiz_id", quizId);

      if (questionError) throw questionError;

      setQuestions(questionData || []);
    } catch (error: any) {
      console.error(error);
      alert(error.message);
    } finally {
      setLoading(false);
    }
  }

  function handleAnswer(
    questionId: string,
    option: string
  ) {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: option,
    }));
  }

  function formatTime(seconds: number) {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;

    return `${mins
      .toString()
      .padStart(2, "0")}:${secs
      .toString()
      .padStart(2, "0")}`;
  }

  async function submitQuiz() {
    if (submitting) return;

    try {
      setSubmitting(true);

      const studentName =
        localStorage.getItem("studentName") || "Student";

      let score = 0;

      questions.forEach((question) => {
        if (
          answers[question.id] ===
          question.correct_answer
        ) {
          score++;
        }
      });

      const { error } = await supabase
        .from("attempts")
        .insert([
          {
            quiz_id: quizId,
            student_name: studentName,
            score,
          },
        ]);

      if (error) throw error;

      localStorage.setItem(
        "score",
        score.toString()
      );

      localStorage.setItem(
        "totalQuestions",
        questions.length.toString()
      );

      router.push("/result");
    } catch (error: any) {
      console.error(error);
      alert(error.message);
    } finally {
      setSubmitting(false);
    }
  }

  const answeredQuestions =
    Object.keys(answers).length;

  const progress =
    questions.length === 0
      ? 0
      : (answeredQuestions / questions.length) * 100;

  if (loading) {
    return (
      <div className="min-h-screen flex justify-center items-center bg-gradient-to-br from-blue-600 via-indigo-700 to-purple-800 text-white">

        <div className="text-center">

          <div className="w-16 h-16 border-4 border-white border-t-transparent rounded-full animate-spin mx-auto"></div>

          <h1 className="text-3xl font-bold mt-6">
            Loading Quiz...
          </h1>

        </div>

      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 via-indigo-700 to-purple-800">

      {/* Sticky Header */}

      <div className="sticky top-0 z-50 bg-white shadow-xl">

        <div className="max-w-6xl mx-auto px-6 py-5">

          <div className="flex flex-col md:flex-row justify-between gap-5">

            <div>

              <h1 className="text-3xl font-bold text-blue-700">
                Quiz Examination
              </h1>

              <p className="text-gray-500 mt-1">
                Answer all questions before submitting.
              </p>

            </div>

            <div className="bg-red-600 text-white px-6 py-3 rounded-xl font-bold text-xl self-start">
              ⏱ {formatTime(timeLeft)}
            </div>

          </div>

          <div className="mt-6">

            <div className="flex justify-between mb-2 text-sm font-semibold">

              <span>
                Progress
              </span>

              <span>
                {answeredQuestions}/{questions.length}
              </span>

            </div>

            <div className="w-full bg-gray-200 rounded-full h-4">

              <div
                className="bg-blue-600 h-4 rounded-full transition-all duration-500"
                style={{
                  width: `${progress}%`,
                }}
              />

            </div>

          </div>

        </div>

      </div>

      <div className="max-w-5xl mx-auto p-6">
                {questions.length === 0 ? (

          <div className="bg-white rounded-3xl shadow-xl p-12 text-center">

            <h2 className="text-3xl font-bold text-red-600">
              No Questions Found
            </h2>

            <p className="text-gray-500 mt-3">
              This quiz doesn't have any questions yet.
            </p>

          </div>

        ) : (

          questions.map((question, index) => (

            <div
              key={question.id}
              className="bg-white rounded-3xl shadow-xl p-8 mb-8"
            >

              <div className="flex justify-between items-center mb-6">

                <h2 className="text-2xl font-bold text-blue-700">
                  Question {index + 1}
                </h2>

                <span className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full font-semibold">
                  {answers[question.id]
                    ? "Answered"
                    : "Not Answered"}
                </span>

              </div>

              <h3 className="text-xl font-semibold text-gray-800 mb-8 leading-relaxed">
                {question.question}
              </h3>

              <div className="grid gap-4">

                {/* Option A */}

                <label
                  className={`cursor-pointer rounded-2xl border-2 p-5 transition-all duration-200 ${
                    answers[question.id] === "A"
                      ? "border-blue-600 bg-blue-50"
                      : "border-gray-200 hover:border-blue-300 hover:bg-gray-50"
                  }`}
                >
                  <div className="flex items-center gap-4">

                    <input
                      type="radio"
                      name={question.id}
                      checked={answers[question.id] === "A"}
                      onChange={() =>
                        handleAnswer(question.id, "A")
                      }
                      className="w-5 h-5"
                    />

                    <div>

                      <p className="font-bold text-blue-700">
                        Option A
                      </p>

                      <p className="text-gray-700">
                        {question.option_a}
                      </p>

                    </div>

                  </div>

                </label>

                {/* Option B */}

                <label
                  className={`cursor-pointer rounded-2xl border-2 p-5 transition-all duration-200 ${
                    answers[question.id] === "B"
                      ? "border-blue-600 bg-blue-50"
                      : "border-gray-200 hover:border-blue-300 hover:bg-gray-50"
                  }`}
                >
                  <div className="flex items-center gap-4">

                    <input
                      type="radio"
                      name={question.id}
                      checked={answers[question.id] === "B"}
                      onChange={() =>
                        handleAnswer(question.id, "B")
                      }
                      className="w-5 h-5"
                    />

                    <div>

                      <p className="font-bold text-blue-700">
                        Option B
                      </p>

                      <p className="text-gray-700">
                        {question.option_b}
                      </p>

                    </div>

                  </div>

                </label>

                {/* Option C */}

                <label
                  className={`cursor-pointer rounded-2xl border-2 p-5 transition-all duration-200 ${
                    answers[question.id] === "C"
                      ? "border-blue-600 bg-blue-50"
                      : "border-gray-200 hover:border-blue-300 hover:bg-gray-50"
                  }`}
                >
                  <div className="flex items-center gap-4">

                    <input
                      type="radio"
                      name={question.id}
                      checked={answers[question.id] === "C"}
                      onChange={() =>
                        handleAnswer(question.id, "C")
                      }
                      className="w-5 h-5"
                    />

                    <div>

                      <p className="font-bold text-blue-700">
                        Option C
                      </p>

                      <p className="text-gray-700">
                        {question.option_c}
                      </p>

                    </div>

                  </div>

                </label>

                {/* Option D */}

                <label
                  className={`cursor-pointer rounded-2xl border-2 p-5 transition-all duration-200 ${
                    answers[question.id] === "D"
                      ? "border-blue-600 bg-blue-50"
                      : "border-gray-200 hover:border-blue-300 hover:bg-gray-50"
                  }`}
                >
                  <div className="flex items-center gap-4">

                    <input
                      type="radio"
                      name={question.id}
                      checked={answers[question.id] === "D"}
                      onChange={() =>
                        handleAnswer(question.id, "D")
                      }
                      className="w-5 h-5"
                    />

                    <div>

                      <p className="font-bold text-blue-700">
                        Option D
                      </p>

                      <p className="text-gray-700">
                        {question.option_d}
                      </p>

                    </div>

                  </div>

                </label>

              </div>

            </div>

          ))

        )}
                <div className="sticky bottom-0 bg-white shadow-2xl rounded-t-3xl p-6 mt-10">

          <div className="flex flex-col md:flex-row justify-between items-center gap-5">

            <div>

              <h2 className="text-xl font-bold text-blue-700">
                Quiz Summary
              </h2>

              <p className="text-gray-600 mt-1">
                Answered <b>{answeredQuestions}</b> of{" "}
                <b>{questions.length}</b> questions
              </p>

            </div>

            <button
              disabled={submitting}
              onClick={() => {
                const confirmed = window.confirm(
                  "Are you sure you want to submit your quiz?\n\nYou won't be able to change your answers after submitting."
                );

                if (confirmed) {
                  submitQuiz();
                }
              }}
              className="w-full md:w-auto bg-yellow-400 hover:bg-yellow-300 text-black font-bold px-10 py-4 rounded-2xl transition disabled:bg-gray-400"
            >
              {submitting
                ? "Submitting Quiz..."
                : "Submit Quiz"}
            </button>

          </div>

        </div>

      </div>

    </div>

  );
}