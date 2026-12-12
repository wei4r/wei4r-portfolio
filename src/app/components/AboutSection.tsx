"use client";
import React, { useTransition, useState, ReactNode } from "react";
import Image from "next/image";
import TabButton from "./TabButton";
import { space_mono } from "../fonts";

interface TabData {
  title: string;
  id: string;
  content: ReactNode;
}

const TAB_DATA: TabData[] = [
  {
    title: "Skills",
    id: "skills",
    content: (
      <div className="space-y-2">
        <div>
          <span className="text-white font-semibold">AI & LLM Systems:</span>
          <span className="text-[#ADB7BE] ml-2">AWS Bedrock, RAG, AI Agents, Multi-Agent Systems, Prompt Engineering</span>
        </div>
        <div>
          <span className="text-white font-semibold">AI-Assisted Development:</span>
          <span className="text-[#ADB7BE] ml-2">Claude Code, Agentic Coding Workflows</span>
        </div>
        <div>
          <span className="text-white font-semibold">Cloud & Infrastructure:</span>
          <span className="text-[#ADB7BE] ml-2">AWS (Lambda, Bedrock, CloudWatch), Docker, Kubernetes</span>
        </div>
        <div>
          <span className="text-white font-semibold">Languages & Frameworks:</span>
          <span className="text-[#ADB7BE] ml-2">Python, TypeScript, Java, React, Next.js, Node.js, Django</span>
        </div>
      </div>
    ),
  },
  {
    title: "Education",
    id: "education",
    content: (
      <ul className="list-disc pl-2 space-y-2">
        <li>
          <span className="text-white font-semibold">Virginia Tech</span>
          <span className="text-[#ADB7BE] block">Master of Engineering - Computer Science (2023-2024)</span>
        </li>
        <li>
          <span className="text-white font-semibold">National Yang Ming Chiao Tung University</span>
          <span className="text-[#ADB7BE] block">Double B.S. in Computer Science and Biological Science & Technology (2018-2022)</span>
        </li>
      </ul>
    ),
  },
  {
    title: "Experience",
    id: "experience",
    content: (
      <ul className="list-disc pl-2 space-y-2">
        <li>
          <span className="text-yellow-400 font-semibold">Software Development Engineer - Amazon, Taipei (Sep 2025 - Present)</span>
          <span className="text-[#ADB7BE] block">Ring&apos;s generative-AI assistant for camera videos on AWS Bedrock and Lambda</span>
        </li>
        <li>
          <span className="text-white font-semibold">Software Engineer - TSMC, Hsinchu (Mar 2025 - Sep 2025)</span>
          <span className="text-[#ADB7BE] block">Enterprise RESTful Java APIs on AKS and a RAG text-to-SQL service</span>
        </li>
        <li>
          <span className="text-white font-semibold">Research & Development Intern - SHOPLINE, Taipei (Jul 2022 - Feb 2023)</span>
        </li>
        <li>
          <span className="text-white font-semibold">Undergraduate Researcher - BioXGEM Lab, NYCU (Jul 2020 - Jun 2022)</span>
        </li>
      </ul>
    ),
  },
];

const AboutSection = () => {
  const [tab, setTab] = useState<string>("skills");
  const [isPending, startTransition] = useTransition();

  const handleTabChange = (id: string): void => {
    startTransition(() => {
      setTab(id);
    });
  };

  return (
    <section className="text-white sm:pt-[5%] pt-[15%] min-h-screen" id="about">
      <div className="md:grid md:grid-cols-2 gap-8 items-center py-8 px-8 sm:px-4 xl:gap-16 sm:py-16 xl:px-16">
        <div className="sm:flex flex-col h-full hidden">
          <Image className="self-center pb-4 sm:py-12 w-[300px] sm:w-full" src="/images/about-image.jpg" width={500} height={500} alt="About Me" />
        </div>
        <div className="sm:mt-4 md:mt-0 text-left flex flex-col h-full">
          <h2 className={`text-4xl font-bold text-white mb-4 ${space_mono.className}`}>About Me</h2>
          <p className="text-base lg:text-lg">
            I am a Software Development Engineer at Amazon in Taipei, building production <span className="highlight">generative-AI</span> systems on <span className="highlight">AWS</span> and working hands-on with <span className="highlight">agentic workflows</span>.
            I previously delivered enterprise APIs and <span className="highlight">RAG</span>-based data services, and I hold an M.Eng. in Computer Science from Virginia Tech.
          </p>
          <div className={`flex flex-row justify-start mt-8 ${space_mono.className}`} >
            <TabButton
              selectTab={() => handleTabChange("skills")}
              active={tab === "skills"}
            >
              {" "}
              Skills{" "}
            </TabButton>
            <TabButton
              selectTab={() => handleTabChange("education")}
              active={tab === "education"}
            >
              {" "}
              Education{" "}
            </TabButton>
            <TabButton
              selectTab={() => handleTabChange("experience")}
              active={tab === "experience"}
            >
              {" "}
              Experience{" "}
            </TabButton>
          </div>
          <div className={`mt-4 ${space_mono.className}`}>
            {TAB_DATA.find((t) => t.id === tab)?.content}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;