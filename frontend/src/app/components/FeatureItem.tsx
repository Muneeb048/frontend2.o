// components/auth/FeatureItem.tsx
import React from "react";
import { FeatureItemProps } from "@/app/types/auth.types";

export const FeatureItem: React.FC<FeatureItemProps> = ({
  icon,
  title,
  description,
}) => {
  return (
    <div className="flex items-start gap-4">
      <div className="flex-shrink-0 w-10 h-10 flex items-center justify-center rounded-full border-2 border-blue-600 text-blue-600">
        {icon}
      </div>
      <div className="flex-1">
        <h3 className="text-base font-bold text-gray-900 mb-1">{title}</h3>
        <p className="text-sm text-gray-600">{description}</p>
      </div>
    </div>
  );
};
