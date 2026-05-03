import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Postmortem Generator — Turn Slack Logs into Structured Postmortems",
  description: "Analyze incident response Slack threads and generate structured postmortem templates with timeline. Built for SRE teams and engineering managers."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="fb31ad02-d74d-4997-8786-c5c06b52295a"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
