export default function Testimonials() {
  const testimonials = [
    {
      name: "Rahul Sharma",
      role: "Mathematics Teacher",
      review:
        "QuizVerse has completely transformed the way I conduct quizzes in my classroom.",
      avatar: "👨‍🏫",
    },
    {
      name: "Priya Reddy",
      role: "College Student",
      review:
        "The timer and instant results keep me motivated to improve every day.",
      avatar: "👩‍🎓",
    },
    {
      name: "Anil Kumar",
      role: "School Principal",
      review:
        "A fantastic platform for schools to evaluate students in a simple and modern way.",
      avatar: "🏫",
    },
  ];

  return (
    <section className="py-20 bg-gray-100">
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center text-blue-700">
          What Our Users Say
        </h2>

        <p className="text-center text-gray-600 mt-3">
          Trusted by teachers, students and institutions.
        </p>

        <div className="grid md:grid-cols-3 gap-8 mt-12">
          {testimonials.map((item) => (
            <div
              key={item.name}
              className="bg-white rounded-2xl shadow-lg p-8 hover:-translate-y-2 transition"
            >
              <div className="text-5xl">{item.avatar}</div>

              <p className="mt-6 text-gray-600 italic">
                "{item.review}"
              </p>

              <h3 className="font-bold text-xl mt-6">
                {item.name}
              </h3>

              <p className="text-blue-600">
                {item.role}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}