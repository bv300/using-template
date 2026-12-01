import type { Metadata } from "next";
import "@/components/tem-eight/template-eight.css";

export const metadata: Metadata = {
  title: "SAVO | Pasta Atelier",
  description: "Handmade pasta and memorable tables. An original editorial restaurant concept.",
};

export default function TemplateEightLayout({ children }: { children: React.ReactNode }) {
  return children;
}
