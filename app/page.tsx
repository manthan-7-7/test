export default function Home() {
  return (
    <main className="min-h-screen bg-white flex items-center justify-center">
      <div className="text-center space-y-4">
        <h1 className="text-5xl font-bold tracking-tight">
          Vedaleo LMS
        </h1>

        <p className="text-gray-500 text-lg">
          AI Powered K-12 Learning Platform
        </p>

        <a
          href="/login"
          className="inline-block bg-black text-white px-6 py-3 rounded-xl"
        >
          Continue
        </a>
      </div>
    </main>
  );
}