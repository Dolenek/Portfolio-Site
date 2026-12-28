import type { CSSProperties } from "react";
import { HERO_MOUNTAIN_LAYERS, HERO_MOUNTAIN_PALETTE } from "./sceneConfig";

const { day, night } = HERO_MOUNTAIN_PALETTE;

export function HeroMountainsSvg() {
  return (
    <svg className="hero-mountain-svg" viewBox="0 0 1440 400" preserveAspectRatio="none">
      <defs>
        {HERO_MOUNTAIN_LAYERS.map(({ key }) => (
          <linearGradient key={key} id={key} x1="0" y1="0" x2="0" y2="1">
            {day[key].stops.map(({ color, offset }, i) => (
              <stop
                key={offset}
                offset={offset}
                stopColor={color}
                style={{ "--night": night[key].stops[i].color } as CSSProperties}
              />
            ))}
          </linearGradient>
        ))}
      </defs>
      {HERO_MOUNTAIN_LAYERS.map(({ key, d }) => (
        <path
          key={key}
          d={d}
          fill={`url(#${key})`}
          opacity={day[key].opacity}
          style={{ "--night": night[key].opacity ?? 1 } as CSSProperties}
        />
      ))}
    </svg>
  );
}
