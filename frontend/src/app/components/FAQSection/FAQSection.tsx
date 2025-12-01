"use client";
import { FAQAccordionItem } from "./FAQAccordionItem";
import { useFAQAccordion } from "@/app/hooks/useFAQAccordion";
import { FAQData } from "@/app/types/faqtypes";

interface FAQSectionProps {
  data: FAQData;
  defaultOpenId?: string;
}

export const FAQSection: React.FC<FAQSectionProps> = ({
  data,
  defaultOpenId,
}) => {
  const { openId, toggleItem, isOpen } = useFAQAccordion(defaultOpenId);

  return (
    <section className="w-full bg-gray-100 py-16 md:py-24 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left Side - Heading */}
          <div className=" lg:top-24">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
              {data.title}
              <br />
              {data.subtitle}
            </h2>
          </div>

          {/* Right Side - FAQ Items */}
          <div className="space-y-4">
            {data.items.map((item) => (
              <FAQAccordionItem
                key={item.id}
                item={item}
                isOpen={isOpen(item.id)}
                onToggle={() => toggleItem(item.id)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
