import React from "react";
import ProfileCarousel from "./ProfileCarousel";

const HeroSection: React.FC = () => {
  return (
    <section className="bg-linear-to-br from-amber-200 via-amber-300 to-amber-400 py-20 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          {/* Left Content */}
          <div className="flex-1 text-center lg:text-left">
            <h1 className="text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              Your Free
              <br />
              Profile For
              <br />
              The Web
            </h1>
            <p className="text-lg text-white/90 mb-8 max-w-md mx-auto lg:mx-0">
              Transform your email address into your digital passport—one
              avatar, one bio, social connections, and verified links.
            </p>
            <button className="px-6 py-3 text-base font-medium text-white bg-blue-600 rounded">
              Get Started Now →
            </button>
          </div>

          {/* Right Content - Carousel */}
          <div className="flex-1 flex justify-center lg:justify-end">
            <ProfileCarousel />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
