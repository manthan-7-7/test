import Sidebar from "@/components/Sidebar";
import Topbar from "@/components/Topbar";
import Vedabot from "@/components/Vedabot";

export default function SettingsPage() {
  return (
    <div className="flex min-h-screen bg-[#f8f9ff]">
      <Sidebar />

      <main className="flex-1 p-8">
        <Topbar />

        <h1 className="text-5xl font-bold mb-8">
          Settings
        </h1>

        <div className="bg-white rounded-3xl p-8 shadow-sm max-w-3xl">

          <div className="space-y-6">

            <input
              placeholder="Full Name"
              className="w-full border rounded-2xl p-4"
            />

            <input
              placeholder="Email"
              className="w-full border rounded-2xl p-4"
            />

            <input
              placeholder="Phone Number"
              className="w-full border rounded-2xl p-4"
            />

            <button className="bg-indigo-600 text-white px-6 py-3 rounded-2xl">
              Save Changes
            </button>

          </div>

        </div>

        <Vedabot />
      </main>
    </div>
  );
}