"use client";

import LazyImage from "@/app/components/ProfileSection/LazyImage";

interface ProfileThumbnailProps {
  image: string;
  alt: string;
  isActive: boolean;
  onClick?: () => void;
}

const ProfileThumbnail: React.FC<ProfileThumbnailProps> = ({
  image,
  alt,
  isActive,
  onClick,
}) => {
  return (
    <button
      onClick={onClick}
      className={`relative rounded-lg overflow-hidden transition-all duration-300 ${
        isActive
          ? "ring-4 ring-blue-500 scale-105"
          : "ring-2 ring-gray-200 opacity-70 hover:opacity-100"
      }`}
    >
      <LazyImage
        src={image}
        alt={alt}
        className="w-20 h-20 object-cover"
        skeletonClassName="w-20 h-20"
      />
    </button>
  );
};

export default ProfileThumbnail;
