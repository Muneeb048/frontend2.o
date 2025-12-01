"use client";
interface ProfileBioProps {
  bio: string;
}

const ProfileBio: React.FC<ProfileBioProps> = ({ bio }) => {
  return (
    <p className="text-sm text-gray-600 text-center leading-relaxed">{bio}</p>
  );
};

export default ProfileBio;
