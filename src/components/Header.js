import React from "react";

const Header = ({ title, subtitle, badgeText, theme = "spotify" }) => {
  const gradientClass =
    theme === "youtube" ? "youtube-gradient" : "spotify-gradient";
  const badgeColor =
    theme === "youtube"
      ? "text-red-300 border-red-400/30"
      : "text-emerald-300 border-emerald-400/30";

  return (
    <header className={`${gradientClass} text-white py-12 px-6 shadow-lg border-b border-neutral-800`}>
      <div className="max-w-6xl mx-auto text-center">
        {badgeText && (
          <span
            className={`inline-block bg-black/50 text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-3 border ${badgeColor}`}
          >
            {badgeText}
          </span>
        )}
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-3">
          {title}
        </h1>
        <p className="text-base sm:text-lg text-gray-200 max-w-2xl mx-auto">
          {subtitle}
        </p>
      </div>
    </header>
  );
};

export default Header;
