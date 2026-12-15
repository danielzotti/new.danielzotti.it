"use client";

import dynamic from "next/dynamic";

const HomeThemeSelector = dynamic(
  () =>
    import("src/components/home-theme-selector/home-theme-selector").then(
      (mod) => mod.HomeThemeSelector,
    ),
);

export const HomeThemeSelectorLazy = () => {
  return <HomeThemeSelector />;
};
