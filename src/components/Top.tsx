import React from "react";

export default function Top() {
  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="fixed bottom-8 right-8 bg-[rgba(15,20,25,0.9)] backdrop-blur-md 
             border border-[#00f5ff] text-[#00f5ff] p-4 rounded-full
             hover:bg-[rgba(0,245,255,0.1)] transition-all duration-300 neon-shadow
             hover:scale-110 transform z-50 shadow-lg"
      aria-label="Back to top"
    >
      <svg
        className="w-6 h-6"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M5 10l7-7m0 0l7 7m-7-7v18"
        />
      </svg>
    </button>
  );
}
