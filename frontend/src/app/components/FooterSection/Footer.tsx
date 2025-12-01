import React from "react";
import Link from "next/link";
import { FooterData } from "@/app/types/footertypes";
import { FooterColumn } from "./FooterColumn";
import { LanguageSelector } from "@/app/components/FooterSection/LanguageSelector";
import { ExternalLinkIcon } from "./ExternalLinkIcon";

interface FooterProps {
  data: FooterData;
}

export const Footer: React.FC<FooterProps> = ({ data }) => {
  return (
    <footer className="w-full">
      {/* Main Footer Section - Dark Background */}
      <div className="bg-gray-900 py-12 md:py-16 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 lg:gap-12">
            {/* Logo and Language Selector */}
            <div className="lg:col-span-2 space-y-4">
              <Link
                href={data.logo.href}
                className="inline-flex items-center gap-2"
              >
                <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                  <svg
                    className="w-5 h-5 text-gray-900"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z" />
                  </svg>
                </div>
                <span className="text-white font-semibold text-xl">
                  {data.logo.text}
                </span>
              </Link>
              <LanguageSelector />
            </div>

            {/* Footer Columns */}
            {data.columns.map((column) => (
              <FooterColumn key={column.id} column={column} />
            ))}
          </div>
        </div>
      </div>

      {/* WordPress Section - Blue Background */}
      <div className="bg-blue-600 py-4 px-4 md:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-white text-sm">
            <span>Powered by</span>
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12.158 12.786L9.46 20.625a8.968 8.968 0 002.54.365c1.047 0 2.051-.18 2.986-.51-.024-.036-.046-.073-.065-.113l-2.763-7.581zm5.557-1.789l-3.05 8.832c1.744-1.019 3.098-2.626 3.86-4.565a8.858 8.858 0 00.444-2.542 8.947 8.947 0 00-.254-1.725zm-2.614-5.686c.666-.035 1.268-.103 1.268-.103.596-.071.528-.94-.068-.908 0 0-1.79.14-2.942.14-1.084 0-2.908-.14-2.908-.14-.596-.033-.664.872-.068.908 0 0 .56.068 1.15.103l1.706 4.677-2.396 7.183L6.863 6.013c.668-.035 1.27-.103 1.27-.103.596-.071.528-.94-.067-.908 0 0-1.792.14-2.944.14-.207 0-.452-.006-.712-.011C5.725 3.133 8.623 2 11.786 2c2.358 0 4.506.903 6.116 2.382-.04-.002-.077-.006-.118-.006-1.083 0-1.852.941-1.852 1.953 0 .908.521 1.678 1.084 2.588.419.751.91 1.716.91 3.114 0 .964-.371 2.088-.86 3.649l-1.128 3.768-4.084-12.154z" />
            </svg>
            <span className="font-semibold">WordPress.com</span>
          </div>
          <Link
            href={data.poweredBy.link.href}
            target={data.poweredBy.link.isExternal ? "_blank" : undefined}
            rel={
              data.poweredBy.link.isExternal ? "noopener noreferrer" : undefined
            }
            className="inline-flex items-center gap-1.5 text-white hover:text-blue-100 transition-colors duration-200 text-sm font-medium"
          >
            {data.poweredBy.link.label}
            {data.poweredBy.link.isExternal && <ExternalLinkIcon />}
          </Link>
        </div>
      </div>

      {/* Automattic Section - White Background */}
      <div className="bg-white py-4 px-4 md:px-8 border-t border-gray-200">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <span>An</span>
            <span className="font-bold text-gray-900 tracking-wider">
              AUTOMATTIC
            </span>
            <span className="text-blue-600">venture</span>
          </div>
          <Link
            href={data.automattic.link.href}
            target={data.automattic.link.isExternal ? "_blank" : undefined}
            rel={
              data.automattic.link.isExternal
                ? "noopener noreferrer"
                : undefined
            }
            className="inline-flex items-center gap-1.5 text-gray-600 hover:text-gray-900 transition-colors duration-200 text-sm font-medium"
          >
            {data.automattic.link.label}
            {data.automattic.link.isExternal && <ExternalLinkIcon />}
          </Link>
        </div>
      </div>
    </footer>
  );
};
export default Footer;