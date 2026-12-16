"use client";

import { useLayoutEffect, useState } from "react";
import type { MouseEvent } from "react";

import {
  applyTheme,
  readTheme,
  themeLabel,
  toggleTheme,
  type ThemeChoice,
} from "@/components/portfolio/theme";
import { nav, site } from "@/constants/site";

function onJump(event: MouseEvent<HTMLAnchorElement>) {
  if (
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey ||
    event.button !== 0
  ) {
    return;
  }
  const href = event.currentTarget.getAttribute("href");
  if (!href?.startsWith("#")) return;
  const target = document.querySelector(href);
  if (!(target instanceof HTMLElement)) return;
  event.preventDefault();
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  target.scrollIntoView({
    behavior: reduce ? "auto" : "smooth",
    block: "start",
  });
  if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
  target.focus({ preventScroll: true });
  history.pushState(null, "", href);
}

export default function Header() {
  const [theme, setTheme] = useState<ThemeChoice | null>(null);
  const [stuck, setStuck] = useState(false);
  const [active, setActive] = useState("");

  useLayoutEffect(() => {
    const next = readTheme();
    applyTheme(next);
    setTheme(next);
  }, []);

  useLayoutEffect(() => {
    const onScroll = () => {
      setStuck(window.scrollY > 4);
      const offset = 160;
      let current = "";
      for (const item of nav) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        if (el.getBoundingClientRect().top - offset <= 0) current = item.id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={stuck ? "site-header is-stuck" : "site-header"}>
      <div className="header-bar wrap">
        <a className="brand" href="#top" onClick={onJump}>
          {site.name}
        </a>
        <nav className="nav" aria-label="Page">
          {nav.map((item) => (
            <a
              key={item.id}
              href={item.href}
              onClick={onJump}
              aria-current={active === item.id ? "location" : undefined}
            >
              {item.label}
            </a>
          ))}
        </nav>
        <div className="header-tools">
          <a
            className="header-cv"
            href={site.cvHref}
            download={site.cvFilename}
          >
            CV
            <span className="sr-only">, PDF download</span>
          </a>
          <button
            type="button"
            className="theme-toggle"
            aria-label={themeLabel(theme)}
            aria-pressed={theme === "dark"}
            onClick={() => setTheme(toggleTheme())}
          >
            <SunIcon />
            <MoonIcon />
          </button>
        </div>
      </div>
    </header>
  );
}

function SunIcon() {
  return (
    <svg className="icon icon-sun" viewBox="0 0 24 24" aria-hidden="true">
      <circle
        cx="12"
        cy="12"
        r="4"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path
        d="M12 2.5v2.2M12 19.3v2.2M4.7 4.7l1.6 1.6M17.7 17.7l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.7 19.3l1.6-1.6M17.7 6.3l1.6-1.6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg className="icon icon-moon" viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M15.5 3.2a8.2 8.2 0 1 0 5.3 12.6A7.2 7.2 0 0 1 15.5 3.2z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}
