import React from "react";

export default function Button({ label, customStyle }) {
  return (
    <button
      className="text-black text-[11px] font-semibold px-7 py-3"
      style={customStyle}
    >
      {label}
    </button>
  );
}
