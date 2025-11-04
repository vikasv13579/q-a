"use client";
import React, { useState, useCallback } from "react";
import { ChevronDown, Lightbulb } from "lucide-react";
import { questionsData } from "@/components/constants/question";

export default function InterviewQAPage() {
  const [activeTab, setActiveTab] = useState("HTML");
  const [expandedQ, setExpandedQ] = useState(new Set());

  const tabs = [
    "HTML",
    "CSS",
    "JavaScript",
    "OutputBased",
    "React",
    "Next.js",
    "Node.js",
    "Express.js",
    "TypeScript",
    "MongoDB",
    "Database",
    "System Design",
    "DevOps",
  ];

  const toggleExpanded = useCallback((id) => {
    setExpandedQ((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  }, []);

  const currentQuestions = questionsData[activeTab] || [];

  const bgClass = "bg-gray-900";
  const textClass = "text-gray-100";
  const cardBg = "bg-gray-800";
  const borderClass = "border-gray-700";

  const levelColors = {
    Basic: "bg-green-700 text-green-200",
    Intermediate: "bg-yellow-700 text-yellow-200",
    Advanced: "bg-red-700 text-red-200",
  };

  return (
    <div
      className={`min-h-screen ${bgClass} ${textClass} transition-colors duration-300`}
    >
      <div
        className={`sticky top-0 ${cardBg} border-b ${borderClass} shadow-md z-10`}
      >
        <div className="max-w-7xl mx-auto px-4">
          <div
            className="flex gap-2 overflow-x-auto py-3"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-5 py-1.5 rounded-lg whitespace-nowrap font-medium text-sm transition-all cursor-pointer ${
                  activeTab === tab
                    ? "bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg scale-105"
                    : "bg-gray-700 text-gray-300 hover:bg-gray-600"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Question Count */}
      <div className="max-w-7xl mx-auto px-4 py-4">
        <h2 className="text-lg font-semibold">
          {activeTab} Questions{" "}
          <span className="text-purple-400">({currentQuestions.length})</span>
        </h2>
      </div>

      {/* Question List */}
      <div className="max-w-7xl mx-auto px-4 pb-12 space-y-4">
        {currentQuestions.map((item, index) => {
          const id = `${activeTab}-${index}`;
          const isExpanded = expandedQ.has(id);

          return (
            <div
              id={id}
              key={id}
              className={`${cardBg} rounded-xl border ${borderClass} overflow-hidden transition-all duration-300 hover:shadow-xl ${
                isExpanded ? "shadow-lg" : ""
              }`}
            >
              <button
                onClick={() => toggleExpanded(id)}
                className="w-full px-6 py-5 flex items-start justify-between text-left hover:bg-gray-700 transition cursor-pointer"
              >
                <div className="flex items-start gap-3 flex-1">
                  <Lightbulb className="w-6 h-6 text-yellow-400 mt-1" />
                  <div className="flex-1">
                    <span className="font-semibold text-lg leading-relaxed text-gray-100">
                      {item.q}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-2 ml-4">
                  <span
                    className={`px-2 py-0.5 text-xs font-semibold rounded-full ${
                      levelColors[item.level]
                    }`}
                  >
                    {item.level}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 mt-1 flex-shrink-0 transition-transform duration-300 ${
                      isExpanded ? "rotate-180" : ""
                    }`}
                  />
                </div>
              </button>

              {isExpanded && (
                <div
                  className={`px-8 pb-6 border-t ${borderClass} animate-in fade-in slide-in-from-top-2 duration-300`}
                >
                  <div className="pt-4 text-gray-300 text-md leading-relaxed space-y-2">
                    {Array.isArray(item.a) ? (
                      <ul className="list-disc pl-5 space-y-2">
                        {item.a.map((point, i) => (
                          <li key={i}>{point}</li>
                        ))}
                      </ul>
                    ) : (
                      <p>{item.a}</p>
                    )}
                  </div>
                </div>
              )}
            </div>
          );
        })}

        {currentQuestions.length === 0 && (
          <div className="text-center py-20">
            <p className="text-xl text-gray-500">
              No questions available for this category.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
