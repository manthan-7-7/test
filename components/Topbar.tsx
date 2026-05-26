"use client";

import Image from "next/image";

import {
  Bell,
} from "lucide-react";

export default function Topbar() {
  return (
    <div className="flex justify-between items-center mb-8">

      {/* LEFT */}

      <div>
        <h1 className="text-4xl font-bold text-slate-900">
          Welcome Back 👋
        </h1>

        <p className="text-slate-500 mt-2">
          Continue your learning journey.
        </p>
      </div>

      {/* RIGHT */}

      <div className="flex items-center gap-4">

        {/* NOTIFICATION */}

        <button className="relative bg-white w-14 h-14 rounded-2xl border border-slate-200 flex items-center justify-center shadow-sm hover:bg-slate-50 transition-all">

          <Bell size={22} />

          <div className="absolute top-3 right-3 w-2.5 h-2.5 bg-red-500 rounded-full" />

        </button>

        {/* PROFILE */}

        <button className="flex items-center gap-3 bg-white border border-slate-200 rounded-2xl px-4 py-2 shadow-sm hover:bg-slate-50 transition-all">

          <Image
            src="/profile.jpg"
            alt="Profile"
            width={42}
            height={42}
            className="rounded-full object-cover"
          />

          <div className="text-left">

            <h2 className="font-semibold text-slate-800">
              Alex Carter
            </h2>

            <p className="text-xs text-slate-500">
              Student
            </p>
          </div>
        </button>
      </div>
    </div>
  );
}