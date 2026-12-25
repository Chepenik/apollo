import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Endorse the Best Practices",
  description: "Health professionals can formally endorse the Apollo best practices for lower extremity health.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
