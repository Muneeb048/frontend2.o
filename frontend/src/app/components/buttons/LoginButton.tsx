// components/buttons/LoginButton.tsx
import React from 'react';
import { ButtonProps } from '@/app/types/auth.types';

export const LoginButton: React.FC<ButtonProps> = ({ 
  onClick, 
  className = '', 
  disabled = false 
}) => {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`px-6 py-3 text-base font-medium text-blue-600 bg-white border-2 border-blue-600 rounded hover:bg-blue-50 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed ${className}`}
    >
      Login
    </button>
  );
};