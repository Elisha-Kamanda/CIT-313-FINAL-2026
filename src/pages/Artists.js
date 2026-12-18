import React from "react";
import Header from "../components/Header";
import { topArtists } from "../data/recapData";

const Artists = () => {
  return (
    <div>
      <Header
        theme="spotify"
        badgeText="Spotify Wrapped 2026"
        title="My Top 5 Artists"
        subtitle="The five Gospel artists who carried 120,131 minutes of listening in 2026"
      />

      <main className="max-w-6xl mx-auto px-6 py-10">
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {topArtists.map((artist) => (
            <div
              key={artist.rank}
              className="bg-neutral-900 border border-neutral-800 rounded-2xl overflow-hidden card-hover"
            >
              <div className="bg-neutral-950 h-60 flex items-center justify-center overflow-hidden">
                <img
                  src={artist.image}
                  alt={artist.name}
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="p-5">
                <span className="text-xs font-bold uppercase text-emerald-400">
                  #{artist.rank} Top Artist
                </span>
                <h2 className="text-xl font-extrabold text-white mt-1">
                  {artist.name}
                </h2>
                <p className="text-xs text-emerald-300 font-semibold mt-1">
                  {artist.role}
                </p>
                <p className="text-sm text-gray-300 mt-3 leading-relaxed">
                  {artist.bio}
                </p>
              </div>
            </div>
          ))}
        </section>
      </main>
    </div>
  );
};

export default Artists;
