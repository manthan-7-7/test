"use client";

import React, { useRef, useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Script from "next/script";

function TeacherClassroomContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const classId = searchParams.get("classId") || "default";

  // State Management
  const [classTitle, setClassTitle] = useState("Veda Live Interactive Session");
  const [isWhiteboardShared, setIsWhiteboardShared] = useState(false);
  const [brushColor, setBrushColor] = useState("#008be5");
  const [brushSize, setBrushSize] = useState(5);
  const [tool, setTool] = useState("draw"); // draw, erase
  const [isDrawing, setIsDrawing] = useState(false);
  const [jitsiLoaded, setJitsiLoaded] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Initialize classroom parameters from localStorage
  useEffect(() => {
    const stored = localStorage.getItem("scheduledClasses");
    if (stored) {
      const classesList = JSON.parse(stored);
      const foundClass = classesList.find((cls: any) => cls.id === classId);
      if (foundClass) {
        setClassTitle(foundClass.title);
      } else {
        const userClasses = classesList.filter((cls: any) => cls.isUserScheduled);
        const idx = parseInt(classId);
        if (!isNaN(idx) && userClasses[idx]) {
          setClassTitle(userClasses[idx].title);
        } else if (!isNaN(idx) && classesList[idx]) {
          setClassTitle(classesList[idx].title);
        }
      }
    }

    // Set sharing state off by default on startup
    localStorage.setItem(`whiteboard_shared_${classId}`, "false");
    setIsWhiteboardShared(false);
  }, [classId]);

  // Jitsi External API initialization
  useEffect(() => {
    if (typeof window !== "undefined" && (window as any).JitsiMeetExternalAPI && classId) {
      const domain = "meet.jit.si";
      const options = {
        roomName: `VedaClassRoom_${classId}`,
        width: "100%",
        height: "100%",
        parentNode: document.getElementById("jitsi-container"),
        userInfo: {
          displayName: "Dr. Elena Vance (Instructor)"
        },
        configOverwrite: {
          startWithAudioMuted: false,
          startWithVideoMuted: false,
          prejoinPageEnabled: false
        },
        interfaceConfigOverwrite: {
          TILE_VIEW_MAX_COLUMNS: 2
        }
      };
      const api = new (window as any).JitsiMeetExternalAPI(domain, options);
      return () => api.dispose();
    }
  }, [jitsiLoaded, classId]);

  // Setup Canvas details
  useEffect(() => {
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
      }
      canvas.width = canvas.parentElement?.clientWidth || 450;
      canvas.height = 420;
    }
  }, [isWhiteboardShared]);

  // Drawing Actions
  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext("2d");
      if (ctx) {
        const rect = canvas.getBoundingClientRect();
        ctx.beginPath();
        ctx.moveTo(e.clientX - rect.left, e.clientY - rect.top);
        setIsDrawing(true);
      }
    }
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext("2d");
      if (ctx) {
        const rect = canvas.getBoundingClientRect();
        ctx.lineWidth = brushSize;
        ctx.strokeStyle = tool === "erase" ? "#ffffff" : brushColor;
        ctx.lineTo(e.clientX - rect.left, e.clientY - rect.top);
        ctx.stroke();
      }
    }
  };

  const stopDrawing = () => {
    if (isDrawing) {
      setIsDrawing(false);
      serializeCanvas();
    }
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        serializeCanvas();
      }
    }
  };

  // Write canvas state to localStorage under unique key to sync with student
  const serializeCanvas = () => {
    const canvas = canvasRef.current;
    if (canvas) {
      const dataURL = canvas.toDataURL();
      localStorage.setItem(`whiteboard_canvas_${classId}`, dataURL);
    }
  };

  // Toggling sharing whiteboard
  const toggleWhiteboardSharing = () => {
    const newState = !isWhiteboardShared;
    setIsWhiteboardShared(newState);
    localStorage.setItem(`whiteboard_shared_${classId}`, newState ? "true" : "false");
    
    // Trigger canvas serialization immediately on sharing
    setTimeout(() => {
      serializeCanvas();
    }, 100);
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Script for Jitsi meet External API wrapper */}
      <Script
        src="https://meet.jit.si/external_api.js"
        onLoad={() => setJitsiLoaded(true)}
      />

      {/* Header Panel */}
      <section className="border-b border-slate-100 pb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <button
            onClick={() => router.push("/teacher")}
            className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-150 flex items-center justify-center text-slate-500 hover:bg-slate-100 hover:text-primary transition-all shadow-sm shrink-0"
          >
            <span className="material-symbols-outlined text-[18px]">arrow_back</span>
          </button>
          <div>
            <span className="px-3 py-1 bg-red-50 text-red-600 text-[10px] font-extrabold uppercase rounded-md tracking-wider inline-flex items-center gap-1">
              <span className="w-1.5 h-1.5 bg-red-600 rounded-full animate-pulse"></span>
              LIVE CLASS IN SESSION
            </span>
            <h2 className="text-2xl font-extrabold text-on-surface font-headline mt-1 tracking-tight">
              {classTitle}
            </h2>
          </div>
        </div>

        <div className="flex gap-3">
          <button
            onClick={toggleWhiteboardSharing}
            className={`px-6 py-3 rounded-2xl text-xs font-bold transition-all shadow-md flex items-center gap-2 ${
              isWhiteboardShared
                ? "bg-emerald-600 text-white hover:bg-emerald-700"
                : "bg-primary text-on-primary hover:bg-primary/95"
            }`}
          >
            <span className="material-symbols-outlined text-[16px]">
              {isWhiteboardShared ? "co_present" : "draw"}
            </span>
            <span>{isWhiteboardShared ? "Whiteboard Shared" : "Share Whiteboard"}</span>
          </button>
        </div>
      </section>

      {/* Split Workspace */}
      <div className="grid grid-cols-12 gap-8 items-start">
        {/* Jitsi Meet Video Section */}
        <div className={`${isWhiteboardShared ? "col-span-12 lg:col-span-7" : "col-span-12"} transition-all duration-500`}>
          <div className="bg-slate-900 rounded-[2.5rem] overflow-hidden border border-slate-800 shadow-2xl relative min-h-[500px] h-[550px]">
            <div id="jitsi-container" className="w-full h-full" />
            
            {!jitsiLoaded && (
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-8 bg-slate-950 text-slate-400">
                <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mb-4" />
                <p className="text-xs font-bold uppercase tracking-widest text-slate-500 animate-pulse">
                  Establishing Video Feed...
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Real-time Whiteboard Canvas Pane */}
        {isWhiteboardShared && (
          <div className="col-span-12 lg:col-span-5 space-y-6 transition-all duration-500">
            <div className="light-card rounded-[2.5rem] bg-white border border-outline-variant/30 shadow-xl p-6 sm:p-8 space-y-6">
              <div className="flex items-center justify-between border-b border-slate-50 pb-4">
                <div>
                  <h3 className="font-headline text-sm font-extrabold text-on-surface">Interactive Whiteboard</h3>
                  <p className="text-[10px] text-on-surface-variant font-semibold mt-0.5">
                    Your strokes synchronize instantly to students.
                  </p>
                </div>
                <button
                  onClick={clearCanvas}
                  className="px-4 py-2 bg-red-50 text-red-600 hover:bg-red-100 text-[10px] font-extrabold rounded-xl border border-red-100 transition-colors flex items-center gap-1.5"
                >
                  <span className="material-symbols-outlined text-[14px]">delete</span>
                  <span>Clear Board</span>
                </button>
              </div>

              {/* Toolbar */}
              <div className="flex gap-2 p-1.5 bg-slate-50 border border-slate-100 rounded-2xl shadow-inner">
                <button
                  onClick={() => setTool("draw")}
                  className={`flex-1 py-2.5 rounded-xl text-[11px] font-bold transition-all flex items-center justify-center gap-2 ${
                    tool === "draw" ? "bg-white text-primary shadow-sm border border-slate-200" : "text-slate-500"
                  }`}
                >
                  <span className="material-symbols-outlined text-[14px]">edit</span>
                  <span>Draw</span>
                </button>
                <button
                  onClick={() => setTool("erase")}
                  className={`flex-1 py-2.5 rounded-xl text-[11px] font-bold transition-all flex items-center justify-center gap-2 ${
                    tool === "erase" ? "bg-white text-primary shadow-sm border border-slate-200" : "text-slate-500"
                  }`}
                >
                  <span className="material-symbols-outlined text-[14px]">ink_eraser</span>
                  <span>Erase</span>
                </button>
              </div>

              {/* Sizes and palette */}
              <div className="grid grid-cols-2 gap-6 border-t border-slate-50 pt-4">
                <div className="space-y-2">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Brush size</span>
                  <input
                    type="range"
                    min="2"
                    max="15"
                    value={brushSize}
                    onChange={(e) => setBrushSize(Number(e.target.value))}
                    className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-primary"
                  />
                </div>
                <div className="space-y-2">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Color palette</span>
                  <div className="flex flex-wrap gap-2">
                    {["#008be5", "#0d233a", "#10b981", "#ba1a1a", "#000000"].map((color) => (
                      <button
                        key={color}
                        onClick={() => {
                          setBrushColor(color);
                          setTool("draw");
                        }}
                        className={`w-6 h-6 rounded-lg transition-transform ${
                          brushColor === color && tool === "draw" ? "scale-110 ring-2 ring-primary" : ""
                        }`}
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* Drawing screen */}
              <div className="border border-slate-100 rounded-2xl overflow-hidden bg-slate-50">
                <canvas
                  ref={canvasRef}
                  onMouseDown={startDrawing}
                  onMouseMove={draw}
                  onMouseUp={stopDrawing}
                  onMouseLeave={stopDrawing}
                  className="bg-white w-full h-[320px] cursor-crosshair"
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function TeacherClassroom() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center p-8 bg-slate-950 text-slate-400">
        <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mb-4" />
        <p className="text-xs font-bold uppercase tracking-widest text-slate-500 animate-pulse">
          Loading classroom parameters...
        </p>
      </div>
    }>
      <TeacherClassroomContent />
    </Suspense>
  );
}
