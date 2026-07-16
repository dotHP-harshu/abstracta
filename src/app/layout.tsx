import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Abstracta — Cozy AI Sketchbook Companion",
  description:
    "A cozy AI sketchbook companion that helps people build a relaxing drawing habit with simple, rhythmic pen pattern recipes.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
