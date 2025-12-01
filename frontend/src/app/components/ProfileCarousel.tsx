"use client";

import React, { Suspense } from "react";
import { ProfileData } from "@/app/types";
import { useAutoCarousel } from "@/app/hooks/useAutoCarousel";
import ProfileCard from "./ProfileCard";
import SkeletonCard from "./SkeletonCard";

const profiles: ProfileData[] = [
  {
    id: "1",
    name: "Tina Wells",
    role: "Entrepreneur",
    location: "Philadelphia",
    avatar: "/tina-wells.jpg",
    bio: "Tina Wells is a renowned thought leader in the retail and marketing industries.",
    socialLinks: {
      verified: true,
      instagram: true,
    },
  },
  {
    id: "2",
    name: "Jessica Lee",
    role: "Blogger",
    avatar: "/jessica-lee.jpg",
    bio: "Jessica Lee is a tech blogger and digital influencer who demystifies the latest trends in technology and innovation.",
    socialLinks: {
      verified: true,
      wordpress: true,
      github: true,
      pinterest: true,
      twitter: true,
      tumblr: true,
      linkedin: true,
    },
  },
  {
    id: "3",
    name: "Marcus Chen",
    role: "Developer",
    location: "San Francisco",
    avatar: "/marcus-chen.jpg",
    bio: "Marcus Chen is a full-stack developer and open source contributor passionate about building accessible web experiences.",
    socialLinks: {
      verified: true,
      github: true,
      twitter: true,
      linkedin: true,
    },
  },
];

const ProfileCarousel: React.FC = () => {
  const { currentIndex } = useAutoCarousel(profiles.length, 3000);

  const getVisibleProfiles = () => {
    const nextIndex = (currentIndex + 1) % profiles.length;
    return [profiles[currentIndex], profiles[nextIndex]];
  };

  return (
    <div className="flex gap-6 overflow-hidden">
      <Suspense
        fallback={
          <>
            <SkeletonCard />
            <SkeletonCard />
          </>
        }
      >
        <div className="hidden md:flex gap-6 transition-transform duration-500 ease-in-out">
          {getVisibleProfiles().map((profile, idx) => (
            <ProfileCard key={`${profile.id}-${idx}`} profile={profile} />
          ))}
        </div>
        <div className="flex md:hidden transition-transform duration-500 ease-in-out">
          <ProfileCard profile={profiles[currentIndex]} />
        </div>
      </Suspense>
    </div>
  );
};

export default ProfileCarousel;
