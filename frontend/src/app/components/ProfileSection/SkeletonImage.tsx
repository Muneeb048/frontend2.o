"use client";
interface SkeletonImageProps {
  className?: string;
}

const SkeletonImage: React.FC<SkeletonImageProps> = ({ className }) => (
  <div className={`animate-pulse bg-gray-200 ${className}`} />
);

export default SkeletonImage;
