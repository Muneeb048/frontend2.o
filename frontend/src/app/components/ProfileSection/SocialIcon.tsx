"use client";
import { Facebook, Instagram } from "lucide-react";

interface SocialIconProps {
  platform: "facebook" | "instagram";
  url?: string;
}

const SocialIcon: React.FC<SocialIconProps> = ({ platform, url }) => {
  if (!url) return null;

  const Icon = platform === "facebook" ? Facebook : Instagram;
  const bgColor = platform === "facebook" ? "bg-blue-600" : "bg-pink-500";

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={`${bgColor} w-6 h-6 rounded-full flex items-center justify-center`}
    >
      <Icon className="w-3.5 h-3.5 text-white" />
    </a>
  );
};

export default SocialIcon;
