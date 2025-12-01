"use client";

import { ProfileIdentity } from "../../types/features";
import MultipleIdentitiesCard from "./MultipleIdentitiesCard";
import PrivacyCard from "./PrivacyCard";
import FeatureContent from "./FeatureContent";

const FeaturesSection: React.FC = () => {
  // Mock data
  const profiles: ProfileIdentity[] = [
    {
      id: "1",
      name: "Sarah",
      location: "San Francisco, California",
      role: "Director",
      image:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop",
      progress: 85,
      socialIcons: ["globe", "github", "coffee"],
    },
    {
      id: "2",
      name: "Alex",
      location: "New York, USA",
      role: "Designer",
      image:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop",
      progress: 70,
      socialIcons: ["globe", "github", "coffee"],
    },
    {
      id: "3",
      name: "Jordan",
      location: "Austin, Texas",
      role: "Developer",
      image:
        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&h=200&fit=crop",
      progress: 90,
      socialIcons: ["globe", "github", "coffee"],
    },
  ];

  const privacyProfile = {
    name: "Emily Ford",
    location: "New York City, New York",
    image:
      "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=200&h=200&fit=crop",
    socialIcons: ["globe", "github", "coffee"],
  };

  return (
    <section className="bg-gray-50 py-20 px-4">
      <div className="max-w-7xl mx-auto space-y-32">
        {/* Feature 1: Multiple Identities */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <FeatureContent
            heading="Manage Multiple Identities"
            description="Gravatar links your identity to an email address, not your name. Seamlessly manage your work, personal, and anonymous profiles."
            align="left"
          />
          <div className="flex justify-center lg:justify-start">
            <MultipleIdentitiesCard profiles={profiles} />
          </div>
        </div>

        {/* Feature 2: Privacy First */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="flex justify-center lg:justify-end relative pb-12">
            <PrivacyCard profile={privacyProfile} />
          </div>
          <FeatureContent
            heading="Privacy First Design"
            description="You're in control. Make your profile private or choose what you share and when. With Gravatar, your data is yours and yours alone."
            align="right"
          />
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
