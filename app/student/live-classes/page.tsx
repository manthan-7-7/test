import Sidebar from "@/components/Sidebar";
import Topbar from "@/components/Topbar";
import Vedabot from "@/components/Vedabot";

export default function LiveClassesPage() {
  return (
    <div className="flex min-h-screen bg-[#f8f9ff]">
      <Sidebar />

      <main className="flex-1 p-8">
        <Topbar />

        <h1 className="text-5xl font-bold mb-8">
          Live Classes
        </h1>

        <div className="bg-white rounded-3xl overflow-hidden shadow-sm">

          <div className="h-[500px] bg-slate-900 flex items-center justify-center text-white text-3xl font-bold">
            Live Classroom
          </div>

          <div className="p-8">

            <span className="bg-green-100 text-green-700 px-4 py-2 rounded-full">
              LIVE NOW
            </span>

            <h2 className="text-3xl font-bold mt-5">
              Advanced Cyber Security
            </h2>

            <p className="text-slate-500 mt-3">
              Learn ethical hacking and penetration testing.
            </p>

            <button className="mt-6 bg-indigo-600 text-white px-6 py-3 rounded-2xl">
              Join Class
            </button>

          </div>
        </div>

        <Vedabot />
      </main>
    </div>
  );
}