// components/buttons/GetStartedButton.tsx
import React from "react";
import { ButtonProps } from "@/app/types/auth.types";

export const GetStartedButton: React.FC<ButtonProps> = ({
  onClick,
  className = "",
  disabled = false,
}) => {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`px-6 py-3 text-base font-medium text-white bg-blue-600 rounded hover:bg-blue-700 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed ${className}`}
    >
      Get Started Now →
    </button>
  );
};
