import React from 'react';
import Link from 'next/link';
import { FooterColumn as FooterColumnType } from '@/app/types/footertypes';
import { ExternalLinkIcon } from '@/app/components/FooterSection/ExternalLinkIcon';
import { GitHubIcon } from '@/app/components/FooterSection/GitHubIcon';

interface FooterColumnProps {
  column: FooterColumnType;
}

export const FooterColumn: React.FC<FooterColumnProps> = ({ column }) => {
  return (
    <div className="space-y-4">
      <h3 className="text-white font-semibold text-base">{column.title}</h3>
      <ul className="space-y-3">
        {column.links.map((link) => (
          <li key={link.id}>
            {link.icon === 'github' ? (
              <Link
                href={link.href}
                target={link.isExternal ? '_blank' : undefined}
                rel={link.isExternal ? 'noopener noreferrer' : undefined}
                className="inline-flex items-center gap-2 px-3 py-1.5 bg-gray-700 rounded-md text-gray-300 hover:bg-gray-600 hover:text-white transition-colors duration-200 text-sm"
              >
                <GitHubIcon />
                {link.label}
              </Link>
            ) : (
              <Link
                href={link.href}
                target={link.isExternal ? '_blank' : undefined}
                rel={link.isExternal ? 'noopener noreferrer' : undefined}
                className="inline-flex items-center gap-1.5 text-gray-300 hover:text-white transition-colors duration-200 text-sm"
              >
                {link.label}
                {link.isExternal && <ExternalLinkIcon />}
              </Link>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default FooterColumn;
