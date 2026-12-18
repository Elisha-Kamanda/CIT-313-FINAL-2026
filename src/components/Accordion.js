import React, { useState } from "react";

const Accordion = ({ title, content, accent = "emerald" }) => {
  const [isOpen, setIsOpen] = useState(false);
  const iconColor = accent === "red" ? "text-red-500" : "text-emerald-400";

  return (
    <div className="border-b border-neutral-800 last:border-b-0">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full text-left py-4 px-5 text-base font-semibold text-gray-100 hover:bg-neutral-800/70 flex justify-between items-center transition"
      >
        <span>{title}</span>
        <span className={`${iconColor} text-xl font-bold ml-4`}>
          {isOpen ? "-" : "+"}
        </span>
      </button>
      {isOpen && (
        <div className="px-5 pb-4 text-sm text-gray-300 leading-relaxed bg-neutral-900/50">
          {content}
        </div>
      )}
    </div>
  );
};

export default Accordion;
