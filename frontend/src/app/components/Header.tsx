"use client";
import React, { use } from "react";
import Link from "next/link";
import { LoginButton } from "./buttons/LoginButton";

const Header: React.FC = () => {
  return (
    <header className="bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-8">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center">
                <span className="text-white text-sm font-bold">G</span>
              </div>
              <span className="text-xl font-semibold text-gray-900">
                Gravatar
              </span>
            </Link>

            {/* Navigation Links */}
            <nav className="hidden md:flex items-center gap-6">
              <Link
                href="/link-in-bio"
                className="text-gray-700 text-sm font-medium hover:underline"
              >
                Link in Bio
              </Link>
              <Link
                href="/developers"
                className="text-gray-700 text-sm font-medium hover:underline"
              >
                Developers
              </Link>
              <Link
                href="/support"
                className="text-gray-700 text-sm font-medium hover:underline"
              >
                Support
              </Link>
            </nav>
          </div>

          {/* Auth Buttons */}
          <div className="flex items-center gap-3">
            <Link href="/login">
              <LoginButton />
            </Link>

            <button className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded">
              Get Started Now
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
