"use client";
import Navbar from "./Navbar";
import AboutSection from "./AboutSection";
import ProjectsSection from "./ProjectsSection";
import Footer from "./Footer";
import FirstPage from "./FirstPage";
import { Provider } from "react-redux";
import { store } from "../../redux/store";
import type { ReactNode } from "react";

export default function HomePage({ latestPosts }: { latestPosts: ReactNode }) {
  return (
    <Provider store={store}>
      <main className="flex min-h-screen flex-col w-full max-w-full">
        <Navbar />
        <div className="container pt-16 sm:pt-24 sm:px-8 xl:px-12 pb-4 w-full max-w-full">
          <FirstPage />
          <AboutSection />
          <ProjectsSection />
          {latestPosts}
        </div>
        <Footer />
      </main>
    </Provider>
  );
}
