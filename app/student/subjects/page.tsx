import Sidebar from "@/components/Sidebar";

import Topbar from "@/components/Topbar";

import Vedabot from "@/components/Vedabot";

export default function SubjectsPage() {
  return (
    <div className="flex bg-slate-50 min-h-screen">

      <Sidebar />

      <main className="flex-1 p-8">

        {/* TOPBAR */}
        <Topbar />

        {/* TOP */}
        <div className="flex justify-between items-center mb-8">

          <div>
            <h1 className="text-4xl font-bold text-slate-900">
              My Subjects
            </h1>

            <p className="text-slate-500 mt-2">
              Continue your enrolled courses.
            </p>
          </div>

          <input
            type="text"
            placeholder="Search subjects..."
            className="bg-white border border-slate-200 rounded-2xl px-5 py-3 w-80 outline-none"
          />
        </div>

        {/* SUBJECTS */}
        <div className="grid md:grid-cols-2 gap-6">

          {[
            "Quantum Mechanics",
            "Data Structures",
            "Physics Lab",
            "Mathematics",
          ].map((subject) => (
            <div
              key={subject}
              className="bg-white rounded-3xl border overflow-hidden shadow-sm"
            >

              <img
                src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3"
                alt="Subject"
                className="w-full h-56 object-cover"
              />

              <div className="p-6">

                <h2 className="text-3xl font-bold">
                  {subject}
                </h2>

                <p className="text-slate-500 mt-3">
                  Continue your learning journey.
                </p>

                <button className="mt-6 bg-blue-600 text-white px-6 py-3 rounded-2xl font-semibold">
                  Continue
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* FLOATING AI */}
      <Vedabot />

    </div>
  );
}