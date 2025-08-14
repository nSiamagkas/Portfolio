import React from "react";
import Link from "next/link";

export default function Buttons() {
  const scrollToAbout = () => {
    document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
  };
  return (
    <section className="text-center mb-20">
      <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
        <button
          onClick={scrollToAbout}
          className="border-2 border-[#00f5ff] text-[#00f5ff] px-8 py-3 rounded-lg 
                   hover:bg-[#00f5ff] hover:text-[#0a0f14] transition-all duration-300 neon-shadow
                   hover:scale-105 transform inline-block text-center font-medium"
        >
          About Me
        </button>
        <Link
          href="mailto:nikossiamagkas6@gmail.com?subject=Portfolio Inquiry&body=Hi, I'd like to discuss a project with you."
          className="border-2 border-[#00f5ff] text-[#00f5ff] px-8 py-3 rounded-lg 
                   hover:bg-[#00f5ff] hover:text-[#0a0f14] transition-all duration-300 neon-shadow
                   hover:scale-105 transform inline-block text-center font-medium"
        >
          Contact Me
        </Link>
      </div>
    </section>
  );
}
