export interface ProfileIdentity {
  id: string;
  name: string;
  location: string;
  image: string;
  role: string;
  progress: number;
  socialIcons: string[];
}

export interface FeatureCardData {
  heading: string;
  description: string;
}
