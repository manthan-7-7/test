export default function DashboardHero() {
  return (
    <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-3xl p-8 text-white">
      <h1 className="text-4xl font-bold mb-3">
        Welcome Back, Alex 👋
      </h1>

      <p className="text-blue-100 mb-6">
        Continue your learning journey and complete today's goals.
      </p>

      <button className="bg-white text-blue-600 px-6 py-3 rounded-2xl font-semibold">
        Continue Learning
      </button>
    </div>
  );
}