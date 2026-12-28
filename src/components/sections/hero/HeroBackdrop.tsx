import type { CSSProperties } from "react";
import { HeroMountainsSvg } from "./HeroMountainsSvg";
import { createHeroCloudField, createHeroStarField, formatCssNumber as css } from "./sceneConfig";

// Generate positions once at build time. The inactive group has no layout or animations.
const stars = createHeroStarField(32);
const clouds = createHeroCloudField(4);

export function HeroBackdrop() {
  return (
    <div aria-hidden="true" className="hero-backdrop">
      <div className="hero-orb" />
      <div className="hero-clouds">
        {clouds.map((cloud, i) => (
          <span key={i} style={{
            top: css(cloud.top) + "%",
            left: css(100 + cloud.startOffset) + "vw",
            animationDuration: css(cloud.travelDuration) + "s",
            animationDelay: css(cloud.travelDelay) + "s",
            "--scale": css(cloud.scale),
            "--x": css(-cloud.distance) + "vw",
            "--y": css(cloud.floatY) + "px",
            "--alpha": css(cloud.opacity)
          } as CSSProperties} />
        ))}
      </div>
      <div className="hero-stars">
        {stars.map((star, i) => (
          <span key={i} style={{
            top: `calc(${css(star.top)}% + ${css(star.verticalShift)}px)`,
            left: `calc(-${css(star.startOffset)}vw - 30px)`,
            width: star.size, height: star.size,
            animationDuration: css(star.travelDuration) + "s",
            animationDelay: css(star.travelDelay) + "s",
            "--x": css(star.distance) + "vw",
            "--start": css(-star.travelDelay * star.distance / star.travelDuration) + "vw",
            "--alpha": css(star.opacity)
          } as CSSProperties} />
        ))}
      </div>
      <HeroMountainsSvg />
    </div>
  );
}
