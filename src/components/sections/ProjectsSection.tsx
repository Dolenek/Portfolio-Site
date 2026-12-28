import { ArrowRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import { PageLink } from "../common/PageLink";

import { featuredProjects, type Project } from "../../data/projects";
import { ProjectCard, type ProjectCopy } from "./projects/ProjectCard";

type ProjectCopyMap = Record<Project["id"], ProjectCopy>;

type ProjectsSectionProps = {
  alignOffset?: number;
  headingKey?: string;
  primary?: boolean;
  items?: Project[];
  sectionId?: string;
  showMoreLink?: boolean;
  trackInScrollSpy?: boolean;
};

export function ProjectsSection({
  alignOffset = 0,
  headingKey = "projects.heading",
  primary = false,
  items = featuredProjects,
  sectionId = "projects",
  showMoreLink = true,
  trackInScrollSpy = true
}: ProjectsSectionProps) {
  const { t } = useTranslation();
  const projectCopy = t("projects.items", { returnObjects: true }) as ProjectCopyMap;
  const techLabel = t("projects.techLabel");
  const Heading = primary ? "h1" : "h2";
  const headingId = `${sectionId}-heading`;

  return (
    <section
      id={sectionId}
      data-section={trackInScrollSpy ? sectionId : undefined}
      className="projects-river"
      aria-labelledby={headingId}
    >
      <header className="projects-river__header">
        <Heading id={headingId} className="projects-river__title">{t(headingKey)}</Heading>
      </header>

      <ol className="projects-river__list">
        {items.map((project, index) => (
          <ProjectCard
            key={project.id}
            project={project}
            priority={primary && index === 0}
            copy={projectCopy[project.id]}
            align={(index + alignOffset) % 2 === 0 ? "left" : "right"}
            techLabel={techLabel}
          />
        ))}
      </ol>

      {showMoreLink ? (
        <div className="projects-river__more">
          <PageLink to="/projects" className="projects-river__more-link">
            <span>{t("projects.moreCta")}</span>
            <ArrowRight className="projects-river__more-icon" />
          </PageLink>
        </div>
      ) : null}
    </section>
  );
}
