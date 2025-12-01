"use client";

import { Github, Globe, Coffee } from "lucide-react";

interface SocialIconsListProps {
  icons: string[];
  color?: string;
}

const SocialIconsList: React.FC<SocialIconsListProps> = ({
  icons,
  color = "text-white",
}) => {
  const iconComponents: { [key: string]: any } = {
    github: Github,
    globe: Globe,
    coffee: Coffee,
  };

  return (
    <div className="flex gap-3">
      {icons.map((iconName, index) => {
        const IconComponent = iconComponents[iconName] || Globe;
        return (
          <div key={index} className={`${color}`}>
            <IconComponent className="w-4 h-4" />
          </div>
        );
      })}
    </div>
  );
};
export default SocialIconsList;
