"use client";

import dynamic from "next/dynamic";

const HomeNavbar = dynamic(
  () => import("src/components/home-navbar/home-navbar").then((mod) => mod.HomeNavbar),
);

export const HomeNavbarLazy = () => {
  return <HomeNavbar />;
};
