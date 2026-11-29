import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://aya968.github.io/Aya_Ali/"),
  title: "Aya Ali | AI Engineer",
  description:
    "Aya Ali is an AI Engineer focused on AI Engineering, Generative AI, LLMs, RAG, and Natural Language Processing.",
  openGraph: {
    title: "Aya Ali | AI Engineer",
    description:
      "Building intelligent AI systems that turn complex problems into practical solutions, with a focus on Generative AI, LLMs, RAG, and NLP.",
    type: "website",
    images: [{ url: "/Aya_Ali/og-image.svg", width: 1200, height: 630, alt: "Aya Ali — AI Engineer" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Aya Ali | AI Engineer",
    description: "AI Engineering, Generative AI, LLMs, RAG, and NLP.",
    images: ["/Aya_Ali/og-image.svg"],
  },
  icons: { apple: "/Aya_Ali/apple-touch-icon.svg" },
  other: { "theme-color": "#172A27" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full">{children}</body>
    </html>
  );
}
