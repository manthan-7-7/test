import Sidebar from "@/components/Sidebar";

import Topbar from "@/components/Topbar";

import Vedabot from "@/components/Vedabot";

export default function DashboardPage() {
  return (
    <div className="flex bg-slate-50 min-h-screen">

      <Sidebar />

      <main className="flex-1 p-8">

        {/* TOPBAR */}
        <Topbar />

        {/* HERO */}
        <div className="bg-blue-700 rounded-[32px] p-10 text-white relative overflow-hidden">

          <img
            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f"
            className="absolute inset-0 w-full h-full object-cover opacity-20"
          />

          <div className="relative z-10 max-w-2xl">

            <h1 className="text-5xl font-bold leading-tight">
              Continue Learning
            </h1>

            <p className="mt-5 text-lg text-blue-100">
              You completed 75% of your weekly goals.
            </p>

            <div className="flex gap-4 mt-8">

              <button className="bg-white text-blue-700 px-8 py-4 rounded-2xl font-semibold">
                Continue
              </button>

              <button className="border border-white px-8 py-4 rounded-2xl font-semibold">
                Schedule
              </button>

            </div>
          </div>
        </div>

        {/* SUBJECTS */}
        <div className="mt-10">

          <div className="flex justify-between items-center mb-6">

            <h2 className="text-3xl font-bold">
              Subject Mastery
            </h2>

            <button className="text-blue-600 font-semibold">
              Analytics Report
            </button>
          </div>

          <div className="grid md:grid-cols-3 gap-6">

            {[
              {
                title: "Mathematics",
                progress: "88%",
              },
              {
                title: "Physics",
                progress: "64%",
              },
              {
                title: "Computer Science",
                progress: "94%",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="bg-white rounded-3xl border p-6 shadow-sm"
              >
                <h3 className="text-2xl font-bold">
                  {item.title}
                </h3>

                <p className="text-slate-500 mt-2">
                  Mastery
                </p>

                <div className="w-full h-3 bg-slate-200 rounded-full mt-6">
                  <div
                    className="h-3 bg-blue-600 rounded-full"
                    style={{ width: item.progress }}
                  />
                </div>

                <p className="mt-4 font-semibold">
                  {item.progress}
                </p>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* FLOATING AI */}
      <Vedabot />

    </div>
  );
}