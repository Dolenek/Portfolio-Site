import { ExternalLink, Github } from "lucide-react";
import { useTranslation } from "react-i18next";

import type { Project } from "../../../data/projects";
import { cn } from "../../../utils/cn";

export type ProjectCopy = {
  title: string;
  summary: string;
  details: string;
};

type ProjectCardProps = {
  project: Project;
  copy: ProjectCopy;
  align: "left" | "right";
  techLabel: string;
  priority: boolean;
};

type ProjectTitleProps = {
  project: Project;
  projectTitle: string;
};

const ProjectMedia = ({ project, projectTitle, priority }: ProjectTitleProps & { priority: boolean }) => {
  const { t } = useTranslation();
  const sizes = (priority ? "" : "auto, ") + project.previewImage?.sizes;
  const previewStyle = project.previewImage
    ? { aspectRatio: project.previewAspectRatio }
    : ({
        backgroundImage: `linear-gradient(135deg, ${project.previewGradient[0]}, ${project.previewGradient[1]})`
      } as const);
  const mediaHref = project.links.demo ?? project.links.github;
  const action = t(project.links.demo ? "projects.actions.demo" : "projects.actions.github");
  const labelValues = { project: projectTitle, action };
  const mediaContent = project.previewImage ? (
    <picture>
      {project.previewImage.sources.map((source) => (
        <source
          key={source.type}
          type={source.type}
          srcSet={source.srcSet}
          sizes={sizes}
        />
      ))}
      <img
        src={project.previewImage.src}
        alt={t("projects.actions.previewLabel", { project: projectTitle })}
        className="projects-river__media-image"
        sizes={sizes}
        srcSet={project.previewImage.srcSet}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "low"}
        decoding="async"
        width={project.previewImage.width}
        height={project.previewImage.height}
      />
    </picture>
  ) : null;

  if (!mediaHref) {
    return (
      <div className="projects-river__media" style={previewStyle}>
        {mediaContent}
      </div>
    );
  }

  return (
    <a
      href={mediaHref}
      target="_blank"
      rel="noopener noreferrer"
      className="projects-river__media"
      style={previewStyle}
      aria-label={t(
        project.previewImage ? "projects.actions.previewLinkLabel" : "projects.actions.linkLabel",
        labelValues
      )}
    >
      {mediaContent}
    </a>
  );
};

const ProjectStack = ({ project, techLabel }: { project: Project; techLabel: string }) => (
  <div className="projects-river__stack-group" aria-label={techLabel}>
    <span className="sr-only">{techLabel}</span>
    <ul className="projects-river__stack">
      {project.tech.map((tech) => (
        <li key={tech} className="projects-river__stack-item">
          {tech}
        </li>
      ))}
    </ul>
  </div>
);

const ProjectLinks = ({ project, projectTitle }: ProjectTitleProps) => {
  const { t } = useTranslation();
  const githubLabel = t("projects.actions.github");
  const demoLabel = t("projects.actions.demo");

  return (
    <div className="projects-river__links">
      {project.links.github ? (
        <a
          href={project.links.github}
          target="_blank"
          rel="noopener noreferrer"
          className="projects-river__link"
          aria-label={t("projects.actions.linkLabel", { project: projectTitle, action: githubLabel })}
        >
          <Github className="projects-river__link-icon" aria-hidden="true" />
          <span>{githubLabel}</span>
        </a>
      ) : null}
      {project.links.demo ? (
        <a
          href={project.links.demo}
          target="_blank"
          rel="noopener noreferrer"
          className="projects-river__link"
          aria-label={t("projects.actions.linkLabel", { project: projectTitle, action: demoLabel })}
        >
          <ExternalLink className="projects-river__link-icon" aria-hidden="true" />
          <span>{demoLabel}</span>
        </a>
      ) : null}
    </div>
  );
};

export const ProjectCard = ({
  project,
  copy,
  align,
  techLabel,
  priority
}: ProjectCardProps) => {
  const projectTitle = copy.title;

  return (
    <li
      className={cn("projects-river__node", {
        "projects-river__node--left": align === "left",
        "projects-river__node--right": align === "right"
      })}
    >
      <article
        className={cn("projects-river__card", {
          "projects-river__card--reversed": align === "right"
        })}
      >
        <ProjectMedia priority={priority} project={project} projectTitle={projectTitle} />

        <div className="projects-river__content">
          <div className="projects-river__copy">
            <h3 className="projects-river__name">{projectTitle}</h3>
            <p>{copy.summary}</p>
            <p>{copy.details}</p>
          </div>
          <ProjectStack project={project} techLabel={techLabel} />
          <ProjectLinks project={project} projectTitle={projectTitle} />
        </div>
      </article>
    </li>
  );
};
