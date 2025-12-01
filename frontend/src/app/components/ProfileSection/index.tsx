"use client";
import ProfileCard from "./ProfileCard";
import InfoPanel from "./InfoPanel";
import { ProfileCardData } from "@/app/types/profile";

const ProfileSection: React.FC = () => {
  // Mock data - replace with actual data or props
  const profileData: ProfileCardData = {
    profileUrl: "grammarly.com/tinawells",
    profileImage:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop",
    name: "Tina Wells",
    username: "@tinawells",
    socialLinks: {
      facebook: "#",
      instagram: "#",
    },
    bio: "Tina Wells is a renowned thought leader in the retail and marketing industries. She is the founder and CEO of WellxOwn Studio...",
    links: [
      {
        id: "1",
        image:
          "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=100&h=100&fit=crop",
        title: "Tina's Books",
        description:
          "Award-winning published 16 books including the best-selling tween fiction series, Mackenzie Blue, and the marketing...",
        url: "#",
      },
    ],
    gallery: [
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop",
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop",
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop",
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&h=150&fit=crop",
    ],
  };

  return (
    <section className="min-h-screen bg-amber-50 py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left Side - Profile Card */}
          <div className="flex justify-center lg:justify-end">
            <ProfileCard data={profileData} />
          </div>

          {/* Right Side - Info Panel */}
          <div className="flex  ">
            <InfoPanel />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProfileSection;
