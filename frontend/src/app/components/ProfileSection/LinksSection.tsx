"use client";
import LinkCard from "./LinkCard";
import { LinkCard as LinkCardType } from "@/app/types/profile";

interface LinksSectionProps {
  links: LinkCardType[];
}

const LinksSection: React.FC<LinksSectionProps> = ({ links }) => {
  if (!links.length) return null;

  return (
    <div className="space-y-2">
      <h4 className="text-sm font-semibold text-gray-900">Links</h4>
      {links.map((link) => (
        <LinkCard key={link.id} link={link} />
      ))}
    </div>
  );
};

export default LinksSection;
