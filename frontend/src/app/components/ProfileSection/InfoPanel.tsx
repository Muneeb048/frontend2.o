"use client";
const InfoPanel: React.FC = () => {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-4xl font-bold text-gray-900 mb-2">
          Your Profile,
          <br />
          Your Way
        </h2>
        <p className="text-gray-600 leading-relaxed max-w-md">
          Share your social media profiles, portfolio, website, and other
          relevant links easily. Your Grammarly profile works like a digital
          business card — simple, elegant, and uniquely you. Available on
          desktop too.
        </p>
      </div>
      <button className="px-6 py-3 bg-blue-600 text-white font-medium rounded-lg inline-flex items-center gap-2">
        Claim Your Free Profile
        <span>→</span>
      </button>
    </div>
  );
};

export default InfoPanel;
