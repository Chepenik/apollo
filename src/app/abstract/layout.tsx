import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "What Is the Apollo Protocol?",
  description: "A short summary of Apollo, an open protocol for lower extremity health built on lifestyle choices and natural movement.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
