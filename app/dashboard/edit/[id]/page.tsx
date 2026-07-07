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

export default function EditQuizPage() {
  const router = useRouter();
  const params = useParams();

  const quizId = params.id as string;

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState("");
  const [description, setDescription] = useState("");
  const [duration, setDuration] = useState(0);

  const [questions, setQuestions] = useState<Question[]>([]);

  useEffect(() => {
    if (quizId) {
      fetchQuiz();
    }
  }, [quizId]);

  async function fetchQuiz() {
    try {
      setLoading(true);

      const { data: quiz, error: quizError } = await supabase
        .from("quizzes")
        .select("*")
        .eq("id", quizId)
        .single();

      if (quizError) throw quizError;

      setTitle(quiz.title);
      setSubject(quiz.subject);
      setDescription(quiz.description);
      setDuration(quiz.duration);

      const { data: questionData, error: questionError } =
        await supabase
          .from("questions")
          .select("*")
          .eq("quiz_id", quizId)
          .order("created_at", { ascending: true });

      if (questionError) throw questionError;

      setQuestions(questionData || []);
    } catch (error: any) {
      console.error(error);
      alert(error.message);
    } finally {
      setLoading(false);
    }
  }

  function handleQuestionChange(
    index: number,
    field: keyof Question,
    value: string
  ) {
    const updated = [...questions];
    updated[index][field] = value;
    setQuestions(updated);
  }

  function addQuestion() {
    setQuestions([
      ...questions,
      {
        id: "",
        question: "",
        option_a: "",
        option_b: "",
        option_c: "",
        option_d: "",
        correct_answer: "",
      },
    ]);
  }

  function removeQuestion(index: number) {
    const updated = [...questions];
    updated.splice(index, 1);
    setQuestions(updated);
  } async function saveQuiz() {
  try {
    setSaving(true);

    // Update quiz details
    const { error: quizError } = await supabase
      .from("quizzes")
      .update({
        title,
        subject,
        description,
        duration,
      })
      .eq("id", quizId);

    if (quizError) throw quizError;

    // Existing questions in database
    const { data: existingQuestions, error: fetchError } =
      await supabase
        .from("questions")
        .select("id")
        .eq("quiz_id", quizId);

    if (fetchError) throw fetchError;

    const existingIds =
      existingQuestions?.map((q) => q.id) || [];

    const currentIds = questions
      .filter((q) => q.id !== "")
      .map((q) => q.id);

    // Delete removed questions
    const idsToDelete = existingIds.filter(
      (id) => !currentIds.includes(id)
    );

    if (idsToDelete.length > 0) {
      const { error } = await supabase
        .from("questions")
        .delete()
        .in("id", idsToDelete);

      if (error) throw error;
    }

    // Update existing / Insert new
    for (const question of questions) {
      if (question.id) {
        const { error } = await supabase
          .from("questions")
          .update({
            question: question.question,
            option_a: question.option_a,
            option_b: question.option_b,
            option_c: question.option_c,
            option_d: question.option_d,
            correct_answer: question.correct_answer,
          })
          .eq("id", question.id);

        if (error) throw error;
      } else {
        const { error } = await supabase
          .from("questions")
          .insert([
            {
              quiz_id: quizId,
              question: question.question,
              option_a: question.option_a,
              option_b: question.option_b,
              option_c: question.option_c,
              option_d: question.option_d,
              correct_answer: question.correct_answer,
            },
          ]);

        if (error) throw error;
      }
    }

    alert("✅ Quiz updated successfully!");

    window.location.href = "/dashboard";
  } catch (error: any) {
    console.error(error);
    alert(error.message);
  } finally {
    setSaving(false);
  }
}
  
  if (loading) {
    return (
      <div className="min-h-screen flex justify-center items-center text-2xl font-bold">
        Loading Quiz...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 py-10 px-5">

      <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-xl p-8">

        <h1 className="text-4xl font-bold text-blue-700 mb-8">
          Edit Quiz
        </h1>

        <div className="grid md:grid-cols-2 gap-6">

          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Quiz Title"
            className="border rounded-xl p-4"
          />

          <input
            type="text"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="Subject"
            className="border rounded-xl p-4"
          />

        </div>

        <textarea
          rows={4}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Description"
          className="border rounded-xl p-4 w-full mt-6"
        />

        <input
          type="number"
          value={duration}
          onChange={(e) =>
            setDuration(Number(e.target.value))
          }
          placeholder="Duration"
          className="border rounded-xl p-4 mt-6 w-full"
        />

        <h2 className="text-3xl font-bold mt-10 mb-6">
          Questions
        </h2>
        {questions.map((question, index) => (
  <div
    key={index}
    className="border rounded-xl p-6 mb-8 bg-gray-50"
  >
    <div className="flex justify-between items-center mb-4">
      <h3 className="text-xl font-bold">
        Question {index + 1}
      </h3>

      <button
        onClick={() => removeQuestion(index)}
        className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600"
      >
        Delete
      </button>
    </div>

    <input
      type="text"
      value={question.question}
      placeholder="Question"
      onChange={(e) =>
        handleQuestionChange(
          index,
          "question",
          e.target.value
        )
      }
      className="w-full border rounded-lg p-3 mb-3"
    />

    <input
      type="text"
      value={question.option_a}
      placeholder="Option A"
      onChange={(e) =>
        handleQuestionChange(
          index,
          "option_a",
          e.target.value
        )
      }
      className="w-full border rounded-lg p-3 mb-3"
    />

    <input
      type="text"
      value={question.option_b}
      placeholder="Option B"
      onChange={(e) =>
        handleQuestionChange(
          index,
          "option_b",
          e.target.value
        )
      }
      className="w-full border rounded-lg p-3 mb-3"
    />

    <input
      type="text"
      value={question.option_c}
      placeholder="Option C"
      onChange={(e) =>
        handleQuestionChange(
          index,
          "option_c",
          e.target.value
        )
      }
      className="w-full border rounded-lg p-3 mb-3"
    />

    <input
      type="text"
      value={question.option_d}
      placeholder="Option D"
      onChange={(e) =>
        handleQuestionChange(
          index,
          "option_d",
          e.target.value
        )
      }
      className="w-full border rounded-lg p-3 mb-3"
    />

    <input
      type="text"
      value={question.correct_answer}
      placeholder="Correct Answer (A/B/C/D)"
      onChange={(e) =>
        handleQuestionChange(
          index,
          "correct_answer",
          e.target.value.toUpperCase()
        )
      }
      className="w-full border rounded-lg p-3"
    />
  </div>
))}

<div className="flex gap-4 mt-6">

  <button
    onClick={addQuestion}
    className="bg-green-600 text-white px-6 py-3 rounded-xl hover:bg-green-700"
  >
    + Add Question
  </button>

  <button
    onClick={saveQuiz}
    disabled={saving}
    className="bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700 disabled:bg-gray-400"
  >
    {saving ? "Saving..." : "Save Changes"}
  </button>

</div>

</div>

</div>
);
}