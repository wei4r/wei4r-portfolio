import type { Metadata } from "next";
import type { ReactNode } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { BlogBodyTheme } from "../components/blog/BlogBodyTheme";

export const metadata: Metadata = {
  title: "Blog",
  description: "Notes and posts from wei4r.",
  alternates: {
    canonical: "/blog",
    types: {
      "application/rss+xml": "/blog/rss.xml",
    },
  },
};

export default function BlogLayout({ children }: { children: ReactNode }) {
  return (
    <main className="blog-reading flex min-h-screen w-full max-w-full flex-col bg-[#f6f3ee] text-[#2c2a26]">
      <BlogBodyTheme />
      <a
        href="#blog-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-20 focus:rounded focus:bg-[#1f1d1a] focus:px-4 focus:py-3 focus:text-white px-4 py-3"
      >
        Skip to content
      </a>
      <Navbar />
      <div
        id="blog-content"
        className="mx-auto w-full max-w-3xl flex-1 px-6 pb-16 pt-24 sm:px-8"
      >
        {children}
      </div>
      <Footer />
    </main>
  );
}
