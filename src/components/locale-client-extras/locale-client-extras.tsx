"use client";

import { DateTime } from "luxon";
import dynamic from "next/dynamic";
import { useMemo } from "react";
import { isAprilsFool } from "src/utils/aprils-fool";
import { isHalloween } from "src/utils/halloween";
import { isXmasTime } from "src/utils/xmas";

const easterDates = [
  "2024-03-31",
  "2025-04-20",
  "2026-04-05",
  "2027-03-28",
  "2028-04-16",
  "2029-04-01",
  "2030-04-21",
];

const AprilsFool = dynamic(() =>
  import("src/components/special/aprils-fool/aprils-fool").then(
    (mod) => mod.AprilsFool,
  ),
);
const Easter = dynamic(() =>
  import("src/components/special/easter/easter").then((mod) => mod.Easter),
);
const Ghostbusters = dynamic(() =>
  import("src/components/special/ghostbusters/ghostbusters").then(
    (mod) => mod.Ghostbusters,
  ),
);
const Halloween = dynamic(() =>
  import("src/components/special/halloween/halloween").then(
    (mod) => mod.Halloween,
  ),
);

const NolanImax = dynamic(() =>
  import("src/components/special/nolan-imax/nolan-imax").then(
    (mod) => mod.NolanImax,
  ),
);
const PieDay = dynamic(() =>
  import("src/components/special/pie-day/pie-day").then((mod) => mod.PieDay),
);
const ValentinesDay = dynamic(() =>
  import("src/components/special/valentines-day/valentines-day").then(
    (mod) => mod.ValentinesDay,
  ),
);
const WomensDay = dynamic(() =>
  import("src/components/special/womens-day/womens-day").then(
    (mod) => mod.WomensDay,
  ),
);
const Xmas = dynamic(() =>
  import("src/components/special/xmas/xmas").then((mod) => mod.Xmas),
);

const isEaster = (date: DateTime): boolean => {
  return easterDates.includes(date.toFormat("yyyy-MM-dd"));
};

const isDateMatch = (date: DateTime, month: number, day: number): boolean => {
  return date.month === month && date.day === day;
};

export const LocaleClientExtras = () => {
  const specialFlags = useMemo(() => {
    const today = DateTime.now();

    return {
      xmas: isXmasTime(),
      valentines: isDateMatch(today, 2, 14),
      womens: isDateMatch(today, 3, 8),
      easter: isEaster(today),
      halloween: isHalloween(),
      aprilsFool: isAprilsFool(),
      pie: isDateMatch(today, 3, 14),
    };
  }, []);

  return (
    <>
      {specialFlags.xmas && <Xmas />}
      {specialFlags.valentines && <ValentinesDay />}
      {specialFlags.womens && <WomensDay />}
      {specialFlags.easter && <Easter />}
      {specialFlags.halloween && <Halloween />}
      {specialFlags.aprilsFool && <AprilsFool />}
      {specialFlags.pie && <PieDay />}
      <Ghostbusters />
      <NolanImax />
    </>
  );
};
