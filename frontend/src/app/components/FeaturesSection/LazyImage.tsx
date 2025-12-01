"use client";

import SkeletonImage from "@/app/components/ProfileSection/SkeletonImage";
import { useImageLoader } from "@/app/hooks/ImageLoader";

interface LazyImageProps {
  src: string;
  alt: string;
  className?: string;
  skeletonClassName?: string;
}

const LazyImage: React.FC<LazyImageProps> = ({
  src,
  alt,
  className,
  skeletonClassName,
}) => {
  const { loaded } = useImageLoader(src);

  return (
    <>
      {!loaded && <SkeletonImage className={skeletonClassName || className} />}
      <img
        src={src}
        alt={alt}
        className={`${className} ${!loaded ? "hidden" : ""}`}
      />
    </>
  );
};
