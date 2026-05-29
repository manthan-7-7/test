"use client";

import React, { useState } from "react";

export default function TeacherStudyMaterials() {
  const [success, setSuccess] = useState("");
  const resources = [
    { name: "Lattice_diffraction_problems.pdf", size: "3.2 MB", type: "PDF Document", class: "Quantum Physics Labs" },
    { name: "Syllabus_Physics301_revised.docx", size: "640 KB", type: "Word Document", class: "Quantum Physics Labs" },
    { name: "Neural_network_architectures_guide.pptx", size: "8.5 MB", type: "PowerPoint", class: "Neural Networks" },
    { name: "SaaS_UX_Framework_CheatSheet.pdf", size: "1.4 MB", type: "PDF Document", class: "UX/UI Mastery" }
  ];

  const handleUpload = (e: React.FormEvent) => {
    e.preventDefault();
    setSuccess("Study material resource uploaded successfully!");
    setTimeout(() => setSuccess(""), 3000);
  };

  return (
    <div className="space-y-12">
      <section className="mb-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-outline-variant/20 pb-6">
          <div>
            <h2 className="text-3xl font-extrabold text-on-surface font-headline tracking-tight">
              Study Materials Resource Manager
            </h2>
            <p className="text-on-surface-variant text-sm mt-1.5 opacity-80">
              Upload, organize, and publish course notes, files, and templates for students.
            </p>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-12 gap-8">
        
        {/* Left Column: Upload material form */}
        <div className="col-span-12 xl:col-span-4">
          <div className="glass-card rounded-[2.5rem] p-8 space-y-6">
            <h3 className="text-sm font-extrabold text-on-surface uppercase tracking-wider">Upload Resource</h3>
            <form onSubmit={handleUpload} className="space-y-4">
              <div className="space-y-2">
                <label className="text-xs font-bold text-on-surface-variant">Resource Title</label>
                <input
                  type="text"
                  placeholder="e.g., Advanced Quantum Notes"
                  className="w-full border border-slate-200 hover:border-slate-300 rounded-2xl p-4 text-xs font-semibold bg-white"
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-on-surface-variant">Associate Class</label>
                <select className="w-full border border-slate-200 hover:border-slate-300 rounded-2xl p-4 text-xs font-semibold bg-white outline-none">
                  <option>Quantum Physics Labs</option>
                  <option>Neural Networks</option>
                  <option>UX/UI Mastery</option>
                </select>
              </div>
              
              <div className="border-2 border-dashed border-slate-200 rounded-2xl p-8 text-center bg-slate-50/50 hover:bg-slate-50 hover:border-primary/45 cursor-pointer transition-all">
                <span className="material-symbols-outlined text-slate-400 text-[32px] mb-2">upload_file</span>
                <p className="text-xs font-bold text-slate-500">Drag files here or click to browse</p>
                <p className="text-[9px] text-slate-400 mt-1 font-semibold">Max file size: 50MB</p>
              </div>

              {success && (
                <p className="text-green-600 text-xs font-bold">{success}</p>
              )}

              <button className="w-full py-4 bg-primary text-on-primary font-bold rounded-2xl text-xs hover:brightness-105 transition-all shadow-md shadow-primary/10">
                Publish to Students
              </button>
            </form>
          </div>
        </div>

        {/* Right Column: Resource database */}
        <div className="col-span-12 xl:col-span-8">
          <div className="light-card rounded-[2.5rem] bg-white border border-outline-variant/20 shadow-xl p-8 space-y-6">
            <h3 className="font-headline text-base font-extrabold text-on-surface">Resource Index</h3>
            
            <div className="space-y-4">
              {resources.map((res, idx) => (
                <div key={idx} className="p-5 rounded-2xl border border-slate-100 flex flex-wrap items-center justify-between gap-4 hover:shadow-md transition-shadow">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-[20px]">description</span>
                    </div>
                    <div>
                      <h4 className="font-bold text-sm text-on-surface">{res.name}</h4>
                      <p className="text-[10px] text-on-surface-variant font-medium mt-0.5 opacity-70">
                        {res.size} • {res.type}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4">
                    <span className="text-[10px] font-extrabold uppercase text-secondary bg-secondary/10 px-2.5 py-1 rounded-md">
                      {res.class}
                    </span>
                    <button className="p-2 hover:bg-slate-50 rounded-lg text-primary">
                      <span className="material-symbols-outlined text-[18px]">delete</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
