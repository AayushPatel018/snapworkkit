// app/tools/code-formatter/layout.tsx
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "HTML, CSS & JavaScript Code Formatter Online Free",
  description:
    "Beautify or minify HTML, CSS, and JavaScript snippets locally in your browser with custom indentation. Free, fast, and no code uploaded.",
  alternates: {
    canonical: "/tools/code-formatter",
  },
};

export default function CodeFormatterLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}