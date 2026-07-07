export default function Features() {
  const features = [
    {
      title: "Easy Quiz Creation",
      description: "Create quizzes in just a few minutes with an intuitive interface.",
      icon: "📚",
    },
    {
      title: "Live Timer",
      description: "Automatic countdown timer for every quiz.",
      icon: "⏱️",
    },
    {
      title: "Instant Results",
      description: "Students receive their scores immediately after submission.",
      icon: "🏆",
    },
    {
      title: "Secure Platform",
      description: "Safe authentication and protected teacher dashboard.",
      icon: "🔒",
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center text-blue-700">
          Why Choose QuizVerse?
        </h2>

        <p className="text-center text-gray-600 mt-4">
          Everything teachers and students need in one platform.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-12">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="bg-gray-50 rounded-2xl shadow-lg p-6 hover:scale-105 transition"
            >
              <div className="text-5xl">{feature.icon}</div>

              <h3 className="text-2xl font-semibold mt-4">
                {feature.title}
              </h3>

              <p className="text-gray-600 mt-3">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}