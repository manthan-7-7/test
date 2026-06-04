"use client";

import React, { useRef, useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Script from "next/script";
import { io, Socket } from "socket.io-client";

function StudentRoomContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const roomCode = searchParams.get("code") || "default";

  // State Management
  const [viewMode, setViewMode] = useState<"video" | "whiteboard">("video");
  const [isStudentEditable, setIsStudentEditable] = useState(false);
  const [brushColor, setBrushColor] = useState("#008be5");
  const [brushSize, setBrushSize] = useState(5);
  const [tool, setTool] = useState<"draw" | "erase" | "rectangle" | "circle" | "line" | "text">("draw");
  const [isDrawing, setIsDrawing] = useState(false);
  const [jitsiLoaded, setJitsiLoaded] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const socketRef = useRef<Socket | null>(null);
  const startPosRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const canvasStateRef = useRef<ImageData | null>(null);

  // Close tab to leave meeting
  const leaveMeeting = () => {
    if (confirm("Are you sure you want to leave this session?")) {
      window.close();
      router.push("/student/meeting");
    }
  };

  // Toggle true browser fullscreen
  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().then(() => {
        setIsFullscreen(true);
      }).catch(err => {
        console.error(`Error attempting to enable fullscreen: ${err.message}`);
      });
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  // Listen to fullscreen changes
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener("fullscreenchange", handleFullscreenChange);
    return () => document.removeEventListener("fullscreenchange", handleFullscreenChange);
  }, []);

  // Jitsi External API initialization
  useEffect(() => {
    if (typeof window !== "undefined" && (window as any).JitsiMeetExternalAPI && roomCode) {
      const domain = "meet.jit.si";
      const options = {
        roomName: `VedaMeet_${roomCode}`,
        width: "100%",
        height: "100%",
        parentNode: document.getElementById("jitsi-room-container"),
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
  }, [jitsiLoaded, roomCode]);

  // Setup Canvas details and Socket connection
  useEffect(() => {
    const handleResize = () => {
      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext("2d");
        if (ctx) {
          ctx.lineCap = "round";
          ctx.lineJoin = "round";
        }
        const temp = canvas.toDataURL();
        canvas.width = canvas.parentElement?.clientWidth || 450;
        canvas.height = canvas.parentElement?.clientHeight || 420;
        
        const img = new Image();
        img.onload = () => {
          ctx?.drawImage(img, 0, 0, canvas.width, canvas.height);
        };
        img.src = temp;
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    // Initialize Socket.IO connection
    const socket = io("http://localhost:3001", { autoConnect: false });
    socketRef.current = socket;
    socket.connect();

    socket.on("connect", () => {
      socket.emit("join-room", roomCode);
    });

    socket.on("canvas-update", (dataURL: string) => {
      drawImageOnCanvas(dataURL);
    });

    socket.on("editable-update", (editable: boolean) => {
      setIsStudentEditable(editable);
    });

    return () => {
      window.removeEventListener("resize", handleResize);
      socket.disconnect();
    };
  }, [roomCode]);

  // Trigger canvas sync when viewMode changes to redimension canvas correctly
  useEffect(() => {
    setTimeout(() => {
      const canvas = canvasRef.current;
      if (canvas) {
        canvas.width = canvas.parentElement?.clientWidth || 450;
        canvas.height = canvas.parentElement?.clientHeight || 420;
        const saved = localStorage.getItem(`whiteboard_canvas_${roomCode}`);
        if (saved) {
          drawImageOnCanvas(saved);
        }
      }
    }, 200);
  }, [viewMode]);

  // Draw image helper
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

  // Synchronize whiteboard states from localStorage (Event Fallback)
  useEffect(() => {
    if (!roomCode) return;

    const syncStates = () => {
      const editable = localStorage.getItem(`whiteboard_editable_${roomCode}`) === "true";
      if (editable !== isStudentEditable) {
        setIsStudentEditable(editable);
      }
      const dataURL = localStorage.getItem(`whiteboard_canvas_${roomCode}`);
      if (dataURL && !isDrawing) {
        drawImageOnCanvas(dataURL);
      }
    };

    syncStates();

    const handleStorage = (e: StorageEvent) => {
      if (e.key === `whiteboard_editable_${roomCode}`) {
        setIsStudentEditable(e.newValue === "true");
      }
      if (e.key === `whiteboard_canvas_${roomCode}` && e.newValue && !isDrawing) {
        drawImageOnCanvas(e.newValue);
      }
    };
    window.addEventListener("storage", handleStorage);

    const interval = setInterval(() => {
      const editable = localStorage.getItem(`whiteboard_editable_${roomCode}`) === "true";
      if (editable !== isStudentEditable) {
        setIsStudentEditable(editable);
      }
      if (!isDrawing) {
        const dataURL = localStorage.getItem(`whiteboard_canvas_${roomCode}`);
        if (dataURL) {
          drawImageOnCanvas(dataURL);
        }
      }
    }, 1000);

    return () => {
      window.removeEventListener("storage", handleStorage);
      clearInterval(interval);
    };
  }, [roomCode, isStudentEditable, isDrawing]);

  // Drawing Actions (Only available if student has draw permission)
  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isStudentEditable) return;
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext("2d");
      if (ctx) {
        const rect = canvas.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        if (tool === "text") {
          const text = prompt("Enter text to add to the whiteboard:");
          if (text) {
            ctx.font = `${brushSize * 3}px sans-serif`;
            ctx.fillStyle = brushColor;
            ctx.fillText(text, x, y);
            serializeCanvas();
          }
          return;
        }

        ctx.beginPath();
        ctx.moveTo(x, y);
        startPosRef.current = { x, y };
        canvasStateRef.current = ctx.getImageData(0, 0, canvas.width, canvas.height);
        setIsDrawing(true);
      }
    }
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawing || !isStudentEditable) return;
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext("2d");
      if (ctx) {
        const rect = canvas.getBoundingClientRect();
        const currentX = e.clientX - rect.left;
        const currentY = e.clientY - rect.top;
        const startX = startPosRef.current.x;
        const startY = startPosRef.current.y;

        ctx.lineWidth = brushSize;
        ctx.strokeStyle = tool === "erase" ? "#ffffff" : brushColor;
        ctx.fillStyle = tool === "erase" ? "#ffffff" : brushColor;

        if (tool === "draw" || tool === "erase") {
          ctx.lineTo(currentX, currentY);
          ctx.stroke();
        } else if (tool === "rectangle") {
          if (canvasStateRef.current) {
            ctx.putImageData(canvasStateRef.current, 0, 0);
          }
          ctx.beginPath();
          ctx.rect(startX, startY, currentX - startX, currentY - startY);
          ctx.stroke();
        } else if (tool === "circle") {
          if (canvasStateRef.current) {
            ctx.putImageData(canvasStateRef.current, 0, 0);
          }
          ctx.beginPath();
          const radius = Math.sqrt(Math.pow(currentX - startX, 2) + Math.pow(currentY - startY, 2));
          ctx.arc(startX, startY, radius, 0, 2 * Math.PI);
          ctx.stroke();
        } else if (tool === "line") {
          if (canvasStateRef.current) {
            ctx.putImageData(canvasStateRef.current, 0, 0);
          }
          ctx.beginPath();
          ctx.moveTo(startX, startY);
          ctx.lineTo(currentX, currentY);
          ctx.stroke();
        }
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
    if (!isStudentEditable) return;
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        serializeCanvas();
      }
    }
  };

  const serializeCanvas = () => {
    const canvas = canvasRef.current;
    if (canvas) {
      const dataURL = canvas.toDataURL();
      localStorage.setItem(`whiteboard_canvas_${roomCode}`, dataURL);
      
      // Emit socket event if connected
      if (socketRef.current?.connected) {
        socketRef.current.emit("canvas-change", { roomCode, dataURL });
      }
    }
  };

  // Export board as image
  const exportBoard = () => {
    const canvas = canvasRef.current;
    if (canvas) {
      const dataURL = canvas.toDataURL("image/png");
      const link = document.createElement("a");
      link.download = `whiteboard-${roomCode}.png`;
      link.href = dataURL;
      link.click();
    }
  };

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-slate-950 text-white font-sans">
      <Script
        src="https://meet.jit.si/external_api.js"
        onLoad={() => setJitsiLoaded(true)}
      />

      {/* Top Header Controls */}
      <header className="h-[80px] bg-slate-900 border-b border-slate-800 px-6 flex items-center justify-between z-10 shrink-0">
        <div className="flex items-center gap-4">
          <button
            onClick={leaveMeeting}
            className="w-10 h-10 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-350 hover:bg-slate-700 hover:text-white transition-all shadow-md shrink-0 cursor-pointer"
            title="Leave Meeting"
          >
            <span className="material-symbols-outlined text-[18px]">close</span>
          </button>
          <div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span className="text-[10px] font-extrabold uppercase text-slate-400 tracking-wider">
                Scholar Portal
              </span>
            </div>
            <h2 className="text-sm font-extrabold tracking-tight font-headline">
              Connected Code: <span className="text-primary font-mono">{roomCode}</span>
            </h2>
          </div>
        </div>

        {/* View Mode Switching controls requested by user */}
        <div className="flex bg-slate-950 p-1 rounded-2xl border border-slate-800 shrink-0">
          <button
            onClick={() => setViewMode("video")}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
              viewMode === "video"
                ? "bg-primary text-white shadow"
                : "text-slate-400 hover:text-white"
            }`}
          >
            <span className="material-symbols-outlined text-[16px]">videocam</span>
            <span>Meeting Video</span>
          </button>
          <button
            onClick={() => setViewMode("whiteboard")}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
              viewMode === "whiteboard"
                ? "bg-primary text-white shadow"
                : "text-slate-400 hover:text-white"
            }`}
          >
            <span className="material-symbols-outlined text-[16px]">draw</span>
            <span>Whiteboard</span>
          </button>
        </div>

        {/* Meeting Controls Bar */}
        <div className="flex items-center gap-3">
          {/* Status Label */}
          <span className={`px-3 py-1.5 text-[10px] font-extrabold uppercase rounded-lg border ${
            isStudentEditable 
              ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" 
              : "bg-slate-800 text-slate-400 border-slate-700"
          }`}>
            {isStudentEditable ? "Collab Active" : "View-only"}
          </span>

          {/* Fullscreen Trigger */}
          <button
            onClick={toggleFullscreen}
            className="w-10 h-10 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-250 hover:bg-slate-700 hover:text-white transition-all shadow-md shrink-0 cursor-pointer"
            title={isFullscreen ? "Exit Fullscreen" : "Enter Fullscreen"}
          >
            <span className="material-symbols-outlined text-[20px]">
              {isFullscreen ? "fullscreen_exit" : "fullscreen"}
            </span>
          </button>

          {/* Leave Session */}
          <button
            onClick={leaveMeeting}
            className="px-4 py-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white text-xs font-bold rounded-xl transition-all shadow-sm flex items-center gap-1.5 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[16px]">logout</span>
            <span>Leave</span>
          </button>
        </div>
      </header>

      {/* Main Workspace */}
      <main className="flex-1 flex overflow-hidden">
        {/* Jitsi Video Section */}
        <div
          className="h-full bg-slate-950 border-r border-slate-900 relative transition-all duration-300"
          style={{
            width: viewMode === "video" ? "100%" : "0%",
            display: viewMode === "whiteboard" ? "none" : "block",
          }}
        >
          <div id="jitsi-room-container" className="w-full h-full" />
          
          {!jitsiLoaded && (
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-8 bg-slate-950 text-slate-400">
              <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mb-4" />
              <p className="text-xs font-bold uppercase tracking-widest text-slate-500 animate-pulse">
                Establishing video stream...
              </p>
            </div>
          )}
        </div>

        {/* Shared Whiteboard Pane */}
        <div
          className="h-full bg-slate-900 flex flex-col overflow-hidden transition-all duration-300"
          style={{
            width: viewMode === "whiteboard" ? "100%" : "0%",
            display: viewMode === "video" ? "none" : "flex",
          }}
        >
          {/* Whiteboard Controls Sub-bar (Only displays if editable) */}
          {isStudentEditable ? (
            <div className="p-4 border-b border-slate-800 flex flex-wrap items-center justify-between gap-4 bg-slate-900/50 shrink-0 animate-fade-in">
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => setTool("draw")}
                  className={`px-3.5 py-2 rounded-xl text-[11px] font-bold transition-all flex items-center gap-1.5 border ${
                    tool === "draw"
                      ? "bg-primary border-primary text-white shadow-md shadow-primary/20"
                      : "bg-slate-800 border-slate-700 text-slate-400 hover:text-white"
                  }`}
                >
                  <span className="material-symbols-outlined text-[14px]">edit</span>
                  <span>Draw</span>
                </button>
                <button
                  onClick={() => setTool("erase")}
                  className={`px-3.5 py-2 rounded-xl text-[11px] font-bold transition-all flex items-center gap-1.5 border ${
                    tool === "erase"
                      ? "bg-primary border-primary text-white shadow-md shadow-primary/20"
                      : "bg-slate-800 border-slate-700 text-slate-400 hover:text-white"
                  }`}
                >
                  <span className="material-symbols-outlined text-[14px]">ink_eraser</span>
                  <span>Erase</span>
                </button>
                <button
                  onClick={() => setTool("rectangle")}
                  className={`px-3.5 py-2 rounded-xl text-[11px] font-bold transition-all flex items-center gap-1.5 border ${
                    tool === "rectangle"
                      ? "bg-primary border-primary text-white shadow-md shadow-primary/20"
                      : "bg-slate-800 border-slate-700 text-slate-400 hover:text-white"
                  }`}
                >
                  <span className="material-symbols-outlined text-[14px]">crop_square</span>
                  <span>Rectangle</span>
                </button>
                <button
                  onClick={() => setTool("circle")}
                  className={`px-3.5 py-2 rounded-xl text-[11px] font-bold transition-all flex items-center gap-1.5 border ${
                    tool === "circle"
                      ? "bg-primary border-primary text-white shadow-md shadow-primary/20"
                      : "bg-slate-800 border-slate-700 text-slate-400 hover:text-white"
                  }`}
                >
                  <span className="material-symbols-outlined text-[14px]">circle</span>
                  <span>Circle</span>
                </button>
                <button
                  onClick={() => setTool("line")}
                  className={`px-3.5 py-2 rounded-xl text-[11px] font-bold transition-all flex items-center gap-1.5 border ${
                    tool === "line"
                      ? "bg-primary border-primary text-white shadow-md shadow-primary/20"
                      : "bg-slate-800 border-slate-700 text-slate-400 hover:text-white"
                  }`}
                >
                  <span className="material-symbols-outlined text-[14px]">horizontal_rule</span>
                  <span>Line</span>
                </button>
                <button
                  onClick={() => setTool("text")}
                  className={`px-3.5 py-2 rounded-xl text-[11px] font-bold transition-all flex items-center gap-1.5 border ${
                    tool === "text"
                      ? "bg-primary border-primary text-white shadow-md shadow-primary/20"
                      : "bg-slate-800 border-slate-700 text-slate-400 hover:text-white"
                  }`}
                >
                  <span className="material-symbols-outlined text-[14px]">title</span>
                  <span>Text</span>
                </button>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={exportBoard}
                  className="px-3.5 py-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 text-[10px] font-extrabold rounded-xl transition-all flex items-center gap-1.5 cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[14px]">download</span>
                  <span>Export</span>
                </button>
                <button
                  onClick={clearCanvas}
                  className="px-3.5 py-2 bg-red-650 hover:bg-red-750 text-white text-[10px] font-extrabold rounded-xl border border-red-700/50 transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[14px]">delete</span>
                  <span>Clear</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="p-4 border-b border-slate-800 flex items-center justify-between bg-slate-900/50 shrink-0">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-amber-500 text-[18px]">lock</span>
                <span className="text-[11px] font-bold text-slate-400">
                  Drawing board controls are locked by host.
                </span>
              </div>
              <button
                onClick={exportBoard}
                className="px-3.5 py-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 text-[10px] font-extrabold rounded-xl transition-all flex items-center gap-1.5 cursor-pointer"
              >
                <span className="material-symbols-outlined text-[14px]">download</span>
                <span>Export</span>
              </button>
            </div>
          )}

          {/* Sizing & Colors */}
          {isStudentEditable && (
            <div className="px-5 py-3 bg-slate-900/30 border-b border-slate-800 flex flex-wrap items-center justify-between gap-6 shrink-0 animate-fade-in">
              <div className="flex-1 flex items-center gap-3 min-w-[150px]">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider shrink-0">Size:</span>
                <input
                  type="range"
                  min="2"
                  max="15"
                  value={brushSize}
                  onChange={(e) => setBrushSize(Number(e.target.value))}
                  className="w-full h-1 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-primary"
                />
              </div>
              
              <div className="flex items-center gap-2 shrink-0">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Palette:</span>
                <div className="flex gap-1.5">
                  {["#008be5", "#10b981", "#ba1a1a", "#ffffff", "#000000"].map((color) => (
                    <button
                      key={color}
                      onClick={() => {
                        setBrushColor(color);
                        if (tool === "erase") setTool("draw");
                      }}
                      className={`w-5.5 h-5.5 rounded-md transition-transform border border-slate-750 ${
                        brushColor === color && tool !== "erase" ? "scale-115 ring-2 ring-primary" : "hover:scale-105"
                      }`}
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Whiteboard Drawing area */}
          <div className="flex-1 bg-slate-950 p-4 overflow-hidden flex items-center justify-center">
            <div className="w-full h-full rounded-2xl overflow-hidden border border-slate-800 bg-white relative">
              <canvas
                ref={canvasRef}
                onMouseDown={startDrawing}
                onMouseMove={draw}
                onMouseUp={stopDrawing}
                onMouseLeave={stopDrawing}
                className={`bg-white w-full h-full ${isStudentEditable ? "cursor-crosshair" : "pointer-events-none"}`}
              />
              
              {!isStudentEditable && (
                <div className="absolute bottom-3 right-3 px-3 py-1.5 bg-slate-900/60 backdrop-blur-md rounded-full text-white text-[8px] font-extrabold tracking-widest uppercase flex items-center gap-1.5 pointer-events-none">
                  <span className="material-symbols-outlined text-[10px] text-primary">co_present</span>
                  <span>Live Presenter Feed</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default function StudentRoom() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center p-8 bg-slate-950 text-slate-400">
        <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mb-4" />
        <p className="text-xs font-bold uppercase tracking-widest text-slate-500 animate-pulse">
          Launching collaboration room...
        </p>
      </div>
    }>
      <StudentRoomContent />
    </Suspense>
  );
}
