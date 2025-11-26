import React from "react";
import trophyImg from "../assets/quiz-complete.png"; // 🏆 use your image name

export default function ResultModal({ userAnswers, onClose }) {
  const total = userAnswers.length;
  const correct = userAnswers.filter(
    (ans) => ans.selected === ans.correct
  ).length;
  const incorrect = total - correct;
  const skipped = userAnswers.filter((ans) => ans.selected === null).length;

  const correctPercent = Math.round((correct / total) * 100);
  const incorrectPercent = Math.round((incorrect / total) * 100);
  const skippedPercent = Math.round((skipped / total) * 100);

  return (
    <div className="relative w-[600px] max-h-[90vh] overflow-y-auto bg-linear-to-b from-[#3e2a60] to-[#321061] rounded-2xl shadow-lg p-10 text-center text-white">
      {/* 🏆 Top Image */}
      <div className="flex justify-center mb-6">
        <img src={trophyImg} alt="Quiz Completed" className="w-28 h-28" />
      </div>

      {/* 🎯 Title */}
      <h2 className="text-3xl font-bold text-[#e9e5ff] mb-8">
        QUIZ COMPLETED!
      </h2>

      {/* 📊 Stats */}
      <div className="flex justify-around mb-10 text-lg font-semibold">
        <div>
          <p className="text-gray-300">SKIPPED</p>
          <p className="text-[#9e5ef8] text-2xl">{skippedPercent}%</p>
        </div>
        <div>
          <p className="text-gray-300">ANSWERED CORRECTLY</p>
          <p className="text-green-400 text-2xl">{correctPercent}%</p>
        </div>
        <div>
          <p className="text-gray-300">ANSWERED INCORRECTLY</p>
          <p className="text-red-400 text-2xl">{incorrectPercent}%</p>
        </div>
      </div>

      <hr className="border-t border-gray-600 mb-8" />

      {/* 📋 Question List */}
      <div className="space-y-6 text-left">
        {userAnswers.map((ans, index) => (
          <div key={index} className="bg-[#452678] rounded-xl p-4">
            <p className="text-[#c1b2dd] font-semibold mb-2">
              {index + 1}. {ans.question}
            </p>
            <p
              className={`font-bold ${
                ans.selected === ans.correct
                  ? "text-green-400"
                  : "text-red-400"
              }`}
            >
              {ans.selected || "Skipped"}
            </p>
            {ans.selected !== ans.correct && (
              <p className="text-green-300 text-sm mt-1">
                Correct: {ans.correct}
              </p>
            )}
          </div>
        ))}
      </div>

      {/* 🔘 Close Button */}
      <button
        onClick={onClose}
        className="mt-8 px-6 py-3 bg-purple-700 hover:bg-purple-800 rounded-lg text-white font-semibold transition"
      >
        Close
      </button>
    </div>
  );
}
