// app/layout.js
import "./globals.css";
import { Orbitron, Inter } from "next/font/google";

const orbitron = Orbitron({ subsets: ["latin"], weight: ["500", "700"] });
const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Nikos Siamagkas - Portfolio",
  description:
    "A showcase of my work and creative journey. Full-stack web developer specializing in Next.js, React, and modern web technologies.",
  keywords: [
    "portfolio",
    "web developer",
    "Next.js",
    "React",
    "full-stack",
    "frontend",
    "backend",
  ],
  authors: [{ name: "Nikos Siamagkas" }],
  creator: "Nikos Siamagkas",
  openGraph: {
    title: "Nikos Siamagkas - Portfolio",
    description:
      "A showcase of my work and creative journey. Full-stack web developer specializing in Next.js, React, and modern web technologies.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nikos Siamagkas - Portfolio",
    description:
      "A showcase of my work and creative journey. Full-stack web developer specializing in Next.js, React, and modern web technologies.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${orbitron.className}`}
        style={
          {
            "--font-orbitron": orbitron.style.fontFamily,
            "--font-inter": inter.style.fontFamily,
          } as React.CSSProperties
        }
      >
        {children}
      </body>
    </html>
  );
}
