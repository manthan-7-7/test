"use client";

import React, { useRef, useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Script from "next/script";

function StudentClassroomContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const classId = searchParams.get("classId") || "default";

  // State Management
  const [classTitle, setClassTitle] = useState("Veda Live Lecture Session");
  const [isWhiteboardShared, setIsWhiteboardShared] = useState(false);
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
        const idx = parseInt(classId);
        if (!isNaN(idx) && classesList[idx]) {
          setClassTitle(classesList[idx].title);
        }
      }
    }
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
          displayName: "Alex Mercer (Scholar)"
        },
        configOverwrite: {
          startWithAudioMuted: true,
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

  // Drawing the synchronized whiteboard image to the canvas
  const drawImageOnCanvas = (dataURL: string) => {
    const canvas = canvasRef.current;
    if (canvas && dataURL) {
      const ctx = canvas.getContext("2d");
      if (ctx) {
        const img = new Image();
        img.onload = () => {
          ctx.clearRect(0, 0, canvas.width, canvas.height);
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        };
        img.src = dataURL;
      }
    }
  };

  // Synchronize Whiteboard Sharing and Drawing States from localStorage
  useEffect(() => {
    const syncStates = () => {
      // 1. Sync Sharing State
      const shared = localStorage.getItem(`whiteboard_shared_${classId}`) === "true";
      setIsWhiteboardShared(shared);

      // 2. Sync Whiteboard Canvas if shared
      if (shared) {
        const dataURL = localStorage.getItem(`whiteboard_canvas_${classId}`);
        if (dataURL) {
          // Add a short delay to ensure canvas element exists and is rendered
          setTimeout(() => {
            const canvas = canvasRef.current;
            if (canvas) {
              canvas.width = canvas.parentElement?.clientWidth || 450;
              canvas.height = 320;
              drawImageOnCanvas(dataURL);
            }
          }, 150);
        }
      }
    };

    syncStates();

    // Listen to Storage Updates
    const handleStorage = (e: StorageEvent) => {
      if (e.key === `whiteboard_shared_${classId}`) {
        setIsWhiteboardShared(e.newValue === "true");
      }
      if (e.key === `whiteboard_canvas_${classId}` && e.newValue) {
        drawImageOnCanvas(e.newValue);
      }
    };
    window.addEventListener("storage", handleStorage);

    // Sync poller inside the same SPA session for rapid reactivity
    const interval = setInterval(() => {
      const shared = localStorage.getItem(`whiteboard_shared_${classId}`) === "true";
      if (shared !== isWhiteboardShared) {
        setIsWhiteboardShared(shared);
      }
      if (shared) {
        const dataURL = localStorage.getItem(`whiteboard_canvas_${classId}`);
        if (dataURL) {
          drawImageOnCanvas(dataURL);
        }
      }
    }, 1000);

    return () => {
      window.removeEventListener("storage", handleStorage);
      clearInterval(interval);
    };
  }, [classId, isWhiteboardShared]);

  // Adjust canvas width when sharing state triggers resize
  useEffect(() => {
    if (isWhiteboardShared) {
      setTimeout(() => {
        const canvas = canvasRef.current;
        if (canvas) {
          canvas.width = canvas.parentElement?.clientWidth || 450;
          canvas.height = 320;
          const dataURL = localStorage.getItem(`whiteboard_canvas_${classId}`);
          if (dataURL) {
            drawImageOnCanvas(dataURL);
          }
        }
      }, 200);
    }
  }, [isWhiteboardShared]);

  return (
    <div className="space-y-8 pb-12">
      {/* Script for Jitsi Meet External API */}
      <Script
        src="https://meet.jit.si/external_api.js"
        onLoad={() => setJitsiLoaded(true)}
      />

      {/* Header Panel */}
      <section className="border-b border-slate-100 pb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <button
            onClick={() => router.push("/student/live-classes")}
            className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-150 flex items-center justify-center text-slate-500 hover:bg-slate-100 hover:text-primary transition-all shadow-sm shrink-0"
          >
            <span className="material-symbols-outlined text-[18px]">arrow_back</span>
          </button>
          <div>
            <span className="px-3 py-1 bg-primary/10 text-primary text-[10px] font-extrabold uppercase rounded-md tracking-wider inline-flex items-center gap-1">
              <span className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse"></span>
              ONLINE CLASSROOM CONNECTED
            </span>
            <h2 className="text-2xl font-extrabold text-on-surface font-headline mt-1 tracking-tight">
              {classTitle}
            </h2>
          </div>
        </div>
      </section>

      {/* Split Classroom View */}
      <div className="grid grid-cols-12 gap-8 items-start">
        
        {/* Left Side: Video Feed */}
        <div className={`${isWhiteboardShared ? "col-span-12 lg:col-span-7" : "col-span-12"} transition-all duration-500`}>
          <div className="bg-slate-900 rounded-[2.5rem] overflow-hidden border border-slate-800 shadow-2xl relative min-h-[500px] h-[550px]">
            <div id="jitsi-container" className="w-full h-full" />
            
            {!jitsiLoaded && (
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-8 bg-slate-950 text-slate-400">
                <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mb-4" />
                <p className="text-xs font-bold uppercase tracking-widest text-slate-500 animate-pulse">
                  Establishing Video Connection...
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Right Side: Synchronized Teacher's Whiteboard (Only Visible When Shared) */}
        {isWhiteboardShared && (
          <div className="col-span-12 lg:col-span-5 space-y-6 transition-all duration-500">
            <div className="light-card rounded-[2.5rem] bg-white border border-outline-variant/30 shadow-xl p-6 sm:p-8 space-y-4 bg-gradient-to-br from-white to-slate-50/10 animate-fade-in">
              <div>
                <h3 className="font-headline text-sm font-extrabold text-on-surface">Teacher&apos;s Shared Whiteboard</h3>
                <p className="text-[10px] text-on-surface-variant font-semibold mt-0.5">
                  Real-time illustration feed. Drawing is disabled for scholars.
                </p>
              </div>

              {/* Drawing screen display */}
              <div className="border border-slate-100 rounded-2xl overflow-hidden bg-slate-50 relative">
                <canvas
                  ref={canvasRef}
                  className="bg-white w-full h-[320px] pointer-events-none"
                />
                
                {/* Visual Watermark */}
                <div className="absolute bottom-3 right-3 px-3 py-1.5 bg-slate-900/60 backdrop-blur-md rounded-full text-white text-[8px] font-extrabold tracking-widest uppercase flex items-center gap-1">
                  <span className="material-symbols-outlined text-[10px] text-primary">co_present</span>
                  <span>Live Feed</span>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

export default function StudentClassroom() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center p-8 bg-slate-950 text-slate-400">
        <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mb-4" />
        <p className="text-xs font-bold uppercase tracking-widest text-slate-500 animate-pulse">
          Loading student portal live feed...
        </p>
      </div>
    }>
      <StudentClassroomContent />
    </Suspense>
  );
}
