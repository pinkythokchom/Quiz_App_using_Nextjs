"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";

import { Card, CardHeader, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";

export default function HomePage() {
  const router = useRouter();

  const [subject, setSubject] = useState("");
  const [count, setCount] = useState("");

  const canStart = subject && count;

  const handleStart = () => {
    router.push(
      `/quiz?subject=${encodeURIComponent(subject)}&count=${count}`
    );
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-100 via-slate-100 to-indigo-200 px-4">
      <Card className="w-full max-w-md rounded-3xl shadow-2xl border border-white/40 bg-white/90 backdrop-blur-md animate-fade-in">
        {/* HEADER */}
        <CardHeader className="space-y-2 text-center pb-4">
          <h1 className="text-3xl font-serif font-extrabold tracking-tight text-gray-900">
            🎓 Quiz Setup
          </h1>
          <p className="text-sm text-gray-600">
            Choose your preferences and start learning
          </p>
        </CardHeader>

        <CardContent className="space-y-8">
          {/* STEP 1 */}
          <div className="space-y-2 m-2">
            <label className="text-sm font-semibold text-gray-800">
              Select Subject
            </label>

            <Select onValueChange={setSubject}>
              <SelectTrigger
                className="
                  h-11 rounded-xl bg-white my-2
                  border border-gray-200
                  hover:bg-gray-50
                  focus:ring-2 focus:ring-indigo-500
                  transition
                "
              >
                <SelectValue placeholder="Choose a subject" />
              </SelectTrigger>

              <SelectContent className="bg-white">
                <SelectItem value="Class 10 - English">
                  Class 10 – English
                </SelectItem>
                <SelectItem value="Class 10 - Mathematics">
                  Class 10 – Mathematics
                </SelectItem>
                <SelectItem value="Class 10 - Science">
                  Class 10 – Science
                </SelectItem>
                <SelectItem value="Class 10 - Social Science">
                  Class 10 – Social Science
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* STEP 2 */}
          <div className="space-y-2 m-2">
            <label className="text-sm font-semibold text-gray-800">
              Number of Questions
            </label>

            <Select onValueChange={setCount}>
              <SelectTrigger
                className="
                  my-2
                  h-11 rounded-xl bg-white
                  border border-gray-200
                  hover:bg-gray-50
                  focus:ring-2 focus:ring-indigo-500
                  transition
                "
              >
                <SelectValue placeholder="Select count" />
              </SelectTrigger>

              <SelectContent className="bg-white">
                <SelectItem value="5">5 Questions</SelectItem>
                <SelectItem value="10">10 Questions</SelectItem>
                <SelectItem value="15">15 Questions</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* START BUTTON */}
          <Button
            onClick={handleStart}
            disabled={!canStart}
            className="
              my-5
              w-full h-12 text-base font-semibold rounded-xl
              bg-gradient-to-r from-indigo-600 to-indigo-500
              hover:from-indigo-500 hover:to-indigo-600
              hover:shadow-xl hover:-translate-y-0.5
              active:translate-y-0
              transition-all duration-300
              disabled:opacity-50 disabled:cursor-not-allowed
              disabled:hover:translate-y-0 disabled:hover:shadow-none
            "
          >
            Start Quiz
          </Button>

          {/* HELPER TEXT */}
          {!canStart && (
            <p className="text-xs text-center text-gray-400">
              Please select both subject and number of questions
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
