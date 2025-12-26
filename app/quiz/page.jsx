"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

import { Card, CardHeader, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import Timer from "@/components/Timer";
import { fetchQuizQuestions } from "@/services/quizApi";

export default function QuizPage() {
  const router = useRouter();
  const params = useSearchParams();

  const subject = params.get("subject");
  const count = Number(params.get("count"));

  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  const [selected, setSelected] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState(null);
  const [revealedAnswer, setRevealedAnswer] = useState(false);

  const [score, setScore] = useState(0);
  const [incorrectAttempts, setIncorrectAttempts] = useState(0);

  /* GUARD */
  useEffect(() => {
    if (!subject || !count) router.replace("/");
  }, [subject, count, router]);

  /* LOAD QUESTIONS */
  useEffect(() => {
    fetchQuizQuestions({ subject, count }).then(setQuestions);
  }, [subject, count]);

  const question = questions[currentIndex];
  const progress = ((currentIndex + 1) / questions.length) * 100;

  /* TIMER → AUTO NEXT */
  const handleTimeUp = () => {
    setIncorrectAttempts((i) => i + 1);
    resetQuestionState();

    if (currentIndex + 1 < questions.length) {
      setCurrentIndex((i) => i + 1);
    } else {
      router.push(
        `/result?score=${score}&total=${questions.length}&incorrect=${incorrectAttempts + 1}&time=60`
      );
    }
  };

  const resetQuestionState = () => {
    setSelected(null);
    setSubmitted(false);
    setIsCorrect(null);
    setRevealedAnswer(false);
  };

  const handleSubmit = () => {
    if (!selected) return;

    setSubmitted(true);

    if (selected === question.correctAnswer) {
      setIsCorrect(true);
      setScore((s) => s + 1);
    } else {
      setIsCorrect(false);
      setIncorrectAttempts((i) => i + 1);
    }
  };

  const handleRetry = () => {
    setSelected(null);
    setSubmitted(false);
    setIsCorrect(null);
    setRevealedAnswer(false);
  };

  const handleShowSolution = () => {
    setRevealedAnswer(true);
  };

  const handleNext = () => {
    resetQuestionState();

    if (currentIndex + 1 < questions.length) {
      setCurrentIndex((i) => i + 1);
    } else {
      router.push(
        `/result?score=${score}&total=${questions.length}&incorrect=${incorrectAttempts}&time=60`
      );
    }
  };

  if (!question) return null;

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-50 via-white to-indigo-100 px-4">
      <Card className="w-full max-w-2xl rounded-3xl shadow-2xl animate-fade-in">
        <CardHeader className="space-y-4">
          <div className="flex justify-between items-center text-sm font-mono text-gray-600">
            <span>
              Question {currentIndex + 1} / {questions.length}
            </span>

            <div className="px-3 py-1 rounded-lg bg-indigo-50 border border-indigo-200">
              <Timer resetKey={currentIndex} onTimeUp={handleTimeUp} />
            </div>
          </div>

          <Progress value={progress} />
        </CardHeader>

        <CardContent className="space-y-8">
          {/* QUESTION */}
          <h2 className="text-lg md:text-xl font-semibold leading-relaxed text-gray-900">
            {question.question}
          </h2>

          {/* OPTIONS */}
          <div className="grid gap-4">
            {question.options.map((opt) => {
              let cls =
                "w-full px-5 py-4 rounded-xl border text-left transition-all duration-300 transform";

              if ((isCorrect || revealedAnswer) && opt === question.correctAnswer) {
                cls += " bg-green-100 border-green-500 shadow-sm";
              } else if (submitted && opt === selected) {
                cls += " bg-red-100 border-red-500";
              } else if (opt === selected) {
                cls += " bg-indigo-50 border-indigo-500";
              } else {
                cls +=
                  " bg-white hover:bg-indigo-50 hover:border-indigo-400 hover:shadow-sm hover:-translate-y-0.5";
              }

              return (
                <button
                  key={opt}
                  disabled={submitted && !revealedAnswer}
                  onClick={() => setSelected(opt)}
                  className={cls}
                >
                  {opt}
                </button>
              );
            })}
          </div>

          {/* ACTION BUTTONS */}
          <div className="flex justify-end gap-3 min-h-[48px]">
            {!submitted && (
              <Button
                onClick={handleSubmit}
                disabled={!selected}
                className="
                  w-32 bg-indigo-600 text-white
                  hover:bg-indigo-700
                  hover:shadow-lg
                  hover:-translate-y-0.5
                  active:translate-y-0
                  transition-all duration-200
                  disabled:opacity-50
                "
              >
                Submit
              </Button>
            )}

            {submitted && isCorrect === false && !revealedAnswer && (
              <Button
                variant="outline"
                onClick={handleShowSolution}
                className="
                  w-32 border border-indigo-300 text-indigo-600
                  hover:bg-indigo-50
                  hover:border-indigo-400
                  hover:shadow-sm
                  transition-all duration-200
                "
              >
                Solution
              </Button>
            )}

            {submitted && isCorrect === false && (
              <Button
                variant="outline"
                onClick={handleRetry}
                className="
                  w-32 border border-gray-300 text-gray-700
                  hover:bg-gray-100
                  hover:border-gray-400
                  hover:shadow-sm
                  transition-all duration-200
                "
              >
                Retry
              </Button>
            )}

            {(isCorrect || revealedAnswer) && (
              <Button
                onClick={handleNext}
                className="
                  w-32 bg-green-600 text-white
                  hover:bg-green-700
                  hover:shadow-lg
                  hover:-translate-y-0.5
                  active:translate-y-0
                  transition-all duration-200
                "
              >
                {currentIndex + 1 === questions.length ? "Finish" : "Next"}
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
