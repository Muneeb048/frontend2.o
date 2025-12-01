"use client";

interface FeatureContentProps {
  heading: string;
  description: string;
  align?: "left" | "right";
}

const FeatureContent: React.FC<FeatureContentProps> = ({
  heading,
  description,
  align = "left",
}) => {
  return (
    <div
      className={`max-w-md ${align === "right" ? "text-left" : "text-left"}`}
    >
      <h2 className="text-4xl font-bold text-gray-900 mb-4 leading-tight">
        {heading}
      </h2>
      <p className="text-gray-600 leading-relaxed">{description}</p>
    </div>
  );
};
export default FeatureContent;
