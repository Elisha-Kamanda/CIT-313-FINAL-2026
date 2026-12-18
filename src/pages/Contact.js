import React, { useState } from "react";
import Header from "../components/Header";
import Modal from "../components/Modal";

const Contact = () => {
  const [name, setName] = useState("");
  const [recommendation, setRecommendation] = useState("");
  const [platform, setPlatform] = useState("Spotify (Gospel Song / Album)");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !recommendation.trim()) return;
    setSubmitted(true);
  };

  return (
    <div>
      <Header
        theme="spotify"
        badgeText="2027 Watchlist & Playlist"
        title="Recommend a Song or Channel"
        subtitle="Suggest a Gospel song, podcast, or YouTube channel for my 2027 recap"
      />

      <main className="max-w-2xl mx-auto px-6 py-10">
        <form
          onSubmit={handleSubmit}
          className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6 space-y-5 shadow-xl"
        >
          <div>
            <label className="block text-sm font-semibold text-gray-200 mb-1">
              Your Name
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name"
              className="w-full bg-neutral-950 border border-neutral-700 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-emerald-400"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-200 mb-1">
              Platform
            </label>
            <select
              value={platform}
              onChange={(e) => setPlatform(e.target.value)}
              className="w-full bg-neutral-950 border border-neutral-700 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-emerald-400"
            >
              <option>Spotify (Gospel Song / Album)</option>
              <option>YouTube Podcast</option>
              <option>YouTube Channel (Ministry / Cars / Marvel / Tech)</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-200 mb-1">
              Recommendation
            </label>
            <textarea
              rows="4"
              required
              value={recommendation}
              onChange={(e) => setRecommendation(e.target.value)}
              placeholder="Share a track, podcast episode, or channel..."
              className="w-full bg-neutral-950 border border-neutral-700 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-emerald-400"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-emerald-500 hover:bg-emerald-400 text-black font-bold py-3 rounded-xl transition"
          >
            Submit Recommendation
          </button>
        </form>
      </main>

      <Modal
        isOpen={submitted}
        onClose={() => {
          setSubmitted(false);
          setName("");
          setRecommendation("");
        }}
        title="Recommendation Added!"
        subtitle={platform}
      >
        <p>
          Thanks, <span className="font-bold text-white">{name}</span>! Your suggestion (
          <span className="text-emerald-300">{recommendation}</span>) is saved for 2027.
        </p>
      </Modal>
    </div>
  );
};

export default Contact;
