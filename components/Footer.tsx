export default function Footer() {
  return (
    <footer className="bg-blue-700 text-white py-10">
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-3xl font-bold">
          QuizVerse
        </h2>

        <p className="mt-3 text-blue-100">
          Learn • Compete • Grow
        </p>

        <hr className="my-6 border-blue-500" />

        <div className="flex flex-col md:flex-row justify-between items-center">

          <p>
            © 2026 QuizVerse. All Rights Reserved.
          </p>

          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
            <a href="#">Contact</a>
          </div>

        </div>

      </div>
    </footer>
  );
}
