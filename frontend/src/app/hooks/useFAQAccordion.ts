"use client";

import { useState, useCallback } from "react";

export const useFAQAccordion = (defaultOpenId?: string) => {
  const [openId, setOpenId] = useState<string | null>(defaultOpenId || null);

  const toggleItem = useCallback((id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  }, []);

  const closeAll = useCallback(() => {
    setOpenId(null);
  }, []);

  return {
    openId,
    toggleItem,
    closeAll,
    isOpen: (id: string) => openId === id,
  };
};
