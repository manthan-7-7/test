import Sidebar from "@/components/Sidebar";
import Topbar from "@/components/Topbar";
import Vedabot from "@/components/Vedabot";

export default function LearningPathPage() {
  return (
    <div className="flex min-h-screen bg-[#f8f9ff]">
      <Sidebar />

      <main className="flex-1 p-8">
        <Topbar />

        <h1 className="text-5xl font-bold mb-8">
          Learning Path
        </h1>

        <div className="bg-white rounded-3xl p-8 shadow-sm">

          <div className="space-y-6">

            <div className="flex items-center gap-4">
              <div className="w-6 h-6 rounded-full bg-green-500" />
              HTML & CSS
            </div>

            <div className="flex items-center gap-4">
              <div className="w-6 h-6 rounded-full bg-green-500" />
              JavaScript
            </div>

            <div className="flex items-center gap-4">
              <div className="w-6 h-6 rounded-full bg-indigo-600" />
              React.js
            </div>

            <div className="flex items-center gap-4">
              <div className="w-6 h-6 rounded-full bg-slate-300" />
              Next.js
            </div>

          </div>

        </div>

        <Vedabot />
      </main>
    </div>
  );
}