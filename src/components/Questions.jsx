import { useState, useEffect, useMemo } from "react";
import questions from "../questions";
import ResultModal from "./ResultModal";

export default function Questions() {
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [shuffledQuestions, setShuffledQuestions] = useState([]);
  const [showResult, setShowResult] = useState(false);
  const [userAnswers, setUserAnswers] = useState([]);
  const [progress, setProgress] = useState(100);

  // Shuffle questions once
  useEffect(() => {
    const shuffled = [...questions].sort(() => Math.random() - 0.5);
    setShuffledQuestions(shuffled);
  }, []);

  const currentQuestion = shuffledQuestions[currentQuestionIndex];

  // Shuffle answers each time question changes
  const shuffledAnswers = useMemo(() => {
    return currentQuestion
      ? [...currentQuestion.answers].sort(() => Math.random() - 0.5)
      : [];
  }, [currentQuestion]);

  // ⏱ Progress timer logic
  useEffect(() => {
    if (showResult || !currentQuestion) return;

    let time = 100;
    const interval = setInterval(() => {
      time -= 1;
      setProgress(time);

      if (time <= 0) {
        clearInterval(interval);
        alert("Time’s up!");
        setProgress(100);
      }
    }, 100); // 10 seconds total (100 * 100ms = 10s)

    return () => clearInterval(interval);
  }, [currentQuestion, showResult]);

  // Handle answer select
  function handleAnswerClick(answer) {
    setSelectedAnswer(answer);
  }

  // Handle Next button
  function handleNextQuestion() {
    const correctAnswer = currentQuestion.answers[0]; // assume first is correct
    setUserAnswers((prev) => [
      ...prev,
      { question: currentQuestion.text, selected: selectedAnswer, correct: correctAnswer },
    ]);

    if (currentQuestionIndex < shuffledQuestions.length - 1) {
      setSelectedAnswer(null);
      setCurrentQuestionIndex((prev) => prev + 1);
      setProgress(100);
    } else {
      setShowResult(true);
    }
  }

  // 🎨 Progress bar color logic
  const progressColor =
    progress > 70 ? "bg-green-400" : progress > 40 ? "bg-orange-400" : "bg-red-500";

  return (
    <div className="relative m-9 max-w-200 mx-auto p-8 bg-linear-to-b from-[#3e2a60] to-[#321061] rounded-xl shadow-[0_0_12px_rgba(0,0,0,0.5)] text-center">
      {/* 🔹 Blur the question section when modal open */}
      <div className={`${showResult ? "blur-md pointer-events-none" : ""}`}>
        {currentQuestion && (
          <>
            <p className="text-[1.5rem] text-[#c1b2dd] font-normal mb-10 font-roboto">
              {currentQuestion.text}
            </p>

            <div className="w-1/2 h-3 mx-auto bg-[#271046] rounded-3xl overflow-hidden mb-8">
              <div
                className={`h-full ${progressColor} transition-all duration-100 ease-linear`}
                style={{ width: `${progress}%` }}
              ></div>
            </div>

            {shuffledAnswers.map((answer, index) => {
              const isSelected = selectedAnswer === answer;
              return (
                <button
                  key={index}
                  onClick={() => handleAnswerClick(answer)}
                  className={`w-full mb-4 py-3 rounded-full font-robotoCondensed tracking-wide transition-all duration-300 shadow-[0_0_8px_rgba(0,0,0,0.4)]
                  ${
                    isSelected
                      ? "bg-linear-to-r from-purple-600 to-purple-700 scale-105 text-white shadow-[0_0_16px_rgba(111,77,243,0.6)]"
                      : "bg-linear-to-r from-sky-400 to-sky-500 text-[#e9e5ff] hover:from-[#6f4df3] hover:to-[#9b6efb]"
                  }`}
                >
                  {answer}
                </button>
              );
            })}

            <button
              onClick={handleNextQuestion}
              disabled={!selectedAnswer}
              className="mt-6 px-6 py-3 bg-purple-700 text-white rounded-lg hover:bg-purple-800 transition disabled:opacity-50"
            >
              Next
            </button>
          </>
        )}
      </div>

      {/* 🔹 Result modal on top */}
      {showResult && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/40 backdrop-blur-md rounded-xl">
          <ResultModal userAnswers={userAnswers} onClose={() => setShowResult(false)} />
        </div>
      )}
    </div>
  );
}
