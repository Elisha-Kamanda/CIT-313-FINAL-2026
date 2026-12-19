import React, { useState } from "react";
import Header from "../components/Header";
import Accordion from "../components/Accordion";
import Modal from "../components/Modal";
import { topYoutubePodcasts, topYoutubeChannels } from "../data/recapData";

const YoutubeRecap = () => {
  const [selectedChannel, setSelectedChannel] = useState(null);

  return (
    <div>
      <Header
        theme="youtube"
        badgeText="YouTube 2026 Recap"
        title="Top Podcasts & Channels"
        subtitle="My most-watched YouTube podcasts and top 5 visited channels of 2026"
      />

      <main className="max-w-6xl mx-auto px-6 py-10 space-y-12">
        <section>
          <h2 className="text-2xl font-extrabold text-red-500 mb-6">
            Top 3 YouTube Podcasts (In Order)
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {topYoutubePodcasts.map((podcast) => (
              <div
                key={podcast.rank}
                className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6 card-hover"
              >
                <span className="inline-block bg-red-600/20 text-red-400 border border-red-500/30 text-xs font-extrabold px-3 py-1 rounded-full mb-4">
                  #{podcast.rank} Podcast
                </span>
                <h3 className="text-xl font-extrabold text-white mb-1">
                  {podcast.title}
                </h3>
                <p className="text-xs font-semibold text-red-400 mb-3">
                  {podcast.category}
                </p>
                <p className="text-sm text-gray-300 leading-relaxed">
                  {podcast.summary}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-extrabold text-red-500">
              Top 5 Visited YouTube Channels
            </h2>
            <span className="text-xs text-gray-400">Click any channel for details</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {topYoutubeChannels.map((channel) => (
              <div
                key={channel.rank}
                className="bg-neutral-900 border border-neutral-800 rounded-2xl overflow-hidden flex flex-col justify-between card-hover"
              >
                <div>
                  <div className="bg-neutral-950 h-52 flex items-center justify-center overflow-hidden">
                    <img
                      src={channel.image}
                      alt={channel.name}
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
                  <div className="p-5">
                    <span className="text-xs font-bold uppercase text-red-400">
                      #{channel.rank} Visited Channel
                    </span>
                    <h3 className="text-xl font-extrabold text-white mt-1">
                      {channel.name}
                    </h3>
                    <p className="text-xs text-gray-400 font-semibold mt-1">
                      {channel.category}
                    </p>
                    <p className="text-sm text-gray-300 mt-3 leading-relaxed">
                      {channel.description}
                    </p>
                  </div>
                </div>

                <div className="px-5 pb-5">
                  <button
                    type="button"
                    onClick={() => setSelectedChannel(channel)}
                    className="w-full bg-red-600/20 hover:bg-red-600 text-red-300 hover:text-white font-semibold text-xs py-2.5 rounded-xl border border-red-500/30 transition"
                  >
                    Channel Spotlight
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-neutral-900 border border-neutral-800 rounded-2xl overflow-hidden">
          <div className="p-5 border-b border-neutral-800">
            <h2 className="text-xl font-bold text-red-500">
              Channel Ranking Quick Notes
            </h2>
          </div>
          {topYoutubeChannels.map((channel) => (
            <Accordion
              key={channel.rank}
              accent="red"
              title={`#${channel.rank} • ${channel.name} (${channel.category})`}
              content={channel.description}
            />
          ))}
        </section>
      </main>

      <Modal
        isOpen={Boolean(selectedChannel)}
        onClose={() => setSelectedChannel(null)}
        accent="red"
        title={selectedChannel ? `#${selectedChannel.rank} ${selectedChannel.name}` : ""}
        subtitle={selectedChannel?.category}
      >
        {selectedChannel && (
          <div className="space-y-3">
            <img
              src={selectedChannel.image}
              alt={selectedChannel.name}
              className="w-full h-44 object-cover rounded-xl border border-neutral-700"
            />
            <p>{selectedChannel.description}</p>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default YoutubeRecap;
