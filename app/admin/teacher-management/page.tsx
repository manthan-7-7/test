"use client";

import React, { useState, useEffect } from "react";
import { getTeachers, createTeacher } from "@/actions/auth";

export default function AdminTeacherManagement() {
  const [teachers, setTeachers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const loadTeachers = async () => {
    setLoading(true);
    try {
      const result = await getTeachers();
      if (result.data) {
        setTeachers(result.data);
      } else {
        console.error(result.error);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTeachers();
  }, []);

  const handleAddTeacher = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    const form = e.currentTarget;
    const formData = new FormData(form);

    const result = await createTeacher(formData);

    if (result.error) {
      setError(result.error);
    } else {
      setSuccess("Instructor registered successfully!");
      form.reset();
      // Wait a moment then close modal and refresh
      setTimeout(() => {
        setShowModal(false);
        setSuccess("");
        loadTeachers();
      }, 1000);
    }
  };

  return (
    <div className="space-y-12 relative">
      <section className="mb-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-outline-variant/20 pb-6">
          <div>
            <h2 className="text-3xl font-extrabold text-on-surface font-headline tracking-tight">
              Teacher Management
            </h2>
            <p className="text-on-surface-variant text-sm mt-1.5 opacity-80">
              Manage teacher platform rosters, classrooms assigned, and teaching subjects.
            </p>
          </div>
          
          <button
            onClick={() => {
              setError("");
              setSuccess("");
              setShowModal(true);
            }}
            className="bg-brand-blue hover:bg-brand-blue-hover text-white px-6 py-3.5 rounded-2xl font-bold flex items-center gap-2 shadow-lg shadow-brand-blue/15 transition-all text-sm transform active:scale-95 cursor-pointer"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 4v16m8-8H4" />
            </svg>
            Add New Teacher
          </button>
        </div>
      </section>

      {/* SUCCESS / ERROR INLINE ALERT */}
      {success && !showModal && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-semibold animate-fade-in">
          {success}
        </div>
      )}

      {/* TEACHERS DATA TABLE */}
      <div className="light-card rounded-[2.5rem] bg-white border border-outline-variant/20 shadow-xl overflow-hidden">
        <div className="p-8 border-b border-slate-50 flex justify-between items-center">
          <h3 className="font-headline text-base font-extrabold text-on-surface">Instructors Index</h3>
          <span className="text-xs font-bold text-slate-500">
            Total Registered: {loading ? "..." : teachers.length} Instructors
          </span>
        </div>
        
        {loading ? (
          <div className="p-12 flex flex-col items-center justify-center space-y-4">
            <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-brand-blue"></div>
            <p className="text-xs font-bold text-slate-400">Loading Instructor Directory...</p>
          </div>
        ) : teachers.length === 0 ? (
          <div className="p-16 flex flex-col items-center justify-center text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-400">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 14l9-5-9-5-9 5 9 5z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
              </svg>
            </div>
            <div className="space-y-1">
              <h4 className="text-lg font-extrabold text-slate-800">No teachers found</h4>
              <p className="text-xs text-slate-400 max-w-sm">
                Get started by creating accounts for teachers. They can log in to their portals using the credentials you configure.
              </p>
            </div>
            <button
              onClick={() => setShowModal(true)}
              className="bg-brand-blue/10 hover:bg-brand-blue/15 text-brand-blue px-6 py-2.5 rounded-xl font-bold transition-all text-xs"
            >
              Add Your First Teacher
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100 text-xs font-bold text-slate-500 uppercase">
                  <th className="p-6">Instructor Name</th>
                  <th className="p-6">Specialization Subject</th>
                  <th className="p-6">Platform Email</th>
                  <th className="p-6">Status</th>
                  <th className="p-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {teachers.map((item, idx) => (
                  <tr key={item.id || idx} className="border-b border-slate-100 text-xs font-semibold text-slate-700 hover:bg-slate-50/55 transition-colors">
                    <td className="p-6 font-bold text-on-surface">{item.full_name}</td>
                    <td className="p-6">Mathematics & Science</td>
                    <td className="p-6">{item.email}</td>
                    <td className="p-6">
                      <span className="bg-emerald-50 text-emerald-600 border border-emerald-100 px-2.5 py-1 rounded-md text-[10px] font-extrabold uppercase">
                        Active
                      </span>
                    </td>
                    <td className="p-6 text-right">
                      <button className="px-4 py-2 bg-slate-50 hover:bg-slate-100 rounded-xl font-bold border border-slate-200 transition-colors">
                        Edit Profile
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* POPUP MODAL DIALOG */}
      {showModal && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[999] flex items-center justify-center p-4 sm:p-8 animate-fade-in">
          <div className="bg-white rounded-[2rem] w-full max-w-lg overflow-hidden border border-slate-100 shadow-2xl relative animate-scale-up">
            
            {/* Modal Header */}
            <div className="p-6 sm:p-8 border-b border-slate-50 flex justify-between items-center">
              <div>
                <h3 className="text-xl font-extrabold text-slate-900">Add New Instructor</h3>
                <p className="text-xs text-slate-400 mt-1">Configure credentials and profile setup.</p>
              </div>
              <button
                onClick={() => setShowModal(false)}
                className="text-slate-400 hover:text-slate-600 p-1.5 hover:bg-slate-50 rounded-full transition-all"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Modal Body / Form */}
            <form onSubmit={handleAddTeacher} className="p-6 sm:p-8 space-y-5">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Full Name</label>
                <input
                  name="full_name"
                  placeholder="e.g. Dr. Elena Vance"
                  className="w-full rounded-2xl border border-slate-200 hover:border-slate-300 bg-slate-50/30 focus:bg-white p-3.5 text-sm outline-none focus:ring-2 focus:ring-brand-blue/10 focus:border-brand-blue transition-all"
                  required
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Platform Email</label>
                <input
                  name="email"
                  type="email"
                  placeholder="e.g. elena.vance@vedaleo.edu"
                  className="w-full rounded-2xl border border-slate-200 hover:border-slate-300 bg-slate-50/30 focus:bg-white p-3.5 text-sm outline-none focus:ring-2 focus:ring-brand-blue/10 focus:border-brand-blue transition-all"
                  required
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Access Password</label>
                <input
                  name="password"
                  type="password"
                  placeholder="Configured password for the teacher"
                  className="w-full rounded-2xl border border-slate-200 hover:border-slate-300 bg-slate-50/30 focus:bg-white p-3.5 text-sm outline-none focus:ring-2 focus:ring-brand-blue/10 focus:border-brand-blue transition-all"
                  required
                />
              </div>

              {/* Status Display Area */}
              {error && (
                <p className="text-red-500 text-xs font-bold px-1 animate-pulse">{error}</p>
              )}
              {success && (
                <p className="text-emerald-600 text-xs font-bold px-1 animate-pulse">{success}</p>
              )}

              {/* Action Buttons */}
              <div className="flex gap-4 pt-4 border-t border-slate-50">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="flex-1 rounded-2xl border border-slate-200 py-3.5 text-sm font-bold text-slate-500 hover:bg-slate-50 hover:text-slate-700 transition-all active:scale-[0.99]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 rounded-2xl bg-brand-blue hover:bg-brand-blue-hover text-white py-3.5 text-sm font-bold shadow-lg shadow-brand-blue/15 hover:shadow-brand-blue/25 transition-all active:scale-[0.99] flex items-center justify-center gap-2"
                >
                  Create Account
                </button>
              </div>
            </form>

          </div>
        </div>
      )}
    </div>
  );
}
