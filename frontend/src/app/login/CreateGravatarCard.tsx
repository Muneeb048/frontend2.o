// /components/CreateGravatarCard.tsx
"use client";
import useEmailInput from "@/app/hooks/useEmailInput";

/**
 * The small circular logo uses the uploaded image file:
 * /mnt/data/a3c68b81-5001-45ce-afd2-3358f85101ba.png
 *
 * The developer instruction requested we pass the local path as the file URL.
 */

const LogoIcon: React.FC<{ className?: string }> = ({ className }) => (
  <img
    src="/mnt/data/a3c68b81-5001-45ce-afd2-3358f85101ba.png"
    alt="logo"
    className={`object-contain ${className ?? "h-8 w-8"}`}
  />
);

/** Simple SVG icons matching style in screenshot */
const CircleIconProfile = () => (
  <svg className="h-8 w-8" viewBox="0 0 24 24" fill="none" aria-hidden>
    <circle cx="12" cy="12" r="10" stroke="#1d4ed8" strokeWidth="1.5" />
    <circle cx="12" cy="9" r="2.2" stroke="#1d4ed8" strokeWidth="1.5" />
    <path
      d="M7 17c1.5-2 4.5-2 7 0"
      stroke="#1d4ed8"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
  </svg>
);
const CircleIconLock = () => (
  <svg className="h-8 w-8" viewBox="0 0 24 24" fill="none" aria-hidden>
    <circle cx="12" cy="12" r="10" stroke="#1d4ed8" strokeWidth="1.5" />
    <rect
      x="9"
      y="11"
      width="6"
      height="5"
      stroke="#1d4ed8"
      strokeWidth="1.5"
      rx="1"
    />
    <path
      d="M8 11V9a4 4 0 1 1 8 0v2"
      stroke="#1d4ed8"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
  </svg>
);
const CircleIconPlus = () => (
  <svg className="h-8 w-8" viewBox="0 0 24 24" fill="none" aria-hidden>
    <circle cx="12" cy="12" r="10" stroke="#1d4ed8" strokeWidth="1.5" />
    <path
      d="M12 8v8M8 12h8"
      stroke="#1d4ed8"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
  </svg>
);

const CreateGravatarCard: React.FC = () => {
  const { value, valid, touched, onChange, onBlur } = useEmailInput("");

  return (
    <div className="max-w-lg mx-auto my-12 p-8 rounded-lg bg-white shadow-lg">
      <div className="mb-6">
        <LogoIcon className="h-9 w-9" />
      </div>

      <h1 className="text-4xl font-extrabold tracking-tight leading-tight mb-6">
        Create your <br /> Gravatar
      </h1>

      <div className="mb-6">
        <label htmlFor="email" className="sr-only">
          Email address
        </label>
        <input
          id="email"
          name="email"
          type="email"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onBlur={onBlur}
          placeholder="Enter your email address"
          className={`w-full px-4 py-3 rounded border focus:outline-none focus:ring-2 focus:ring-blue-400 transition ${
            touched && !valid ? "border-red-300" : "border-gray-300"
          }`}
          aria-invalid={touched && !valid}
        />

        <button
          type="button"
          disabled={!valid}
          className={`mt-4 w-full py-3 rounded text-white font-medium transition
            ${
              valid
                ? "bg-blue-600 hover:bg-blue-700"
                : "bg-gray-100 text-gray-300 cursor-not-allowed"
            }
          `}
          onClick={() => {
            // purely frontend; we just simulate progress
            if (!valid) return;
            alert(`Proceeding for ${value}`);
          }}
        >
          Continue
        </button>
      </div>

      <div className="space-y-6 mt-8">
        <div className="flex gap-4 items-start">
          <div className="flex-shrink-0">
            <CircleIconProfile />
          </div>
          <div>
            <div className="font-semibold text-sm">One profile, everywhere</div>
            <p className="text-sm text-gray-500">
              Your avatar and bio syncs across the web.
            </p>
          </div>
        </div>

        <div className="flex gap-4 items-start">
          <div className="flex-shrink-0">
            <CircleIconLock />
          </div>
          <div>
            <div className="font-semibold text-sm">
              Public, open, and responsible
            </div>
            <p className="text-sm text-gray-500">
              Full control over your data and privacy.
            </p>
          </div>
        </div>

        <div className="flex gap-4 items-start">
          <div className="flex-shrink-0">
            <CircleIconPlus />
          </div>
          <div>
            <div className="font-semibold text-sm">200+ million users</div>
            <p className="text-sm text-gray-500">
              Used by WordPress, Slack, and many more.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateGravatarCard;
