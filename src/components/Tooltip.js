import React from "react";

const Tooltip = ({ children, content }) => {
  return (
    <div className="relative group inline-block w-full">
      {children}
      <div className="pointer-events-none absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 hidden group-hover:block bg-emerald-500 text-black font-bold text-xs px-3 py-1.5 rounded-lg shadow-lg whitespace-nowrap z-30">
        {content}
      </div>
    </div>
  );
};

export default Tooltip;
