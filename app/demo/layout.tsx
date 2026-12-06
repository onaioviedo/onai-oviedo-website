import type { Metadata } from "next";
import "./demo.css";

export const metadata: Metadata = { title: "Ejemplos de navegación — Onai Oviedo", robots: { index: false, follow: false } };

export default function DemoLayout({ children }: { children: React.ReactNode }) {
  return children;
}
