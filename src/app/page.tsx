"use client";

import Buttons from "@/components/Buttons";
import Projects from "@/components/Projects";
import Header from "@/components/Header";
import AboutMe from "@/components/AboutMe";
import Top from "@/components/Top";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-[#0a0f14] to-[#06080b] text-[#e0e8f0]">
      <Header />
      <Buttons />
      <Projects />
      <AboutMe />
      <Top />
    </main>
  );
}
