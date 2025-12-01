"use client";

import React, { useState } from "react";
import Image from "next/image";
import { AvatarItem } from "@/app/types/ctatypes";

interface AvatarGridProps {
  avatars: AvatarItem[];
}

const AvatarSkeleton: React.FC = () => (
  <div className="w-full h-full rounded-full bg-gray-200 animate-pulse" />
);

const AvatarImage: React.FC<{ avatar: AvatarItem }> = ({ avatar }) => {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <div className="relative w-full h-full rounded-full overflow-hidden bg-gray-100">
      {isLoading && <AvatarSkeleton />}
      <Image
        src={avatar.imageUrl}
        alt={avatar.alt}
        fill
        className={`object-cover transition-opacity duration-300 ${
          isLoading ? "opacity-0" : "opacity-100"
        }`}
        onLoad={() => setIsLoading(false)}
        loading="lazy"
        sizes="(max-width: 640px) 80px, (max-width: 768px) 100px, 120px"
      />
    </div>
  );
};

export const AvatarGrid: React.FC<AvatarGridProps> = ({ avatars }) => {
  return (
    <div className="grid grid-cols-3 gap-4 md:gap-6 w-full max-w-md">
      {avatars.map((avatar, index) => (
        <div key={avatar.id} className="aspect-square relative">
          {index === 4 ? (
            // Center plus icon
            <div className="w-full h-full rounded-full border-2 border-blue-600 bg-white flex items-center justify-center">
              <svg
                className="w-8 h-8 md:w-10 md:h-10 text-blue-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 4v16m8-8H4"
                />
              </svg>
            </div>
          ) : (
            <AvatarImage avatar={avatar} />
          )}
        </div>
      ))}
    </div>
  );
};
export default AvatarGrid;
