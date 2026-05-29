import Sidebar from "@/components/Sidebar";
import Topbar from "@/components/Topbar";
import Vedabot from "@/components/Vedabot";

export default function SubjectsPage() {
  const subjects = [
    "Cyber Security",
    "Machine Learning",
    "Computer Networks",
    "Operating Systems",
    "Data Structures",
    "Cloud Computing",
  ];

  return (
    <div className="flex min-h-screen bg-[#f8f9ff]">
      <Sidebar />

      <main className="flex-1 p-8">
        <Topbar />

        <h1 className="text-5xl font-bold mb-2">
          My Subjects
        </h1>

        <p className="text-slate-500 mb-8">
          Continue learning and track your progress.
        </p>

        <div className="grid md:grid-cols-3 gap-6">
          {subjects.map((subject) => (
            <div
              key={subject}
              className="bg-white rounded-3xl p-6 shadow-sm hover:shadow-md transition"
            >
              <div className="h-40 rounded-2xl bg-indigo-100 mb-5" />

              <h2 className="text-2xl font-bold">
                {subject}
              </h2>

              <p className="text-slate-500 mt-3">
                Continue your course.
              </p>

              <button className="mt-6 bg-indigo-600 text-white px-5 py-3 rounded-2xl">
                Open Course
              </button>
            </div>
          ))}
        </div>

        <Vedabot />
      </main>
    </div>
  );
}