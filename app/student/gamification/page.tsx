"use client";

import React, { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function StudentGamification() {
  const router = useRouter();

  useEffect(() => {
    router.replace("/student/dashboard#gamification");
  }, [router]);

  return (
    <div className="min-h-[40vh] flex items-center justify-center">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
    </div>
  );
}
