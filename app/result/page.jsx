"use client";

import React from "react";
import { useRouter, useSearchParams } from "next/navigation";

import { Card, CardHeader, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function ResultPage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const score = Number(searchParams.get("score"));
  const total = Number(searchParams.get("total"));
  const incorrectAttempts = Number(searchParams.get("incorrect"));
  const totalTime = Number(searchParams.get("time"));

  // Guard: if someone directly opens /result
  if (
    Number.isNaN(score) ||
    Number.isNaN(total) ||
    Number.isNaN(incorrectAttempts)
  ) {
    router.replace("/");
    return null;
  }

  const percentage = Math.round((score / total) * 100);

  let performance = "Needs Practice";
  let performanceColor = "text-red-600";

  if (percentage >= 80) {
    performance = "Excellent 🎉";
    performanceColor = "text-emerald-600";
  } else if (percentage >= 50) {
    performance = "Good 👍";
    performanceColor = "text-indigo-600";
  }

  const minutes = Math.floor((totalTime || 0) / 60);
  const seconds = (totalTime || 0) % 60;

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-emerald-50 via-white to-emerald-100 px-4">
      <Card className="w-full max-w-md rounded-3xl shadow-2xl text-center animate-fade-in">
        <CardHeader className="space-y-3">
          <h1 className="text-3xl font-serif font-extrabold text-emerald-700">
            Quiz Completed 🎓
          </h1>

          <p className={`text-lg font-semibold ${performanceColor}`}>
            {performance}
          </p>
        </CardHeader>

        <CardContent className="space-y-8">
          {/* SCORE CIRCLE */}
          <div className="flex justify-center">
            <div className="w-28 h-28 rounded-full border-4 border-emerald-500 flex flex-col items-center justify-center bg-white shadow-inner">
              <p className="text-2xl font-bold text-emerald-600">
                {score}/{total}
              </p>
              <p className="text-xs text-gray-500">
                {percentage}%
              </p>
            </div>
          </div>

          {/* STATS */}
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div className="rounded-xl border bg-gray-50 p-4 hover:shadow-md transition">
              <p className="text-gray-500">Incorrect Attempts</p>
              <p className="text-lg font-semibold text-gray-800">
                {incorrectAttempts}
              </p>
            </div>

            <div className="rounded-xl border bg-gray-50 p-4 hover:shadow-md transition">
              <p className="text-gray-500">Time Taken</p>
              <p className="text-lg font-semibold text-gray-800">
                {minutes}m {seconds}s
              </p>
            </div>
          </div>

          {/* ACTIONS */}
          <div className="flex gap-4 justify-center pt-4">
            <Button
              variant="outline"
              className="
                h-11 px-6
                hover:bg-gray-100
                hover:shadow-sm
                transition-all
              "
              onClick={() => router.push("/")}
            >
              Reattempt Quiz
            </Button>

            <Button
              className="
                h-11 px-6
                bg-emerald-600 text-white
                hover:bg-emerald-700
                hover:shadow-lg
                hover:-translate-y-0.5
                active:translate-y-0
                transition-all
              "
              onClick={() => router.push("/")}
            >
              Home
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
