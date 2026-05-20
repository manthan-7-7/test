"use client";

import { useState } from "react";
import { createTeacher } from "@/actions/auth";

export default function AdminDashboard() {
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  return (
    <main className="min-h-screen bg-[#f5f5f5] p-4 sm:p-6 lg:p-10">

      {/* HEADER */}
      <div className="mb-8">
        <h1 className="text-3xl sm:text-4xl font-bold">
          Admin Dashboard
        </h1>

        <p className="text-gray-500 mt-2">
          Manage teachers and platform access
        </p>
      </div>

      {/* GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* CREATE TEACHER */}
        <div className="bg-white border rounded-3xl p-5 sm:p-8">

          <h2 className="text-2xl font-semibold mb-6">
            Create Teacher
          </h2>

          <form
            onSubmit={async (e) => {
              e.preventDefault();

              const form = e.currentTarget;

              const formData = new FormData(form);

              setError("");
              setSuccess("");

              const result = await createTeacher(formData);

              if (result?.error) {
                setError(result.error);
                return;
              }

              setSuccess("Teacher created successfully");

              form.reset();
            }}
            className="space-y-4"
          >
            <input
              name="full_name"
              placeholder="Teacher Full Name"
              className="w-full border rounded-2xl p-3"
              required
            />

            <input
              name="teacher_subject"
              placeholder="Subject"
              className="w-full border rounded-2xl p-3"
              required
            />

            <input
              name="email"
              type="email"
              placeholder="Teacher Email"
              className="w-full border rounded-2xl p-3"
              required
            />

            <input
              name="password"
              type="password"
              placeholder="Password"
              className="w-full border rounded-2xl p-3"
              required
            />

            {error && (
              <p className="text-red-500 text-sm">
                {error}
              </p>
            )}

            {success && (
              <p className="text-green-600 text-sm">
                {success}
              </p>
            )}

            <button className="w-full bg-black text-white rounded-2xl p-3">
              Create Teacher
            </button>
          </form>
        </div>

        {/* STATS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

          <div className="bg-white border rounded-3xl p-6">
            <h3 className="text-gray-500 text-sm">
              Total Students
            </h3>

            <p className="text-4xl font-bold mt-3">
              120
            </p>
          </div>

          <div className="bg-white border rounded-3xl p-6">
            <h3 className="text-gray-500 text-sm">
              Total Teachers
            </h3>

            <p className="text-4xl font-bold mt-3">
              12
            </p>
          </div>

          <div className="bg-white border rounded-3xl p-6">
            <h3 className="text-gray-500 text-sm">
              Active Classes
            </h3>

            <p className="text-4xl font-bold mt-3">
              18
            </p>
          </div>

          <div className="bg-white border rounded-3xl p-6">
            <h3 className="text-gray-500 text-sm">
              Platform Status
            </h3>

            <p className="text-xl font-semibold mt-3 text-green-600">
              Running
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}