"use client";

import React from "react";
import Image from "next/image";
import { CompanyLogo } from "@/app/types";

const companies: CompanyLogo[] = [
  { name: "WordPress", icon: "W" },
  { name: "GitHub", icon: "GH" },
  { name: "Slack", icon: "S" },
  { name: "OpenAI", icon: "AI" },
  { name: "Atlassian", icon: "A" },
  { name: "Figma", icon: "F" },
  { name: "Mailchimp", icon: "M" },
  { name: "Stack Overflow", icon: "SO" },
  { name: "Coinbase", icon: "C" },
];

const SyncSection: React.FC = () => {
  return (
    <section className="bg-gray-50 py-16 lg:py-24">
      {/* Company Logos */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <p className="text-center text-sm text-gray-500 mb-8 uppercase tracking-wide">
          Gravatar is used by
        </p>
        <div className="overflow-x-auto scrollbar-hide">
          <div className="flex gap-12 justify-center items-center min-w-max px-4">
            {companies.map((company) => (
              <div
                key={company.name}
                className="flex flex-col items-center gap-2 min-w-[80px]"
              >
                <div className="w-12 h-12 flex items-center justify-center text-gray-400 text-xl font-semibold">
                  {company.icon}
                </div>
                <span className="text-xs text-gray-600">{company.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Update Once, Sync Everywhere */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          {/* Left Content */}
          <div className="flex-1">
            <h2 className="ml-12 text-4xl lg:text-5xl font-extrabold text-gray-900 mb-6 leading-tight">
              Update Once,
              <br />
              Sync Everywhere
            </h2>
            <p className="ml-12 text-lg text-gray-600 leading-relaxed max-w-lg">
              When you update your avatar or profile, your changes appear
              instantly across thousands of platforms. Save time and maintain a
              consistent online presence effortlessly.
            </p>
          </div>

          {/* Right Content - Illustration */}
          <div className="flex-1 relative w-full max-w-xl">
            <Image
              src="/images.png"
              alt="Update Once Sync Everywhere Illustration"
              width={600}
              height={450}
              className="w-full h-auto"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default SyncSection;
