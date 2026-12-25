import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Give Feedback",
  description: "Share feedback to help improve the Apollo best practices for foot and lower body health.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
