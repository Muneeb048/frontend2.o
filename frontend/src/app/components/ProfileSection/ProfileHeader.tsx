"use client";
import { Camera } from "lucide-react";
import LazyImage from "./LazyImage";
import SocialIcon from "./SocialIcon";

interface ProfileHeaderProps {
  profileUrl: string;
  profileImage: string;
  name: string;
  username: string;
  socialLinks: {
    facebook?: string;
    instagram?: string;
  };
}

const ProfileHeader: React.FC<ProfileHeaderProps> = ({
  profileUrl,
  profileImage,
  name,
  username,
  socialLinks,
}) => {
  return (
    <div className="space-y-4">
      {/* Search/URL Bar */}
      <div className="relative">
        <input
          type="text"
          value={profileUrl}
          readOnly
          className="w-full px-4 py-2 border border-gray-300 rounded-full text-sm text-gray-600 bg-white"
        />
      </div>

      {/* Profile Image */}
      <div className="relative w-24 h-24 mx-auto">
        <LazyImage
          src={profileImage}
          alt={name}
          className="w-24 h-24 rounded-full object-cover"
          skeletonClassName="w-24 h-24 rounded-full"
        />
        <button className="absolute bottom-0 right-0 bg-black text-white rounded-full p-1.5">
          <Camera className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Name & Username */}
      <div className="text-center">
        <h3 className="text-xl font-bold text-gray-900">{name}</h3>
        <p className="text-sm text-gray-500">{username}</p>
      </div>

      {/* Social Links */}
      <div className="flex justify-center gap-2">
        {socialLinks.facebook && (
          <SocialIcon platform="facebook" url={socialLinks.facebook} />
        )}
        {socialLinks.instagram && (
          <SocialIcon platform="instagram" url={socialLinks.instagram} />
        )}
      </div>
    </div>
  );
};

export default ProfileHeader;
