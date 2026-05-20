"use client";

import { useState } from "react";

import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export default function ResetPasswordPage() {

  const [password, setPassword] =
    useState("");

  const [
    confirmPassword,
    setConfirmPassword,
  ] = useState("");

  const [error, setError] =
    useState("");

  const [success, setSuccess] =
    useState("");



  async function updatePassword() {

    setError("");
    setSuccess("");

    if (password !== confirmPassword) {

      setError(
        "Passwords do not match"
      );

      return;
    }

    const { error } =
      await supabase.auth.updateUser({
        password,
      });

    if (error) {

      setError(error.message);

      return;
    }

    setSuccess(
      "Password updated successfully"
    );

    setTimeout(() => {

      window.location.href =
        "/login";

    }, 1500);
  }



  return (
    <main className="min-h-screen bg-[#f5f5f5] flex items-center justify-center p-4">

      <div className="w-full max-w-md bg-white border rounded-[32px] p-8 shadow-sm">

        <h1 className="text-3xl font-bold mb-6">
          Reset Password
        </h1>

        <div className="space-y-4">

          <input
            type="password"
            placeholder="New Password"
            value={password}
            onChange={(e) =>
              setPassword(
                e.target.value
              )
            }
            className="w-full rounded-2xl border border-gray-300 p-3"
          />

          <input
            type="password"
            placeholder="Confirm Password"
            value={confirmPassword}
            onChange={(e) =>
              setConfirmPassword(
                e.target.value
              )
            }
            className="w-full rounded-2xl border border-gray-300 p-3"
          />

          <button
            onClick={updatePassword}
            className="w-full rounded-2xl bg-black p-3 text-white"
          >
            Change Password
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

        </div>
      </div>
    </main>
  );
}