"use client";

import { useState } from "react";

import {
  registerStudent,
  loginStudent,
  loginTeacher,
} from "@/actions/auth";

export default function LoginPage() {

  const [role, setRole] =
    useState("student");

  const [studentType, setStudentType] =
    useState("new");

  const [error, setError] =
    useState("");

  const [success, setSuccess] =
    useState("");



  return (
    <main className="min-h-screen bg-[#f5f5f5] flex items-center justify-center p-4">

      <div className="w-full max-w-md bg-white border rounded-[32px] p-6 sm:p-8 shadow-sm">

        {/* HEADER */}

        <div className="flex items-start justify-between mb-6">

          <div>

            <h1 className="text-4xl font-bold text-black">
              Vedaleo
            </h1>

            <p className="text-gray-500 mt-2 text-sm">
              AI Powered K-12 Learning Platform
            </p>

          </div>

          <select
            value={role}
            onChange={(e) => {

              setRole(e.target.value);

              setError("");

              setSuccess("");
            }}
            className="rounded-2xl border border-gray-300 bg-white p-2 text-sm text-black"
          >

            <option value="student">
              Student
            </option>

            <option value="teacher">
              Teacher
            </option>

            <option value="admin">
              Admin
            </option>

          </select>

        </div>



        {/* ====================== */}
        {/* STUDENT */}
        {/* ====================== */}

        {role === "student" && (
          <>

            <div className="flex gap-2 mb-6">

              <button
                onClick={() =>
                  setStudentType("new")
                }
                className={`flex-1 rounded-2xl p-3 text-sm font-medium ${
                  studentType === "new"
                    ? "bg-black text-white"
                    : "bg-gray-100 text-black"
                }`}
              >
                New Student
              </button>

              <button
                onClick={() =>
                  setStudentType(
                    "existing"
                  )
                }
                className={`flex-1 rounded-2xl p-3 text-sm font-medium ${
                  studentType ===
                  "existing"
                    ? "bg-black text-white"
                    : "bg-gray-100 text-black"
                }`}
              >
                Existing Student
              </button>

            </div>



            {/* ====================== */}
            {/* NEW STUDENT */}
            {/* ====================== */}

            {studentType === "new" && (

              <form
                onSubmit={async (e) => {

                  e.preventDefault();

                  const form =
                    e.currentTarget;

                  const formData =
                    new FormData(
                      form
                    );

                  const password =
                    (
                      form.elements.namedItem(
                        "password"
                      ) as HTMLInputElement
                    ).value;

                  const confirmPassword =
                    (
                      form.elements.namedItem(
                        "confirmPassword"
                      ) as HTMLInputElement
                    ).value;

                  setError("");

                  setSuccess("");

                  if (
                    password !==
                    confirmPassword
                  ) {

                    setError(
                      "Passwords do not match"
                    );

                    return;
                  }

                  const result =
                    await registerStudent(
                      formData
                    );

                  if (
                    result?.error
                  ) {

                    setError(
                      result.error
                    );

                  } else {

                    setSuccess(
                      "Student account created successfully"
                    );

                    form.reset();
                  }
                }}
                className="space-y-4"
              >

                <input
                  name="full_name"
                  placeholder="Full Name"
                  className="w-full rounded-2xl border border-gray-300 p-3"
                  required
                />

                <div className="grid grid-cols-2 gap-3">

                  <input
                    name="age"
                    type="number"
                    placeholder="Age"
                    className="w-full rounded-2xl border border-gray-300 p-3"
                    required
                  />

                  <input
                    name="class_name"
                    placeholder="Class"
                    className="w-full rounded-2xl border border-gray-300 p-3"
                    required
                  />

                </div>

                <select
                  name="country"
                  className="w-full rounded-2xl border border-gray-300 bg-white p-3 text-black outline-none"
                  required
                >

                  <option value="">
                    Select Country
                  </option>

                  <option>
                    India
                  </option>

                  <option>
                    USA
                  </option>

                  <option>
                    UK
                  </option>

                  <option>
                    Canada
                  </option>

                  <option>
                    Australia
                  </option>

                </select>

                <input
                  name="address"
                  placeholder="Address"
                  className="w-full rounded-2xl border border-gray-300 p-3"
                  required
                />

                <input
                  name="phone"
                  placeholder="Phone"
                  className="w-full rounded-2xl border border-gray-300 p-3"
                  required
                />

                <input
                  name="email"
                  type="email"
                  placeholder="Email"
                  className="w-full rounded-2xl border border-gray-300 p-3"
                  required
                />

                <input
                  name="password"
                  type="password"
                  placeholder="Password"
                  className="w-full rounded-2xl border border-gray-300 p-3"
                  required
                />

                <input
                  name="confirmPassword"
                  type="password"
                  placeholder="Confirm Password"
                  className="w-full rounded-2xl border border-gray-300 p-3"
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

                <button className="w-full rounded-2xl bg-black p-3 text-white">

                  Create Student Account

                </button>

              </form>
            )}



            {/* ====================== */}
            {/* EXISTING STUDENT */}
            {/* ====================== */}

            {studentType ===
              "existing" && (

              <form
                onSubmit={async (e) => {

                  e.preventDefault();

                  const form =
                    e.currentTarget;

                  const formData =
                    new FormData(
                      form
                    );

                  setError("");

                  setSuccess("");

                  const result =
                    await loginStudent(
                      formData
                    );

                  if (
                    result?.error
                  ) {

                    setError(
                      result.error
                    );

                  } else {

                    setSuccess(
                      "Login successful"
                    );

                    window.location.href =
                      "/student";
                  }
                }}
                className="space-y-4"
              >

                <input
                  name="email"
                  type="email"
                  placeholder="Email"
                  className="w-full rounded-2xl border border-gray-300 p-3"
                  required
                />

                <input
                  name="password"
                  type="password"
                  placeholder="Password"
                  className="w-full rounded-2xl border border-gray-300 p-3"
                  required
                />

                <button className="w-full rounded-2xl bg-black p-3 text-white">

                  Student Login

                </button>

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

              </form>
            )}

          </>
        )}



        {/* ====================== */}
        {/* TEACHER */}
        {/* ====================== */}

        {role === "teacher" && (

          <form
            onSubmit={async (e) => {

              e.preventDefault();

              const form =
                e.currentTarget;

              const formData =
                new FormData(form);

              setError("");

              setSuccess("");

              const result =
                await loginTeacher(
                  formData
                );

              if (
                result?.error
              ) {

                setError(
                  result.error
                );

              } else {

                setSuccess(
                  "Teacher login successful"
                );

                window.location.href =
                  "/teacher";
              }
            }}
            className="space-y-4"
          >

            <input
              name="email"
              type="email"
              placeholder="Teacher Email"
              className="w-full rounded-2xl border border-gray-300 p-3"
              required
            />

            <input
              name="password"
              type="password"
              placeholder="Password"
              className="w-full rounded-2xl border border-gray-300 p-3"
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

            <button className="w-full rounded-2xl bg-black p-3 text-white">

              Teacher Login

            </button>

          </form>
        )}



        {/* ====================== */}
        {/* ADMIN */}
        {/* ====================== */}

        {role === "admin" && (

          <form
            onSubmit={(e) => {

              e.preventDefault();

              const form =
                e.currentTarget;

              const username =
                (
                  form.elements.namedItem(
                    "username"
                  ) as HTMLInputElement
                ).value;

              const password =
                (
                  form.elements.namedItem(
                    "password"
                  ) as HTMLInputElement
                ).value;

              setError("");

              setSuccess("");

              if (
                username !==
                  "Progyadipta" ||
                password !==
                  "Progyadipta@123"
              ) {

                setError(
                  "Invalid admin credentials"
                );

                return;
              }

              setSuccess(
                "Admin login successful"
              );

              window.location.href =
                "/admin";
            }}
            className="space-y-4"
          >

            <input
              name="username"
              placeholder="Admin Username"
              className="w-full rounded-2xl border border-gray-300 p-3"
              required
            />

            <input
              name="password"
              type="password"
              placeholder="Password"
              className="w-full rounded-2xl border border-gray-300 p-3"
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

            <button className="w-full rounded-2xl bg-black p-3 text-white">

              Admin Login

            </button>

          </form>
        )}

      </div>
    </main>
  );
}