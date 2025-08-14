import React from "react";
import Image from "next/image";

interface Project {
  title: string;
  description: string;
  url: string;
  icon: string;
}

const projects: Project[] = [
  {
    title: "E-Commerce Store",
    description:
      "A demo online store with cart, payments, and admin dashboard. Built with Next.js and modern web technologies.",
    url: "https://next-store-seven-tau.vercel.app/",
    icon: "/ecommerce-icon.png",
  },
  {
    title: "Quiz Application",
    description:
      "Interactive quiz platform with dynamic questions, scoring system, and real-time results. Clean, user-friendly interface.",
    url: "https://quiz-app-next-js-navy.vercel.app/",
    icon: "/quiz-icon.png",
  },
];

export default function Projects() {
  const handleProjectClick = (url: string) => {
    try {
      window.open(url, "_blank", "noopener,noreferrer");
    } catch (error) {
      console.error("Failed to open project URL:", error);
      // Fallback: try to navigate in the same tab
      window.location.href = url;
    }
  };

  return (
    <section className="max-w-6xl mx-auto px-6 pb-20">
      <h2 className="text-3xl font-heading neon-text text-[#00f5ff] text-center mb-12">
        Featured Projects
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-4xl mx-auto">
        {projects.map((project, i) => (
          <div
            key={i}
            className="bg-[rgba(15,20,25,0.7)] backdrop-blur-md border border-[rgba(0,245,255,0.2)] 
                  rounded-xl p-8 hover:border-[#00f5ff] hover:neon-shadow transition-all duration-300
                  hover:transform hover:scale-105 hover:-translate-y-2 group cursor-pointer"
            onClick={() => handleProjectClick(project.url)}
          >
            <div
              className="h-48 bg-gradient-to-br from-[rgba(0,245,255,0.1)] to-transparent 
                      rounded-lg mb-6 flex items-center justify-center relative"
            >
              <Image
                src={project.icon}
                alt={`${project.title} project icon`}
                width={200}
                height={120}
                style={{ width: "100%", height: "100%" }}
                className="opacity-70 group-hover:opacity-100 transition-opacity object-contain"
              />
            </div>
            <h3 className="text-2xl font-heading neon-text text-[#00f5ff] mb-3">
              {project.title}
            </h3>
            <p className="text-[#9aa4af] leading-relaxed mb-4">
              {project.description}
            </p>
            <div className="text-[#00f5ff] text-sm opacity-70 group-hover:opacity-100 transition-opacity">
              Click to view project →
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
