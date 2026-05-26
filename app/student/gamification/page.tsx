import Sidebar from "@/components/Sidebar";

import Topbar from "@/components/Topbar";

import Vedabot from "@/components/Vedabot";

export default function GamificationPage() {
  return (
    <div className="flex bg-slate-50 min-h-screen">

      <Sidebar />

      <main className="flex-1 p-8">

        {/* TOPBAR */}
        <Topbar />

        <div className="bg-white rounded-[32px] p-8 border shadow-sm">

          <h1 className="text-5xl font-bold">
            Gamification Zone
          </h1>

          <p className="text-slate-500 mt-4 text-lg">
            Level up your intellect and unlock rewards.
          </p>

          <div className="mt-10">

            <div className="flex justify-between mb-3">

              <span className="font-semibold text-lg">
                Level 24 Explorer
              </span>

              <span className="font-semibold text-lg">
                2450 / 3000 XP
              </span>
            </div>

            <div className="w-full h-5 bg-slate-200 rounded-full overflow-hidden">

              <div className="bg-blue-600 h-full w-[80%]" />

            </div>
          </div>
        </div>

        {/* GAME CARDS */}
        <div className="grid md:grid-cols-3 gap-6 mt-10">

          {[
            "Science Quiz",
            "Physics Puzzle",
            "Space Exploration",
          ].map((game) => (
            <div
              key={game}
              className="bg-white rounded-3xl border p-6 shadow-sm"
            >

              <h2 className="text-3xl font-bold">
                {game}
              </h2>

              <p className="text-slate-500 mt-4">
                Earn XP rewards and badges.
              </p>

              <button className="mt-8 bg-blue-600 text-white px-6 py-3 rounded-2xl font-semibold">
                Start
              </button>
            </div>
          ))}
        </div>
      </main>

      {/* FLOATING AI */}
      <Vedabot />

    </div>
  );
}