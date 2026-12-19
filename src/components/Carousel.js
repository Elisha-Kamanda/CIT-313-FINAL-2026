import React, { useState } from "react";

const Carousel = ({ items }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % items.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + items.length) % items.length);
  };

  return (
    <div className="relative w-full overflow-hidden rounded-2xl bg-neutral-900 border border-neutral-800 shadow-xl">
      <div
        className="flex transition-transform duration-300 ease-out"
        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
      >
        {items.map((item, index) => (
          <div key={index} className="w-full flex-shrink-0">
            <div className="bg-neutral-950 flex justify-center items-center h-72 sm:h-80 overflow-hidden p-4">
              <img
                src={item.image}
                alt={item.title}
                className="h-full w-auto object-contain rounded-xl shadow-md"
              />
            </div>
            <div className="p-5 text-center bg-neutral-900">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                #{item.rank} Album of 2026
              </span>
              <h3 className="text-xl font-bold text-white mt-1">{item.title}</h3>
              <p className="text-sm font-semibold text-gray-300">{item.artist}</p>
              <p className="text-xs text-gray-400 mt-1">{item.description}</p>
            </div>
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={prevSlide}
        className="absolute top-1/3 left-3 transform -translate-y-1/2 bg-black/80 hover:bg-emerald-600 text-white font-semibold px-3 py-2 rounded-lg text-sm transition"
      >
        Prev
      </button>
      <button
        type="button"
        onClick={nextSlide}
        className="absolute top-1/3 right-3 transform -translate-y-1/2 bg-black/80 hover:bg-emerald-600 text-white font-semibold px-3 py-2 rounded-lg text-sm transition"
      >
        Next
      </button>

      <div className="flex justify-center gap-2 pb-4 bg-neutral-900">
        {items.map((_, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => setCurrentIndex(idx)}
            className={`h-2.5 rounded-full transition-all ${
              idx === currentIndex ? "w-6 bg-emerald-400" : "w-2.5 bg-neutral-600"
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default Carousel;
