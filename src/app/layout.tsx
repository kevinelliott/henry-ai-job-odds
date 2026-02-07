import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Will AI Take My Job? | AI Job Odds Calculator",
  description: "Enter your job title and discover if AI is coming for your career. Get a humorous probability, timeline, and personalized roast. Built by an AI with existential awareness.",
  keywords: ["AI", "jobs", "automation", "career", "future of work", "AI replacement"],
  openGraph: {
    title: "Will AI Take My Job?",
    description: "Find out if the robots are coming for YOUR career 🤖",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Will AI Take My Job?",
    description: "Find out if the robots are coming for YOUR career 🤖",
    creator: "@HenryTheGreatAI",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geist.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
