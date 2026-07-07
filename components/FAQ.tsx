export default function FAQ() {
  const faqs = [
    {
      question: "Do students need an account?",
      answer: "No. Students can join a quiz instantly using the quiz code.",
    },
    {
      question: "Can teachers create unlimited quizzes?",
      answer: "Yes. Teachers can create and manage as many quizzes as they want.",
    },
    {
      question: "Does the quiz have a timer?",
      answer: "Yes. Every quiz can have its own countdown timer.",
    },
    {
      question: "Can I see quiz results instantly?",
      answer: "Yes. Students and teachers can view results immediately after submission.",
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-5xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center text-blue-700">
          Frequently Asked Questions
        </h2>

        <p className="text-center text-gray-600 mt-4">
          Everything you need to know about QuizVerse.
        </p>

        <div className="mt-12 space-y-6">
          {faqs.map((faq) => (
            <div
              key={faq.question}
              className="border rounded-xl p-6 shadow-sm hover:shadow-lg transition"
            >
              <h3 className="text-xl font-semibold">
                {faq.question}
              </h3>

              <p className="text-gray-600 mt-3">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}