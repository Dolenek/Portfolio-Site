import { ArrowRight, Github } from "lucide-react";
import { Trans, useTranslation } from "react-i18next";

import { profile } from "../../data/profile";
import { PageLink } from "../common/PageLink";
import { HeroBackdrop } from "./hero/HeroBackdrop";

type HeroHeadline = {
  lead: string;
  accent: string;
  trail: string;
};

export function HeroSection() {
  const { t } = useTranslation();
  const headline = t("hero.headline", { returnObjects: true }) as HeroHeadline;
  const intro = t("hero.intro");
  const hasHeadlineTrail = headline.trail.trim().length > 0;

  return (
    <section
      id="home"
      data-section="hero"
      className="hero-section relative isolate -mt-16 min-h-[78vh] overflow-hidden pb-24 pt-16 font-mono sm:-mt-20 sm:pb-32 sm:pt-20"
    >
      <HeroBackdrop />

      <div className="container-xl relative z-10 flex min-h-[calc(78vh-4rem)] items-center">
        <div className="hero-intro max-w-3xl">
          <h1 className="hero-title hero-reveal hero-reveal--title text-3xl font-bold leading-tight tracking-normal sm:text-4xl lg:text-5xl">
            {intro} <span className="hero-headline-accent">{headline.lead}</span>{" "}
            <span className="hero-headline-accent">{headline.accent}</span>
            {hasHeadlineTrail ? ` ${headline.trail}` : null}
          </h1>

          <p className="hero-copy hero-reveal hero-reveal--copy mt-6 max-w-2xl text-base font-medium leading-8 sm:text-lg">
            <Trans
              i18nKey="hero.description"
              components={{
                highlight: <span className="hero-copy-highlight" />
              }}
            />
          </p>

          <div className="hero-reveal hero-reveal--links mt-8 flex flex-wrap items-center gap-4 text-sm font-semibold">
            <a className="hero-social-link" href={profile.github} target="_blank" rel="noopener noreferrer">
              <Github className="h-4 w-4" aria-hidden="true" />
              {t("hero.links.github")}
            </a>
            <span className="hero-link-divider" aria-hidden="true">
              |
            </span>
            <PageLink className="hero-social-link" to="/about">
              {t("hero.links.about")}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </PageLink>
          </div>
        </div>
      </div>
    </section>
  );
}
