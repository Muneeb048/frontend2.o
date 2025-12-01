export interface FooterLink {
  id: string;
  label: string;
  href: string;
  isExternal?: boolean;
  icon?: "github";
}

export interface FooterColumn {
  id: string;
  title: string;
  links: FooterLink[];
}

export interface FooterData {
  logo: {
    text: string;
    href: string;
  };
  columns: FooterColumn[];
  poweredBy: {
    text: string;
    link: {
      label: string;
      href: string;
      isExternal?: boolean;
    };
  };
  automattic: {
    text: string;
    link: {
      label: string;
      href: string;
      isExternal?: boolean;
    };
  };
}
