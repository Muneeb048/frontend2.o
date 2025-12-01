"use client";
import React from "react";

const SkeletonCard: React.FC = () => {
  return (
    <div className="bg-white rounded-lg shadow-lg p-6 min-w-[280px] w-full max-w-[320px] animate-pulse">
      <div className="flex flex-col items-center">
        <div className="w-24 h-24 bg-gray-300 rounded-full mb-4"></div>
        <div className="h-6 bg-gray-300 rounded w-32 mb-2"></div>
        <div className="h-4 bg-gray-300 rounded w-24 mb-4"></div>
        <div className="flex gap-2 mb-4">
          <div className="w-5 h-5 bg-gray-300 rounded-full"></div>
          <div className="w-5 h-5 bg-gray-300 rounded-full"></div>
          <div className="w-5 h-5 bg-gray-300 rounded-full"></div>
        </div>
        <div className="h-12 bg-gray-300 rounded w-full mb-3"></div>
        <div className="h-10 bg-gray-300 rounded w-full mb-2"></div>
        <div className="h-10 bg-gray-300 rounded w-full"></div>
      </div>
    </div>
  );
};

export default SkeletonCard;
