import Sidebar from "@/components/Sidebar";
import Topbar from "@/components/Topbar";
import Vedabot from "@/components/Vedabot";

export default function GamificationPage() {
  return (
    <div className="flex min-h-screen bg-[#f8f9ff]">
      <Sidebar />

      <main className="flex-1 p-8">
        <Topbar />

        <h1 className="text-5xl font-bold mb-8">
          Gamification Hub
        </h1>

        <div className="grid md:grid-cols-3 gap-6">

          <div className="bg-white rounded-3xl p-8 shadow-sm">
            <h2 className="text-2xl font-bold">
              XP Points
            </h2>

            <p className="text-6xl font-bold text-indigo-600 mt-5">
              12K
            </p>
          </div>

          <div className="bg-white rounded-3xl p-8 shadow-sm">
            <h2 className="text-2xl font-bold">
              Streak
            </h2>

            <p className="text-6xl font-bold text-orange-500 mt-5">
              18
            </p>
          </div>

          <div className="bg-white rounded-3xl p-8 shadow-sm">
            <h2 className="text-2xl font-bold">
              Rank
            </h2>

            <p className="text-6xl font-bold text-green-600 mt-5">
              #2
            </p>
          </div>

        </div>

        <div className="bg-white rounded-3xl p-8 shadow-sm mt-8">

          <h2 className="text-3xl font-bold">
            Achievements
          </h2>

          <div className="grid md:grid-cols-3 gap-5 mt-6">

            <div className="border rounded-2xl p-5">
              🏆 Top Performer
            </div>

            <div className="border rounded-2xl p-5">
              🔥 18 Day Streak
            </div>

            <div className="border rounded-2xl p-5">
              ⭐ XP Master
            </div>

          </div>
        </div>

        <Vedabot />
      </main>
    </div>
  );
}