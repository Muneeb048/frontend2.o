import { FooterData } from "@/app/types/footertypes";

export const footerData: FooterData = {
  logo: {
    text: "Gravatar",
    href: "/",
  },
  columns: [
    {
      id: "features",
      title: "Features",
      links: [
        {
          id: "link-in-bio",
          label: "Link-in-bio",
          href: "/features/link-in-bio",
        },
        {
          id: "custom-domains",
          label: "Custom Domains",
          href: "/features/custom-domains",
        },
        {
          id: "wordpress-plugin",
          label: "WordPress Plugin",
          href: "/features/wordpress-plugin",
        },
      ],
    },
    {
      id: "developers",
      title: "Developers",
      links: [
        {
          id: "developer-dashboard",
          label: "Developer Dashboard",
          href: "/developers/dashboard",
        },
        {
          id: "developer-docs",
          label: "Developer Docs",
          href: "/developers/docs",
        },
        {
          id: "github",
          label: "GitHub",
          href: "https://github.com/gravatar",
          isExternal: true,
          icon: "github",
        },
      ],
    },
    {
      id: "support",
      title: "Support",
      links: [
        {
          id: "docs",
          label: "Docs",
          href: "/docs",
        },
        {
          id: "report-abuse",
          label: "Report Abuse",
          href: "/report-abuse",
        },
      ],
    },
    {
      id: "company",
      title: "Company",
      links: [
        {
          id: "about",
          label: "About",
          href: "https://gravatar.com/about",
          isExternal: true,
        },
        {
          id: "press",
          label: "Press",
          href: "https://gravatar.com/press",
          isExternal: true,
        },
        {
          id: "terms",
          label: "Terms of Service",
          href: "https://gravatar.com/terms",
          isExternal: true,
        },
        {
          id: "privacy",
          label: "Privacy Policy",
          href: "https://gravatar.com/privacy",
          isExternal: true,
        },
      ],
    },
  ],
  poweredBy: {
    text: "Powered by WordPress.com",
    link: {
      label: "Create a Site",
      href: "https://wordpress.com",
      isExternal: true,
    },
  },
  automattic: {
    text: "An AUTOMATTIC venture",
    link: {
      label: "Work With Us",
      href: "https://automattic.com/work-with-us",
      isExternal: true,
    },
  },
};
