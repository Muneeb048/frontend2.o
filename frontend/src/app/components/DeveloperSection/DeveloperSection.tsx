"use client";

import React from "react";
import CodeEditor from "./CodeEditor";
import DeveloperContent from "./DeveloperContent";
import { useDeveloperSection } from "@/app/hooks/useDeveloperSection";
import { CODE_TABS } from "@/app/constants/developerData";

const DeveloperSection: React.FC = () => {
  const { activeTab, handleTabChange, getCurrentTab } =
    useDeveloperSection(CODE_TABS);

  return (
    <section className="bg-black py-20 px-6 md:px-12 lg:px-20">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Side - Code Editor */}
          <div className="order-2 lg:order-1">
            <CodeEditor
              tabs={CODE_TABS}
              activeTab={activeTab}
              onTabChange={handleTabChange}
              currentTab={getCurrentTab()}
            />
          </div>

          {/* Right Side - Content */}
          <div className="order-1 lg:order-2">
            <DeveloperContent />
          </div>
        </div>
      </div>
    </section>
  );
};

export default DeveloperSection;
