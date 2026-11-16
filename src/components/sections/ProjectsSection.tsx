import { memo } from "react";
import { ArrowRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";

import { featuredProjects, type Project } from "../../data/projects";
import { ProjectCard, type ProjectCopy } from "./projects/ProjectCard";
import "./projects/ProjectsSection.base.css";
import "./projects/ProjectsSection.responsive.css";

type ProjectCopyMap = Record<Project["id"], ProjectCopy>;

type ProjectsSectionProps = {
  alignOffset?: number;
  headingKey?: string;
  introKey?: string;
  items?: Project[];
  sectionId?: string;
  showMoreLink?: boolean;
  trackInScrollSpy?: boolean;
};

const ProjectsSectionComponent = ({
  alignOffset = 0,
  headingKey = "projects.heading",
  introKey,
  items = featuredProjects,
  sectionId = "projects",
  showMoreLink = true,
  trackInScrollSpy = true
}: ProjectsSectionProps) => {
  const { t } = useTranslation();
  const projectCopy = t("projects.items", { returnObjects: true }) as ProjectCopyMap;
  const techLabel = t("projects.techLabel");
  const headingId = `${sectionId}-heading`;

  return (
    <section
      id={sectionId}
      data-section={trackInScrollSpy ? sectionId : undefined}
      className="projects-river"
      aria-labelledby={headingId}
    >
      <header className="projects-river__header">
        <h2 id={headingId} className="projects-river__title">{t(headingKey)}</h2>
        {introKey ? <p className="projects-river__subtitle">{t(introKey)}</p> : null}
      </header>

      <ol className="projects-river__list">
        {items.map((project, index) => (
          <ProjectCard
            key={project.id}
            project={project}
            copy={projectCopy[project.id]}
            align={(index + alignOffset) % 2 === 0 ? "left" : "right"}
            techLabel={techLabel}
          />
        ))}
      </ol>

      {showMoreLink ? (
        <div className="projects-river__more">
          <Link to="/projects" className="projects-river__more-link">
            <span>{t("projects.moreCta")}</span>
            <ArrowRight className="projects-river__more-icon" />
          </Link>
        </div>
      ) : null}
    </section>
  );
};

export const ProjectsSection = memo(ProjectsSectionComponent);
