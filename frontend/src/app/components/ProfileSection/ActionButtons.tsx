"use client";
const ActionButtons: React.FC = () => {
  return (
    <div className="flex gap-3">
      <button className="flex-1 px-4 py-2 bg-orange-500 text-white text-sm font-medium rounded-lg">
        Contact
      </button>
      <button className="flex-1 px-4 py-2 text-orange-500 text-sm font-medium">
        Play
      </button>
    </div>
  );
};

export default ActionButtons;
