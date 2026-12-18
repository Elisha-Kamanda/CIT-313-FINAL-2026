import React from "react";

const Modal = ({ isOpen, onClose, title, subtitle, accent = "emerald", children }) => {
  if (!isOpen) return null;

  const isRed = accent === "red";
  const titleColor = isRed ? "text-red-400" : "text-emerald-400";
  const borderColor = isRed ? "border-red-500/40" : "border-emerald-500/40";
  const btnColor = isRed
    ? "bg-red-600 hover:bg-red-500 text-white"
    : "bg-emerald-500 hover:bg-emerald-400 text-black";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
      onClick={onClose}
    >
      <div
        className={`bg-neutral-900 border ${borderColor} rounded-2xl max-w-md w-full p-6 shadow-2xl text-white`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between mb-3">
          <div>
            <h3 className={`text-xl font-bold ${titleColor}`}>{title}</h3>
            {subtitle && <p className="text-xs text-gray-400 mt-0.5">{subtitle}</p>}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-gray-400 hover:text-white text-xl font-bold px-2"
          >
            &times;
          </button>
        </div>
        <div className="text-sm text-gray-200 leading-relaxed">{children}</div>
        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className={`${btnColor} font-bold px-4 py-2 rounded-lg text-sm transition`}
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default Modal;
