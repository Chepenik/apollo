import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Apollo Protocol Whitepaper",
  description: "The full Apollo whitepaper: a first-principles protocol for preventing and resolving foot, ankle, knee and hip dysfunction.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
