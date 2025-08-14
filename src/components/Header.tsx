import React from "react";

export default function Header() {
  return (
    <header className="pt-20 pb-16 text-center">
      <div className="max-w-4xl mx-auto px-6">
        <h1 className="text-6xl md:text-7xl font-heading neon-text text-[#00f5ff] mb-4">
          PORTFOLIO
        </h1>
        <p className="text-xl text-[#9aa4af] mb-8 max-w-2xl mx-auto">
          A showcase of my work and creative journey
        </p>
      </div>
    </header>
  );
}
