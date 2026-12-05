import type { Metadata } from "next";
import "@/components/tem-nine/src/styles.css";
import "@/components/tem-nine/src/brand.css";

export const metadata: Metadata = {
  title: "Open Atlas Journeys | Find your own kind of somewhere",
  description:
    "Explore sample destinations, holiday packages, stays, and travel services with Open Atlas Journeys.",
  icons: { icon: "/tem-nine/favicon.svg" },
};

export default function TemplateNineLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
