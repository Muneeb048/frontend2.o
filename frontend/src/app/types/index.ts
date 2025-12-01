export interface ProfileData {
  id: string;
  name: string;
  role: string;
  location?: string;
  avatar: string;
  bio: string;
  socialLinks: {
    verified?: boolean;
    instagram?: boolean;
    wordpress?: boolean;
    github?: boolean;
    pinterest?: boolean;
    twitter?: boolean;
    tumblr?: boolean;
    linkedin?: boolean;
  };
}

export interface CompanyLogo {
  name: string;
  icon: string;
}
