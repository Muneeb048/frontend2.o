import { useState, useEffect, useCallback } from "react";

export const useAutoCarousel = (
  itemsCount: number,
  interval: number = 3000
) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % itemsCount);
  }, [itemsCount]);

  useEffect(() => {
    const timer = setInterval(nextSlide, interval);
    return () => clearInterval(timer);
  }, [nextSlide, interval]);

  return { currentIndex };
};
