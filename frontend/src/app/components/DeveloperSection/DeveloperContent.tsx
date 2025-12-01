// components/DeveloperContent.tsx

"use client";

import React from "react";

const DeveloperContent: React.FC = () => {
  return (
    <div className="space-y-8">
      {/* Badge */}
      <div className="flex items-center gap-2 text-blue-400">
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M21.71 8.71l-4-4a1 1 0 00-1.42 0l-12 12a1 1 0 000 1.42l4 4a1 1 0 001.42 0l12-12a1 1 0 000-1.42zM8 18.59L5.41 16 16 5.41 18.59 8 8 18.59z" />
        </svg>
        <span className="text-sm font-semibold tracking-wide uppercase">
          PROFILES-AS-A-SERVICE
        </span>
      </div>

      {/* Heading */}
      <h2 className="text-5xl md:text-6xl font-bold text-white leading-tight">
        For Developers
      </h2>

      {/* Description */}
      <p className="text-gray-300 text-lg leading-relaxed max-w-xl">
        Customize user experiences and bootstrap your community with verified
        user profiles, including avatars, social links, and more. Integrating
        Gravatar is effortless with our REST API, SDKs, and easy-to-follow
        tutorials.
      </p>

      {/* CTA Button */}
      <button className="group border-2 border-white text-white px-6 py-3 rounded-md font-medium hover:bg-white hover:text-black transition-all duration-300 flex items-center gap-2">
        Learn More About Our APIs
        <svg
          className="w-4 h-4 group-hover:translate-x-1 transition-transform"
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
  );
};

export default DeveloperContent;
