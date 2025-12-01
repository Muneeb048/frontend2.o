// types/auth.types.ts

export interface FeatureItemProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

export interface ButtonProps {
  onClick?: () => void;
  className?: string;
  disabled?: boolean;
}
