"use client";

import { useState } from "react";

import {
  Bot,
  X,
  Send,
} from "lucide-react";

export default function Vedabot() {

  const [open, setOpen] =
    useState(false);

  return (
    <>
      {/* FLOAT BUTTON */}

      <button
        onClick={() =>
          setOpen(!open)
        }
        className="fixed bottom-6 right-6 z-50 bg-blue-600 hover:bg-blue-700 text-white w-16 h-16 rounded-full shadow-2xl flex items-center justify-center transition-all duration-300"
      >
        {open ? (
          <X size={28} />
        ) : (
          <Bot size={28} />
        )}
      </button>

      {/* CHAT WINDOW */}

      {open && (
        <div className="fixed bottom-28 right-6 z-50 w-[380px] h-[600px] bg-white rounded-[32px] shadow-2xl border border-slate-200 flex flex-col overflow-hidden">

          {/* HEADER */}

          <div className="bg-blue-600 text-white p-5">

            <h2 className="text-2xl font-bold">
              Vedabot AI
            </h2>

            <p className="text-blue-100 text-sm mt-1">
              Academic Assistant
            </p>
          </div>

          {/* CHAT AREA */}

          <div className="flex-1 overflow-y-auto p-5 space-y-5 bg-slate-50">

            {/* BOT */}

            <div className="flex">

              <div className="bg-white border border-slate-200 px-5 py-4 rounded-3xl rounded-bl-md max-w-xs shadow-sm">
                Hello 👋
                <br />
                How can I help you today?
              </div>
            </div>

            {/* USER */}

            <div className="flex justify-end">

              <div className="bg-blue-600 text-white px-5 py-4 rounded-3xl rounded-br-md max-w-xs">
                Explain Quantum Mechanics.
              </div>
            </div>

            {/* BOT */}

            <div className="flex">

              <div className="bg-white border border-slate-200 px-5 py-4 rounded-3xl rounded-bl-md max-w-xs shadow-sm">
                Quantum mechanics studies microscopic particles and their probabilistic behavior.
              </div>
            </div>
          </div>

          {/* INPUT */}

          <div className="p-4 border-t bg-white">

            <div className="flex gap-3">

              <input
                type="text"
                placeholder="Ask Vedabot..."
                className="flex-1 border border-slate-200 rounded-2xl px-5 py-4 outline-none"
              />

              <button className="bg-blue-600 text-white w-14 rounded-2xl flex items-center justify-center hover:bg-blue-700 transition-all">

                <Send size={20} />

              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}