// hooks/useDeveloperSection.ts

"use client";

import { useState } from "react";
import { CodeTab } from "@/app/types/developer";

export const useDeveloperSection = (tabs: CodeTab[]) => {
  const [activeTab, setActiveTab] = useState<string>(tabs[0]?.id || "js");

  const handleTabChange = (tabId: string) => {
    setActiveTab(tabId);
  };

  const getCurrentTab = () => {
    return tabs.find((tab) => tab.id === activeTab) || tabs[0];
  };

  return {
    activeTab,
    handleTabChange,
    getCurrentTab,
  };
};
