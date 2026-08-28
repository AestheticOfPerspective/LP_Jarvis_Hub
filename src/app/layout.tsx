import type { Metadata } from "next";
import "./globals.css";
import "@/styles/styles.css";
import "@/styles/shared.css";
import "@/styles/arcade-skin.css";

export const metadata: Metadata = {
  title: "Jarvis Hub",
  description: "A personal AI command hub with supervisor, agents, memory, and observability.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@500;600;700&family=Orbitron:wght@700;900&family=Press+Start+2P&family=Share+Tech+Mono&family=Space+Grotesk:wght@500;600;700&display=swap" rel="stylesheet" />
        {children}
      </body>
    </html>
  );
}
