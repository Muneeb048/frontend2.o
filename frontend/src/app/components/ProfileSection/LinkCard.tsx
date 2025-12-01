"use client";
import LazyImage from "./LazyImage";
import { LinkCard as LinkCardType } from "@/app/types/profile";

interface LinkCardProps {
  link: LinkCardType;
}

const LinkCard: React.FC<LinkCardProps> = ({ link }) => {
  return (
    <div className="flex gap-3 p-3 bg-white rounded-lg border border-gray-200">
      <LazyImage
        src={link.image}
        alt={link.title}
        className="w-20 h-20 rounded object-cover flex-shrink-0"
        skeletonClassName="w-20 h-20 rounded"
      />
      <div className="flex-1 min-w-0">
        <a
          href={link.url}
          className="text-sm font-semibold text-orange-500 hover:underline"
        >
          {link.title} →
        </a>
        <p className="text-xs text-gray-600 mt-1 line-clamp-2">
          {link.description}
        </p>
      </div>
    </div>
  );
};

export default LinkCard;
