import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Optimization",
  description: "Optimization page",
};

export default function OptimizationLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <section>{children}</section>;
}
