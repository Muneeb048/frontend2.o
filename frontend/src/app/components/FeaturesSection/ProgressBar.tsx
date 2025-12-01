"use client";

interface ProgressBarProps {
  progress: number;
  className?: string;
}

const ProgressBar: React.FC<ProgressBarProps> = ({
  progress,
  className = "",
}) => {
  return (
    <div
      className={`w-full bg-white/30 rounded-full h-2 overflow-hidden ${className}`}
    >
      <div
        className="h-full bg-white rounded-full transition-all duration-500"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
};
export default ProgressBar;
