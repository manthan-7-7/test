import Sidebar from "@/components/Sidebar";

import Topbar from "@/components/Topbar";

import Vedabot from "@/components/Vedabot";

export default function LiveClassesPage() {
  return (
    <div className="flex bg-slate-50 min-h-screen">

      <Sidebar />

      <main className="flex-1 p-8">

        {/* TOPBAR */}
        <Topbar />

        <h1 className="text-4xl font-bold mb-8">
          Live Classes
        </h1>

        <div className="bg-black rounded-[32px] overflow-hidden relative h-[650px]">

          <img
            src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3"
            className="absolute inset-0 w-full h-full object-cover opacity-70"
          />

          <div className="absolute inset-0 p-10 flex flex-col justify-end text-white">

            <span className="bg-green-500 px-5 py-2 rounded-xl w-fit font-semibold">
              LIVE NOW
            </span>

            <h2 className="text-5xl font-bold mt-6">
              Advanced Quantum Mechanics
            </h2>

            <p className="text-lg text-slate-200 mt-4 max-w-2xl">
              Explore quantum theory and particle behavior with interactive live sessions.
            </p>

            <button className="mt-8 bg-blue-600 px-8 py-4 rounded-2xl text-xl font-semibold w-fit">
              Join Session
            </button>
          </div>
        </div>
      </main>

      {/* FLOATING AI */}
      <Vedabot />

    </div>
  );
}