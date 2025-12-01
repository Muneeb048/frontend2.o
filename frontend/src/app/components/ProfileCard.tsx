"use client";

import React from "react";
import Image from "next/image";
import { ProfileData } from "@/app/types";

interface ProfileCardProps {
  profile: ProfileData;
}

const ProfileCard: React.FC<ProfileCardProps> = ({ profile }) => {
  return (
    <div className="bg-white rounded-lg shadow-lg p-6 min-w-[280px] w-full max-w-[320px]">
      <div className="flex flex-col items-center">
        {/* Avatar */}
        <div className="relative w-24 h-24 mb-4">
          <Image
            src={profile.avatar}
            alt={profile.name}
            fill
            className="rounded-full object-cover"
            loading="lazy"
          />
        </div>

        {/* Name and Role */}
        <h3 className="text-2xl font-bold text-gray-900 mb-1">
          {profile.name}
        </h3>
        <p className="text-sm text-gray-600 mb-4">
          {profile.role}
          {profile.location && ` • ${profile.location}`}
        </p>

        {/* Social Icons */}
        <div className="flex items-center gap-2 mb-4">
          {profile.socialLinks.verified && (
            <div className="w-5 h-5 bg-blue-600 rounded-full flex items-center justify-center">
              <span className="text-white text-xs">✓</span>
            </div>
          )}
          {profile.socialLinks.instagram && (
            <div className="w-5 h-5 text-gray-700">📷</div>
          )}
          {profile.socialLinks.wordpress && (
            <div className="w-5 h-5 text-gray-700">W</div>
          )}
          {profile.socialLinks.github && (
            <div className="w-5 h-5 text-gray-700">⚙</div>
          )}
          {profile.socialLinks.pinterest && (
            <div className="w-5 h-5 text-gray-700">P</div>
          )}
          {profile.socialLinks.twitter && (
            <div className="w-5 h-5 text-gray-700">X</div>
          )}
          {profile.socialLinks.tumblr && (
            <div className="w-5 h-5 text-gray-700">t</div>
          )}
          {profile.socialLinks.linkedin && (
            <div className="w-5 h-5 text-gray-700">in</div>
          )}
        </div>

        {/* Bio */}
        <p className="text-sm text-gray-700 text-center mb-6 leading-relaxed">
          {profile.bio}
        </p>

        {/* Action Buttons */}
        <button className="w-full py-2.5 mb-2 text-sm font-medium text-orange-600 bg-white border border-orange-600 rounded">
          Contact
        </button>
        <button className="w-full py-2.5 text-sm font-medium text-orange-600 bg-white border border-orange-600 rounded">
          Pay
        </button>
      </div>
    </div>
  );
};

export default ProfileCard;
