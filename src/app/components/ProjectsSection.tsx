"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import ProjectCard from "./ProjectCard";
import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/24/outline";
import ErrorBoundary from "./ErrorBoundary";

interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  gitUrl: string;
  previewUrl: string;
}

const projectsData: Project[] = [
  {
    id: 1,
    title: "CoverCraft AI",
    description: "Multi-agent cover letter generator that analyzes resumes, researches jobs/companies, and creates personalized cover letters using Google's Agent Development Kit",
    image: "/images/projects/1.png",
    gitUrl: "https://github.com/wei4r/covercraft-ai",
    previewUrl: "https://github.com/wei4r/covercraft-ai",
  },
  {
    id: 2,
    title: "FDA Drug Approval Prediction",
    description: "This project utilizes machine learning to predict whether compounds will be approved by the FDA as drugs",
    image: "/images/projects/4.png",
    gitUrl: "https://github.com/wei4r/FDA-Approval-Prediction",
    previewUrl: "https://github.com/wei4r/FDA-Approval-Prediction",
  },
  {
    id: 3,
    title: "wei4r.type",
    description: "Zhuyin typing game built with Next.js",
    image: "/images/projects/2.png",
    gitUrl: "https://github.com/wei4r/wei4r.type",
    previewUrl: "https://type.wei4r.com",
  },
  {
    id: 4,
    title: "BookShelf",
    description: "Innovative online platform designed to enhance the book purchasing experience.",
    image: "/images/projects/3.png",
    gitUrl: "https://github.com/wei4r/BookShelf",
    previewUrl: "https://github.com/wei4r/BookShelf",
  },
  {
    id: 5,
    title: "Spaceship Game",
    description: "Simple Spaceship Game built with Vanilla JS",
    image: "/images/projects/5.png",
    gitUrl: "https://github.com/wei4r/Spaceship-Game",
    previewUrl: "https://github.com/wei4r/Spaceship-Game",
  },
];

const ProjectsSection = () => {
  const ref = useRef<HTMLUListElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const updateScrollState = useCallback(() => {
    const node = ref.current;
    if (!node) return;
    const maxScroll = node.scrollWidth - node.clientWidth;
    setCanScrollLeft(node.scrollLeft > 4);
    setCanScrollRight(node.scrollLeft < maxScroll - 4);
  }, []);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    updateScrollState();
    node.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState);
    return () => {
      node.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
    };
  }, [updateScrollState]);

  const scrollByCard = (direction: -1 | 1) => {
    const node = ref.current;
    if (!node) return;
    const card = node.querySelector("li");
    const styles = window.getComputedStyle(node);
    const gap = Number.parseFloat(styles.columnGap || styles.gap || "0") || 0;
    const amount = card ? card.getBoundingClientRect().width + gap : node.clientWidth * 0.8;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    node.scrollBy({ left: direction * amount, behavior: reduceMotion ? "auto" : "smooth" });
  };

  return (
    <ErrorBoundary>
      <section id="projects" className="scroll-mt-16">
        <h2 className="text-center text-4xl font-bold text-white mt-4 mb-6">
          My Projects
        </h2>
        <div
          className={`projects-rail${canScrollLeft ? " can-scroll-left" : ""}${canScrollRight ? " can-scroll-right" : ""}`}
        >
          <button
            type="button"
            className="projects-arrow projects-arrow-prev"
            aria-label="Previous projects"
            disabled={!canScrollLeft}
            onClick={() => scrollByCard(-1)}
          >
            <ChevronLeftIcon className="h-5 w-5" aria-hidden="true" />
          </button>
          <ul
            ref={ref}
            className="projects-scroller"
            tabIndex={0}
            aria-label="Projects"
            onKeyDown={(event) => {
              if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
              event.preventDefault();
              const node = ref.current;
              if (!node) return;
              const card = node.querySelector("li");
              const styles = window.getComputedStyle(node);
              const gap = Number.parseFloat(styles.columnGap || styles.gap || "0") || 0;
              const amount = card ? card.getBoundingClientRect().width + gap : node.clientWidth * 0.8;
              node.scrollBy({ left: (event.key === "ArrowRight" ? 1 : -1) * amount, behavior: "auto" });
            }}
          >
            {projectsData.map((project) => (
              <li key={project.id}>
                <ErrorBoundary>
                  <ProjectCard
                    title={project.title}
                    description={project.description}
                    imgUrl={project.image}
                    gitUrl={project.gitUrl}
                    previewUrl={project.previewUrl}
                  />
                </ErrorBoundary>
              </li>
            ))}
          </ul>
          <button
            type="button"
            className="projects-arrow projects-arrow-next"
            aria-label="Next projects"
            disabled={!canScrollRight}
            onClick={() => scrollByCard(1)}
          >
            <ChevronRightIcon className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </section>
    </ErrorBoundary>
  );
};

export default ProjectsSection;
