"use client";

import { ArrowRight } from "lucide-react";
import { ProfileIdentity } from "../../types/features";
import { useAutoCarousel } from "../../hooks/AutoCarousel";
import LazyImage from "@/app/components/ProfileSection/LazyImage";
import ProgressBar from "./ProgressBar";
import SocialIconsList from "./SocialIconsList";
import ProfileThumbnail from "./ProfileThumbnail";

interface MultipleIdentitiesCardProps {
  profiles: ProfileIdentity[];
}

const MultipleIdentitiesCard: React.FC<MultipleIdentitiesCardProps> = ({
  profiles,
}) => {
  const { activeIndex, setActiveIndex } = useAutoCarousel(
    profiles.length,
    3000
  );
  const activeProfile = profiles[activeIndex];

  return (
    <div className="flex gap-4">
      {/* Main Profile Card */}
      <div className="relative bg-gradient-to-br from-indigo-600 via-purple-600 to-blue-500 rounded-2xl p-6 text-white shadow-xl flex-1 transition-all duration-500">
        {/* Profile Image */}
        <div className="relative w-20 h-20 mb-4">
          <LazyImage
            src={activeProfile.image}
            alt={activeProfile.name}
            className="w-20 h-20 rounded-full object-cover border-4 border-white"
            skeletonClassName="w-20 h-20 rounded-full"
          />
        </div>

        {/* Profile Info */}
        <div className="mb-4">
          <h3 className="text-2xl font-bold mb-1">{activeProfile.name}</h3>
          <p className="text-sm text-white/80">
            {activeProfile.role} · {activeProfile.location}
          </p>
        </div>

        {/* Progress Bar */}
        <ProgressBar progress={activeProfile.progress} className="mb-4" />

        {/* Social Icons & View Profile */}
        <div className="flex items-center justify-between">
          <SocialIconsList icons={activeProfile.socialIcons} />
          <a
            href="#"
            className="text-sm font-medium flex items-center gap-1 hover:gap-2 transition-all"
          >
            View profile <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>

      {/* Profile Thumbnails */}
      <div className="flex flex-col gap-3">
        {profiles.map((profile, index) => (
          <ProfileThumbnail
            key={profile.id}
            image={profile.image}
            alt={profile.name}
            isActive={index === activeIndex}
            onClick={() => setActiveIndex(index)}
          />
        ))}
      </div>
    </div>
  );
};
export default MultipleIdentitiesCard;
