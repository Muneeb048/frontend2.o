"use client";

import LazyImage from "@/app/components/ProfileSection/LazyImage";
import ProgressBar from "./ProgressBar";
import SocialIconsList from "./SocialIconsList";
import { useState } from "react";

interface PrivacyCardProps {
  profile: {
    name: string;
    location: string;
    image: string;
    socialIcons: string[];
  };
}

const PrivacyCard: React.FC<PrivacyCardProps> = ({ profile }) => {
  const [isPublic, setIsPublic] = useState(false);

  return (
    <div className="bg-gray-400 rounded-2xl p-6 text-white shadow-xl max-w-xs relative">
      {/* Profile Image */}
      <div className="relative w-20 h-20 mb-4 mx-auto">
        <LazyImage
          src={profile.image}
          alt={profile.name}
          className="w-20 h-20 rounded-full object-cover border-4 border-white"
          skeletonClassName="w-20 h-20 rounded-full"
        />
      </div>

      {/* Profile Info */}
      <div className="mb-4 text-center">
        <h3 className="text-2xl font-bold mb-1">{profile.name}</h3>
        <p className="text-sm text-white/80">{profile.location}</p>
      </div>

      {/* Progress Bar */}
      <ProgressBar progress={75} className="mb-4" />

      {/* Social Icons */}
      <div className="flex justify-center mb-6">
        <SocialIconsList icons={profile.socialIcons} />
      </div>

      {/* Public Profile Badge with Toggle */}
      <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 bg-white rounded-xl shadow-lg p-4 flex items-center gap-4 min-w-[240px]">
        <span className="text-gray-900 font-semibold text-sm">
          Public Profile
        </span>
        <div className="flex-1 h-1 bg-gray-200 rounded-full">
          <div className="h-full w-1/2 bg-gray-300 rounded-full" />
        </div>
        <button
          onClick={() => setIsPublic(!isPublic)}
          className={`relative w-12 h-6 rounded-full transition-colors duration-300 ${
            isPublic ? "bg-blue-600" : "bg-gray-300"
          }`}
        >
          <div
            className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow-md transition-transform duration-300 ${
              isPublic ? "translate-x-6" : "translate-x-0"
            }`}
          />
        </button>
      </div>
    </div>
  );
};
export default PrivacyCard;
