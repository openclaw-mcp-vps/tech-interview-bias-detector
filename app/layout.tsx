import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Interview Bias Detector – Fairer Hiring for Tech Teams",
  description: "Analyze technical interview feedback for gender and racial bias patterns. Get bias scores, explanations, and analytics dashboards."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="11c5662d-1b6a-443f-bb8b-3a7fa570ee53"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
