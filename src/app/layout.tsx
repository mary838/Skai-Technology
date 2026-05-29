import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SKAI Technology — Web & App Development Agency in Cambodia",
  description:
    "SKAI Technology is a web and app development agency based in Phnom Penh, Cambodia. We build modern websites, mobile apps, and AI-powered solutions for startups and SMEs worldwide.",
    icons: {
      icon: "/assets/team/skai_technology_cambodia_logo.jpeg",
    }
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@500;600;700&family=JetBrains+Mono:wght@400;700&display=swap"
        />
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
