import { contactEmail } from "../data/profile";

const mobile = matchMedia("(max-width: 767px)");
export const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
const system = matchMedia("(prefers-color-scheme: dark)");
const html = document.documentElement;

export function stored(key: string) {
  try { return localStorage.getItem("portfolio-site-" + key); } catch { return null; }
}

export function store(key: string, value: string) {
  try { localStorage.setItem("portfolio-site-" + key, value); } catch { /* Private browsing. */ }
}

export function closeMenu() {
  const menu = document.querySelector<HTMLDetailsElement>(".site-header details");
  if (menu) menu.open = false;
}

function watchSections() {
  const sky = document.querySelector(".hero-backdrop");
  let onScreen = true;
  function pause() {
    sky?.toggleAttribute("data-paused", !onScreen || document.hidden);
  }
  function mark(id: string) {
    document.querySelectorAll<HTMLElement>("[data-nav]").forEach(link => {
      if (link.dataset.nav === id) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
  }

  const visible = new Set<string>();
  const observer = new IntersectionObserver(entries => {
    for (const { target, isIntersecting } of entries) {
      const section = target.getAttribute("data-section");
      if (section) {
        if (isIntersecting) visible.add(section);
        else visible.delete(section);
      }
      if (section === "hero") {
        onScreen = isIntersecting;
        pause();
      }
      if (isIntersecting && target.hasAttribute("data-reveal")) {
        target.removeAttribute("data-reveal");
        observer.unobserve(target);
      }
    }
    if (sky) mark(visible.has("contact") ? "contact" : visible.has("hero") ? "home" : "");
  });

  if (sky) {
    document.querySelectorAll("[data-section]").forEach(el => observer.observe(el));
    document.addEventListener("visibilitychange", pause);
    pause();
  }
  // Start after scrolling to the target. Each section, including the About
  // timeline, is revealed just once for this visit, even after scrolling back up.
  if (!reducedMotion.matches) {
    document.querySelectorAll(".reveal-on-view").forEach(el => {
      if (mobile.matches && el.classList.contains("reveal-on-view--mobile-disabled")) return;
      el.setAttribute("data-reveal", "");
      observer.observe(el);
    });
  }

  return () => {
    observer.disconnect();
    document.removeEventListener("visibilitychange", pause);
  };
}

let copyTimer: number;
async function copyEmail(link: HTMLAnchorElement) {
  try {
    await navigator.clipboard.writeText(contactEmail);
  } catch {
    const email = link.querySelector("[data-address]")!;
    const range = document.createRange();
    range.selectNodeContents(email);
    const selection = getSelection();
    selection?.removeAllRanges();
    selection?.addRange(range);
    return;
  }
  if (!link.isConnected) return;
  const label = link.querySelector("[data-copy-label]")!;
  const live = link.nextElementSibling!;
  label.textContent = live.textContent = link.dataset.copied!;
  clearTimeout(copyTimer);
  copyTimer = window.setTimeout(() => {
    label.textContent = link.dataset.copy!;
    live.textContent = "";
  }, 2200);
}

export function initControls() {
  html.dataset.ui = "";
  html.toggleAttribute("data-copy-enabled", !!navigator.clipboard?.writeText);
  const initial = stored("theme");
  let custom = initial === "light" || initial === "dark";
  system.addEventListener("change", () => {
    if (!custom) html.classList.toggle("dark", system.matches);
  });
  document.addEventListener("click", event => {
    const target = event.target as Element;
    if (target.closest("[data-theme]")) {
      custom = true;
      store("theme", html.classList.toggle("dark") ? "dark" : "light");
    }
    const contact = target.closest<HTMLAnchorElement>("[data-copy]");
    if (contact && html.hasAttribute("data-copy-enabled") && !event.ctrlKey && !event.metaKey) {
      event.preventDefault();
      void copyEmail(contact);
    }
    if (!target.closest("summary")) closeMenu();
  });
  document.addEventListener("keydown", event => {
    const summary = document.querySelector<HTMLElement>("details[open] summary");
    if (event.key === "Escape" && summary) {
      closeMenu();
      summary.focus();
    }
  });
  mobile.addEventListener("change", () => {
    closeMenu();
    document.querySelector(".site-header")?.removeAttribute("data-hidden");
  });
}

export function bindPage() {
  // Cloudflare's page-load script does not run on HTML inserted by navigation.
  const contact = document.querySelector<HTMLAnchorElement>("[data-copy]");
  if (contact && contact.protocol !== "mailto:") {
    contact.href = "mailto:" + contactEmail;
    contact.querySelector("[data-address]")!.textContent = contactEmail;
  }

  const note = document.querySelector<HTMLElement>("[data-year]");
  const year = String(new Date().getFullYear());
  if (note?.dataset.year && note.dataset.year !== year) {
    note.textContent = note.textContent?.replace(note.dataset.year, year) ?? "";
  }
  const header = document.querySelector<HTMLElement>(".site-header")!;
  const menu = header.querySelector("details")!;
  let previous = 0;
  const scroll = () => {
    if (!mobile.matches) return;
    if (Math.abs(scrollY - previous) >= 6 || scrollY <= 16) {
      header.toggleAttribute("data-hidden", scrollY > 16 && scrollY > previous && !menu.open);
      previous = scrollY;
    }
  };
  window.addEventListener("scroll", scroll, { passive: true });
  const disconnect = "IntersectionObserver" in window ? watchSections() : undefined;
  return () => {
    disconnect?.();
    window.removeEventListener("scroll", scroll);
    clearTimeout(copyTimer);
  };
}
