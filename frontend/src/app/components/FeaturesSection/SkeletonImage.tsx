"use client";

const SkeletonImage: React.FC<{ className?: string }> = ({ className }) => (
  <div className={`animate-pulse bg-gray-300 ${className}`} />
);
