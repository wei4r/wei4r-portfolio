import React from "react";
import { CodeBracketIcon, EyeIcon } from "@heroicons/react/24/outline";
import Link from "next/link";

interface ProjectCardProps {
  imgUrl: string;
  title: string;
  description: string;
  gitUrl: string;
  previewUrl: string;
}

const ProjectCard = ({ imgUrl, title, description, gitUrl, previewUrl }: ProjectCardProps) => {
  return (
    <article className="project-card">
      <div
        className="project-card-media"
        style={{ backgroundImage: `url(${imgUrl})` }}
      >
        <div className="project-card-overlay">
          <Link
            href={gitUrl}
            aria-label={`${title} code`}
            className="project-card-action"
          >
            <CodeBracketIcon className="h-6 w-6" aria-hidden="true" />
          </Link>
          <Link
            href={previewUrl}
            aria-label={`${title} preview`}
            className="project-card-action"
          >
            <EyeIcon className="h-6 w-6" aria-hidden="true" />
          </Link>
        </div>
      </div>
      <div className="project-card-body">
        <h3 className="project-card-title">{title}</h3>
        <p className="project-card-description">{description}</p>
      </div>
    </article>
  );
};

export default ProjectCard;
