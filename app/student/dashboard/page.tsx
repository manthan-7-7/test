import Sidebar from "@/components/Sidebar";
import Topbar from "@/components/Topbar";
import Vedabot from "@/components/Vedabot";

export default function DashboardPage() {
  return (
    <div className="flex min-h-screen bg-[#f8f9ff]">
      <Sidebar />

      <main className="flex-1 p-8 overflow-auto">

        <Topbar />

        {/* Hero Section */}
        <section className="mt-6">
          <div className="bg-gradient-to-r from-indigo-600 to-indigo-500 rounded-[32px] p-10 text-white relative overflow-hidden">

            <div className="max-w-2xl">
              <span className="bg-white/20 px-4 py-2 rounded-full text-sm">
                Mastery Level 42
              </span>

              <h1 className="text-5xl font-bold mt-6">
                Welcome Back, Alex 👋
              </h1>

              <p className="text-indigo-100 mt-4 text-lg">
                Continue your learning journey and maintain your streak.
              </p>

              <div className="flex gap-4 mt-8">
                <button className="bg-white text-indigo-600 px-6 py-3 rounded-2xl font-semibold">
                  Continue Learning
                </button>

                <button className="border border-white/30 px-6 py-3 rounded-2xl">
                  View Progress
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="grid md:grid-cols-4 gap-6 mt-8">

          <div className="bg-white rounded-3xl p-6 shadow-sm">
            <p className="text-slate-500">XP Points</p>
            <h2 className="text-4xl font-bold mt-3 text-indigo-600">
              12,450
            </h2>
          </div>

          <div className="bg-white rounded-3xl p-6 shadow-sm">
            <p className="text-slate-500">Courses</p>
            <h2 className="text-4xl font-bold mt-3">
              8
            </h2>
          </div>

          <div className="bg-white rounded-3xl p-6 shadow-sm">
            <p className="text-slate-500">Achievements</p>
            <h2 className="text-4xl font-bold mt-3">
              24
            </h2>
          </div>

          <div className="bg-white rounded-3xl p-6 shadow-sm">
            <p className="text-slate-500">Streak</p>
            <h2 className="text-4xl font-bold mt-3 text-orange-500">
              18 Days
            </h2>
          </div>

        </section>

        {/* Main Grid */}
        <section className="grid lg:grid-cols-3 gap-6 mt-8">

          {/* Left */}
          <div className="lg:col-span-2 space-y-6">

            <div className="bg-white rounded-3xl p-8 shadow-sm">

              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold">
                  Continue Learning
                </h2>

                <button className="text-indigo-600 font-semibold">
                  View All
                </button>
              </div>

              <div className="space-y-5">

                <div className="border rounded-2xl p-5">
                  <h3 className="font-bold text-lg">
                    Cyber Security
                  </h3>

                  <div className="w-full h-3 bg-slate-200 rounded-full mt-4">
                    <div className="w-[75%] h-3 bg-indigo-600 rounded-full" />
                  </div>

                  <p className="mt-3 text-slate-500">
                    75% completed
                  </p>
                </div>

                <div className="border rounded-2xl p-5">
                  <h3 className="font-bold text-lg">
                    Machine Learning
                  </h3>

                  <div className="w-full h-3 bg-slate-200 rounded-full mt-4">
                    <div className="w-[42%] h-3 bg-indigo-600 rounded-full" />
                  </div>

                  <p className="mt-3 text-slate-500">
                    42% completed
                  </p>
                </div>

              </div>
            </div>

            <div className="bg-white rounded-3xl p-8 shadow-sm">

              <h2 className="text-2xl font-bold mb-6">
                Weekly Progress
              </h2>

              <div className="h-48 flex items-end gap-4">

                <div className="bg-indigo-200 w-full h-[50%] rounded-t-xl" />
                <div className="bg-indigo-300 w-full h-[70%] rounded-t-xl" />
                <div className="bg-indigo-400 w-full h-[40%] rounded-t-xl" />
                <div className="bg-indigo-500 w-full h-[90%] rounded-t-xl" />
                <div className="bg-indigo-600 w-full h-[75%] rounded-t-xl" />

              </div>

            </div>

          </div>

          {/* Right */}
          <div className="space-y-6">

            <div className="bg-white rounded-3xl p-6 shadow-sm">

              <h2 className="text-xl font-bold mb-4">
                Leaderboard
              </h2>

              <div className="space-y-4">
                <div>🥇 Sarah - 42,000 XP</div>
                <div>🥈 Alex - 39,000 XP</div>
                <div>🥉 David - 37,000 XP</div>
              </div>

            </div>

            <div className="bg-white rounded-3xl p-6 shadow-sm">

              <h2 className="text-xl font-bold mb-4">
                Achievements
              </h2>

              <div className="space-y-3">
                <div>🏆 Top Performer</div>
                <div>🔥 18 Day Streak</div>
                <div>⭐ 12k XP Earned</div>
              </div>

            </div>

          </div>

        </section>

        <Vedabot />

      </main>
    </div>
  );
}