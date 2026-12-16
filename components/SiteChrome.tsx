"use client";

import { Box, Theme } from "@radix-ui/themes";
import { usePathname } from "next/navigation";
import { useLayoutEffect } from "react";
import type { ReactNode } from "react";

import Navigation from "@/components/Navigation";
import { applyTheme, readTheme } from "@/components/portfolio/theme";

type SiteChromeProps = {
  children: ReactNode;
};

export default function SiteChrome({ children }: SiteChromeProps) {
  const pathname = usePathname();
  const isHome = pathname === "/";

  useLayoutEffect(() => {
    applyTheme(readTheme());

    const previousScroll = document.documentElement.style.scrollBehavior;
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (isHome && !reduce) {
      document.documentElement.style.scrollBehavior = "smooth";
    }

    if (isHome) {
      document.body.dataset.page = "home";
    } else {
      delete document.body.dataset.page;
    }

    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => {
      try {
        const stored = localStorage.getItem("theme");
        if (stored === "light" || stored === "dark") return;
      } catch {
        return;
      }
      applyTheme(readTheme());
    };
    media.addEventListener("change", onChange);
    return () => {
      media.removeEventListener("change", onChange);
      document.documentElement.style.scrollBehavior = previousScroll;
      delete document.body.dataset.page;
    };
  }, [isHome]);

  if (isHome) {
    return <>{children}</>;
  }

  return (
    <Theme appearance="dark" grayColor="sand" accentColor="lime">
      <Navigation />
      <Box p="4">{children}</Box>
    </Theme>
  );
}
