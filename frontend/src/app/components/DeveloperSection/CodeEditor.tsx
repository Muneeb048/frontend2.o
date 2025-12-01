// components/CodeEditor.tsx

"use client";

import React from "react";
import { CodeTab } from "@/app/types/developer";

interface CodeEditorProps {
  tabs: CodeTab[];
  activeTab: string;
  onTabChange: (tabId: string) => void;
  currentTab: CodeTab;
}

const CodeEditor: React.FC<CodeEditorProps> = ({
  tabs,
  activeTab,
  onTabChange,
  currentTab,
}) => {
  const renderCodeLine = (line: string) => {
    // Check for keywords
    if (
      line.includes("const ") ||
      line.includes("function ") ||
      line.includes("return ")
    ) {
      return line
        .split(/(\bconst\b|\bfunction\b|\breturn\b|\brequire\b)/)
        .map((part, i) => {
          if (["const", "function", "return", "require"].includes(part)) {
            return (
              <span key={i} className="text-purple-400">
                {part}
              </span>
            );
          }
          return <span key={i}>{part}</span>;
        });
    }

    // Check for strings
    if (line.includes("'") || line.includes('"') || line.includes("`")) {
      return line.split(/('[^']*'|"[^"]*"|`[^`]*`)/).map((part, i) => {
        if (
          (part.startsWith("'") && part.endsWith("'")) ||
          (part.startsWith('"') && part.endsWith('"')) ||
          (part.startsWith("`") && part.endsWith("`"))
        ) {
          return (
            <span key={i} className="text-orange-300">
              {part}
            </span>
          );
        }
        return <span key={i}>{part}</span>;
      });
    }

    return line;
  };

  return (
    <div className="bg-[#2d3748] rounded-lg overflow-hidden shadow-2xl w-full max-w-xl">
      {/* Tab Header */}
      <div className="flex bg-[#1a202c] border-b border-gray-700">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`px-6 py-3 text-sm font-medium transition-colors ${
              activeTab === tab.id
                ? "bg-[#2d3748] text-white"
                : "text-gray-400 hover:text-white hover:bg-[#252d3d]"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Code Content */}
      <div className="p-6 font-mono text-sm overflow-x-auto">
        {currentTab.content.map((line) => (
          <div key={line.lineNumber} className="flex">
            <span className="text-gray-600 select-none mr-6 text-right w-6">
              {line.lineNumber}
            </span>
            <span
              className={
                line.content.trim().startsWith("//")
                  ? "text-gray-500"
                  : "text-gray-200"
              }
            >
              {line.content.trim().startsWith("//")
                ? line.content
                : renderCodeLine(line.content)}
            </span>
          </div>
        ))}
      </div>

      {/* Navigation Arrows */}
      <div className="flex justify-between items-center px-4 py-2 bg-[#1a202c] border-t border-gray-700">
        <button className="text-gray-400 hover:text-white transition-colors">
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
        </button>
        <button className="text-gray-400 hover:text-white transition-colors">
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 5l7 7-7 7"
            />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default CodeEditor;
