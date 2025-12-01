// /components/CreateGravatarCardSkeleton.tsx
import React from "react";

export const CreateGravatarCardSkeleton: React.FC = () => {
  return (
    <div className="max-w-lg mx-auto my-12 p-8 rounded-lg bg-white shadow-md animate-pulse">
      <div className="h-8 w-8 rounded-full bg-gray-200 mb-6" />
      <div className="h-10 bg-gray-200 rounded mb-4 w-3/4" />
      <div className="h-28 bg-gray-100 rounded mb-6" />
      <div className="h-12 bg-gray-100 rounded mb-4" />
      <div className="space-y-4 mt-6">
        <div className="flex items-start gap-4">
          <div className="h-10 w-10 rounded-full bg-gray-200" />
          <div className="w-full">
            <div className="h-3 bg-gray-200 rounded mb-2" />
            <div className="h-3 bg-gray-200 rounded w-3/4" />
          </div>
        </div>
        <div className="flex items-start gap-4">
          <div className="h-10 w-10 rounded-full bg-gray-200" />
          <div className="w-full">
            <div className="h-3 bg-gray-200 rounded mb-2" />
            <div className="h-3 bg-gray-200 rounded w-3/4" />
          </div>
        </div>
        <div className="flex items-start gap-4">
          <div className="h-10 w-10 rounded-full bg-gray-200" />
          <div className="w-full">
            <div className="h-3 bg-gray-200 rounded mb-2" />
            <div className="h-3 bg-gray-200 rounded w-3/4" />
          </div>
        </div>
      </div>
    </div>
  );
};
export default CreateGravatarCardSkeleton;
