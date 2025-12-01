import React from "react";
import Link from "next/link";
import { AvatarGrid } from "./AvatarGrid";
import { CTAData } from "@/app/types/ctatypes";

interface CTASectionProps {
  data: CTAData;
}

export const CTASection: React.FC<CTASectionProps> = ({ data }) => {
  return (
    <section className="w-full bg-gray-50 py-16 md:py-24 lg:py-32 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Side - Heading and Button */}
          <div className="space-y-8">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
              {data.heading}
            </h2>

            <Link
              href={data.buttonLink}
              className="inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-3 md:px-8 md:py-4 rounded-lg font-semibold text-base md:text-lg hover:bg-blue-700 transition-colors duration-200 group"
            >
              {data.buttonText}
              <svg
                className="w-5 h-5 transition-transform duration-200 group-hover:translate-x-1"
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
            </Link>
          </div>

          {/* Right Side - Avatar Grid */}
          <div className="flex justify-center lg:justify-end">
            <AvatarGrid avatars={data.avatars} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
