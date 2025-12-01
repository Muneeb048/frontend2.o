"use client";
import ProfileHeader from "./ProfileHeader";
import ProfileBio from "./ProfileBio";
import ActionButtons from "./ActionButtons";
import LinksSection from "./LinksSection";
import Gallery from "./Gallery";
import { ProfileCardData } from "@/app/types/profile";

interface ProfileCardProps {
  data: ProfileCardData;
}

const ProfileCard: React.FC<ProfileCardProps> = ({ data }) => {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 space-y-6 max-w-md">
      <ProfileHeader
        profileUrl={data.profileUrl}
        profileImage={data.profileImage}
        name={data.name}
        username={data.username}
        socialLinks={data.socialLinks}
      />
      <ProfileBio bio={data.bio} />
      <ActionButtons />
      <LinksSection links={data.links} />
      <Gallery images={data.gallery} />
    </div>
  );
};

export default ProfileCard;
