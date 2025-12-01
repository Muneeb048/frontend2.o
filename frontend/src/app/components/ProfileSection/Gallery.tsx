"use client";

import { useLazyLoad } from "@/app/hooks/useLazyLoad";
import LazyImage from "./LazyImage";
import SkeletonImage from "./SkeletonImage";

interface GalleryProps {
  images: string[];
}

const Gallery: React.FC<GalleryProps> = ({ images }) => {
  const { isVisible, ref } = useLazyLoad();

  if (!images.length) return null;

  return (
    <div ref={ref} className="grid grid-cols-4 gap-2">
      {images.map((image, index) => (
        <div key={index} className="aspect-square">
          {isVisible ? (
            <LazyImage
              src={image}
              alt={`Gallery ${index + 1}`}
              className="w-full h-full object-cover rounded-lg"
              skeletonClassName="w-full h-full rounded-lg"
            />
          ) : (
            <SkeletonImage className="w-full h-full rounded-lg" />
          )}
        </div>
      ))}
    </div>
  );
};

export default Gallery;
