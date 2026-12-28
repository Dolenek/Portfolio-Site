import type { CSSProperties, HTMLAttributes } from "react";

import { cn } from "../../utils/cn";

type Props = HTMLAttributes<HTMLElement> & {
  as?: "div" | "section" | "ul" | "li";
  delay?: number;
  disableOnMobile?: boolean;
};

export function RevealOnView({ as: Tag = "div", className, delay, disableOnMobile, ...props }: Props) {
  return (
    <Tag
      {...props}
      className={cn("reveal-on-view", disableOnMobile && "reveal-on-view--mobile-disabled", className)}
      style={delay ? { "--reveal-delay": delay + "ms" } as CSSProperties : undefined}
    />
  );
}
