import React from "react";

export default function AboutMe() {
  return (
    <section id="about" className="max-w-4xl mx-auto px-6 pb-20">
      <h2 className="text-3xl font-heading neon-text text-[#00f5ff] text-center mb-12">
        About Me
      </h2>
      <div
        className="bg-[rgba(15,20,25,0.7)] backdrop-blur-md border border-[rgba(0,245,255,0.2)] 
                  rounded-xl p-8 lg:p-12"
      >
        <p className="text-lg lg:text-xl text-[#9aa4af] leading-relaxed mb-6">
          I&apos;m a passionate web developer who loves creating modern,
          user-friendly applications. I specialize in Next.js, React, and
          full-stack development, turning ideas into elegant digital solutions.
          When I&apos;m not coding, you&apos;ll find me exploring new
          technologies and contributing to open-source projects.
        </p>
      </div>
    </section>
  );
}
