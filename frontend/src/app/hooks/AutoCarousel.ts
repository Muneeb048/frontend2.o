"use client";
import { useEffect, useState } from "react";

export const useAutoCarousel = (itemsCount: number, interval = 3000) => {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((current) => (current + 1) % itemsCount);
    }, interval);

    return () => clearInterval(timer);
  }, [itemsCount, interval]);

  return { activeIndex, setActiveIndex };
};
