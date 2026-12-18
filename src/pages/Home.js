import React, { useState } from "react";
import Header from "../components/Header";
import Carousel from "../components/Carousel";
import Modal from "../components/Modal";
import Tooltip from "../components/Tooltip";
import { spotifyStats, topSongs, topAlbums } from "../data/recapData";

const Home = () => {
  const [selectedSong, setSelectedSong] = useState(null);

  return (
    <div>
      <Header
        theme="spotify"
        badgeText="Spotify Wrapped 2026"
        title="2026 Year in Music"
        subtitle={`${spotifyStats.minutesListened} minutes listened • Top Genre: ${spotifyStats.topGenre} • #1 Artist: ${spotifyStats.topArtistName}`}
      />

      <main className="max-w-6xl mx-auto px-6 py-10 space-y-12">
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-5">
            <p className="text-xs uppercase text-gray-400 font-semibold">Minutes Listened</p>
            <p className="text-3xl font-extrabold text-emerald-400 mt-1">
              {spotifyStats.minutesListened}
            </p>
          </div>
          <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-5">
            <p className="text-xs uppercase text-gray-400 font-semibold">Top Genre</p>
            <p className="text-3xl font-extrabold text-white mt-1">
              {spotifyStats.topGenre}
            </p>
          </div>
          <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-5">
            <p className="text-xs uppercase text-gray-400 font-semibold">#1 Artist Minutes</p>
            <p className="text-3xl font-extrabold text-emerald-400 mt-1">
              {spotifyStats.topArtistMinutes}
            </p>
          </div>
          <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-5">
            <p className="text-xs uppercase text-gray-400 font-semibold">Global Fan Standing</p>
            <p className="text-xl font-extrabold text-white mt-1">
              {spotifyStats.globalStanding}
            </p>
          </div>
        </section>

        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 bg-neutral-900 border border-neutral-800 rounded-2xl p-5">
            <h2 className="text-xl font-bold mb-4 text-emerald-400">
              #1 Top Artist: {spotifyStats.topArtistName}
            </h2>
            <Tooltip content="21,899 mins • Top 0.05% Global Fan #30">
              <img
                src={spotifyStats.wrappedCardImage}
                alt="2026 Spotify Wrapped Top Artist KAC Music"
                className="w-full rounded-xl border border-neutral-700"
              />
            </Tooltip>
          </div>

          <div className="lg:col-span-7">
            <h2 className="text-xl font-bold mb-4 text-emerald-400">
              Top 5 Albums of 2026
            </h2>
            <Carousel items={topAlbums} />
          </div>
        </section>

        <section className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-emerald-400">Top 5 Songs</h2>
            <span className="text-xs text-gray-400">Select a song for details</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {topSongs.map((song) => (
              <div
                key={song.rank}
                className="flex items-center justify-between bg-neutral-950 border border-neutral-800 rounded-xl p-4 card-hover"
              >
                <div className="flex items-center gap-4">
                  <span className="text-2xl font-extrabold text-emerald-400 w-6">
                    {song.rank}
                  </span>
                  <div>
                    <h3 className="font-bold text-white">{song.title}</h3>
                    <p className="text-xs text-gray-400">{song.artist}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedSong(song)}
                  className="bg-emerald-500/15 hover:bg-emerald-500 text-emerald-300 hover:text-black font-semibold text-xs px-3 py-2 rounded-lg border border-emerald-500/30 transition"
                >
                  Track Info
                </button>
              </div>
            ))}
          </div>
        </section>
      </main>

      <Modal
        isOpen={Boolean(selectedSong)}
        onClose={() => setSelectedSong(null)}
        title={selectedSong ? `#${selectedSong.rank} • ${selectedSong.title}` : ""}
        subtitle={selectedSong ? `${selectedSong.artist} — ${selectedSong.album}` : ""}
      >
        <p>{selectedSong?.note}</p>
      </Modal>
    </div>
  );
};

export default Home;
