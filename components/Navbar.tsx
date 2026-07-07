export default function Navbar() {
  return (
    <nav className="w-full flex justify-between items-center px-10 py-5 bg-white shadow-md">

      <h1 className="text-3xl font-bold text-blue-600">
        QuizVerse
      </h1>

      <div className="flex gap-5">
        <button className="text-gray-700 hover:text-blue-600">
          Home
        </button>

        <button className="text-gray-700 hover:text-blue-600">
          Features
        </button>

        <button className="text-gray-700 hover:text-blue-600">
          Login
        </button>
      </div>

    </nav>
  );
}