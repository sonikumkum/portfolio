import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kumkum Soni | Software Developer",
  description:
    "Portfolio of Kumkum Soni, an MCA graduate and SDE Trainee working across React, TypeScript, Node.js, REST APIs, and SQL.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
