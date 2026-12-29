import { siteImages } from "./generated/media";

export const contactEmail = "jakub.dolenek@seznam.cz";

export const profile = {
  name: "Jakub Dol\u00e9nek",
  email: contactEmail,
  github: "https://github.com/Dolenek",
  portraitImage: siteImages.profilePortrait,
  portraitAlt: "Jakub Dol\u00e9nek portrait"
} as const;
