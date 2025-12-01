// components/auth/GravatarLoginCard.tsx
"use client";
import React, { useState } from "react";
import { FeatureItem } from "./FeatureItem";
import { Power, User, Lock, Plus } from "lucide-react";

export const GravatarLoginCard: React.FC = () => {
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle email submission
    console.log("Email submitted:", email);
  };

  return (
    <div className="w-full max-w-md bg-white rounded-lg shadow-lg p-8">
      {/* Power Icon */}
      <div className="mb-6">
        <div className="w-12 h-12 flex items-center justify-center rounded-full bg-blue-600 text-white">
          <Power size={24} />
        </div>
      </div>

      {/* Heading */}
      <h1 className="text-4xl font-bold text-gray-900 mb-8">
        Create your
        <br />
        Gravatar
      </h1>

      {/* Email Input */}
      <form onSubmit={handleSubmit} className="mb-8">
        <input
          type="email"
          placeholder="Enter your email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full px-4 py-3 text-base border-2 border-gray-300 rounded focus:outline-none focus:border-blue-600 transition-colors duration-200"
          required
        />
      </form>

      {/* Features List */}
      <div className="space-y-6">
        <FeatureItem
          icon={<User size={20} />}
          title="One profile, everywhere"
          description="Your avatar and bio syncs across the web."
        />

        <FeatureItem
          icon={<Lock size={20} />}
          title="Public, open, and responsible"
          description="Full control over your data and privacy."
        />

        <FeatureItem
          icon={<Plus size={20} />}
          title="200+ million users"
          description="Used by WordPress, Slack, and many more."
        />
      </div>
    </div>
  );
};
