import type { Metadata } from "next";
import type { ReactNode } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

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
    <main className="flex min-h-screen w-full max-w-full flex-col bg-[#050912]">
      <Navbar />
      <div className="container mx-auto w-full max-w-3xl flex-1 px-6 pb-16 pt-24 sm:px-8">
        {children}
      </div>
      <Footer />
    </main>
  );
}
