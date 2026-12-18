import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-neutral-900 border-t border-neutral-800 text-gray-400 py-8 px-6 mt-16">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-sm">
        <p>&copy; 2026 My Spotify &amp; YouTube Year Recap</p>
        <div className="flex flex-wrap justify-center gap-6">
          <Link to="/" className="hover:text-emerald-400 transition">
            Spotify Recap
          </Link>
          <Link to="/artists" className="hover:text-emerald-400 transition">
            Top Artists
          </Link>
          <Link to="/youtube" className="hover:text-red-400 transition">
            YouTube Recap
          </Link>
          <Link to="/contact" className="hover:text-white transition">
            Recommendations
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
