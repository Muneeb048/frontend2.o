export interface LinkCard {
  id: string;
  image: string;
  title: string;
  description: string;
  url: string;
}

export interface ProfileCardData {
  profileUrl: string;
  profileImage: string;
  name: string;
  username: string;
  socialLinks: {
    facebook?: string;
    instagram?: string;
  };
  bio: string;
  links: LinkCard[];
  gallery: string[];
}
