export default function Stats() {
  const stats = [
    {
      number: "10K+",
      title: "Students",
    },
    {
      number: "500+",
      title: "Teachers",
    },
    {
      number: "25K+",
      title: "Quizzes Created",
    },
    {
      number: "99%",
      title: "Success Rate",
    },
  ];

  return (
    <section className="py-20 bg-blue-700 text-white">
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center">
          QuizVerse in Numbers
        </h2>

        <p className="text-center mt-3 text-blue-100">
          Trusted by schools, colleges and educators.
        </p>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mt-12">

          {stats.map((stat) => (
            <div
              key={stat.title}
              className="text-center bg-white/10 rounded-2xl p-8 backdrop-blur"
            >
              <h1 className="text-5xl font-bold">
                {stat.number}
              </h1>

              <p className="mt-4 text-lg">
                {stat.title}
              </p>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}