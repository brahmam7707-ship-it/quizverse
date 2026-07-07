import { supabase } from "@/lib/supabase";

export async function saveQuiz(quiz: {
  title: string;
  subject: string;
  description: string;
  duration: number;
}) {
  // Get the currently logged-in teacher
  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError || !user) {
    throw new Error("You must be logged in to create a quiz.");
  }

  // Generate a 6-character quiz code
  const quizCode = Math.random()
    .toString(36)
    .substring(2, 8)
    .toUpperCase();

  // Save quiz with teacher_id
  const { data, error } = await supabase
    .from("quizzes")
    .insert([
      {
        title: quiz.title,
        subject: quiz.subject,
        description: quiz.description,
        duration: quiz.duration,
        quiz_code: quizCode,
        teacher_id: user.id,
      },
    ])
    .select()
    .single();

  if (error) {
    throw error;
  }

  return data;
}