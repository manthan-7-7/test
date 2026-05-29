"use client";

import React, { useRef, useState, useEffect } from "react";

export default function TeacherWhiteboard() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [brushColor, setBrushColor] = useState("#4648d4");
  const [brushSize, setBrushSize] = useState(5);
  const [tool, setTool] = useState("draw"); // draw, erase

  useEffect(() => {
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
      }
      
      // Handle resizing cleanly
      canvas.width = canvas.parentElement?.clientWidth || 800;
      canvas.height = 500;
    }
  }, []);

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
    setIsDrawing(false);
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    }
  };

  const downloadCanvas = () => {
    const canvas = canvasRef.current;
    if (canvas) {
      const link = document.createElement("a");
      link.download = "whiteboard-lecture.png";
      link.href = canvas.toDataURL();
      link.click();
    }
  };

  return (
    <div className="space-y-12">
      {/* Header and Toolbar Panel */}
      <section className="mb-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-outline-variant/20 pb-6">
          <div>
            <h2 className="text-3xl font-extrabold text-on-surface font-headline tracking-tight">
              Vector Lecture Whiteboard
            </h2>
            <p className="text-on-surface-variant text-sm mt-1.5 opacity-80">
              Draw and explain complex curriculum concepts to students in real-time.
            </p>
          </div>
          
          <div className="flex gap-2">
            <button
              onClick={downloadCanvas}
              className="px-6 py-2.5 bg-primary hover:bg-primary/95 text-on-primary font-bold rounded-xl text-xs flex items-center gap-2 shadow-md"
            >
              <span className="material-symbols-outlined text-[16px]">download</span>
              <span>Save Board</span>
            </button>
            <button
              onClick={clearCanvas}
              className="px-6 py-2.5 bg-error/5 hover:bg-error/10 text-error font-bold rounded-xl border border-error/10 text-xs flex items-center gap-2"
            >
              <span className="material-symbols-outlined text-[16px]">delete</span>
              <span>Clear Board</span>
            </button>
          </div>
        </div>
      </section>

      {/* Main Whiteboard Workspace Grid */}
      <div className="grid grid-cols-12 gap-8">
        
        {/* Left Toolbar panel */}
        <div className="col-span-12 xl:col-span-3 space-y-8">
          <div className="glass-card rounded-[2.5rem] p-8 space-y-8">
            <h3 className="text-sm font-extrabold text-on-surface uppercase tracking-wider">Drawing Tools</h3>
            
            {/* Draw / Erase selectors */}
            <div className="flex gap-2 p-1.5 bg-slate-50 border border-slate-100 rounded-2xl shadow-inner">
              <button
                onClick={() => setTool("draw")}
                className={`flex-1 py-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 ${
                  tool === "draw" ? "bg-white text-primary shadow-sm border border-slate-200" : "text-slate-500"
                }`}
              >
                <span className="material-symbols-outlined text-[16px]">edit</span>
                <span>Draw</span>
              </button>
              <button
                onClick={() => setTool("erase")}
                className={`flex-1 py-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 ${
                  tool === "erase" ? "bg-white text-primary shadow-sm border border-slate-200" : "text-slate-500"
                }`}
              >
                <span className="material-symbols-outlined text-[16px]">ink_eraser</span>
                <span>Erase</span>
              </button>
            </div>

            {/* Brush sizes */}
            <div className="space-y-3">
              <div className="flex justify-between text-xs font-bold text-on-surface-variant">
                <span>Brush Size</span>
                <span>{brushSize}px</span>
              </div>
              <input
                type="range"
                min="1"
                max="25"
                value={brushSize}
                onChange={(e) => setBrushSize(Number(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-primary"
              />
            </div>

            {/* Brush colors */}
            <div className="space-y-4">
              <span className="text-xs font-bold text-on-surface-variant block">Color Palette</span>
              <div className="grid grid-cols-5 gap-3">
                {["#4648d4", "#8127cf", "#10b981", "#ba1a1a", "#ef4444", "#f59e0b", "#3b82f6", "#14b8a6", "#ec4899", "#000000"].map((color) => (
                  <button
                    key={color}
                    onClick={() => {
                      setBrushColor(color);
                      setTool("draw");
                    }}
                    className={`w-9 h-9 rounded-xl border-2 transition-all ${
                      brushColor === color && tool === "draw"
                        ? "border-primary scale-110 shadow-sm"
                        : "border-transparent"
                    }`}
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right whiteboard canvas drawing screen */}
        <div className="col-span-12 xl:col-span-9">
          <div className="light-card rounded-[2.5rem] bg-white border border-outline-variant/20 shadow-xl overflow-hidden p-6">
            <canvas
              ref={canvasRef}
              onMouseDown={startDrawing}
              onMouseMove={draw}
              onMouseUp={stopDrawing}
              onMouseLeave={stopDrawing}
              className="bg-white rounded-2xl w-full h-[500px] cursor-crosshair border border-slate-100"
            />
          </div>
        </div>

      </div>
    </div>
  );
}
