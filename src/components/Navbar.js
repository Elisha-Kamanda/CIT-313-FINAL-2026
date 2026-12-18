import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const isYoutubePage = location.pathname === "/youtube";

  const navItems = [
    { path: "/", label: "Spotify Recap", type: "spotify" },
    { path: "/artists", label: "Top Artists", type: "spotify" },
    { path: "/youtube", label: "YouTube Recap", type: "youtube" },
    { path: "/contact", label: "Recommend", type: "spotify" },
  ];

  return (
    <nav className="bg-neutral-950 sticky top-0 z-40 border-b border-neutral-800 px-6 py-4">
      <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between">
        <Link
          to="/"
          onClick={() => setIsOpen(false)}
          className={`text-lg sm:text-xl font-extrabold tracking-tight ${
            isYoutubePage ? "text-red-500" : "text-emerald-400"
          }`}
        >
          2026 Spotify &amp; YouTube Recap
        </Link>

        <button
          type="button"
          aria-label="Toggle menu"
          onClick={() => setIsOpen(!isOpen)}
          className="hamburger-btn text-white text-2xl px-2 py-1 rounded hover:bg-neutral-800"
        >
          &#8801;
        </button>

        <ul className={`navbar-links ${isOpen ? "isOpen" : ""}`}>
          {navItems.map((item) => {
            const active = location.pathname === item.path;
            const activeStyle =
              item.type === "youtube"
                ? "text-red-400 bg-red-500/10"
                : "text-emerald-400 bg-emerald-500/10";

            return (
              <li key={item.path}>
                <Link
                  to={item.path}
                  onClick={() => setIsOpen(false)}
                  className={`block py-1.5 px-3 rounded-lg font-semibold text-sm transition ${
                    active ? activeStyle : "text-gray-300 hover:text-white"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
