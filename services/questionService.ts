import { supabase } from "@/lib/supabase";

interface Question {
  question: string;
  optionA: string;
  optionB: string;
  optionC: string;
  optionD: string;
  answer: string;
}

export async function saveQuestions(
  quizId: string,
  questions: Question[]
) {
  const formattedQuestions = questions.map((q) => ({
    quiz_id: quizId,
    question: q.question,
    option_a: q.optionA,
    option_b: q.optionB,
    option_c: q.optionC,
    option_d: q.optionD,
    correct_answer: q.answer,
  }));

  const { data, error } = await supabase
    .from("questions")
    .insert(formattedQuestions)
    .select();

  if (error) {
    console.error(error);
    throw error;
  }

  return data;
}