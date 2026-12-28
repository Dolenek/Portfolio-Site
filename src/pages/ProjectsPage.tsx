import { ArrowLeft } from "lucide-react";
import { useTranslation } from "react-i18next";

import { PageLink } from "../components/common/PageLink";
import { ProjectsSection } from "../components/sections/ProjectsSection";
import { additionalProjects, featuredProjects } from "../data/projects";

export const ProjectsPage = () => {
  const { t } = useTranslation();
  return (
    <>
      <div className="projects-section-band pt-12 sm:pt-16">
        <div className="container-xl mb-8">
          <PageLink
            to="/"
            className="group inline-flex items-center gap-2 rounded-full border border-slate-200/70 bg-white/80 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-brand hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand dark:border-slate-800/70 dark:bg-slate-900/80 dark:text-slate-200"
          >
            <ArrowLeft className="h-4 w-4 transition group-hover:-translate-x-1" />
            {t("projects.morePage.backCta")}
          </PageLink>
        </div>
        <ProjectsSection
          headingKey="projects.morePage.heading"
          primary
          items={featuredProjects}
          showMoreLink={false}
        />
        <ProjectsSection
          alignOffset={featuredProjects.length}
          headingKey="projects.morePage.additionalHeading"
          items={additionalProjects}
          sectionId="additional-projects"
          showMoreLink={false}
          trackInScrollSpy={false}
        />
      </div>
    </>
  );
};
