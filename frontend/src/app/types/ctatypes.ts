export interface AvatarItem {
  id: string;
  imageUrl: string;
  alt: string;
}

export interface CTAData {
  heading: string;
  buttonText: string;
  buttonLink: string;
  avatars: AvatarItem[];
}
